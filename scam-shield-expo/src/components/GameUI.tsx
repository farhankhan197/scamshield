import React, { useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { ShieldLogoIcon, StarIcon } from '@/components/Icons';
import {
  COLORS,
  MOTION,
  RADII,
  SHADOWS,
  SPACING,
  TOKENS,
  getBodyFont,
  type LanguageCode,
} from '@/theme/tokens';

/**
 * Calm warm-paper canvas ground (#F7F3EB).
 */
export function GameBackdrop() {
  return <View pointerEvents="none" style={styles.backdrop} />;
}

export type ArcadeVariant = 'primary' | 'cyan' | 'emerald' | 'purple' | 'secondary' | 'danger';

/**
 * Role-based action button:
 * - Primary (marigold pill): crisp dark outline + 3px offset press lip ("pressable" feels physical)
 * - Secondary (white rounded rect): clean 1px border, subtle paper hover, zero competing color
 * - Danger (crimson): destructive session reset only
 */
export function ArcadeButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  lang,
  reducedMotion = false,
  accessibilityLabel,
  style,
  compact = false,
}: {
  label: string;
  onPress: () => void;
  variant?: ArcadeVariant;
  disabled?: boolean;
  lang: LanguageCode;
  reducedMotion?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  compact?: boolean;
}) {
  const isPrimary = variant === 'primary' || variant === 'emerald' || variant === 'cyan';
  const isDanger = variant === 'danger';

  const bgRest = isDanger
    ? TOKENS.danger
    : isPrimary
    ? TOKENS.accent
    : TOKENS.surface;
  const bgHover = isDanger
    ? '#B21E1E'
    : isPrimary
    ? TOKENS.accentHover
    : TOKENS.surfaceSubtle;
  const bgPressed = isDanger
    ? '#981818'
    : isPrimary
    ? TOKENS.accentPressed
    : TOKENS.surfaceHover;
  const borderRest = isDanger
    ? TOKENS.ink
    : isPrimary
    ? TOKENS.ink
    : TOKENS.ruleStrong;
  const lipColor = isDanger
    ? '#7F1212'
    : isPrimary
    ? TOKENS.accentLip
    : TOKENS.ruleStrong;
  const textColor = isDanger ? TOKENS.white : TOKENS.ink;

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled }}
      style={(state) => {
        const { pressed } = state;
        const hovered =
          'hovered' in state ? Boolean((state as { hovered?: boolean }).hovered) : false;
        const focused =
          'focused' in state ? Boolean((state as { focused?: boolean }).focused) : false;

        const backgroundColor = disabled
          ? TOKENS.disabledBg
          : pressed
          ? bgPressed
          : hovered
          ? bgHover
          : bgRest;

        const borderColor = disabled ? TOKENS.disabledBorder : borderRest;

        const useLip = isPrimary && !disabled;
        const webShadow = useLip
          ? pressed
            ? `0 1px 0 ${lipColor}`
            : `0 3px 0 ${lipColor}`
          : 'none';

        return [
          styles.btnBase,
          isPrimary ? styles.btnPill : styles.btnRect,
          compact && styles.btnCompact,
          {
            backgroundColor,
            borderColor,
            borderWidth: isPrimary ? 2 : 1,
            borderBottomWidth:
              Platform.OS === 'web'
                ? isPrimary
                  ? 2
                  : 1
                : useLip
                ? pressed
                  ? 2
                  : 4
                : 1,
            borderBottomColor: useLip ? lipColor : borderColor,
            transform:
              useLip && pressed && !reducedMotion ? [{ translateY: 2 }] : undefined,
          },
          Platform.OS === 'web' && ({ boxShadow: webShadow } as ViewStyle),
          Platform.OS === 'web' && focused && !disabled && styles.btnFocusWeb,
          style,
        ];
      }}
    >
      <Text
        style={[
          styles.btnText,
          compact && styles.btnTextCompact,
          {
            fontFamily: getBodyFont(lang, isPrimary ? '700' : '600'),
            color: disabled ? TOKENS.disabledInk : textColor,
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

/**
 * Clean static container card: soft tinted shadow + 1px hairline border, NO thick outline or top stripe.
 */
export function GameCard({
  children,
  accentColor: _accentColor,
  bgColor = COLORS.bgCard,
  enterDelay: _enterDelay = 0,
  reducedMotion: _reducedMotion = false,
  style,
}: {
  children: React.ReactNode;
  accentColor?: string;
  bgColor?: string;
  enterDelay?: number;
  reducedMotion?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[
        styles.gameCard,
        { backgroundColor: bgColor },
        style,
      ]}
    >
      {children}
    </View>
  );
}

/**
 * Quiet progress meter (rendered only once learner has recorded progress).
 */
export function AnimatedXPBar({
  progress,
  color = TOKENS.accent,
  height = 6,
  reducedMotion = false,
}: {
  progress: number;
  color?: string;
  height?: number;
  reducedMotion?: boolean;
}) {
  const clamped = Math.max(0, Math.min(1, progress));
  const [fillAnim] = useState(() => new Animated.Value(clamped));

  useEffect(() => {
    if (reducedMotion) {
      fillAnim.setValue(clamped);
      return;
    }
    Animated.timing(fillAnim, {
      toValue: clamped,
      duration: MOTION.normal,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [clamped, fillAnim, reducedMotion]);

  const widthPct = fillAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.xpTrack, { height }]}>
      <Animated.View style={[styles.xpFill, { width: widthPct, backgroundColor: color }]} />
    </View>
  );
}

/**
 * Static civic crest (only used where appropriate — never duplicated on Home).
 */
export function PulseShieldEmblem({
  size = 44,
  reducedMotion: _reducedMotion = false,
}: {
  size?: number;
  reducedMotion?: boolean;
}) {
  return (
    <View style={[styles.crestCore, { width: size, height: size }]}>
      <ShieldLogoIcon size={size * 0.68} />
    </View>
  );
}

export function AnimatedStar({
  kind,
  size = 24,
  delayMs: _delayMs = 0,
  reducedMotion: _reducedMotion = false,
}: {
  kind: 'full' | 'half' | 'empty';
  size?: number;
  delayMs?: number;
  reducedMotion?: boolean;
}) {
  return <StarIcon kind={kind} size={size} />;
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: TOKENS.bg,
  },
  btnBase: {
    minHeight: 44,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnPill: {
    borderRadius: RADII.pill,
  },
  btnRect: {
    borderRadius: RADII.sm,
  },
  btnCompact: {
    minHeight: 38,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 6,
  },
  btnFocusWeb: Platform.select({
    web: {
      boxShadow: `0 0 0 4px ${TOKENS.focusHalo}`,
    },
    default: {},
  }) as ViewStyle,
  btnText: {
    fontSize: 15.5,
    lineHeight: 21,
    textAlign: 'center',
  },
  btnTextCompact: {
    fontSize: 14,
    lineHeight: 19,
  },
  gameCard: {
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: TOKENS.rule,
    overflow: 'hidden',
    ...(SHADOWS.card as object),
  },
  xpTrack: {
    width: '100%',
    backgroundColor: TOKENS.surfaceSubtle,
    borderRadius: RADII.pill,
    overflow: 'hidden',
  },
  xpFill: {
    height: '100%',
    borderRadius: RADII.pill,
  },
  crestCore: {
    borderRadius: RADII.sm,
    backgroundColor: TOKENS.surfaceSubtle,
    borderWidth: 1,
    borderColor: TOKENS.rule,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
