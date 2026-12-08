import { useSyncExternalStore } from 'react';
import { Platform, useWindowDimensions } from 'react-native';
import type { LevelNumber } from '../data/scenarios.schema';
import type { LanguageCode } from '../i18n/types';

export type { LanguageCode };

/**
 * Typed React Native projection of src/theme/tokens.css.
 * Palette: Deep Ink-Blue (#16233B) hero + Warm Paper (#F7F3EB) canvas + Saffron-Marigold (#F29F05) CTA.
 */
export const TOKENS = {
  heroBg: '#16233B',
  heroInk: '#FAF8F4',
  heroMuted: '#CBD5E1',

  bg: '#F7F3EB',
  surface: '#FFFFFF',
  surfaceSubtle: '#EFEAE0',
  surfaceHover: '#E6DFD2',

  ink: '#18202C',
  muted: '#525A66',
  rule: '#DCD4C6',
  ruleStrong: '#B8AFA0',

  accent: '#F29F05',
  accentHover: '#DF9004',
  accentPressed: '#C67F02',
  accentLip: '#9E6302',
  accentTint: '#FDF3DB',
  accentFg: '#18202C',

  success: '#1E7E45',
  successBg: '#EAF6EE',
  successBorder: '#A8D5B8',

  warn: '#8A5A00',
  warnBg: '#FFF6DF',
  warnBorder: '#DFC378',

  danger: '#C62828',
  dangerBg: '#FDECEC',
  dangerBorder: '#E8ACAC',

  disabledBg: '#EAE4D8',
  disabledBorder: '#D1C9BA',
  disabledInk: '#646B75',

  focusRing: '#F29F05',
  focusHalo: 'rgba(242, 159, 5, 0.45)',
  white: '#FFFFFF',
} as const;

export const COLORS = {
  bgPage: TOKENS.bg,
  bgCard: TOKENS.surface,
  bgCardAlt: TOKENS.surfaceSubtle,
  bgSubtle: TOKENS.surfaceSubtle,
  bgWarm: TOKENS.accentTint,

  borderSoft: TOKENS.rule,
  borderStrong: TOKENS.ruleStrong,
  borderGlow: TOKENS.accent,

  textMain: TOKENS.ink,
  textMuted: TOKENS.muted,
  inkDark: TOKENS.ink,

  accent: TOKENS.accent,
  accentHover: TOKENS.accentHover,
  accentBright: TOKENS.accent,
  accentPressed: TOKENS.accentPressed,
  accentSoft: TOKENS.accentTint,
  accentLip: TOKENS.accentLip,

  cyan: TOKENS.heroBg,
  cyanBg: TOKENS.surfaceSubtle,
  cyanLip: TOKENS.ruleStrong,

  purple: TOKENS.heroBg,
  purpleBg: TOKENS.surfaceSubtle,
  purpleLip: TOKENS.ruleStrong,

  gold: TOKENS.accent,
  goldDark: TOKENS.accentLip,

  success: TOKENS.success,
  successBright: TOKENS.success,
  successBg: TOKENS.successBg,
  successBorder: TOKENS.successBorder,

  warn: TOKENS.warn,
  warnBg: TOKENS.warnBg,
  warnBorder: TOKENS.warnBorder,

  danger: TOKENS.danger,
  dangerBright: TOKENS.danger,
  dangerBg: TOKENS.dangerBg,
  dangerBorder: TOKENS.dangerBorder,

  infoBg: TOKENS.surfaceSubtle,
  infoBorder: TOKENS.ruleStrong,
  infoText: TOKENS.ink,

  disabledBg: TOKENS.disabledBg,
  disabledBorder: TOKENS.disabledBorder,
  disabledInk: TOKENS.disabledInk,

  focusRing: TOKENS.focusRing,
  white: TOKENS.white,
  slate900: TOKENS.ink,
  slate800: TOKENS.ink,
  slate600: TOKENS.muted,
  slate300: TOKENS.ruleStrong,
} as const;

export interface LevelVisualTheme {
  accent: string;
  softBg: string;
  border: string;
  lip: string;
}

