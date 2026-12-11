import React, { useEffect, useState } from 'react';
import { MotionPressable } from '@/components/MotionPressable';
import {
  Animated,
  Easing,
  Platform,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { ShieldLogoIcon, StarIcon } from '@/components/Icons';
import {
  COLORS,
  MOTION,
  MONO_FONT,
  RADII,
  SHADOWS,
  SPACING,
  TOKENS,
  TRACKING,
  getBodyFont,
  type LanguageCode,
} from '@/theme/tokens';

/**
 * Warm evidence sheet under a 22px dot grid (web); solid paper on native.
 */
export function GameBackdrop() {
  return (
    <View
      pointerEvents="none"
      style={[
        styles.backdrop,
        Platform.OS === 'web' &&
          ({
            backgroundImage: `radial-gradient(${TOKENS.bgDot} 1px, transparent 1px)`,
            backgroundSize: '22px 22px',
          } as unknown as ViewStyle),
      ]}
    />
  );
}

/**
 * Wide-tracked uppercase micro-label — the reference sites' signature eyebrow.
 */
export function MiniLabel({
  children,
  color = TOKENS.muted,
  mono = false,
  lang,
  style,
  numberOfLines,
}: {
  children: React.ReactNode;
  color?: string;
  mono?: boolean;
  lang?: LanguageCode;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
}) {
  const nonLatin = lang === 'hi' || lang === 'ta';
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        styles.miniLabel,
        {
          color,
          fontFamily: mono ? MONO_FONT : getBodyFont(lang ?? 'en', '600'),
        },
        nonLatin && { letterSpacing: 0, textTransform: 'none' },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export type ArcadeVariant = 'primary' | 'cyan' | 'emerald' | 'purple' | 'secondary' | 'danger';

/**
 * Ranked actions, not colored meanings:
 * - Primary: terracotta stamp with an ink rule and a solid 3px offset edge.
 * - Secondary: flat paper with a 1px ink rule, no shadow — visibly below primary.
 * - Danger: destructive session reset only.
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
  const isPrimary = variant === 'primary' || variant === 'emerald' || variant === 'cyan' || variant === 'purple';
  const isDanger = variant === 'danger';

  const bgRest = isDanger ? TOKENS.danger : isPrimary ? TOKENS.accent : TOKENS.surface;
  const bgHover = isDanger ? '#9C1F19' : isPrimary ? TOKENS.accentHover : TOKENS.surfaceSubtle;
  const bgPressed = isDanger ? '#821712' : isPrimary ? TOKENS.accentPressed : TOKENS.surfaceHover;
  const borderColor = isDanger ? TOKENS.ink : TOKENS.ink;
  const textColor = isDanger ? TOKENS.white : TOKENS.ink;

  return (
    <MotionPressable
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

        const raise = !disabled && !pressed && !reducedMotion;
        const offset = isPrimary || isDanger ? 3 : 0;

        const webShadow =
          disabled || !offset
            ? 'none'
            : pressed
            ? `0 0 0 ${TOKENS.ink}`
            : hovered && raise
            ? `${offset + 1}px ${offset + 1}px 0 ${TOKENS.ink}`
            : `${offset}px ${offset}px 0 ${TOKENS.ink}`;

        return [
          styles.btnBase,
          compact && styles.btnCompact,
          {
            backgroundColor,
            borderColor: disabled ? TOKENS.disabledBorder : borderColor,
            borderWidth: 1,
            transform:
              offset && pressed && !reducedMotion
                ? [{ translateX: 2 }, { translateY: 2 }]
                : hovered && raise && Platform.OS === 'web'
                ? [{ translateX: -1 }, { translateY: -1 }]
                : undefined,
          },
          Platform.OS === 'web'
            ? ({ boxShadow: webShadow } as ViewStyle)
            : offset && !disabled
            ? (SHADOWS.sm as object)
            : undefined,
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
            fontFamily: getBodyFont(lang, '600'),
            color: disabled ? TOKENS.disabledInk : textColor,
          },
        ]}
      >
        {label}
      </Text>
    </MotionPressable>
  );
}

/**
 * Paper panel: 1px ink rule + solid offset edge. No blurred elevation.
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
    <View style={[styles.gameCard, { backgroundColor: bgColor }, style]}>
      {children}
    </View>
  );
}

/**
 * Quiet progress meter: ink-ruled track, accent fill.
 */
export function AnimatedXPBar({
  progress,
  color = TOKENS.ink,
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
 * Editorial crest used on the summary sheet.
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
  miniLabel: {
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: TRACKING.micro,
    textTransform: 'uppercase',
  },
  btnBase: {
    minHeight: 46,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm,
    borderRadius: RADII.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnCompact: {
    minHeight: 38,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 6,
  },
  btnFocusWeb: Platform.select({
    web: {
      outlineStyle: 'solid',
      outlineWidth: 2,
      outlineColor: TOKENS.ink,
      outlineOffset: 2,
      boxShadow: `0 0 0 4px ${TOKENS.focusHalo}`,
    },
    default: {},
  }) as ViewStyle,
  btnText: {
    fontSize: 14.5,
    lineHeight: 19,
    letterSpacing: 0.1,
    textAlign: 'center',
  },
  btnTextCompact: {
    fontSize: 13.5,
    lineHeight: 18,
  },
  gameCard: {
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    overflow: 'hidden',
    ...(SHADOWS.card as object),
  },
  xpTrack: {
    width: '100%',
    backgroundColor: TOKENS.surface,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.pill,
    overflow: 'hidden',
  },
  xpFill: {
    height: '100%',
    borderRadius: RADII.pill,
  },
  crestCore: {
    borderRadius: RADII.sm,
    backgroundColor: TOKENS.accentTint,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ rotate: '-2deg' }],
  },
});
