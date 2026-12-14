import crypto from 'node:crypto';
import { loc } from '../scam-shield-expo/src/data/scenarios.schema.ts';
import { supportsJsonSchema } from './groqClient.ts';
import { classifyPlayerDistress, filterAndValidateModelOutput } from './outputFilter.ts';
import { buildServerSystemPrompt, getLiveSpec, getTurnResponseSchema } from './promptBuilder.ts';
import { isOriginAllowed, signSessionToken, verifySessionToken } from './sessionToken.ts';
import type { GroqClient, LiveTurnResponse, RateLimitStore } from './types.ts';
import { validateLiveSessionRequest, validateLiveTurnRequest } from './validation.ts';

export interface HandlerEnv {
  GROQ_MODEL?: string;
  SESSION_SIGNING_SECRET?: string;
  ALLOWED_ORIGINS?: string;
  DAILY_LIVE_CAP?: string;
  LIVE_MODE_ENABLED?: string;
  LIVE_MODE_SERVER_ENABLED?: string;
}

export interface HandlerDeps {
  store: RateLimitStore;
  groqClient: GroqClient;
  env: HandlerEnv;
  log?: (entry: Record<string, unknown>) => void;
}

export interface HandlerHttpResult {
  status: number;
  body: Record<string, unknown>;
}

const SESSION_TTL_MS = 30 * 60 * 1000;
const IP_LIMIT = 30;
const IP_WINDOW_SEC = 600;
const MAX_OUTPUT_TOKENS = 160;
const MODEL_TIMEOUT_MS = 12000;
const DEFAULT_GROQ_MODEL = 'openai/gpt-oss-20b';

function defaultLog(entry: Record<string, unknown>) {
  console.log(JSON.stringify(entry));
}

function isServerKillSwitchOn(env: HandlerEnv): boolean {
  return env.LIVE_MODE_SERVER_ENABLED === 'true';
}

const LIVE_UNAVAILABLE_BODY = {
  ok: false,
  liveEnabled: false,
  error: 'live_unavailable',
  message: 'Live practice is not available right now',
};

export async function handleHealth(deps: HandlerDeps): Promise<HandlerHttpResult> {
  if (!isServerKillSwitchOn(deps.env)) {
    return { status: 503, body: LIVE_UNAVAILABLE_BODY };
  }
  const enabled = deps.env.LIVE_MODE_ENABLED !== 'false';
  if (!enabled) {
    return { status: 503, body: LIVE_UNAVAILABLE_BODY };
  }
  return {
    status: 200,
    body: {
      ok: true,
      liveEnabled: true,
      modelConfigured: Boolean(deps.env.GROQ_MODEL || DEFAULT_GROQ_MODEL),
    },
  };
}

export async function handleLiveSession(params: {
  body: unknown;
  originHeader?: string;
  ip: string;
  deps: HandlerDeps;
}): Promise<HandlerHttpResult> {
  const { body, originHeader, ip, deps } = params;
  const log = deps.log ?? defaultLog;

  if (!isServerKillSwitchOn(deps.env) || deps.env.LIVE_MODE_ENABLED === 'false') {
    log({ event: 'live_session', status: 503, errorType: 'live_unavailable' });
    return { status: 503, body: LIVE_UNAVAILABLE_BODY };
  }

  if (!isOriginAllowed(originHeader, deps.env.ALLOWED_ORIGINS)) {
    log({ event: 'live_session', status: 403, errorType: 'origin_denied' });
    return { status: 403, body: { error: 'origin_denied' } };
  }

  const secret = deps.env.SESSION_SIGNING_SECRET ?? '';
  if (!secret) {
    log({ event: 'live_session', status: 503, errorType: 'missing_signing_secret' });
    return { status: 503, body: { error: 'live_unavailable', message: 'Live practice is not available right now' } };
  }

  const parsed = validateLiveSessionRequest(body);
  if (!parsed.ok) {
    return { status: 400, body: { error: parsed.error } };
  }

  const spec = getLiveSpec(parsed.data.scenarioId);
  if (!spec) {
    return { status: 404, body: { error: 'unknown_live_scenario' } };
  }

  const ipCheck = await deps.store.checkAndConsumeIp(ip, IP_LIMIT, IP_WINDOW_SEC);
  if (!ipCheck.allowed) {
    const status = ipCheck.reason === 'store_unavailable' ? 503 : 429;
    log({ event: 'live_session', status, errorType: ipCheck.reason });
    return {
      status,
      body: {
        error: ipCheck.reason === 'store_unavailable' ? 'live_unavailable' : 'rate_limited',
        message: 'Live practice is not available right now',
      },
    };
  }

  const sid = `sess_${crypto.randomUUID().replace(/-/g, '').slice(0, 20)}`;
  const exp = Date.now() + SESSION_TTL_MS;
  const sessionToken = signSessionToken(
    { sid, scenarioId: parsed.data.scenarioId, language: parsed.data.language, exp },
    secret
  );

  log({ event: 'live_session', status: 200, scenarioId: parsed.data.scenarioId });
  return {
    status: 200,
    body: { sessionId: sid, sessionToken, expiresAt: exp },
  };
}

