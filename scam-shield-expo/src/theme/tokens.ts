import { useSyncExternalStore } from 'react';
import { Platform, useWindowDimensions } from 'react-native';
import type { LevelNumber } from '../data/scenarios.schema';
import type { LanguageCode } from '../i18n/types';

export type { LanguageCode };

/**
 * Typed React Native projection of src/theme/tokens.css.
 *
 * Aesthetic: "Casebook" — a warm near-white evidence sheet under a 22px dot grid,
 * near-black ink rules, one burned-terracotta stamp accent, and paper panels that
 * sit on hard offset shadows. Editorial lowercase Space Grotesk headings with
 * wide-tracked uppercase micro-labels. No navy bands, no soft elevation, no gradients.
 */
export const TOKENS = {
  /* Dark stage reserved for the simulated device chrome, never for page heroes. */
  heroBg: '#121110',
  heroInk: '#FAF8F4',
  heroMuted: '#C9C3B8',

  /* Ground & surfaces */
  bg: '#FAF8F4',
  bgDot: 'rgba(18, 17, 16, 0.10)',
  surface: '#FFFFFF',
  surfaceSubtle: '#F1EEE7',
  surfaceHover: '#E9E4DA',

  /* Ink & rules */
  ink: '#121110',
  muted: '#57534C',
  rule: '#DCD7CD',
  ruleStrong: '#121110',

  /* One accent: burned terracotta (stamp / CTA / selection only) */
  accent: '#D2602F',
  accentHover: '#BE5326',
  accentPressed: '#A9471F',
  accentLip: '#7E3113',
  accentTint: '#FBEDE4',
  accentFg: '#121110',
  accentText: '#A8431C',

  /* Signal pairs (outcomes only) */
  success: '#1F7A4D',
  successBg: '#EAF4ED',
  successBorder: '#A9CDB7',

  warn: '#8A5300',
  warnBg: '#FBF0D8',
  warnBorder: '#DCC07A',

  danger: '#B3261E',
  dangerBg: '#FBEAE8',
  dangerBorder: '#E3A9A4',

  disabledBg: '#EDE9E1',
  disabledBorder: '#D5D0C6',
  disabledInk: '#6B665E',

  focusRing: '#D2602F',
  focusHalo: 'rgba(210, 96, 47, 0.38)',
  white: '#FFFFFF',
} as const;

/** Legacy aliases kept so simulation primitives and scenario screens keep rendering. */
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

  cyan: TOKENS.ink,
  cyanBg: TOKENS.surfaceSubtle,
  cyanLip: TOKENS.ink,

  purple: TOKENS.ink,
  purpleBg: TOKENS.surfaceSubtle,
  purpleLip: TOKENS.ink,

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
  s40: 40,
  s48: 48,
  s64: 64,
  s80: 80,
} as const;

/** Tight radii stay tight: 6px controls, 10px paper panels, pill only for status chips. */
export const RADII = {
  xs: 4,
  sm: 6,
  md: 10,
  lg: 10,
  pill: 999,
} as const;

/** Soft surface shadows for static cards and modals; hard offset edge reserved for buttons (`sm`). */
export const SHADOWS = {
  card: Platform.select({
    web: {
      boxShadow: '0 2px 10px rgba(18, 17, 16, 0.08)',
    },
    default: {
      shadowColor: '#121110',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 2,
    },
  }),
  sm: Platform.select({
    web: {
      boxShadow: '2px 2px 0 #121110',
    },
    default: {
      shadowColor: '#121110',
      shadowOffset: { width: 2, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 0,
      elevation: 2,
    },
  }),
  md: Platform.select({
    web: {
      boxShadow: '0 4px 16px rgba(18, 17, 16, 0.10)',
    },
    default: {
      shadowColor: '#121110',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 12,
      elevation: 3,
    },
  }),
  glowOrange: {},
} as const;

export const MOTION = {
  instant: 90,
  fast: 140,
  normal: 200,
} as const;

/** Letter spacing is expressed in px (React Native units), tuned for the reference look. */
export const TRACKING = {
  display: -1.1,
  title: -0.4,
  body: 0,
  label: 1.5,
  micro: 1.8,
} as const;

export const TYPE = {
  micro: 11,
  caption: 12.5,
  body: 15,
  bodyLg: 16.5,
  title: 18,
  h3: 22,
  h2: 30,
  h1: 44,
} as const;

export const FONT_WEIGHT_MAP = {
  '400': {
    en: 'SpaceGrotesk_400Regular',
    hi: 'NotoSansDevanagari_400Regular',
    ta: 'NotoSansTamil_400Regular',
  },
  '500': {
    en: 'SpaceGrotesk_500Medium',
    hi: 'NotoSansDevanagari_600SemiBold',
    ta: 'NotoSansTamil_600SemiBold',
  },
  '600': {
    en: 'SpaceGrotesk_600SemiBold',
    hi: 'NotoSansDevanagari_600SemiBold',
    ta: 'NotoSansTamil_600SemiBold',
  },
  '700': {
    en: 'SpaceGrotesk_700Bold',
    hi: 'NotoSansDevanagari_700Bold',
    ta: 'NotoSansTamil_700Bold',
  },
  '800': {
    en: 'SpaceGrotesk_700Bold',
    hi: 'NotoSansDevanagari_700Bold',
    ta: 'NotoSansTamil_700Bold',
  },
} as const;

export const DISPLAY_FONT_MAP = {
  '700': {
    en: 'SpaceGrotesk_700Bold',
    hi: 'NotoSansDevanagari_700Bold',
    ta: 'NotoSansTamil_700Bold',
  },
  '800': {
    en: 'SpaceGrotesk_700Bold',
    hi: 'NotoSansDevanagari_700Bold',
    ta: 'NotoSansTamil_700Bold',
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
    return `${row.en}, ${row.hi}, ${row.ta}, "Space Grotesk", "Noto Sans", sans-serif`;
  }
  return row[lang];
}

export function getDisplayFont(
  lang: LanguageCode,
  weight: keyof typeof DISPLAY_FONT_MAP = '700'
): string {
  const row = DISPLAY_FONT_MAP[weight];
  if (Platform.OS === 'web') {
    if (lang === 'hi') return `${row.hi}, ${row.en}, "Noto Sans Devanagari", "Space Grotesk", sans-serif`;
    if (lang === 'ta') return `${row.ta}, ${row.en}, "Noto Sans Tamil", "Space Grotesk", sans-serif`;
    return `${row.en}, ${row.hi}, ${row.ta}, "Space Grotesk", "Noto Sans", sans-serif`;
  }
  return row[lang];
}

export const MONO_FONT = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'ui-monospace, "SFMono-Regular", Menlo, monospace',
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
