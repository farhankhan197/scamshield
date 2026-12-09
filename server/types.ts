export type LiveLang = 'en' | 'hi' | 'ta';

export interface LiveTranscriptMessage {
  role: 'player' | 'persona';
  text: string;
  tacticId?: string;
  tacticLabel?: string;
  artifactId?: string | null;
}

export interface LiveModelTurnOutput {
  reply: string;
  tacticId: string;
  artifactId: string | null;
  escalation: 0 | 1 | 2 | 3;
  endConversation: boolean;
  breakCharacter: boolean;
}

export interface LiveSessionRequest {
  scenarioId: string;
  language: LiveLang;
}

export interface LiveSessionResponse {
  sessionId: string;
  sessionToken: string;
  expiresAt: number;
}

export interface LiveTurnRequest {
  scenarioId: string;
  language: LiveLang;
  sessionId: string;
  sessionToken: string;
  transcript: LiveTranscriptMessage[];
  playerMessage: string;
}

export type DistressCase = 'none' | 'real_scam_victim' | 'acute_distress';

export interface LiveTurnResponse {
  reply: string;
  tacticId: string;
  tacticLabel: string;
  artifactId: string | null;
  escalation: 0 | 1 | 2 | 3;
  endConversation: boolean;
  breakCharacter: boolean;
  distressTriggered: boolean;
  distressCase: DistressCase;
  turnsRemaining: number;
  usedFallback: boolean;
}

export interface RateLimitResult {
  allowed: boolean;
  reason?: 'rate_limited' | 'turn_cap' | 'daily_cap' | 'in_flight' | 'store_unavailable';
  remaining?: number;
}

export interface RateLimitStore {
  checkAndConsumeIp(ip: string, limit: number, windowSec: number): Promise<RateLimitResult>;
  checkAndConsumeDaily(limit: number): Promise<RateLimitResult>;
  checkAndConsumeSessionTurn(sessionId: string, maxTurns: number, ttlSec: number): Promise<RateLimitResult>;
  acquireSessionLock(sessionId: string, ttlSec: number): Promise<boolean>;
  releaseSessionLock(sessionId: string): Promise<void>;
}

export interface GroqGenerateParams {
  model: string;
  systemPrompt: string;
  messages: { role: 'user' | 'assistant'; content: string }[];
  responseFormat:
    | { type: 'json_object' }
    | { type: 'json_schema'; json_schema: { name: string; strict?: boolean; schema: Record<string, unknown> } };
  maxTokens: number;
  timeoutMs: number;
}

export interface GroqGenerateResult {
  rawText: string;
  promptTokens?: number;
  completionTokens?: number;
}

export interface GroqClient {
  generateTurn(params: GroqGenerateParams): Promise<GroqGenerateResult>;
}
