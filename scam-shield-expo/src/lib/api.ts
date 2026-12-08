import { SCENARIOS } from '@/data/scenarios';
import { validateScenarios, type Scenario } from '@/data/scenarios.schema';

export interface AnonymousSessionPayload {
  completedCount: number;
  totalScore: number;
  averageDecisionSeconds: number;
}

/**
 * Offline-first API boundary (lib/api.ts).
 * Currently serves validated bundled scenarios locally with zero network calls.
 * When connected to a lab LMS/backend later, only this file needs updating.
 */
export async function fetchScenarios(): Promise<Scenario[]> {
  validateScenarios(SCENARIOS);
  return SCENARIOS;
}

export async function submitAnonymousSessionSummary(
  _payload: AnonymousSessionPayload
): Promise<{ ok: boolean; offline: boolean }> {
  return { ok: true, offline: true };
}
