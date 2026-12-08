import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';

import { ConfettiBurst } from '@/components/ConfettiBurst';
import { DeviceFrame } from '@/components/DeviceFrame';
import { AnimatedStar, ArcadeButton, GameCard } from '@/components/GameUI';
import { interpolate, loc, renderScnText } from '@/data/scenarios.schema';
import { useGame } from '@/engine/gameStore';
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

/**
 * Post-scenario "Replay & Reveal": freezes the scene and spotlights red flags
 * one by one (or all at once), with no-blame explanation & helpline guidance.
 */
export default function RevealScreen() {
  const router = useRouter();
  const {
    lang,
    t,
    device,
    projectorMode,
    reducedMotion,
    currentLevel,
    activeScenario,
    lastOutcome,
    inspectedFlagIds,
    openModal,
    advanceQueueAfterReveal,
  } = useGame();

  const width = useSafeWidth();
  const isWide = width >= 900;
  const maxWidth = projectorMode ? 1320 : 1160;
  const scale = projectorMode ? 1.08 : 1;

  const [flagIdx, setFlagIdx] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [debriefTab, setDebriefTab] = useState<'flags' | 'why' | 'next' | 'all'>('flags');

  const flags = useMemo(() => activeScenario?.redFlags ?? [], [activeScenario]);
  const activeFlag = flags[flagIdx] ?? flags[0] ?? null;

  const freezeStep = useMemo(() => {
    if (!activeScenario || !activeFlag) return null;
    return activeScenario.steps[activeFlag.stepId] ?? activeScenario.steps[activeScenario.startStep] ?? null;
  }, [activeFlag, activeScenario]);

  const activeSpotlightRegionKeys = useMemo(() => {
    if (!activeFlag) return new Set<string>();
    if (showAll) {
      return new Set(
        flags.filter((f) => f.stepId === activeFlag.stepId).map((f) => f.regionKey)
      );
    }
    return new Set([activeFlag.regionKey]);
  }, [activeFlag, flags, showAll]);

  const flagNumberByRegion = useMemo(() => {
    const map: Record<string, number> = {};
    flags.forEach((f, i) => {
      map[f.regionKey] = i + 1;
    });
    return map;
  }, [flags]);

  if (!activeScenario || !lastOutcome || !activeFlag || !freezeStep) {
    return (
      <View style={styles.emptyWrap}>
        <ArcadeButton
          label={t.backBtn}
          variant="secondary"
          lang={lang}
          reducedMotion={reducedMotion}
          onPress={() => router.replace('/')}
        />
      </View>
    );
  }

  const { outcome, useVariant } = lastOutcome;
  const starKind = outcome.score === 2 ? 'full' : outcome.score === 1 ? 'half' : 'empty';
  const summaryText =
    typeof outcome.summary === 'string'
      ? outcome.summary
      : renderScnText(outcome.summary, activeScenario, useVariant, lang);

  const handleContinue = () => {
    SoundFX.play('click');
    const nextScreen = advanceQueueAfterReveal();
    if (nextScreen === 'level_summary') {
      router.replace('/level-summary');
    } else {
      router.replace(`/play/${currentLevel}`);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
      <ConfettiBurst visible={outcome.score === 2} reducedMotion={reducedMotion} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { maxWidth }]}
      >
        <View style={styles.topBar}>
          <View style={styles.metaRow}>
            <Text style={[styles.headingTitle, { fontFamily: getDisplayFont(lang, '700') }]}>
              {t.revealHeading}
            </Text>
            <Text style={[styles.moduleLabel, { fontFamily: getBodyFont(lang, '600') }]}>
              {interpolate(t.moduleLabel, { mod: activeScenario.courseModule })}
            </Text>
          </View>
          <ArcadeButton
            label={t.pauseExitBtn}
            variant="secondary"
            compact
            lang={lang}
            reducedMotion={reducedMotion}
            onPress={() => {
              SoundFX.play('click');
              openModal('pause');
            }}
          />
        </View>

        <View style={[styles.grid, { flexDirection: isWide ? 'row' : 'column' }]}>
          <View style={[styles.deviceCol, isWide && styles.deviceColWide]}>
            <DeviceFrame
              scenario={activeScenario}
              step={freezeStep}
              useVariant={useVariant}
              lang={lang}
              device={device}
              t={t}
              isFrozen
              shake={outcome.score === 0}
              reducedMotion={reducedMotion}
              inspectedFlagIds={inspectedFlagIds}
              activeSpotlightRegionKeys={activeSpotlightRegionKeys}
              flagNumberByRegion={flagNumberByRegion}
            />
          </View>

          <View style={styles.panelCol}>
            {/* Outcome Banner */}
            <View
              style={[
                styles.outcomeBanner,
                outcome.score === 2
                  ? styles.outcomePass
                  : outcome.score === 1
                  ? styles.outcomeNear
                  : styles.outcomeTrap,
              ]}
            >
              <Text
                style={[
                  styles.outcomeTitle,
                  outcome.score === 2
                    ? { color: TOKENS.success }
                    : outcome.score === 1
                    ? { color: TOKENS.warn }
                    : { color: TOKENS.danger },
                  { fontFamily: getBodyFont(lang, '700'), fontSize: 16 * scale },
                ]}
              >
                {outcome.timedOut ? t.timeoutTitle : t.scoreLabels[outcome.score]}
              </Text>
              <AnimatedStar kind={starKind} size={30} reducedMotion={reducedMotion} />
            </View>

            {/* Focused Debrief Tabs — shows 1 concise layer at a time with 1-tap "Show All" */}
            <View style={styles.debriefTabsRow} accessibilityRole="tablist">
              {(
                [
                  { id: 'flags', label: interpolate(t.redFlagCounter, { idx: flagIdx + 1, total: flags.length }) },
                  { id: 'why', label: t.whatGaveItAway },
                  { id: 'next', label: t.whatToDoNext },
                  { id: 'all', label: t.showAllFlagsBtn },
                ] as const
              ).map((tab) => {
                const active = debriefTab === tab.id;
                return (
                  <Pressable
                    key={tab.id}
                    onPress={() => {
                      SoundFX.play('click');
                      setDebriefTab(tab.id);
                    }}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: active }}
                    style={({ pressed }) => [
                      styles.debriefTabBtn,
                      active && styles.debriefTabActive,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text
                      style={[
                        styles.debriefTabText,
                        active && styles.debriefTabTextActive,
                        { fontFamily: getBodyFont(lang, '700') },
                      ]}
                      numberOfLines={1}
                    >
                      {tab.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Tab 1: Magnified Red Flag Callout */}
            {debriefTab === 'flags' || debriefTab === 'all' ? (
              <GameCard
                bgColor={TOKENS.surface}
                reducedMotion={reducedMotion}
              >
                <View style={styles.flagCardInner}>
                  <View style={styles.flagTopRow}>
                    <Text style={[styles.flagCounterLabel, { fontFamily: getBodyFont(lang, '600') }]}>
                      {interpolate(t.redFlagCounter, {
                        idx: flagIdx + 1,
                        total: flags.length,
                      })}
                    </Text>

                    <View style={styles.pagerRow}>
                      <Pressable
                        disabled={flagIdx === 0}
                        onPress={() => {
                          SoundFX.play('flagPing');
                          setShowAll(false);
                          setFlagIdx((prev) => Math.max(0, prev - 1));
                        }}
                        accessibilityRole="button"
                        accessibilityLabel={t.prevFlagBtn}
                        style={({ pressed }) => [
                          styles.dotBtn,
                          flagIdx === 0 && styles.dotDisabled,
                          pressed && styles.pressed,
                        ]}
                      >
                        <Text style={styles.dotBtnText}>‹</Text>
                      </Pressable>

                      {flags.map((f, i) => {
                        const active = !showAll && i === flagIdx;
                        return (
                          <Pressable
                            key={f.id}
                            onPress={() => {
                              SoundFX.play('flagPing');
                              setShowAll(false);
                              setFlagIdx(i);
                            }}
                            accessibilityRole="button"
                            style={({ pressed }) => [
                              styles.dotBtn,
                              active && styles.dotBtnActive,
                              pressed && styles.pressed,
                            ]}
                          >
                            <Text
                              style={[
                                styles.dotBtnText,
                                active && styles.dotBtnTextActive,
                              ]}
                            >
                              {i + 1}
                            </Text>
                          </Pressable>
                        );
                      })}

                      <Pressable
                        disabled={flagIdx >= flags.length - 1}
                        onPress={() => {
                          SoundFX.play('flagPing');
                          setShowAll(false);
                          setFlagIdx((prev) => Math.min(flags.length - 1, prev + 1));
                        }}
                        accessibilityRole="button"
                        accessibilityLabel={t.nextFlagBtn}
                        style={({ pressed }) => [
                          styles.dotBtn,
                          flagIdx >= flags.length - 1 && styles.dotDisabled,
                          pressed && styles.pressed,
                        ]}
                      >
                        <Text style={styles.dotBtnText}>›</Text>
                      </Pressable>

                      <Pressable
                        onPress={() => {
                          SoundFX.play('flagPing');
                          setShowAll((prev) => !prev);
                        }}
                        accessibilityRole="button"
                        accessibilityState={{ selected: showAll }}
                        style={({ pressed }) => [
                          styles.showAllBtn,
                          showAll && styles.dotBtnActive,
                          pressed && styles.pressed,
                        ]}
                      >
                        <Text
                          style={[
                            styles.dotBtnText,
                            showAll && styles.dotBtnTextActive,
                            { fontFamily: getBodyFont(lang, '700') },
                          ]}
                        >
                          {t.showAllFlagsBtn}
                        </Text>
                      </Pressable>
                    </View>
                  </View>

                  <Text
                    style={[
                      styles.flagTitle,
                      { fontFamily: getDisplayFont(lang, '700'), fontSize: 17 * scale },
                    ]}
                  >
                    {renderScnText(activeFlag.title, activeScenario, useVariant, lang)}
                  </Text>
                  <Text
                    style={[
                      styles.flagDesc,
                      { fontFamily: getBodyFont(lang, '400'), fontSize: 14 * scale },
                    ]}
                  >
                    {renderScnText(activeFlag.explanation, activeScenario, useVariant, lang)}
                  </Text>
                </View>
              </GameCard>
            ) : null}

            {/* Tab 2 & 3: Teaching Takeaways Card */}
            {debriefTab === 'why' || debriefTab === 'next' || debriefTab === 'all' ? (
              <GameCard
                bgColor={TOKENS.surface}
                reducedMotion={reducedMotion}
              >
                <View style={styles.detailsInner}>
                  {debriefTab === 'why' || debriefTab === 'all' ? (
                    <>
                      <View style={styles.sectionBlock}>
                        <Text style={[styles.labelCap, { fontFamily: getBodyFont(lang, '800') }]}>
                          {t.whatHappened}
                        </Text>
                        <Text style={[styles.bodyCopy, { fontFamily: getBodyFont(lang, '400') }]}>
                          {summaryText}
                        </Text>
                      </View>

                      <View style={styles.sectionBlock}>
                        <Text style={[styles.labelCap, { fontFamily: getBodyFont(lang, '800') }]}>
                          {t.whatGaveItAway}
                        </Text>
                        {activeScenario.reveal.giveaways.map((g, i) => (
                          <Text
                            key={i}
                            style={[styles.bodyCopy, { fontFamily: getBodyFont(lang, '400') }]}
                          >
                            • {renderScnText(g, activeScenario, useVariant, lang)}
                          </Text>
                        ))}
                      </View>
                    </>
                  ) : null}

                  {debriefTab === 'next' || debriefTab === 'all' ? (
                    <>
                      <View style={styles.helplineBox}>
                        <Text style={[styles.helplineCap, { fontFamily: getBodyFont(lang, '800') }]}>
                          {t.whatToDoNext}
                        </Text>
                        <Text style={[styles.helplineCopy, { fontFamily: getBodyFont(lang, '700') }]}>
                          {renderScnText(activeScenario.reveal.nextTime, activeScenario, useVariant, lang)}
                        </Text>
                      </View>

                      <Text style={[styles.sourceText, { fontFamily: getBodyFont(lang, '600') }]}>
                        {t.realCaseSource}:{' '}
                        <Text style={styles.sourceStrong}>
                          {loc(activeScenario.reveal.source.label, lang)}
                        </Text>{' '}
                        ({activeScenario.reveal.source.type})
                      </Text>
                    </>
                  ) : null}
                </View>
              </GameCard>
            ) : null}

            <ArcadeButton
              label={t.continueBtn}
              variant="primary"
              lang={lang}
              reducedMotion={reducedMotion}
              onPress={handleContinue}
            />
          </View>
        </View>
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
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: 28,
    gap: 16,
  },
  emptyWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  topBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  headingTitle: {
    fontSize: 22,
    color: TOKENS.ink,
  },
  moduleLabel: {
    color: TOKENS.muted,
    fontSize: 13.5,
  },
  grid: {
    gap: 20,
    alignItems: 'flex-start',
  },
  deviceCol: {
    width: '100%',
    alignItems: 'center',
  },
  deviceColWide: {
    flex: 1,
    maxWidth: 500,
  },
  panelCol: {
    flex: 1,
    width: '100%',
    gap: 14,
  },
  debriefTabsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  debriefTabBtn: {
    minHeight: 34,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: TOKENS.ruleStrong,
    backgroundColor: TOKENS.surface,
    justifyContent: 'center',
  },
  debriefTabActive: {
    backgroundColor: TOKENS.heroBg,
    borderColor: TOKENS.heroBg,
  },
  debriefTabText: {
    fontSize: 13,
    color: TOKENS.muted,
  },
  debriefTabTextActive: {
    color: TOKENS.white,
  },
  outcomeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 13,
    ...(SHADOWS.sm as object),
  },
  outcomePass: {
    backgroundColor: TOKENS.successBg,
    borderColor: TOKENS.successBorder,
  },
  outcomeNear: {
    backgroundColor: TOKENS.warnBg,
    borderColor: TOKENS.warnBorder,
  },
  outcomeTrap: {
    backgroundColor: TOKENS.dangerBg,
    borderColor: TOKENS.dangerBorder,
  },
  outcomeTitle: {
    flex: 1,
  },
  flagCardInner: {
    padding: 18,
    gap: 10,
  },
  flagTopRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  flagCounterLabel: {
    fontSize: 13,
    color: TOKENS.muted,
  },
  pagerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  dotBtn: {
    minWidth: 32,
    minHeight: 32,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: TOKENS.ruleStrong,
    backgroundColor: TOKENS.surfaceSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  showAllBtn: {
    minHeight: 32,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: TOKENS.ruleStrong,
    backgroundColor: TOKENS.surfaceSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  dotBtnActive: {
    backgroundColor: TOKENS.accent,
    borderColor: TOKENS.ink,
  },
  dotDisabled: {
    opacity: 0.4,
  },
  dotBtnText: {
    fontSize: 13,
    color: TOKENS.ink,
    fontWeight: '600',
  },
  dotBtnTextActive: {
    color: TOKENS.ink,
    fontWeight: '700',
  },
  flagTitle: {
    color: TOKENS.ink,
    marginTop: 2,
  },
  flagDesc: {
    color: TOKENS.muted,
    lineHeight: 22,
  },
  detailsInner: {
    padding: 18,
    gap: 14,
  },
  sectionBlock: {
    gap: 4,
  },
  labelCap: {
    fontSize: 12.5,
    color: TOKENS.muted,
  },
  bodyCopy: {
    fontSize: 14.5,
    color: TOKENS.ink,
    lineHeight: 22,
  },
  helplineBox: {
    backgroundColor: TOKENS.accentTint,
    borderWidth: 1,
    borderColor: TOKENS.warnBorder,
    borderRadius: RADII.sm,
    padding: 14,
    gap: 4,
  },
  helplineCap: {
    fontSize: 12.5,
    color: TOKENS.warn,
  },
  helplineCopy: {
    fontSize: 14.5,
    color: TOKENS.ink,
    lineHeight: 21,
  },
  sourceText: {
    fontSize: 12.5,
    color: TOKENS.muted,
  },
  sourceStrong: {
    color: TOKENS.ink,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.82,
  },
});
