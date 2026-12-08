import AsyncStorage from '@react-native-async-storage/async-storage';
import type { DeviceType } from '@/data/scenarios.schema';
import type { LanguageCode } from '@/theme/tokens';

/**
 * Stores ONLY non-sensitive UI preferences (language, mute, device, projector mode).
 * Per the training privacy guarantee, simulated form inputs and session scores
 * are never persisted.
 */
const PREFS_KEY = 'scam_shield_prefs_v1';

export interface UserPreferences {
  lang: LanguageCode;
  muted: boolean;
  device: DeviceType;
  projectorMode: boolean;
}

export const DEFAULT_PREFS: UserPreferences = {
  lang: 'en',
  muted: false,
  device: 'android',
  projectorMode: false,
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
