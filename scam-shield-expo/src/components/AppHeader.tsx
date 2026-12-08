import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { ShieldLogoIcon, SoundIcon } from '@/components/Icons';
import { useGame } from '@/engine/gameStore';
import {
  RADII,
  SPACING,
  TOKENS,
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
  const isCompact = width < 640;
  const hasProgress = Object.keys(results).length > 0;
  const maxWidth = projectorMode ? 1200 : 1040;

  return (
    <View style={styles.headerOuter}>
      <View style={[styles.headerInner, { maxWidth }]}>
        <View style={styles.brand}>
          <View accessible={false}>
            <ShieldLogoIcon size={26} />
          </View>
          <View style={styles.brandTextWrap}>
            <Text
              style={[
                styles.brandTitle,
                {
                  fontFamily: getDisplayFont(lang, '700'),
                  fontSize: projectorMode ? 21 : 18.5,
                },
              ]}
              numberOfLines={1}
            >
              {t.appTitle}
            </Text>
            <Text
              style={[
                styles.brandSub,
                {
                  fontFamily: getBodyFont(lang, '400'),
                  fontSize: projectorMode ? 12.5 : 11.5,
                },
              ]}
              numberOfLines={isCompact ? 2 : 1}
            >
              {t.division}
            </Text>
          </View>
        </View>

        <View style={styles.controls}>
          {hasProgress ? (
            <Text
              style={[styles.scoreText, { fontFamily: getBodyFont(lang, '600') }]}
            >
              {totalScore} / {scenarios.length * 2}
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
                <Pressable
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
                      active && styles.langOptActive,
                      !active && hovered && styles.hoverBg,
                      state.pressed && styles.pressedBg,
                    ];
                  }}
                >
                  <Text
                    style={[
                      styles.langOptText,
                      { fontFamily: getBodyFont(opt.code, '600') },
                      active && styles.langOptTextActive,
                    ]}
                  >
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Pressable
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
              size={17}
            />
          </Pressable>

          <Pressable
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
            <Text style={[styles.textLinkLabel, { fontFamily: getBodyFont(lang, '600') }]}>
              {t.facilitatorBtn}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerOuter: {
    backgroundColor: TOKENS.surface,
    borderBottomWidth: 1,
    borderBottomColor: TOKENS.rule,
    zIndex: 20,
  },
  headerInner: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    flexShrink: 1,
    minWidth: 0,
  },
  brandTextWrap: {
    flexShrink: 1,
  },
  brandTitle: {
    color: TOKENS.ink,
    lineHeight: 24,
  },
  brandSub: {
    color: TOKENS.muted,
    lineHeight: 16,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    maxWidth: '100%',
    flexShrink: 1,
    gap: SPACING.xs,
  },
  scoreText: {
    fontSize: 13.5,
    color: TOKENS.ink,
    paddingHorizontal: SPACING.sm,
    ...(Platform.OS === 'web' ? { fontVariantNumeric: 'tabular-nums' } : {}),
  } as object,
  langSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: TOKENS.surfaceSubtle,
    borderRadius: RADII.sm,
    padding: 2,
    gap: 2,
  },
  langOpt: {
    minHeight: 32,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADII.xs,
    justifyContent: 'center',
    alignItems: 'center',
  },
  langOptActive: {
    backgroundColor: TOKENS.heroBg,
  },
  langOptText: {
    fontSize: 12.5,
    lineHeight: 18,
    color: TOKENS.muted,
  },
  langOptTextActive: {
    color: TOKENS.white,
  },
  iconUtilBtn: {
    width: 36,
    height: 36,
    borderRadius: RADII.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textLinkBtn: {
    minHeight: 36,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: RADII.sm,
    justifyContent: 'center',
    flexShrink: 1,
  },
  textLinkLabel: {
    fontSize: 13.5,
    color: TOKENS.muted,
  },
  hoverBg: {
    backgroundColor: TOKENS.surfaceSubtle,
  },
  pressedBg: {
    backgroundColor: TOKENS.surfaceHover,
  },
});
