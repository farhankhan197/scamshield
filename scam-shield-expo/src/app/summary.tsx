import React, { useState } from 'react';
import {
  Pressable,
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
import { useGame } from '@/engine/gameStore';
import { computeLevelScore, getBadgeKey, LEVEL_NUMBERS } from '@/engine/scoring';
import { SoundFX } from '@/engine/sound';
import {
  RADII,
  SHADOWS,
  SPACING,
  TOKENS,
  getBodyFont,
  getDisplayFont,
  useSafeWidth,
} from '@/theme/tokens';

const STAT_ACCENTS = [TOKENS.ink, TOKENS.ink, TOKENS.success, TOKENS.ink];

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

  const [expandedLevels, setExpandedLevels] = useState<Record<number, boolean>>(() => {
    const init: Record<number, boolean> = {};
    for (const lvl of LEVEL_NUMBERS) {
      const hasPlayed = scenarios.some((s) => s.level === lvl && Boolean(results[s.id]));
      if (hasPlayed) init[lvl] = true;
    }
    return init;
  });

  const maxScore = scenarios.length * 2;
  const badgeKey = getBadgeKey(totalScore, maxScore);
  const badgeTitle = t.badgeTitles[badgeKey];

  const played = Object.values(results);
  const avgSec = played.length
    ? Math.round(played.reduce((a, r) => a + r.timeMs, 0) / played.length / 1000)
    : 0;
  const inspectedTotal = played.reduce((a, r) => a + r.inspectedCount, 0);
  const flagsTotal = played.reduce((a, r) => a + r.totalFlags, 0);
  const masteredRetry = played.filter((r) => r.masteredOnRetry).length;

  return (
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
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
              <Text style={[styles.heading, { fontFamily: getDisplayFont(lang, '700') }]}>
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
                { val: `${totalScore} / ${maxScore}`, label: t.statScore },
                { val: `${avgSec}s`, label: t.statAvgTime },
                { val: `${inspectedTotal} / ${flagsTotal}`, label: t.statClues },
                { val: `${masteredRetry}`, label: t.statRetries },
              ].map((st, idx) => (
                <View
                  key={st.label}
                  style={[
                    styles.statTile,
                    {
                      width: isWide ? '23.8%' : '48.2%',
                      borderTopColor: STAT_ACCENTS[idx % STAT_ACCENTS.length],
                    },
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
                  <Text style={[styles.statLabel, { fontFamily: getBodyFont(lang, '700') }]}>
                    {st.label}
                  </Text>
                </View>
              ))}
            </View>

            <Text style={[styles.sectionTitle, { fontFamily: getDisplayFont(lang, '700') }]}>
              {t.breakdownTitle}
            </Text>

            <View style={styles.breakdownList}>
              {LEVEL_NUMBERS.map((lvl) => {
                const lvlScenarios = scenarios.filter((s) => s.level === lvl);
                if (lvlScenarios.length === 0) return null;
                const lvlScore = computeLevelScore(scenarios, lvl, results);
                const lvlMax = lvlScenarios.length * 2;
                const isOpen = Boolean(expandedLevels[lvl]);

                return (
                  <View key={lvl} style={styles.levelGroupCard}>
                    <Pressable
                      onPress={() => {
                        SoundFX.play('click');
                        setExpandedLevels((prev) => ({ ...prev, [lvl]: !prev[lvl] }));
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
                    </Pressable>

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
                                  {s.courseModule}: {loc(s.learningObjective, lang)}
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
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    width: '100%',
    alignSelf: 'center',
    padding: SPACING.lg,
    paddingBottom: 32,
  },
  cardBody: {
    padding: SPACING.xxl,
    gap: 16,
  },
  headerBlock: {
    alignItems: 'center',
    gap: 8,
  },
  badgePill: {
    backgroundColor: TOKENS.accentTint,
    borderColor: TOKENS.ruleStrong,
    borderWidth: 1,
    borderRadius: RADII.sm,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  badgePillText: {
    color: TOKENS.ink,
    fontSize: 14,
  },
  heading: {
    fontSize: 26,
    color: TOKENS.ink,
    textAlign: 'center',
  },
  subText: {
    fontSize: 14.5,
    color: TOKENS.muted,
    textAlign: 'center',
  },
  xpMeterWrap: {
    width: '100%',
    maxWidth: 320,
    marginTop: 6,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  statTile: {
    backgroundColor: TOKENS.surfaceSubtle,
    borderWidth: 1,
    borderColor: TOKENS.rule,
    borderRadius: RADII.sm,
    padding: 13,
    alignItems: 'center',
    gap: 3,
    ...(SHADOWS.sm as object),
  },
  statVal: {
    fontSize: 23,
  },
  statLabel: {
    fontSize: 12.5,
    color: TOKENS.muted,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 19,
    color: TOKENS.ink,
  },
  breakdownList: {
    gap: 10,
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
    paddingVertical: 11,
  },
  levelGroupTitle: {
    fontSize: 14.5,
    color: TOKENS.ink,
  },
  levelGroupScore: {
    fontSize: 13.5,
    color: TOKENS.muted,
  },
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
    paddingVertical: 9,
  },
  rowTitle: {
    fontSize: 13.5,
    color: TOKENS.ink,
  },
  rowMeta: {
    fontSize: 12.5,
    color: TOKENS.muted,
    marginTop: 2,
  },
  helplineBox: {
    backgroundColor: TOKENS.accentTint,
    borderWidth: 1,
    borderColor: TOKENS.warnBorder,
    borderRadius: RADII.sm,
    padding: 14,
    gap: 4,
  },
  helplineTitle: {
    fontSize: 14.5,
    color: TOKENS.warn,
  },
  helplineBody: {
    fontSize: 14,
    color: TOKENS.ink,
    lineHeight: 21,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
});