export const LEVEL_THEMES: Record<LevelNumber, LevelVisualTheme> = {
  1: { accent: TOKENS.accent, softBg: TOKENS.accentTint, border: TOKENS.rule, lip: TOKENS.accentLip },
  2: { accent: TOKENS.accent, softBg: TOKENS.accentTint, border: TOKENS.rule, lip: TOKENS.accentLip },
  3: { accent: TOKENS.accent, softBg: TOKENS.accentTint, border: TOKENS.rule, lip: TOKENS.accentLip },
  4: { accent: TOKENS.accent, softBg: TOKENS.accentTint, border: TOKENS.rule, lip: TOKENS.accentLip },
  5: { accent: TOKENS.accent, softBg: TOKENS.accentTint, border: TOKENS.rule, lip: TOKENS.accentLip },
  6: { accent: TOKENS.accent, softBg: TOKENS.accentTint, border: TOKENS.rule, lip: TOKENS.accentLip },
  7: { accent: TOKENS.accent, softBg: TOKENS.accentTint, border: TOKENS.rule, lip: TOKENS.accentLip },
  8: { accent: TOKENS.accent, softBg: TOKENS.accentTint, border: TOKENS.rule, lip: TOKENS.accentLip },
  9: { accent: TOKENS.accent, softBg: TOKENS.accentTint, border: TOKENS.rule, lip: TOKENS.accentLip },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  s32: 32,
  s48: 48,
} as const;

/** Role-varied corner radii: small on chips/secondary buttons, soft on cards, pill on primary CTA */
export const RADII = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 12,
  pill: 999,
} as const;

/** Single depth language: soft tinted shadows for static containers */
export const SHADOWS = {
  card: Platform.select({
    web: {
      boxShadow: '0 4px 16px rgba(22, 35, 59, 0.07)',
    },
    default: {
      shadowColor: '#16233B',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 2,
    },
  }),
  sm: Platform.select({
    web: {
      boxShadow: '0 2px 8px rgba(22, 35, 59, 0.06)',
    },
    default: {
      shadowColor: '#16233B',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.07,
      shadowRadius: 4,
      elevation: 1,
    },
  }),
  md: Platform.select({
    web: {
      boxShadow: '0 10px 28px rgba(22, 35, 59, 0.16)',
    },
    default: {
      shadowColor: '#16233B',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.14,
      shadowRadius: 12,
      elevation: 5,
    },
  }),
  glowOrange: {},
} as const;

export const MOTION = {
  instant: 100,
  fast: 150,
  normal: 220,
} as const;

export const FONT_WEIGHT_MAP = {
  '400': {
    en: 'NotoSans_400Regular',
    hi: 'NotoSansDevanagari_400Regular',
    ta: 'NotoSansTamil_400Regular',
  },
  '600': {
    en: 'NotoSans_600SemiBold',
    hi: 'NotoSansDevanagari_600SemiBold',
    ta: 'NotoSansTamil_600SemiBold',
  },
  '700': {
    en: 'NotoSans_700Bold',
    hi: 'NotoSansDevanagari_700Bold',
    ta: 'NotoSansTamil_700Bold',
  },
  '800': {
    en: 'NotoSans_700Bold',
    hi: 'NotoSansDevanagari_700Bold',
    ta: 'NotoSansTamil_700Bold',
  },
} as const;

export const DISPLAY_FONT_MAP = {
  '700': {
    en: 'NotoSerif_700Bold',
    hi: 'NotoSerifDevanagari_700Bold',
    ta: 'NotoSerifTamil_700Bold',
  },
  '800': {
    en: 'NotoSerif_700Bold',
    hi: 'NotoSerifDevanagari_700Bold',
    ta: 'NotoSerifTamil_700Bold',
  },
} as const;

export function getBodyFont(
  lang: LanguageCode,
  weight: keyof typeof FONT_WEIGHT_MAP = '400'
): string {
  const row = FONT_WEIGHT_MAP[weight];
  if (Platform.OS === 'web') {
    if (lang === 'hi') return `${row.hi}, ${row.en}, "Noto Sans Devanagari", "Noto Sans", sans-serif`;
    if (lang === 'ta') return `${row.ta}, ${row.en}, "Noto Sans Tamil", "Noto Sans", sans-serif`;
    return `${row.en}, ${row.hi}, ${row.ta}, "Noto Sans", sans-serif`;
  }
  return row[lang];
}

export function getDisplayFont(
  lang: LanguageCode,
  weight: keyof typeof DISPLAY_FONT_MAP = '700'
): string {
  const row = DISPLAY_FONT_MAP[weight];
  if (Platform.OS === 'web') {
    if (lang === 'hi') return `${row.hi}, ${row.en}, "Noto Serif Devanagari", "Noto Serif", serif`;
    if (lang === 'ta') return `${row.ta}, ${row.en}, "Noto Serif Tamil", "Noto Serif", serif`;
    return `${row.en}, ${row.hi}, ${row.ta}, "Noto Serif", serif`;
  }
  return row[lang];
}

export const MONO_FONT = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'ui-monospace, Menlo, monospace',
});

const noopSubscribe = () => () => {};

/**
 * SSR-safe window width hook via useSyncExternalStore: matches static SSR (0) on
 * initial hydration, then flips immediately to live viewport width on the client.
 */
export function useSafeWidth(): number {
  const { width } = useWindowDimensions();
  const isClient = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
  if (Platform.OS !== 'web') return width;
  return isClient ? width : 0;
}
