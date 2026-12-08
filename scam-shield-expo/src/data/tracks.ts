import type { LevelNumber, Scenario, TrackId } from './scenarios.schema';

export interface TrackConfig {
  id: TrackId;
  order: number;
  /** Permanent scenario IDs in config-controlled sequence (never derived from level numbers). */
  scenarioIds?: readonly string[];
  /** Legacy level numbers grouped under this track (used for Everyday Basics L1-L9). */
  levels?: readonly LevelNumber[];
  /** Optional first-launch persona match tag for the one-tap selector. */
  personaKey: 'ai' | 'dating' | 'gaming' | 'social' | 'campus' | 'basics';
}

/**
 * Authoritative curriculum track configuration.
 * Reordering tracks or reassigning scenarios happens strictly here without breaking saved scenario IDs.
 */
export const TRACKS: readonly TrackConfig[] = [
  {
    id: 'ai',
    order: 1,
    scenarioIds: ['scn_p1_ai_liveness'],
    personaKey: 'ai',
  },
  {
    id: 'dating',
    order: 2,
    scenarioIds: ['scn_p2_dating_cafe'],
    personaKey: 'dating',
  },
  {
    id: 'gaming',
    order: 3,
    scenarioIds: ['scn_p3_discord_qr', 'scn_p4_bgmi_ncrp'],
    personaKey: 'gaming',
  },
  {
    id: 'social',
    order: 4,
    scenarioIds: ['scn_p4_bgmi_ncrp'],
    personaKey: 'social',
  },
  {
    id: 'campus',
    order: 5,
    scenarioIds: ['scn_p5_dev_repo', 'scn_p6_predatory_journal'],
    personaKey: 'campus',
  },
  {
    id: 'basics',
    order: 6,
    levels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    personaKey: 'basics',
  },
] as const;

export const TRACK_IDS: readonly TrackId[] = TRACKS.map((t) => t.id);

export function getTrackConfig(trackId: TrackId): TrackConfig {
  return TRACKS.find((t) => t.id === trackId) ?? TRACKS[0];
}

export function getTrackScenarios(
  trackId: TrackId,
  scenarios: readonly Scenario[]
): Scenario[] {
  const cfg = getTrackConfig(trackId);
  if (cfg.scenarioIds && cfg.scenarioIds.length > 0) {
    const byId = new Map(scenarios.map((s) => [s.id, s]));
    return cfg.scenarioIds
      .map((id) => byId.get(id))
      .filter((s): s is Scenario => Boolean(s));
  }
  if (cfg.levels && cfg.levels.length > 0) {
    const allowed = new Set(cfg.levels);
    return scenarios.filter((s) => s.level !== undefined && allowed.has(s.level));
  }
  return [];
}
