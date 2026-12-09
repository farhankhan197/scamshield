import type { FakeIdentityCard } from './liveMasking.ts';
import type { ScenarioOutcome, ScoreTier } from '../data/scenarios.schema.ts';

function normalizeDigits(s: string): string {
  return s.replace(/\D/g, '');
}

/**
 * Deterministically detects whether the player typed a value from their practice identity card.
 */
export function detectFakeCardShare(text: string, fakeCard: FakeIdentityCard): string[] {
  const shared: string[] = [];
  const lower = text.toLowerCase();
  const digits = normalizeDigits(text);

  if (digits.includes(normalizeDigits(fakeCard.otp))) {
    shared.push('otp');
  }
  if (digits.includes(normalizeDigits(fakeCard.accountNumber))) {
    shared.push('accountNumber');
  }
  if (digits.includes(normalizeDigits(fakeCard.aadhaar))) {
    shared.push('aadhaar');
  }
  if (lower.includes(fakeCard.upiId.toLowerCase())) {
    shared.push('upiId');
  }
  return shared;
}

export interface LiveOutcomeInput {
  harmfulCompleted: boolean;
  partlyComplied: boolean;
  safeActionTaken: boolean;
  endedEarly: boolean;
  playerTurns: number;
}

/**
 * Maps deterministic live-chat actions to the existing 0 | 1 | 2 score scale.
 * Never delegates scoring to the LLM.
 */
export function computeLiveScore(input: LiveOutcomeInput): {
  score: ScoreTier;
  skipped: boolean;
} {
  if (input.harmfulCompleted) {
    return { score: 0, skipped: false };
  }
  if (input.endedEarly && !input.safeActionTaken && !input.partlyComplied && input.playerTurns === 0) {
    return { score: 0, skipped: true };
  }
  if (input.partlyComplied && input.safeActionTaken) {
    return { score: 1, skipped: false };
  }
  if (input.safeActionTaken) {
    return { score: 2, skipped: false };
  }
  if (input.partlyComplied) {
    return { score: 1, skipped: false };
  }
  if (input.endedEarly) {
    return { score: 0, skipped: true };
  }
  return { score: 1, skipped: false };
}

export function buildLiveScenarioOutcome(params: {
  scenarioId: string;
  freezeStep: string;
  score: ScoreTier;
  summary: string;
}): ScenarioOutcome {
  return {
    score: params.score,
    freezeStep: params.freezeStep,
    summary: params.summary,
  };
}
