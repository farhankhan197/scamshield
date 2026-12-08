import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { ConfettiBurst } from '@/components/ConfettiBurst';
import { AnimatedStar, AnimatedXPBar, ArcadeButton, GameCard } from '@/components/GameUI';
import { StarIcon } from '@/components/Icons';
import { interpolate, loc, type LevelNumber } from '@/data/scenarios.schema';
import { useGame } from '@/engine/gameStore';
import { computeLevelScore, MAX_LEVEL } from '@/engine/scoring';
import { SoundFX } from '@/engine/sound';
import {
  RADII,
  SPACING,
  TOKENS,
  getBodyFont,
  getDisplayFont,
} from '@/theme/tokens';

/**
 * End-of-level mission debrief showing staggered stars, level XP,
 * revisited retry count, and next level action.
 */
export default function LevelSummaryScreen() {
  const router = useRouter();
  const {
    lang,
    t,
    projectorMode,
    reducedMotion,
    scenarios,
    currentLevel,
    results,
    prepareLevelQueue,
  } = useGame();

  const scale = projectorMode ? 1.08 : 1;
  const levelScenarios = scenarios.filter((s) => s.level === currentLevel);
  const levelScore = computeLevelScore(scenarios, currentLevel, results);
  const maxLevelScore = Math.max(1, levelScenarios.length * 2);
  const retriedCount = levelScenarios.filter((s) => results[s.id]?.retried).length;

  useEffect(() => {
    SoundFX.play('levelUp');
  }, []);

  const handleNextLevel = () => {
    SoundFX.play('click');
    const nextLvl = (currentLevel + 1) as LevelNumber;
    prepareLevelQueue(nextLvl);
    const hasTimer = scenarios.some((s) => s.level === nextLvl && Boolean(s.timedSeconds));
    router.replace(hasTimer ? '/briefing' : `/play/${nextLvl}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
      <ConfettiBurst visible={levelScore >= 4} reducedMotion={reducedMotion} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        <GameCard
          bgColor={TOKENS.surface}
          reducedMotion={reducedMotion}
          style={styles.card}
        >
          <View style={styles.cardBody}>
            <View style={styles.starsRow}>
              {levelScenarios.map((s, idx) => {
                const sc = results[s.id]?.finalScore ?? 0;
                const kind = sc === 2 ? 'full' : sc === 1 ? 'half' : 'empty';
                return (
                  <AnimatedStar
                    key={s.id}
                    kind={kind}
                    size={36}
                    delayMs={idx * 130}
                    reducedMotion={reducedMotion}
                  />
                );
              })}
            </View>

            <Text
              style={[
                styles.heading,
                { fontFamily: getDisplayFont(lang, '800'), fontSize: 25 * scale },
              ]}
            >
              {interpolate(t.levelSummaryTitle, { level: currentLevel })} ({t.levels[currentLevel].title})
            </Text>

            <Text style={[styles.subText, { fontFamily: getBodyFont(lang, '400') }]}>
              {t.levelSummaryEncourage}
            </Text>

            <View style={styles.scoreTile}>
              <Text style={[styles.scoreValue, { fontFamily: getDisplayFont(lang, '800') }]}>
                {levelScore} / {levelScenarios.length * 2}
              </Text>
              <Text style={[styles.scoreLabel, { fontFamily: getBodyFont(lang, '700') }]}>
                {t.statScore}
              </Text>
              <AnimatedXPBar
                progress={levelScore / maxLevelScore}
                color={TOKENS.accent}
                height={6}
                reducedMotion={reducedMotion}
              />
            </View>

            {retriedCount > 0 ? (
              <Text style={[styles.retryNote, { fontFamily: getBodyFont(lang, '600') }]}>
                {interpolate(t.revisitedPatternNote, { count: retriedCount })}
              </Text>
            ) : null}

            <View style={styles.listWrap}>
              {levelScenarios.map((s) => {
                const sc = results[s.id]?.finalScore ?? 0;
                const kind = sc === 2 ? 'full' : sc === 1 ? 'half' : 'empty';
                return (
                  <View key={s.id} style={styles.rowItem}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.rowTitle, { fontFamily: getBodyFont(lang, '700') }]}>
                        {loc(s.learningObjective, lang)}
                      </Text>
                      <Text style={[styles.rowMeta, { fontFamily: getBodyFont(lang, '400') }]}>
                        {interpolate(t.moduleLabel, { mod: s.courseModule })}
                      </Text>
                    </View>
                    <StarIcon kind={kind} size={24} />
                  </View>
                );
              })}
            </View>

            <View style={styles.actionsRow}>
              {currentLevel < MAX_LEVEL ? (
                <ArcadeButton
                  label={interpolate(t.nextLevelBtn, { next: currentLevel + 1 })}
                  variant="primary"
                  lang={lang}
                  reducedMotion={reducedMotion}
                  onPress={handleNextLevel}
                />
              ) : (
                <ArcadeButton
                  label={t.finishSessionBtn}
                  variant="primary"
                  lang={lang}
                  reducedMotion={reducedMotion}
                  onPress={() => {
                    SoundFX.play('pass');
                    router.replace('/summary');
                  }}
                />
              )}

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
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  card: {
    width: '100%',
    maxWidth: 740,
    alignSelf: 'center',
  },
  cardBody: {
    padding: SPACING.xxl,
    gap: 15,
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  heading: {
    color: TOKENS.ink,
    textAlign: 'center',
  },
  subText: {
    color: TOKENS.muted,
    fontSize: 14.5,
    textAlign: 'center',
  },
  scoreTile: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 280,
    backgroundColor: TOKENS.surfaceSubtle,
    borderWidth: 1,
    borderColor: TOKENS.rule,
    borderRadius: RADII.sm,
    paddingHorizontal: 20,
    paddingVertical: 14,
    alignItems: 'center',
    gap: 6,
  },
  scoreValue: {
    fontSize: 28,
    color: TOKENS.ink,
  },
  scoreLabel: {
    fontSize: 13,
    color: TOKENS.muted,
  },
  retryNote: {
    fontSize: 13.5,
    color: TOKENS.muted,
    textAlign: 'center',
  },
  listWrap: {
    gap: 8,
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    backgroundColor: TOKENS.surfaceSubtle,
    borderRadius: RADII.sm,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  rowTitle: {
    fontSize: 13.5,
    color: TOKENS.ink,
  },
  rowMeta: {
    fontSize: 12,
    color: TOKENS.muted,
    marginTop: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
    marginTop: 6,
  },
});
