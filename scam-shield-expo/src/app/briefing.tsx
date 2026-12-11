import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { ArcadeButton, GameCard, MiniLabel } from '@/components/GameUI';
import { ClockIcon, WarnIcon } from '@/components/Icons';
import { interpolate } from '@/data/scenarios.schema';
import { useGame } from '@/engine/gameStore';
import { SoundFX } from '@/engine/sound';
import {
  RADII,
  SPACING,
  TOKENS,
  getBodyFont,
  getDisplayFont,
} from '@/theme/tokens';

/**
 * Safety & Stress Briefing shown before timed levels (Levels 3, 5, and 9).
 */
export default function BriefingScreen() {
  const router = useRouter();
  const { lang, t, currentLevel, projectorMode, reducedMotion } = useGame();
  const scale = projectorMode ? 1.08 : 1;

  const titleText =
    currentLevel === 3
      ? t.preLevel3Title
      : interpolate(t.preTimedTitle, {
          level: currentLevel,
          title: t.levels[currentLevel].title,
        });
  const bodyText = currentLevel === 3 ? t.preLevel3Desc : t.preTimedDesc;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
    >
      <GameCard bgColor={TOKENS.surface} reducedMotion={reducedMotion} style={styles.card}>
        <View style={styles.cardBody}>
          <View style={styles.metaRow}>
            <ClockIcon color={TOKENS.accentText} size={14} />
            <MiniLabel color={TOKENS.muted}>
              {t.levelWord} {currentLevel} · {t.scenariosCount}
            </MiniLabel>
          </View>

          <Text
            style={[
              styles.heading,
              {
                fontFamily: getDisplayFont(lang, '700'),
                fontSize: 30 * scale,
                letterSpacing: -0.6,
                ...(Platform.OS === 'web' && lang === 'en'
                  ? { textTransform: 'lowercase' as const }
                  : {}),
              },
            ]}
          >
            {titleText}
          </Text>

          <View style={styles.warnBox}>
            <View style={{ marginTop: 2 }}>
              <WarnIcon color={TOKENS.warn} size={18} />
            </View>
            <Text
              style={[
                styles.warnText,
                { fontFamily: getBodyFont(lang, '600'), fontSize: 14.5 * scale },
              ]}
            >
              {t.preLevel3Safety}
            </Text>
          </View>

          <Text
            style={[
              styles.descText,
              { fontFamily: getBodyFont(lang, '400'), fontSize: 16 * scale },
            ]}
          >
            {bodyText}
          </Text>

          <View style={styles.actionsRow}>
            <ArcadeButton
              label={t.beginLevelBtn}
              variant="primary"
              lang={lang}
              reducedMotion={reducedMotion}
              onPress={() => {
                SoundFX.play('click');
                router.replace(`/play/${currentLevel}`);
              }}
            />

            <ArcadeButton
              label={t.backBtn}
              variant="secondary"
              lang={lang}
              reducedMotion={reducedMotion}
              onPress={() => {
                SoundFX.play('click');
                router.replace('/');
              }}
            />
          </View>
        </View>
      </GameCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: Platform.OS === 'web' ? 0 : 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  card: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
  },
  cardBody: {
    padding: SPACING.xxl,
    gap: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  heading: {
    color: TOKENS.ink,
    lineHeight: 36,
  },
  warnBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: TOKENS.warnBg,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.sm,
    padding: 14,
  },
  warnText: {
    flex: 1,
    color: TOKENS.warn,
    lineHeight: 21,
  },
  descText: {
    color: TOKENS.muted,
    lineHeight: 25,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 6,
  },
});
