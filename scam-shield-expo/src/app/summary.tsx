import React, { useState } from 'react';
import { MotionPressable } from '@/components/MotionPressable';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';

import { ConfettiBurst } from '@/components/ConfettiBurst';
import { AnimatedXPBar, ArcadeButton, GameCard, PulseShieldEmblem } from '@/components/GameUI';
import { StarIcon } from '@/components/Icons';
import { loc } from '@/data/scenarios.schema';
import { getTrackScenarios, TRACKS } from '@/data/tracks';
import { useGame } from '@/engine/gameStore';
import { computeEffectiveMaxScore, computeLevelScore, computeTrackScore, getBadgeKey, LEVEL_NUMBERS } from '@/engine/scoring';
import { SoundFX } from '@/engine/sound';
import {
  RADII,
  SPACING,
  TOKENS,
  getBodyFont,
  getDisplayFont,
  useSafeWidth,
} from '@/theme/tokens';

const STAT_ACCENTS = [TOKENS.accentText, TOKENS.ink, TOKENS.success, TOKENS.ink];

/**
 * Anonymous in-session summary: total score, badge tier, decision timing,
 * clues inspected, patterns mastered on retry, and full 27-scenario breakdown.
 */
export default function FinalSummaryScreen() {
  const router = useRouter();
  const {
    lang,
    t,
    projectorMode,
    reducedMotion,
    scenarios,
    results,
    totalScore,
    resetSession,
  } = useGame();

  const width = useSafeWidth();
  const isWide = width >= 820;
  const maxWidth = projectorMode ? 1240 : 1040;

  const [expandedLevels, setExpandedLevels] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    for (const tr of TRACKS) {
      if (tr.id === 'basics') continue;
      const trackScns = getTrackScenarios(tr.id, scenarios);
      if (trackScns.some((s) => Boolean(results[s.id]))) init[tr.id] = true;
    }
    for (const lvl of LEVEL_NUMBERS) {
      const hasPlayed = scenarios.some((s) => s.level === lvl && Boolean(results[s.id]));
      if (hasPlayed) init[String(lvl)] = true;
    }
    return init;
  });

  const maxScore = computeEffectiveMaxScore(scenarios, results);
  const totalSkippedCount = scenarios.filter((s) => Boolean(results[s.id]?.skipped)).length;
  const allSessionSkipped = maxScore === 0 && totalSkippedCount > 0;
  const badgeKey = getBadgeKey(totalScore, maxScore);
  const badgeTitle = allSessionSkipped
    ? `${t.skippedLabel} (${totalSkippedCount})`
    : t.badgeTitles[badgeKey] +
      (totalSkippedCount > 0 ? ` (${totalSkippedCount} ${t.skippedLabel})` : '');

  const played = Object.values(results).filter((r) => !r.skipped);
  const avgSec = played.length
    ? Math.round(played.reduce((a, r) => a + r.timeMs, 0) / played.length / 1000)
    : 0;
  const inspectedTotal = played.reduce((a, r) => a + r.inspectedCount, 0);
  const flagsTotal = played.reduce((a, r) => a + r.totalFlags, 0);
  const masteredRetry = played.filter((r) => r.masteredOnRetry).length;

  return (
    <View style={{ flex: Platform.OS === 'web' ? undefined : 1, backgroundColor: 'transparent' }}>
      <ConfettiBurst visible={played.length > 0} reducedMotion={reducedMotion} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { maxWidth }]}
      >
        <GameCard
          bgColor={TOKENS.surface}
          reducedMotion={reducedMotion}
        >
          <View style={styles.cardBody}>
            <View style={styles.headerBlock}>
              <PulseShieldEmblem size={52} reducedMotion={reducedMotion} />
              <View style={styles.badgePill}>
                <Text style={[styles.badgePillText, { fontFamily: getBodyFont(lang, '700') }]}>
                  {badgeTitle}
                </Text>
              </View>
              <Text
                style={[
                  styles.heading,
                  {
                    fontFamily: getDisplayFont(lang, '700'),
                    letterSpacing: -0.8,
                    ...(Platform.OS === 'web' && lang === 'en'
                      ? { textTransform: 'lowercase' as const }
                      : {}),
                  },
                ]}
              >
                {t.finalTitle}
              </Text>
              <Text style={[styles.subText, { fontFamily: getBodyFont(lang, '400') }]}>
                {t.finalSubtitle}
              </Text>
              <View style={styles.xpMeterWrap}>
                <AnimatedXPBar
                  progress={maxScore > 0 ? totalScore / maxScore : 0}
                  color={TOKENS.accent}
                  height={8}
                  reducedMotion={reducedMotion}
                />
              </View>
            </View>

            <View style={styles.statsGrid}>
              {[
                {
                  val: `${totalScore} / ${maxScore}`,
                  subVal: totalSkippedCount > 0 ? `${totalSkippedCount} ${t.skippedLabel}` : undefined,
                  label: t.statScore,
                },
                { val: `${avgSec}s`, label: t.statAvgTime },
                { val: `${inspectedTotal} / ${flagsTotal}`, label: t.statClues },
                { val: `${masteredRetry}`, label: t.statRetries },
              ].map((st, idx) => (
                <View
                  key={st.label}
                  style={[
                    styles.statTile,
                    { width: isWide ? '23.8%' : '48.2%' },
                  ]}
                >
                  <Text
                    style={[
                      styles.statVal,
                      {
                        fontFamily: getDisplayFont(lang, '800'),
                        color: STAT_ACCENTS[idx % STAT_ACCENTS.length],
                      },
                    ]}
                  >
                    {st.val}
                  </Text>
                  {st.subVal ? (
                    <Text style={[styles.statSubVal, { fontFamily: getBodyFont(lang, '600') }]}>
                      {st.subVal}
                    </Text>
                  ) : null}
                  <Text style={[styles.statLabel, { fontFamily: getBodyFont(lang, '600') }]}>
                    {st.label}
                  </Text>
                </View>
              ))}
            </View>

            <Text
              style={[
                styles.sectionTitle,
                {
                  fontFamily: getDisplayFont(lang, '700'),
                  ...(Platform.OS === 'web' && lang === 'en'
                    ? { textTransform: 'lowercase' as const }
                    : {}),
                },
              ]}
            >
              {t.breakdownTitle}
            </Text>

            <View style={styles.breakdownList}>
              {TRACKS.filter((tr) => tr.id !== 'basics').map((tr) => {
                const trackScenarios = getTrackScenarios(tr.id, scenarios);
                if (trackScenarios.length === 0) return null;
                const trackScore = computeTrackScore(trackScenarios, results);
                const trackMax = computeEffectiveMaxScore(trackScenarios, results);
                const trackSkipped = trackScenarios.filter((s) => Boolean(results[s.id]?.skipped)).length;
                const keyStr = tr.id;
                const isOpen = Boolean(expandedLevels[keyStr]);

                return (
                  <View key={keyStr} style={styles.levelGroupCard}>
                    <MotionPressable
                      onPress={() => {
                        SoundFX.play('click');
                        setExpandedLevels((prev) => ({ ...prev, [keyStr]: !prev[keyStr] }));
                      }}
                      accessibilityRole="button"
                      accessibilityState={{ expanded: isOpen }}
                      style={styles.levelGroupHeader}
                    >
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.levelGroupTitle, { fontFamily: getBodyFont(lang, '700') }]}>
                          {t.tracks[tr.id].title}
                        </Text>
                      </View>
                      <Text style={[styles.levelGroupScore, { fontFamily: getBodyFont(lang, '800') }]}>
                        {trackMax === 0 && trackSkipped > 0
                          ? `${t.skippedLabel} (${trackSkipped})`
                          : `${trackScore} / ${trackMax}${trackSkipped > 0 ? `, ${trackSkipped} ${t.skippedLabel}` : ''}`}
                      </Text>
                      <Text style={[styles.levelGroupChevron, { fontFamily: getBodyFont(lang, '800') }]}>
                        {isOpen ? '−' : '+'}
                      </Text>
                    </MotionPressable>

                    {isOpen ? (
                      <View style={styles.levelGroupRows}>
                        {trackScenarios.map((s) => {
                          const r = results[s.id];
                          const isSkipped = Boolean(r?.skipped);
                          const sc = r ? r.finalScore : 0;
                          const starKind = sc === 2 ? 'full' : sc === 1 ? 'half' : 'empty';
                          const timeTxt = isSkipped ? t.skippedLabel : r ? `${Math.round(r.timeMs / 1000)}s` : '—';
                          return (
                            <View key={s.id} style={styles.rowItem}>
                              <View style={{ flex: 1 }}>
                                <Text style={[styles.rowTitle, { fontFamily: getBodyFont(lang, '700') }]}>
                                  {loc(s.learningObjective, lang)}
                                </Text>
                                <Text style={[styles.rowMeta, { fontFamily: getBodyFont(lang, '400') }]}>
                                  {isSkipped
                                    ? t.skippedLabel
                                    : `${timeTxt} • ${r ? `${r.inspectedCount}/${r.totalFlags}` : '0'} ${t.cluesWord}${r?.masteredOnRetry ? ` • ${t.masteredOnRetryTag}` : ''}`}
                                </Text>
                              </View>
                              {isSkipped ? (
                                <Text style={[styles.rowMeta, { color: TOKENS.muted, fontFamily: getBodyFont(lang, '700') }]}>
                                  {t.skippedLabel}
                                </Text>
                              ) : (
                                <StarIcon kind={starKind} size={20} />
                              )}
                            </View>
                          );
                        })}
                      </View>
                    ) : null}
                  </View>
                );
              })}

              {LEVEL_NUMBERS.map((lvl) => {
                const lvlScenarios = scenarios.filter((s) => s.level === lvl);
                if (lvlScenarios.length === 0) return null;
                const lvlScore = computeLevelScore(scenarios, lvl, results);
                const lvlMax = lvlScenarios.length * 2;
                const keyStr = String(lvl);
                const isOpen = Boolean(expandedLevels[keyStr]);

                return (
                  <View key={lvl} style={styles.levelGroupCard}>
                    <MotionPressable
                      onPress={() => {
                        SoundFX.play('click');
                        setExpandedLevels((prev) => ({ ...prev, [keyStr]: !prev[keyStr] }));
                      }}
                      accessibilityRole="button"
                      accessibilityState={{ expanded: isOpen }}
                      style={styles.levelGroupHeader}
                    >
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.levelGroupTitle, { fontFamily: getBodyFont(lang, '700') }]}>
                          {t.levelWord} {lvl}: {t.levels[lvl].title}
                        </Text>
                      </View>
                      <Text style={[styles.levelGroupScore, { fontFamily: getBodyFont(lang, '800') }]}>
                        {lvlScore} / {lvlMax}
                      </Text>
                      <Text style={[styles.levelGroupChevron, { fontFamily: getBodyFont(lang, '800') }]}>
                        {isOpen ? '−' : '+'}
                      </Text>
                    </MotionPressable>

                    {isOpen ? (
                      <View style={styles.levelGroupRows}>
                        {lvlScenarios.map((s) => {
                          const r = results[s.id];
                          const sc = r ? r.finalScore : 0;
                          const starKind = sc === 2 ? 'full' : sc === 1 ? 'half' : 'empty';
                          const timeTxt = r ? `${Math.round(r.timeMs / 1000)}s` : '—';
                          return (
                            <View key={s.id} style={styles.rowItem}>
                              <View style={{ flex: 1 }}>
                                <Text style={[styles.rowTitle, { fontFamily: getBodyFont(lang, '700') }]}>
                                  {loc(s.learningObjective, lang)}
                                </Text>
                                <Text style={[styles.rowMeta, { fontFamily: getBodyFont(lang, '400') }]}>
                                  {timeTxt} • {r ? `${r.inspectedCount}/${r.totalFlags}` : '0'}{' '}
                                  {t.cluesWord}
                                  {r?.masteredOnRetry ? ` • ${t.masteredOnRetryTag}` : ''}
                                </Text>
                              </View>
                              <StarIcon kind={starKind} size={20} />
                            </View>
                          );
                        })}
                      </View>
                    ) : null}
                  </View>
                );
              })}
            </View>

            <View style={styles.helplineBox}>
              <Text style={[styles.helplineTitle, { fontFamily: getBodyFont(lang, '800') }]}>
                {t.helplineSummaryTitle}
              </Text>
              <Text style={[styles.helplineBody, { fontFamily: getBodyFont(lang, '600') }]}>
                {t.helplineSummaryBody}
              </Text>
            </View>

            <View style={styles.actionsRow}>
              <ArcadeButton
                label={t.playAgainBtn}
                variant="primary"
                lang={lang}
                reducedMotion={reducedMotion}
                onPress={() => {
                  SoundFX.play('click');
                  resetSession();
                  router.replace('/');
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
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: Platform.OS === 'web' ? 0 : 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    width: '100%',
    alignSelf: 'center',
    padding: SPACING.lg,
    paddingBottom: 32,
  },
  cardBody: {
    padding: 28,
    gap: 18,
  },
  headerBlock: {
    alignItems: 'center',
    gap: 9,
  },
  badgePill: {
    backgroundColor: TOKENS.accent,
    borderColor: TOKENS.ink,
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 9,
    paddingVertical: 3,
    transform: [{ rotate: '-2deg' }],
  },
  badgePillText: {
    color: TOKENS.ink,
    fontSize: 10,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  heading: {
    fontSize: 34,
    lineHeight: 40,
    color: TOKENS.ink,
    textAlign: 'center',
  },
  subText: {
    fontSize: 14,
    lineHeight: 21,
    color: TOKENS.muted,
    textAlign: 'center',
  },
  xpMeterWrap: {
    width: '100%',
    maxWidth: 320,
    marginTop: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  statTile: {
    backgroundColor: TOKENS.surfaceSubtle,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.xs,
    padding: 14,
    alignItems: 'center',
    gap: 4,
  },
  statVal: {
    fontSize: 26,
    textAlign: 'center',
    letterSpacing: -0.7,
    ...(Platform.OS === 'web' ? { fontVariantNumeric: 'tabular-nums' as const } : {}),
  } as object,
  statSubVal: {
    fontSize: 11.5,
    color: TOKENS.muted,
    textAlign: 'center',
  },
  statLabel: {
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: TOKENS.muted,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.4,
    color: TOKENS.ink,
  },
  breakdownList: {
    gap: 8,
  },
  levelGroupCard: {
    backgroundColor: TOKENS.surfaceSubtle,
    borderWidth: 1,
    borderColor: TOKENS.rule,
    borderRadius: RADII.sm,
    overflow: 'hidden',
  },
  levelGroupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  levelGroupTitle: {
    fontSize: 13.5,
    color: TOKENS.ink,
  },
  levelGroupScore: {
    fontSize: 12.5,
    color: TOKENS.muted,
    ...(Platform.OS === 'web' ? { fontVariantNumeric: 'tabular-nums' as const } : {}),
  } as object,
  levelGroupChevron: {
    fontSize: 16,
    color: TOKENS.ink,
    minWidth: 16,
    textAlign: 'center',
  },
  levelGroupRows: {
    gap: 8,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    backgroundColor: TOKENS.surface,
    borderWidth: 1,
    borderColor: TOKENS.rule,
    borderRadius: RADII.xs,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  rowTitle: {
    fontSize: 13,
    color: TOKENS.ink,
  },
  rowMeta: {
    fontSize: 11.5,
    color: TOKENS.muted,
    marginTop: 2,
  },
  helplineBox: {
    backgroundColor: TOKENS.accentTint,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.sm,
    padding: 14,
    gap: 5,
  },
  helplineTitle: {
    fontSize: 14,
    color: TOKENS.warn,
  },
  helplineBody: {
    fontSize: 13.5,
    color: TOKENS.ink,
    lineHeight: 20,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
});