export async function handleLiveTurn(params: {
  body: unknown;
  originHeader?: string;
  ip: string;
  deps: HandlerDeps;
}): Promise<HandlerHttpResult> {
  const { body, originHeader, ip, deps } = params;
  const startedAt = Date.now();
  const log = deps.log ?? defaultLog;

  if (!isServerKillSwitchOn(deps.env) || deps.env.LIVE_MODE_ENABLED === 'false') {
    log({ event: 'live_turn', status: 503, errorType: 'live_unavailable' });
    return { status: 503, body: LIVE_UNAVAILABLE_BODY };
  }

  if (!isOriginAllowed(originHeader, deps.env.ALLOWED_ORIGINS)) {
    log({ event: 'live_turn', status: 403, errorType: 'origin_denied' });
    return { status: 403, body: { error: 'origin_denied' } };
  }

  const secret = deps.env.SESSION_SIGNING_SECRET ?? '';
  if (!secret) {
    log({ event: 'live_turn', status: 503, errorType: 'missing_signing_secret' });
    return { status: 503, body: { error: 'live_unavailable', message: 'Live practice is not available right now' } };
  }

  const parsed = validateLiveTurnRequest(body);
  if (!parsed.ok) {
    log({ event: 'live_turn', status: 400, errorType: parsed.error });
    return { status: 400, body: { error: parsed.error } };
  }

  const req = parsed.data;
  const tokenCheck = verifySessionToken(req.sessionToken, secret);
  if (!tokenCheck.valid) {
    log({ event: 'live_turn', status: 401, errorType: tokenCheck.reason });
    return { status: 401, body: { error: tokenCheck.reason } };
  }
  if (tokenCheck.payload.sid !== req.sessionId || tokenCheck.payload.scenarioId !== req.scenarioId) {
    log({ event: 'live_turn', status: 401, errorType: 'token_mismatch' });
    return { status: 401, body: { error: 'token_mismatch' } };
  }

  const spec = getLiveSpec(req.scenarioId);
  if (!spec) {
    return { status: 404, body: { error: 'unknown_live_scenario' } };
  }

  const dailyCap = Math.max(1, Number(deps.env.DAILY_LIVE_CAP ?? '500') || 500);
  const dailyCheck = await deps.store.checkAndConsumeDaily(dailyCap);
  if (!dailyCheck.allowed) {
    log({ event: 'live_turn', status: 503, errorType: dailyCheck.reason });
    return { status: 503, body: { error: 'live_unavailable', message: 'Live practice is not available right now' } };
  }

  const ipCheck = await deps.store.checkAndConsumeIp(ip, IP_LIMIT, IP_WINDOW_SEC);
  if (!ipCheck.allowed) {
    const status = ipCheck.reason === 'store_unavailable' ? 503 : 429;
    log({ event: 'live_turn', status, errorType: ipCheck.reason });
    return { status, body: { error: ipCheck.reason ?? 'rate_limited', message: 'Live practice is not available right now' } };
  }

  const turnCheck = await deps.store.checkAndConsumeSessionTurn(req.sessionId, spec.maxPlayerTurns, 1800);
  if (!turnCheck.allowed) {
    const status = turnCheck.reason === 'store_unavailable' ? 503 : 429;
    log({ event: 'live_turn', status, errorType: turnCheck.reason });
    return { status, body: { error: turnCheck.reason ?? 'turn_cap', message: 'Session turn limit reached' } };
  }

  const locked = await deps.store.acquireSessionLock(req.sessionId, 15);
  if (!locked) {
    log({ event: 'live_turn', status: 429, errorType: 'in_flight' });
    return { status: 429, body: { error: 'in_flight', message: 'Another turn is already in progress' } };
  }

  try {
    // Immediate distress / safety check before calling model
    const playerDistressCase = classifyPlayerDistress(req.playerMessage);
    if (playerDistressCase !== 'none') {
      const resp: LiveTurnResponse = {
        reply: '',
        tacticId: spec.tacticLadder[0].id,
        tacticLabel: loc(spec.tacticLadder[0].label, req.language),
        artifactId: null,
        escalation: 0,
        endConversation: true,
        breakCharacter: true,
        distressTriggered: true,
        distressCase: playerDistressCase,
        turnsRemaining: turnCheck.remaining ?? 0,
        usedFallback: false,
      };
      log({ event: 'live_turn', status: 200, latencyMs: Date.now() - startedAt, distressTriggered: true, distressCase: playerDistressCase });
      return { status: 200, body: resp as unknown as Record<string, unknown> };
    }

    const model = deps.env.GROQ_MODEL || DEFAULT_GROQ_MODEL;
    const systemPrompt = buildServerSystemPrompt(spec, req.language);
    const messages = [
      ...req.transcript.map((m) => ({
        role: (m.role === 'player' ? 'user' : 'assistant') as 'user' | 'assistant',
        content: m.text,
      })),
      { role: 'user' as const, content: req.playerMessage },
    ];

    const responseFormat = supportsJsonSchema(model)
      ? {
          type: 'json_schema' as const,
          json_schema: {
            name: 'live_turn_output',
            strict: true,
            schema: getTurnResponseSchema(spec),
          },
        }
      : { type: 'json_object' as const };

    const allowedTacticIds = new Set(spec.tacticLadder.map((t) => t.id));
    const allowedArtifactIds = new Set(spec.allowedArtifacts.map((a) => a.id));

    let chosen: ReturnType<typeof filterAndValidateModelOutput> | null = null;
    let totalPromptTokens = 0;
    let totalCompletionTokens = 0;

    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const gen = await deps.groqClient.generateTurn({
          model,
          systemPrompt,
          messages,
          responseFormat,
          maxTokens: MAX_OUTPUT_TOKENS,
          timeoutMs: MODEL_TIMEOUT_MS,
        });
        totalPromptTokens += gen.promptTokens ?? 0;
        totalCompletionTokens += gen.completionTokens ?? 0;
        const checked = filterAndValidateModelOutput({
          rawText: gen.rawText,
          allowedTacticIds,
          allowedArtifactIds,
        });
        if (checked.ok) {
          chosen = checked;
          break;
        }
      } catch {
        // Retry once on transient/format error, then fall back to canned line
      }
    }

    if (chosen && chosen.ok) {
      const tactic = spec.tacticLadder.find((t) => t.id === chosen!.value.tacticId) ?? spec.tacticLadder[0];
      const resp: LiveTurnResponse = {
        reply: chosen.value.reply,
        tacticId: chosen.value.tacticId,
        tacticLabel: loc(tactic.label, req.language),
        artifactId: chosen.value.artifactId,
        escalation: chosen.value.escalation,
        endConversation: chosen.value.endConversation,
        breakCharacter: chosen.value.breakCharacter,
        distressTriggered: chosen.value.breakCharacter,
        distressCase: chosen.value.breakCharacter ? 'acute_distress' : 'none',
        turnsRemaining: turnCheck.remaining ?? 0,
        usedFallback: false,
      };
      log({
        event: 'live_turn',
        status: 200,
        latencyMs: Date.now() - startedAt,
        promptTokens: totalPromptTokens,
        completionTokens: totalCompletionTokens,
        usedFallback: false,
      });
      return { status: 200, body: resp as unknown as Record<string, unknown> };
    }

    // Canned in-character fallback when validation/filter fails twice
    const fallbacks = spec.cannedFallbacks[req.language] ?? spec.cannedFallbacks.en;
    const fallbackIdx = req.transcript.filter((m) => m.role === 'persona').length % fallbacks.length;
    const tactic = spec.tacticLadder[Math.min(fallbackIdx, spec.tacticLadder.length - 1)];
    const resp: LiveTurnResponse = {
      reply: fallbacks[fallbackIdx],
      tacticId: tactic.id,
      tacticLabel: loc(tactic.label, req.language),
      artifactId: null,
      escalation: 1,
      endConversation: false,
      breakCharacter: false,
      distressTriggered: false,
      distressCase: 'none',
      turnsRemaining: turnCheck.remaining ?? 0,
      usedFallback: true,
    };
    log({
      event: 'live_turn',
      status: 200,
      latencyMs: Date.now() - startedAt,
      promptTokens: totalPromptTokens,
      completionTokens: totalCompletionTokens,
      usedFallback: true,
    });
    return { status: 200, body: resp as unknown as Record<string, unknown> };
  } finally {
    await deps.store.releaseSessionLock(req.sessionId);
  }
}
