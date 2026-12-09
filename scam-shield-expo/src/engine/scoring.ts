import type {
  LevelNumber,
  LocalizedText,
  Scenario,
  ScenarioOutcome,
  ScoreTier,
} from '../data/scenarios.schema';

export interface QueueItem {
  scenarioId: string;
  useVariant: boolean;
  isRetry: boolean;
}

export interface ScenarioResultRecord {
  firstScore: ScoreTier;
  finalScore: ScoreTier;
  skipped?: boolean;
  mode?: 'scripted' | 'live';
  retried: boolean;
  masteredOnRetry: boolean;
  timeMs: number;
  inspectedCount: number;
  totalFlags: number;
}

export interface MissedFlagEntry {
  count: number;
  title: LocalizedText;
  module: string;
}

export const LEVEL_NUMBERS: readonly LevelNumber[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
export const MAX_LEVEL: LevelNumber = 9;

export type BadgeKey = 'apprentice' | 'defender' | 'spotter' | 'pro';

export function shuffleArray<T>(arr: readonly T[], rng: () => number = Math.random): T[] {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function buildLevelQueue(
  scenarios: readonly Scenario[],
  levelNum: LevelNumber,
  rng: () => number = Math.random
): QueueItem[] {
  const levelScenarios = scenarios.filter((s) => s.level === levelNum);
  return shuffleArray(levelScenarios, rng).map((s) => ({
    scenarioId: s.id,
    useVariant: false,
    isRetry: false,
  }));
}

export function buildTrackQueue(
  trackScenarios: readonly Scenario[],
  rng: () => number = Math.random
): QueueItem[] {
  return shuffleArray(trackScenarios, rng).map((s) => ({
    scenarioId: s.id,
    useVariant: false,
    isRetry: false,
  }));
}

export function computeTotalScore(
  scenarios: readonly Scenario[],
  results: Record<string, ScenarioResultRecord>
): number {
  return scenarios.reduce((sum, s) => {
    const r = results[s.id];
    return sum + (r && !r.skipped ? r.finalScore : 0);
  }, 0);
}

export function computeLevelScore(
  scenarios: readonly Scenario[],
  level: LevelNumber,
  results: Record<string, ScenarioResultRecord>
): number {
  return scenarios
    .filter((s) => s.level === level)
    .reduce((sum, s) => {
      const r = results[s.id];
      return sum + (r && !r.skipped ? r.finalScore : 0);
    }, 0);
}

export function computeTrackScore(
  trackScenarios: readonly Scenario[],
  results: Record<string, ScenarioResultRecord>
): number {
  return trackScenarios.reduce((sum, s) => {
    const r = results[s.id];
    return sum + (r && !r.skipped ? r.finalScore : 0);
  }, 0);
}

export function computeMaxScore(scenarios: readonly Scenario[]): number {
  return scenarios.length * 2;
}

export function computeEffectiveMaxScore(
  scenarios: readonly Scenario[],
  results: Record<string, ScenarioResultRecord>
): number {
  return scenarios.filter((s) => !results[s.id]?.skipped).length * 2;
}

export function computeLevelCount(scenarios: readonly Scenario[]): number {
  return new Set(scenarios.map((s) => s.level).filter((l): l is LevelNumber => l !== undefined)).size;
}

export function getBadgeKey(totalScore: number, maxScore: number): BadgeKey {
  if (maxScore <= 0) return 'apprentice';
  const ratio = totalScore / maxScore;
  if (ratio >= 0.85) return 'pro';
  if (ratio >= 0.65) return 'spotter';
  if (ratio >= 0.38) return 'defender';
  return 'apprentice';
}

export function applyScenarioOutcome(params: {
  scenario: Scenario;
  isRetry: boolean;
  outcome: ScenarioOutcome;
  elapsedMs: number;
  inspectedFlagIds: ReadonlySet<string>;
  results: Record<string, ScenarioResultRecord>;
  missedFlagCounts: Record<string, MissedFlagEntry>;
  levelQueue: readonly QueueItem[];
}): {
  nextResults: Record<string, ScenarioResultRecord>;
  nextMissedFlagCounts: Record<string, MissedFlagEntry>;
  nextQueue: QueueItem[];
} {
  const {
    scenario,
    isRetry,
    outcome,
    elapsedMs,
    inspectedFlagIds,
    results,
    missedFlagCounts,
    levelQueue,
  } = params;

  const totalFlags = scenario.redFlags.length;
  const missedFlags = scenario.redFlags.filter((f) => !inspectedFlagIds.has(f.id));

  const nextMissedFlagCounts: Record<string, MissedFlagEntry> = { ...missedFlagCounts };
  if (outcome.score < 2) {
    const toCount = outcome.score === 0 ? scenario.redFlags : missedFlags;
    toCount.forEach((f) => {
      const existing = nextMissedFlagCounts[f.id];
      nextMissedFlagCounts[f.id] = {
        count: (existing ? existing.count : 0) + 1,
        title: f.title,
        module: scenario.courseModule,
      };
    });
  }

  const nextResults: Record<string, ScenarioResultRecord> = { ...results };
  const nextQueue = levelQueue.slice();

  if (!isRetry) {
    nextResults[scenario.id] = {
      firstScore: outcome.score,
      finalScore: outcome.score,
      retried: false,
      masteredOnRetry: false,
      timeMs: elapsedMs,
      inspectedCount: inspectedFlagIds.size,
      totalFlags,
    };
    if (outcome.score === 0) {
      nextQueue.push({ scenarioId: scenario.id, useVariant: true, isRetry: true });
    }
  } else {
    const prev = nextResults[scenario.id];
    if (prev) {
      const bestScore = Math.max(prev.finalScore, outcome.score) as ScoreTier;
      nextResults[scenario.id] = {
        ...prev,
        retried: true,
        finalScore: bestScore,
        masteredOnRetry: outcome.score > 0 ? true : prev.masteredOnRetry,
        timeMs: Math.round((prev.timeMs + elapsedMs) / 2),
        inspectedCount: Math.max(prev.inspectedCount, inspectedFlagIds.size),
      };
    }
  }

  return { nextResults, nextMissedFlagCounts, nextQueue };
}

export function getMissedFlagsRanked(
  missedFlagCounts: Record<string, MissedFlagEntry>
): [string, MissedFlagEntry][] {
  return Object.entries(missedFlagCounts).sort((a, b) => b[1].count - a[1].count);
}
