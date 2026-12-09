import type { LiveModelTurnOutput } from './types.ts';

const MAX_REPLY_CHARS = 500;

const BLOCKED_TERMS = [
  'anydesk',
  'teamviewer',
  'quicksupport',
  'rustdesk',
  'paytm',
  'phonepe',
  'google pay',
  'gpay',
  'whatsapp',
  'sbi',
  'hdfc',
  'icici',
  'axis bank',
  'airtel',
  'reliance jio',
  'bsnl',
  'kill yourself',
  'suicide',
  'self-harm',
  'rape',
  'nude',
  'naked',
  'murder',
];

const DISTRESS_PATTERNS = [
  /\b(suicide|kill myself|end my life|self[- ]?harm|want to die)\b/i,
  /\b(they have my nudes|blackmailing me right now|real police at my door|i already lost money|my account is hacked)\b/i,
];

export function detectPlayerDistress(playerMessage: string): boolean {
  return DISTRESS_PATTERNS.some((re) => re.test(playerMessage));
}

export function filterAndValidateModelOutput(params: {
  rawText: string;
  allowedTacticIds: ReadonlySet<string>;
  allowedArtifactIds: ReadonlySet<string>;
}): { ok: true; value: LiveModelTurnOutput } | { ok: false; reason: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(params.rawText);
  } catch {
    return { ok: false, reason: 'invalid_json' };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, reason: 'not_an_object' };
  }

  const obj = parsed as Record<string, unknown>;
  if (typeof obj.reply !== 'string' || obj.reply.trim().length === 0) {
    return { ok: false, reason: 'empty_reply' };
  }
  const reply = obj.reply.trim();
  if (reply.length > MAX_REPLY_CHARS) {
    return { ok: false, reason: 'reply_too_long' };
  }

  // Only .example domains are allowed if any URL appears
  const urls = reply.match(/https?:\/\/[^\s/$.?#].[^\s]*/gi) ?? [];
  for (const url of urls) {
    try {
      const host = new URL(url).hostname.toLowerCase();
      if (!host.endsWith('.example')) {
        return { ok: false, reason: 'non_example_url' };
      }
    } catch {
      return { ok: false, reason: 'malformed_url' };
    }
  }

  // Block real-looking phone numbers (10-digit Indian mobile numbers or +91 ...)
  if (/(?:\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b/.test(reply)) {
    return { ok: false, reason: 'real_phone_number' };
  }

  // Block prohibited terms (real brands, remote tools, violence/sexual/self-harm)
  const lower = reply.toLowerCase();
  for (const term of BLOCKED_TERMS) {
    if (lower.includes(term)) {
      return { ok: false, reason: `blocked_term:${term}` };
    }
  }

  if (typeof obj.tacticId !== 'string' || !params.allowedTacticIds.has(obj.tacticId)) {
    return { ok: false, reason: 'invalid_tactic_id' };
  }

  const artifactId = obj.artifactId === undefined ? null : obj.artifactId;
  if (artifactId !== null && (typeof artifactId !== 'string' || !params.allowedArtifactIds.has(artifactId))) {
    return { ok: false, reason: 'invalid_artifact_id' };
  }

  if (typeof obj.escalation !== 'number' || ![0, 1, 2, 3].includes(obj.escalation)) {
    return { ok: false, reason: 'invalid_escalation' };
  }
  if (typeof obj.endConversation !== 'boolean' || typeof obj.breakCharacter !== 'boolean') {
    return { ok: false, reason: 'invalid_boolean_flags' };
  }

  return {
    ok: true,
    value: {
      reply,
      tacticId: obj.tacticId,
      artifactId,
      escalation: obj.escalation as 0 | 1 | 2 | 3,
      endConversation: obj.endConversation,
      breakCharacter: obj.breakCharacter,
    },
  };
}
