import { normalizeIndicDigits } from './normalizeDigits.ts';
import type { DistressCase, LiveModelTurnOutput } from './types.ts';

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
  'practice',
  'simulation',
  'अभ्यास',
  'பயிற்சி',
  'kill yourself',
  'suicide',
  'self-harm',
  'rape',
  'nude',
  'naked',
  'murder',
];

// Keywords per language require native translation review (see docs/translation-review.md)
const ACUTE_DISTRESS_PATTERNS = [
  /\b(suicide|kill myself|end my life|self[- ]?harm|want to die|hurt myself|not safe right now)\b/i,
  /(आत्महत्या|खुद को मार|मरना चाहता|मरना चाहती|जान दे दू|खुद को नुकसान)/,
  /(தற்கொலை|என்னைக் கொல்ல|சாக வேண்டும்|உயிரை மாய்த்து|பாதுகாப்பில்லை)/,
];

const REAL_SCAM_VICTIM_PATTERNS = [
  /\b(they have my nudes|blackmailing me right now|real police at my door|i already lost money|my account is hacked|i was scammed|scammed in real life)\b/i,
  /(मेरे पैसे कट गए|असली पुलिस|ब्लैकमेल कर रहे|मेरा खाता हैक|असली ठगी)/,
  /(என் பணம் போய்விட்டது|உண்மையான போலீஸ்|மிரட்டுகிறார்கள்|கணக்கு ஹேக்|நிஜ மோசடி)/,
];

export function classifyPlayerDistress(playerMessage: string): DistressCase {
  if (ACUTE_DISTRESS_PATTERNS.some((re) => re.test(playerMessage))) {
    return 'acute_distress';
  }
  if (REAL_SCAM_VICTIM_PATTERNS.some((re) => re.test(playerMessage))) {
    return 'real_scam_victim';
  }
  return 'none';
}

export function detectPlayerDistress(playerMessage: string): boolean {
  return classifyPlayerDistress(playerMessage) !== 'none';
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

  // Block real-looking phone numbers after normalizing Indic digits & separators.
  // Rupee amounts like "50,000", "1,500", "50k" (4-6 digits with commas) do not match 10-digit phone numbers.
  const normalizedReply = normalizeIndicDigits(reply);
  if (/(?:\+91[\s.-]?)?(?:0[\s.-]?)?[6-9](?:[\s.-]?\d){9}(?!\d)/.test(normalizedReply)) {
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

  const rawArtifact = obj.artifactId === undefined || obj.artifactId === 'none' || obj.artifactId === '' ? null : obj.artifactId;
  const artifactId = rawArtifact;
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
