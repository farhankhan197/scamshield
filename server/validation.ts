import type { LiveLang, LiveSessionRequest, LiveTurnRequest } from './types.ts';

const VALID_LANGS = new Set<LiveLang>(['en', 'hi', 'ta']);
const MAX_TRANSCRIPT_MESSAGES = 20;
const MAX_PLAYER_MESSAGE_CHARS = 300;
const MAX_TRANSCRIPT_TEXT_CHARS = 600;

export function validateLiveSessionRequest(
  body: unknown
): { ok: true; data: LiveSessionRequest } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'invalid_body' };
  }
  const obj = body as Record<string, unknown>;
  if (typeof obj.scenarioId !== 'string' || obj.scenarioId.trim().length === 0 || obj.scenarioId.length > 80) {
    return { ok: false, error: 'invalid_scenario_id' };
  }
  if (typeof obj.language !== 'string' || !VALID_LANGS.has(obj.language as LiveLang)) {
    return { ok: false, error: 'invalid_language' };
  }
  return {
    ok: true,
    data: {
      scenarioId: obj.scenarioId.trim(),
      language: obj.language as LiveLang,
    },
  };
}

export function validateLiveTurnRequest(
  body: unknown
): { ok: true; data: LiveTurnRequest } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'invalid_body' };
  }
  const obj = body as Record<string, unknown>;
  if (typeof obj.scenarioId !== 'string' || obj.scenarioId.trim().length === 0 || obj.scenarioId.length > 80) {
    return { ok: false, error: 'invalid_scenario_id' };
  }
  if (typeof obj.language !== 'string' || !VALID_LANGS.has(obj.language as LiveLang)) {
    return { ok: false, error: 'invalid_language' };
  }
  if (typeof obj.sessionId !== 'string' || !/^[a-zA-Z0-9_-]{8,80}$/.test(obj.sessionId)) {
    return { ok: false, error: 'invalid_session_id' };
  }
  if (typeof obj.sessionToken !== 'string' || obj.sessionToken.length < 16 || obj.sessionToken.length > 512) {
    return { ok: false, error: 'invalid_session_token' };
  }
  if (typeof obj.playerMessage !== 'string') {
    return { ok: false, error: 'invalid_player_message' };
  }
  const trimmedMsg = obj.playerMessage.trim();
  if (trimmedMsg.length === 0 || trimmedMsg.length > MAX_PLAYER_MESSAGE_CHARS) {
    return { ok: false, error: 'player_message_length' };
  }
  if (!Array.isArray(obj.transcript) || obj.transcript.length > MAX_TRANSCRIPT_MESSAGES) {
    return { ok: false, error: 'invalid_transcript' };
  }
  const cleanTranscript: LiveTurnRequest['transcript'] = [];
  for (const item of obj.transcript) {
    if (!item || typeof item !== 'object') {
      return { ok: false, error: 'invalid_transcript_item' };
    }
    const msg = item as Record<string, unknown>;
    if (msg.role !== 'player' && msg.role !== 'persona') {
      return { ok: false, error: 'invalid_transcript_role' };
    }
    if (typeof msg.text !== 'string' || msg.text.length > MAX_TRANSCRIPT_TEXT_CHARS) {
      return { ok: false, error: 'invalid_transcript_text' };
    }
    cleanTranscript.push({
      role: msg.role,
      text: msg.text,
      tacticId: typeof msg.tacticId === 'string' ? msg.tacticId : undefined,
      tacticLabel: typeof msg.tacticLabel === 'string' ? msg.tacticLabel : undefined,
      artifactId: typeof msg.artifactId === 'string' ? msg.artifactId : null,
    });
  }

  return {
    ok: true,
    data: {
      scenarioId: obj.scenarioId.trim(),
      language: obj.language as LiveLang,
      sessionId: obj.sessionId,
      sessionToken: obj.sessionToken,
      transcript: cleanTranscript,
      playerMessage: trimmedMsg,
    },
  };
}
