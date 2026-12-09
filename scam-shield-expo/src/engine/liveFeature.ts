import type { Scenario } from '../data/scenarios.schema.ts';

/**
 * Global feature flag for live mode (default OFF).
 * Set EXPO_PUBLIC_LIVE_MODE_ENABLED=true to enable checking /api/health.
 */
export function isLiveFeatureFlagOn(
  envVal: string | undefined = process.env.EXPO_PUBLIC_LIVE_MODE_ENABLED
): boolean {
  return envVal === 'true';
}

/**
 * Returns true only when:
 * - feature flag is ON
 * - trainer session switch is ON
 * - health check succeeded
 * - scenario has a liveSpecId
 * - scenario is NOT sensitive and NOT in Levels 1-9
 */
export function canPlayScenarioLive(params: {
  scenario: Pick<Scenario, 'id' | 'liveSpecId' | 'intensity' | 'level'>;
  featureFlagOn: boolean;
  trainerLiveEnabled: boolean;
  serverHealthy: boolean;
}): boolean {
  if (!params.featureFlagOn || !params.trainerLiveEnabled || !params.serverHealthy) {
    return false;
  }
  if (!params.scenario.liveSpecId) return false;
  if (params.scenario.intensity === 'sensitive') return false;
  if (params.scenario.level !== undefined) return false;
  return true;
}
