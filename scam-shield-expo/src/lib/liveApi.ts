export interface LiveTranscriptItem {
  role: 'player' | 'persona';
  text: string;
  tacticId?: string;
  tacticLabel?: string;
  artifactId?: string | null;
}

export interface LiveSessionStartResult {
  ok: true;
  sessionId: string;
  sessionToken: string;
  expiresAt: number;
}

export interface LiveTurnApiResult {
  ok: true;
  reply: string;
  tacticId: string;
  tacticLabel: string;
  artifactId: string | null;
  escalation: 0 | 1 | 2 | 3;
  endConversation: boolean;
  breakCharacter: boolean;
  distressTriggered: boolean;
  distressCase?: 'none' | 'real_scam_victim' | 'acute_distress';
  turnsRemaining: number;
  usedFallback: boolean;
}

export interface LiveApiFallback {
  ok: false;
  fallbackToScripted: true;
  reason: string;
}

export function getLiveApiBaseUrl(): string {
  return (process.env.EXPO_PUBLIC_LIVE_API_URL ?? '').replace(/\/+$/, '');
}

export async function checkLiveHealth(baseUrl: string = getLiveApiBaseUrl()): Promise<boolean> {
  if (!baseUrl) return false;
  try {
    const res = await fetch(`${baseUrl}/api/health`, {
      method: 'GET',
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { ok?: boolean; liveEnabled?: boolean };
    return Boolean(data.ok && data.liveEnabled);
  } catch {
    return false;
  }
}

export async function startLiveSession(params: {
  baseUrl?: string;
  scenarioId: string;
  language: 'en' | 'hi' | 'ta';
}): Promise<LiveSessionStartResult | LiveApiFallback> {
  const baseUrl = params.baseUrl ?? getLiveApiBaseUrl();
  if (!baseUrl) {
    return { ok: false, fallbackToScripted: true, reason: 'missing_api_url' };
  }
  try {
    const res = await fetch(`${baseUrl}/api/live-session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        scenarioId: params.scenarioId,
        language: params.language,
      }),
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) {
      return { ok: false, fallbackToScripted: true, reason: `http_${res.status}` };
    }
    const data = (await res.json()) as {
      sessionId: string;
      sessionToken: string;
      expiresAt: number;
    };
    return { ok: true, ...data };
  } catch {
    return { ok: false, fallbackToScripted: true, reason: 'network_error' };
  }
}

export async function sendLiveTurn(params: {
  baseUrl?: string;
  scenarioId: string;
  language: 'en' | 'hi' | 'ta';
  sessionId: string;
  sessionToken: string;
  transcript: LiveTranscriptItem[];
  playerMessage: string;
}): Promise<LiveTurnApiResult | LiveApiFallback> {
  const baseUrl = params.baseUrl ?? getLiveApiBaseUrl();
  if (!baseUrl) {
    return { ok: false, fallbackToScripted: true, reason: 'missing_api_url' };
  }
  try {
    const res = await fetch(`${baseUrl}/api/live-turn`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        scenarioId: params.scenarioId,
        language: params.language,
        sessionId: params.sessionId,
        sessionToken: params.sessionToken,
        transcript: params.transcript,
        playerMessage: params.playerMessage,
      }),
      signal: AbortSignal.timeout(14000),
    });
    if (!res.ok) {
      return { ok: false, fallbackToScripted: true, reason: `http_${res.status}` };
    }
    const data = (await res.json()) as Omit<LiveTurnApiResult, 'ok'>;
    return { ok: true, ...data };
  } catch {
    return { ok: false, fallbackToScripted: true, reason: 'network_error' };
  }
}
