import AsyncStorage from '@react-native-async-storage/async-storage';
import type { DeviceType, TrackId } from '@/data/scenarios.schema';
import { TRACK_IDS } from '@/data/tracks';
import type { LanguageCode } from '@/theme/tokens';

/**
 * Stores ONLY non-sensitive UI preferences (language, mute, device, projector mode, track focus).
 * Per the training privacy guarantee, simulated form inputs and session scores
 * are never persisted.
 */
const PREFS_KEY = 'scam_shield_prefs_v1';

export interface UserPreferences {
  lang: LanguageCode;
  muted: boolean;
  device: DeviceType;
  projectorMode: boolean;
  selectedPersona: TrackId | null;
}

export const DEFAULT_PREFS: UserPreferences = {
  lang: 'en',
  muted: false,
  device: 'android',
  projectorMode: false,
  selectedPersona: null,
};

export async function loadPreferences(): Promise<UserPreferences> {
  try {
    const raw = await AsyncStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<UserPreferences>;
    return {
      lang: parsed.lang === 'hi' || parsed.lang === 'ta' ? parsed.lang : 'en',
      muted: Boolean(parsed.muted),
      device:
        parsed.device === 'iphone' ||
        parsed.device === 'tablet' ||
        parsed.device === 'laptop'
          ? parsed.device
          : 'android',
      projectorMode: Boolean(parsed.projectorMode),
      selectedPersona:
        parsed.selectedPersona && TRACK_IDS.includes(parsed.selectedPersona)
          ? parsed.selectedPersona
          : null,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export async function savePreferences(prefs: UserPreferences): Promise<void> {
  try {
    await AsyncStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Graceful no-op if storage unavailable
  }
}
