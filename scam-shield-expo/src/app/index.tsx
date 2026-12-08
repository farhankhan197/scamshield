import React from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';

import { FakeScreenRenderer } from '@/components/FakeScreenRenderer';
import { AnimatedXPBar, ArcadeButton } from '@/components/GameUI';
import { ClockIcon, LockIcon, StarIcon } from '@/components/Icons';
import { SCENARIOS } from '@/data/scenarios';
import type { LevelNumber } from '@/data/scenarios.schema';
import { useGame } from '@/engine/gameStore';
import { getBadgeKey, LEVEL_NUMBERS } from '@/engine/scoring';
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

const EMPTY_FLAG_IDS: string[] = [];
const EMPTY_FLAG_SET = new Set<string>();
const EMPTY_FLAG_NUMS: Record<string, number> = {};

export default function WelcomeScreen() {
  const router = useRouter();
  const {
    lang,
    t,
    device,
    projectorMode,
    reducedMotion,
    scenarios,
    unlockedLevel,
    completedLevels,
    results,
    totalScore,
    prepareLevelQueue,
  } = useGame();
  const width = useSafeWidth();

  const isWide = width >= 860;
  const isTwoCol = width >= 680;
  const maxWidth = projectorMode ? 1200 : 1040;
  const scale = projectorMode ? 1.08 : 1;

  const activeScenarios = scenarios.length > 0 ? scenarios : SCENARIOS;
  const completedCount = Object.keys(results).length;
  const hasProgress = completedCount > 0;
  const maxScore = Math.max(1, activeScenarios.length * 2);
  const rankKey = getBadgeKey(totalScore, maxScore);

  const spotlightLevel: LevelNumber =
    LEVEL_NUMBERS.find((lvl) => lvl <= unlockedLevel && !completedLevels[lvl]) ??
    unlockedLevel;

  // Show the realistic courier SMS (or first scenario of active set) right in the hero
  const heroArtifactScenario =
    activeScenarios.find((s) => s.id === 'scn_2_courier_sms') ?? activeScenarios[0];
  const heroArtifactStep = heroArtifactScenario
    ? heroArtifactScenario.steps[heroArtifactScenario.startStep]
    : null;

  const handleStartLevel = (lvl: LevelNumber) => {
    SoundFX.play('click');
    prepareLevelQueue(lvl);
    const hasTimer = activeScenarios.some(
      (s) => s.level === lvl && Boolean(s.timedSeconds)
    );
    router.push(hasTimer ? '/briefing' : `/play/${lvl}`);
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollOuter}
    >
      {/* Deep Ink-Blue Hero Stage: Real-world SMS artifact + plain human hook */}
      <View style={styles.heroBand}>
        <View
          style={[
            styles.heroInner,
            { maxWidth, flexDirection: isWide ? 'row' : 'column' },
          ]}
        >
          <View style={styles.heroCopyCol}>
            <Text
              style={[
                styles.heroTitle,
                {
                  fontFamily: getDisplayFont(lang, '700'),
                  fontSize: (isWide ? 34 : 26) * scale,
                  lineHeight: (isWide ? 44 : 34) * scale,
                },
              ]}
            >
              {t.heroTitle}
            </Text>

            <Text
              style={[
                styles.heroLead,
                {
                  fontFamily: getBodyFont(lang, '400'),
                  fontSize: 16 * scale,
                  lineHeight: 25 * scale,
                },
              ]}
            >
              {t.heroLead}
            </Text>

            <View style={styles.heroActionsRow}>
              <ArcadeButton
                label={
                  completedLevels[spotlightLevel]
                    ? `${t.replayLevelBtn} ${t.levelWord} ${spotlightLevel}`
                    : `${t.startLevelBtn}`
                }
                variant="primary"
                lang={lang}
                reducedMotion={reducedMotion}
                onPress={() => handleStartLevel(spotlightLevel)}
              />

              {hasProgress ? (
                <Pressable
                  onPress={() => {
                    SoundFX.play('click');
                    router.push('/summary');
                  }}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.heroLinkBtn,
                    pressed && { opacity: 0.78 },
                  ]}
                >
                  <Text
                    style={[
                      styles.heroLinkText,
                      { fontFamily: getBodyFont(lang, '600') },
                    ]}
                  >
                    {t.viewSummaryBtn}
                  </Text>
                </Pressable>
              ) : null}
            </View>

            {/* Progress only renders once the learner has answered at least 1 scenario */}
            {hasProgress ? (
              <View style={styles.progressQuietRow}>
                <View style={styles.progressMetaRow}>
                  <Text
                    style={[
                      styles.progressBadgeText,
                      { fontFamily: getBodyFont(lang, '600') },
                    ]}
                  >
                    {t.badgeTitles[rankKey]}
                  </Text>
                  <Text
                    style={[
                      styles.progressCountText,
                      { fontFamily: getBodyFont(lang, '600') },
                    ]}
                  >
                    {totalScore} / {maxScore}
                  </Text>
                </View>
                <AnimatedXPBar
                  progress={totalScore / maxScore}
                  color={TOKENS.accent}
                  height={6}
                  reducedMotion={reducedMotion}
                />
              </View>
            ) : null}
          </View>

          {/* Real-world scam artifact preview inside a compact dark phone frame */}
          {heroArtifactScenario && heroArtifactStep ? (
            <View
              style={styles.artifactPhoneShell}
              accessible={false}
              pointerEvents="none"
            >
              <View style={styles.artifactScreen}>
                <View style={styles.artifactStatusBar}>
                  <Text style={styles.artifactStatusText}>10:24</Text>
                  <Text style={styles.artifactStatusText}>5G</Text>
                </View>
                <FakeScreenRenderer
                  scenario={heroArtifactScenario}
                  step={heroArtifactStep}
                  useVariant={false}
                  lang={lang}
                  device={device === 'laptop' ? 'android' : device}
                  isFrozen
                  reducedMotion
                  inspectedFlagIds={EMPTY_FLAG_IDS}
                  activeSpotlightRegionKeys={EMPTY_FLAG_SET}
                  flagNumberByRegion={EMPTY_FLAG_NUMS}
                />
              </View>
            </View>
          ) : null}
        </View>
      </View>

      {/* Pick a situation (calm paper ground, varied card weight, zero empty meters) */}
      <View style={[styles.catalogSection, { maxWidth }]}>
        <Text
          style={[
            styles.sectionHeading,
            {
              fontFamily: getDisplayFont(lang, '700'),
              fontSize: (isWide ? 24 : 21) * scale,
              lineHeight: (isWide ? 32 : 28) * scale,
            },
          ]}
        >
          {t.levelMapTitle}
        </Text>

        <View style={styles.levelGrid}>
          {LEVEL_NUMBERS.map((lvl) => {
            const unlocked = lvl <= unlockedLevel;
            const completed = completedLevels[lvl];
            const levelScns = activeScenarios.filter((s) => s.level === lvl);
            const hasTimer = levelScns.some((s) => Boolean(s.timedSeconds));
            const hasPlayedInLevel = levelScns.some((s) => Boolean(results[s.id]));
            const cardWidth = isTwoCol ? '48.8%' : '100%';

            return (
              <View
                key={lvl}
                style={[
                  styles.levelCard,
                  { width: cardWidth },
                  unlocked ? styles.levelCardUnlocked : styles.levelCardLocked,
                ]}
              >
                <View style={styles.levelTopRow}>
                  <Text
                    style={[
                      styles.levelMetaText,
                      { fontFamily: getBodyFont(lang, '600') },
                    ]}
                  >
                    {t.scenariosCount}
                  </Text>

                  <View style={styles.levelIconsRow}>
                    {hasTimer ? <ClockIcon color={TOKENS.warn} size={14} /> : null}
                    {hasPlayedInLevel ? (
                      <View style={styles.miniStarsRow}>
                        {levelScns.map((s) => {
                          const r = results[s.id];
                          const kind = !r
                            ? 'empty'
                            : r.finalScore === 2
                            ? 'full'
                            : r.finalScore === 1
                            ? 'half'
                            : 'empty';
                          return <StarIcon key={s.id} kind={kind} size={15} />;
                        })}
                      </View>
                    ) : null}
                  </View>
                </View>

                <View style={styles.levelBodyCopy}>
                  <Text
                    style={[
                      styles.levelTitle,
                      !unlocked && styles.levelTitleLocked,
                      {
                        fontFamily: getDisplayFont(lang, '700'),
                        fontSize: 18.5 * scale,
                        lineHeight: 25 * scale,
                      },
                    ]}
                  >
                    {t.levels[lvl].title}
                  </Text>
                  <Text
                    style={[
                      styles.levelDesc,
                      {
                        fontFamily: getBodyFont(lang, '400'),
                        fontSize: 14.5 * scale,
                        lineHeight: 21.5 * scale,
                      },
                    ]}
                  >
                    {t.levels[lvl].desc}
                  </Text>
                </View>

                <View style={styles.levelFooterRow}>
                  {unlocked ? (
                    <>
                      <Text
                        style={[
                          styles.statusDoneText,
                          !completed && styles.statusHidden,
                          { fontFamily: getBodyFont(lang, '600') },
                        ]}
                      >
                        {completed ? t.levelCompleted : ''}
                      </Text>
                      <ArcadeButton
                        label={completed ? t.replayLevelBtn : t.startLevelBtn}
                        variant={lvl === spotlightLevel && !completed ? 'primary' : 'secondary'}
                        compact
                        lang={lang}
                        reducedMotion={reducedMotion}
                        onPress={() => handleStartLevel(lvl)}
                      />
                    </>
                  ) : (
                    <View style={styles.lockedNoteRow}>
                      <LockIcon size={14} color={TOKENS.muted} />
                      <Text
                        style={[
                          styles.lockedNoteText,
                          { fontFamily: getBodyFont(lang, '400') },
                        ]}
                      >
                        {t.levelLocked}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollOuter: {
    paddingBottom: SPACING.s48,
  },
  heroBand: {
    width: '100%',
    backgroundColor: TOKENS.heroBg,
    borderBottomWidth: 1,
    borderBottomColor: '#253554',
    paddingVertical: SPACING.s32,
    paddingHorizontal: SPACING.lg,
  },
  heroInner: {
    width: '100%',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.s32,
  },
  heroCopyCol: {
    flex: 1.15,
    maxWidth: 540,
    gap: SPACING.lg,
  },
  heroTitle: {
    color: TOKENS.heroInk,
  },
  heroLead: {
    color: TOKENS.heroMuted,
  },
  heroActionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: SPACING.lg,
    marginTop: SPACING.xs,
  },
  heroLinkBtn: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  heroLinkText: {
    color: TOKENS.heroInk,
    fontSize: 14.5,
    textDecorationLine: 'underline',
  },
  progressQuietRow: {
    gap: 6,
    maxWidth: 320,
    marginTop: SPACING.xs,
  },
  progressMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressBadgeText: {
    color: TOKENS.heroInk,
    fontSize: 13,
  },
  progressCountText: {
    color: TOKENS.heroMuted,
    fontSize: 13,
    ...(Platform.OS === 'web' ? { fontVariantNumeric: 'tabular-nums' } : {}),
  } as object,
  artifactPhoneShell: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#0B1324',
    borderRadius: 24,
    padding: 9,
    borderWidth: 1.5,
    borderColor: '#33466B',
    ...(SHADOWS.md as object),
  },
  artifactScreen: {
    backgroundColor: TOKENS.white,
    borderRadius: 16,
    overflow: 'hidden',
  },
  artifactStatusBar: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 12,
    paddingVertical: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  artifactStatusText: {
    color: '#CBD5E1',
    fontSize: 10.5,
    fontWeight: '600',
  },
  catalogSection: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.s32,
    gap: SPACING.lg,
  },
  sectionHeading: {
    color: TOKENS.ink,
  },
  levelGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.lg,
  },
  levelCard: {
    borderRadius: RADII.md,
    borderWidth: 1,
    padding: SPACING.xl,
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  levelCardUnlocked: {
    backgroundColor: TOKENS.surface,
    borderColor: TOKENS.rule,
    ...(SHADOWS.card as object),
  },
  levelCardLocked: {
    backgroundColor: TOKENS.surfaceSubtle,
    borderColor: TOKENS.rule,
  },
  levelTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  levelMetaText: {
    fontSize: 13,
    color: TOKENS.muted,
  },
  levelIconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  miniStarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  levelBodyCopy: {
    gap: 6,
    flex: 1,
  },
  levelTitle: {
    color: TOKENS.ink,
  },
  levelTitleLocked: {
    color: TOKENS.muted,
  },
  levelDesc: {
    color: TOKENS.muted,
  },
  levelFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: TOKENS.surfaceSubtle,
  },
  statusDoneText: {
    fontSize: 13,
    color: TOKENS.success,
  },
  statusHidden: {
    opacity: 0,
  },
  lockedNoteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 38,
  },
  lockedNoteText: {
    fontSize: 13,
    color: TOKENS.muted,
  },
});
