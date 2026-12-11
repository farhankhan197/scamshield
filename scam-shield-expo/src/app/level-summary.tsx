import React, { useEffect } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { ConfettiBurst } from '@/components/ConfettiBurst';
import { AnimatedStar, AnimatedXPBar, ArcadeButton, GameCard } from '@/components/GameUI';
import { StarIcon } from '@/components/Icons';
import { interpolate, loc, type LevelNumber } from '@/data/scenarios.schema';
import { getTrackScenarios, TRACKS } from '@/data/tracks';
import { useGame } from '@/engine/gameStore';
import { computeEffectiveMaxScore, computeLevelScore, computeTrackScore, MAX_LEVEL } from '@/engine/scoring';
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
    activeTrackId,
    results,
    prepareLevelQueue,
    prepareTrackQueue,
  } = useGame();

  const scale = projectorMode ? 1.08 : 1;
  const levelScenarios = activeTrackId
    ? getTrackScenarios(activeTrackId, scenarios)
    : scenarios.filter((s) => s.level === currentLevel);
  const levelScore = activeTrackId
    ? computeTrackScore(levelScenarios, results)
    : computeLevelScore(scenarios, currentLevel, results);
  const maxLevelScore = Math.max(1, computeEffectiveMaxScore(levelScenarios, results));
  const rawMaxLevelScore = computeEffectiveMaxScore(levelScenarios, results);
  const skippedCount = levelScenarios.filter((s) => Boolean(results[s.id]?.skipped)).length;
  const allSkipped = levelScenarios.length > 0 && skippedCount === levelScenarios.length;
  const retriedCount = levelScenarios.filter((s) => results[s.id]?.retried).length;

  const trackIdx = activeTrackId ? TRACKS.findIndex((tr) => tr.id === activeTrackId) : -1;
  const nextTrack = trackIdx !== -1 && trackIdx + 1 < TRACKS.length ? TRACKS[trackIdx + 1] : null;

  useEffect(() => {
    SoundFX.play('levelUp');
  }, []);

  const handleNextLevel = () => {
    SoundFX.play('click');
    if (nextTrack) {
      if (nextTrack.id === 'basics') {
        prepareLevelQueue(1);
        router.replace('/play/1');
      } else {
        prepareTrackQueue(nextTrack.id);
        router.replace(`/play/${nextTrack.id}`);
      }
      return;
    }
    const nextLvl = (currentLevel + 1) as LevelNumber;
    prepareLevelQueue(nextLvl);
    const hasTimer = scenarios.some((s) => s.level === nextLvl && Boolean(s.timedSeconds));
    router.replace(hasTimer ? '/briefing' : `/play/${nextLvl}`);
  };

  return (
    <View style={{ flex: Platform.OS === 'web' ? undefined : 1, backgroundColor: 'transparent' }}>
      <ConfettiBurst visible={levelScore >= maxLevelScore * 0.65} reducedMotion={reducedMotion} />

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
                {
                  fontFamily: getDisplayFont(lang, '800'),
                  fontSize: 32 * scale,
                  letterSpacing: -0.7,
                  ...(Platform.OS === 'web' && lang === 'en'
                    ? { textTransform: 'lowercase' as const }
                    : {}),
                },
              ]}
            >
              {activeTrackId
                ? interpolate(t.trackSummaryTitle, { track: t.tracks[activeTrackId].title })
                : `${interpolate(t.levelSummaryTitle, { level: currentLevel })} (${t.levels[currentLevel].title})`}
            </Text>

            <Text style={[styles.subText, { fontFamily: getBodyFont(lang, '400') }]}>
              {allSkipped ? t.allSkippedTrackNote : t.levelSummaryEncourage}
            </Text>

            <View style={styles.scoreTile}>
              <Text style={[styles.scoreValue, { fontFamily: getDisplayFont(lang, '800') }]}>
                {allSkipped ? `${t.skippedLabel} (${skippedCount})` : `${levelScore} / ${rawMaxLevelScore}`}
              </Text>
              {!allSkipped && skippedCount > 0 ? (
                <Text style={[styles.scoreSubNote, { fontFamily: getBodyFont(lang, '600') }]}>
                  {`${skippedCount} ${t.skippedLabel}`}
                </Text>
              ) : null}
              <Text style={[styles.scoreLabel, { fontFamily: getBodyFont(lang, '700') }]}>
                {allSkipped ? t.skippedLabel : t.statScore}
              </Text>
              <AnimatedXPBar
                progress={allSkipped ? 0 : levelScore / maxLevelScore}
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
                const r = results[s.id];
                const isSkipped = Boolean(r?.skipped);
                const sc = r?.finalScore ?? 0;
                const kind = sc === 2 ? 'full' : sc === 1 ? 'half' : 'empty';
                return (
                  <View key={s.id} style={styles.rowItem}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.rowTitle, { fontFamily: getBodyFont(lang, '700') }]}>
                        {loc(s.learningObjective, lang)}
                      </Text>
                    </View>
                    {isSkipped ? (
                      <Text style={[styles.rowMeta, { color: TOKENS.muted, fontFamily: getBodyFont(lang, '700') }]}>
                        {t.skippedLabel}
                      </Text>
                    ) : (
                      <StarIcon kind={kind} size={24} />
                    )}
                  </View>
                );
              })}
            </View>

            <View style={styles.actionsRow}>
              {activeTrackId ? (
                nextTrack ? (
                  <ArcadeButton
                    label={t.tracks[nextTrack.id].title}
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
                )
              ) : currentLevel < MAX_LEVEL ? (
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
                label={activeTrackId ? t.nextTrackBtn : t.backBtn}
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
    flex: Platform.OS === 'web' ? 0 : 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: SPACING.s32,
  },
  card: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },
  cardBody: {
    padding: 28,
    gap: 18,
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  heading: {
    color: TOKENS.ink,
    textAlign: 'center',
    lineHeight: 38,
  },
  subText: {
    color: TOKENS.muted,
    fontSize: 14.5,
    lineHeight: 22,
    textAlign: 'center',
  },
  scoreTile: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 300,
    backgroundColor: TOKENS.surfaceSubtle,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.sm,
    paddingHorizontal: 20,
    paddingVertical: 16,
    alignItems: 'center',
    gap: 6,
  },
  scoreValue: {
    fontSize: 32,
    letterSpacing: -0.5,
    color: TOKENS.ink,
    textAlign: 'center',
  },
  scoreSubNote: {
    fontSize: 12.5,
    color: TOKENS.muted,
    textAlign: 'center',
  },
  scoreLabel: {
    fontSize: 10.5,
    letterSpacing: 1.3,
    textTransform: 'uppercase',
    color: TOKENS.muted,
  },
  retryNote: {
    fontSize: 12.5,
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
    backgroundColor: TOKENS.surface,
    borderWidth: 1,
    borderColor: TOKENS.rule,
    borderRadius: RADII.xs,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  rowTitle: {
    fontSize: 13.5,
    color: TOKENS.ink,
  },
  rowMeta: {
    fontSize: 11.5,
    color: TOKENS.muted,
    marginTop: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginTop: 6,
  },
});
