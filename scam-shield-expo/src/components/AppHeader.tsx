import React from 'react';
import { MotionPressable } from '@/components/MotionPressable';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut, ReduceMotion } from 'react-native-reanimated';

import { ShieldLogoIcon, SoundIcon } from '@/components/Icons';
import { MiniLabel } from '@/components/GameUI';
import { useGame } from '@/engine/gameStore';
import {
  MONO_FONT,
  RADII,
  SPACING,
  TOKENS,
  TRACKING,
  getBodyFont,
  getDisplayFont,
  useSafeWidth,
} from '@/theme/tokens';

const LANG_OPTIONS: { code: 'en' | 'hi' | 'ta'; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'ta', label: 'தமிழ்' },
];

export function AppHeader() {
  const {
    lang,
    reducedMotion,
    t,
    muted,
    projectorMode,
    results,
    scenarios,
    totalScore,
    setLang,
    toggleMuted,
    openModal,
  } = useGame();
  const width = useSafeWidth();
  const isCompact = width < 720;
  const showDivision = width >= 980;
  const hasProgress = Object.keys(results).length > 0;
  const maxWidth = projectorMode ? 1320 : 1120;

  return (
    <View
      style={[
        styles.headerOuter,
        Platform.OS === 'web' &&
          ({
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            backgroundColor: 'rgba(250, 248, 244, 0.86)',
          } as object),
      ]}
    >
      <View style={[styles.headerInner, { maxWidth }]}>
        <View style={styles.brand}>
          <View style={styles.brandMark} accessible={false}>
            <ShieldLogoIcon size={17} />
          </View>
          <View style={styles.brandTextWrap}>
            <Text
              style={[
                styles.brandTitle,
                {
                  fontFamily: getDisplayFont(lang, '700'),
                  fontSize: projectorMode ? 20 : 18,
                },
                lang !== 'en' && { letterSpacing: 0, textTransform: 'none' },
              ]}
              numberOfLines={1}
            >
              {t.appTitle}
            </Text>
            {showDivision ? (
              <MiniLabel lang="en" style={styles.brandSub} numberOfLines={1}>
                {t.division}
              </MiniLabel>
            ) : null}
          </View>
        </View>

        <View style={styles.controls}>
          {hasProgress ? (
            <Text
              style={[styles.scoreText, { fontFamily: MONO_FONT }]}
              accessibilityLabel={`${totalScore} / ${scenarios.length * 2}`}
            >
              {String(totalScore).padStart(2, '0')} / {String(scenarios.length * 2).padStart(2, '0')}
            </Text>
          ) : null}

          <View
            style={styles.langSwitch}
            accessibilityRole="radiogroup"
            accessibilityLabel="Language selection"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = opt.code === lang;
              return (
                <MotionPressable
                  key={opt.code}
                  onPress={() => setLang(opt.code)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  accessibilityLabel={`Switch language to ${opt.label}`}
                  style={(state) => {
                    const hovered =
                      'hovered' in state ? Boolean((state as { hovered?: boolean }).hovered) : false;
                    return [
                      styles.langOpt,
                      !active && hovered && styles.langOptHover,
                      state.pressed && !active && styles.langOptPressed,
                    ];
                  }}
                >
                  {active ? (
                    <Animated.View
                      entering={FadeIn.duration(130).reduceMotion(
                        reducedMotion ? ReduceMotion.Always : ReduceMotion.System
                      )}
                      exiting={FadeOut.duration(90).reduceMotion(
                        reducedMotion ? ReduceMotion.Always : ReduceMotion.System
                      )}
                      style={styles.langOptIndicator}
                    />
                  ) : null}
                  <Text
                    style={[
                      styles.langOptText,
                      { fontFamily: getBodyFont(opt.code, '600') },
                      active && styles.langOptTextActive,
                    ]}
                  >
                    {opt.label}
                  </Text>
                </MotionPressable>
              );
            })}
          </View>

          <MotionPressable
            onPress={toggleMuted}
            accessibilityRole="button"
            accessibilityState={{ selected: muted }}
            accessibilityLabel={muted ? t.soundOff : t.soundOn}
            style={(state) => {
              const hovered =
                'hovered' in state ? Boolean((state as { hovered?: boolean }).hovered) : false;
              return [
                styles.iconUtilBtn,
                hovered && styles.hoverBg,
                state.pressed && styles.pressedBg,
              ];
            }}
          >
            <SoundIcon
              muted={muted}
              color={muted ? TOKENS.muted : TOKENS.ink}
              size={16}
            />
          </MotionPressable>

          {!isCompact ? (
            <MotionPressable
              onPress={() => openModal('facilitator')}
              accessibilityRole="button"
              accessibilityLabel={`${t.facilitatorBtn} (Ctrl+Shift+F)`}
              style={(state) => {
                const hovered =
                  'hovered' in state ? Boolean((state as { hovered?: boolean }).hovered) : false;
                return [
                  styles.textLinkBtn,
                  hovered && styles.hoverBg,
                  state.pressed && styles.pressedBg,
                ];
              }}
            >
              <Text
                style={[
                  styles.textLinkLabel,
                  { fontFamily: getBodyFont(lang, '500') },
                  lang !== 'en' && { textTransform: 'none' },
                ]}
              >
                {t.facilitatorBtn}
              </Text>
            </MotionPressable>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerOuter: {
    backgroundColor: TOKENS.bg,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(18, 17, 16, 0.18)',
    zIndex: 20,
  },
  headerInner: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexShrink: 1,
    minWidth: 0,
  },
  brandMark: {
    width: 32,
    height: 32,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    backgroundColor: TOKENS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTextWrap: {
    flexShrink: 1,
    minWidth: 0,
  },
  brandTitle: {
    color: TOKENS.ink,
    lineHeight: 22,
    letterSpacing: TRACKING.title,
    ...(Platform.OS === 'web' ? { textTransform: 'lowercase' as const } : {}),
  },
  brandSub: {
    fontSize: 9.5,
    lineHeight: 13,
    letterSpacing: 1.3,
    marginTop: 1,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 0,
    gap: 4,
  },
  scoreText: {
    fontSize: 12,
    color: TOKENS.muted,
    paddingHorizontal: 10,
    letterSpacing: 0.4,
    ...(Platform.OS === 'web' ? { fontVariantNumeric: 'tabular-nums' as const } : {}),
  } as object,
  langSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: TOKENS.surface,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    padding: 1,
    gap: 1,
  },
  langOpt: {
    position: 'relative',
    minHeight: 30,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  langOptIndicator: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: 4,
    backgroundColor: TOKENS.ink,
  },
  langOptHover: {
    backgroundColor: TOKENS.surfaceSubtle,
  },
  langOptPressed: {
    backgroundColor: TOKENS.surfaceHover,
  },
  langOptText: {
    zIndex: 1,
    fontSize: 11.5,
    lineHeight: 16,
    color: TOKENS.muted,
  },
  langOptTextActive: {
    color: TOKENS.heroInk,
  },
  iconUtilBtn: {
    width: 34,
    height: 34,
    borderRadius: RADII.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textLinkBtn: {
    minHeight: 34,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: RADII.sm,
    justifyContent: 'center',
  },
  textLinkLabel: {
    fontSize: 12.5,
    color: TOKENS.muted,
    ...(Platform.OS === 'web' ? { textTransform: 'lowercase' as const } : {}),
  },
  hoverBg: {
    backgroundColor: TOKENS.surfaceSubtle,
  },
  pressedBg: {
    backgroundColor: TOKENS.surfaceHover,
  },
});
