import React, { useMemo, useState } from 'react';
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
import { DeviceFrame } from '@/components/DeviceFrame';
import { AnimatedStar, ArcadeButton, GameCard } from '@/components/GameUI';
import { getLiveSpecByScriptedId } from '@/data/liveSpecs';
import { interpolate, loc, renderScnText } from '@/data/scenarios.schema';
import { useGame } from '@/engine/gameStore';
import { SoundFX } from '@/engine/sound';
import {
  MONO_FONT,
  RADII,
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
    activeTrackId,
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
  const [debriefTab, setDebriefTab] = useState<'flags' | 'why' | 'next' | 'transcript' | 'all'>('flags');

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
      router.replace(`/play/${activeTrackId ?? currentLevel}`);
    }
  };

  return (
    <View style={{ flex: Platform.OS === 'web' ? undefined : 1, backgroundColor: 'transparent' }}>
      <ConfettiBurst visible={outcome.score === 2} reducedMotion={reducedMotion} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { maxWidth }]}
      >
        <View style={styles.topBar}>
          <View style={styles.metaRow}>
            <Text
              style={[
                styles.headingTitle,
                {
                  fontFamily: getDisplayFont(lang, '700'),
                  ...(Platform.OS === 'web' && lang === 'en'
                    ? { textTransform: 'lowercase' as const }
                    : {}),
                },
              ]}
            >
              {t.revealHeading}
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
                  ...(lastOutcome.mode === 'live' && lastOutcome.liveTranscript?.length
                    ? [{ id: 'transcript' as const, label: t.liveTranscriptTab }]
                    : []),
                  { id: 'all', label: t.showAllFlagsBtn },
                ] as const
              ).map((tab) => {
                const active = debriefTab === tab.id;
                return (
                  <MotionPressable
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
                  </MotionPressable>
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
                    <Text style={[styles.flagCounterLabel, { fontFamily: MONO_FONT }]}>
                      {interpolate(t.redFlagCounter, {
                        idx: flagIdx + 1,
                        total: flags.length,
                      })}
                    </Text>

                    <View style={styles.pagerRow}>
                      <MotionPressable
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
                      </MotionPressable>

                      {flags.map((f, i) => {
                        const active = !showAll && i === flagIdx;
                        return (
                          <MotionPressable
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
                          </MotionPressable>
                        );
                      })}

                      <MotionPressable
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
                      </MotionPressable>

                      <MotionPressable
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
                      </MotionPressable>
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

            {lastOutcome.mode === 'live' &&
            lastOutcome.liveTranscript?.length &&
            (debriefTab === 'transcript' || debriefTab === 'all') ? (
              <GameCard bgColor={TOKENS.surface} reducedMotion={reducedMotion}>
                <View style={styles.detailsInner}>
                  <Text style={[styles.labelCap, { fontFamily: getBodyFont(lang, '800') }]}>
                    {t.liveTranscriptTab}
                  </Text>
                  {lastOutcome.liveTranscript.map((msg, idx) => (
                    <View
                      key={idx}
                      style={{
                        paddingVertical: 6,
                        borderBottomWidth: 1,
                        borderBottomColor: TOKENS.ink,
                        gap: 3,
                      }}
                    >
                      <Text style={{ fontFamily: getBodyFont(lang, '700'), fontSize: 12, color: TOKENS.muted }}>
                        {msg.role === 'player'
                          ? 'You'
                          : `${activeScenario.id} • ${msg.tacticLabel ?? msg.tacticId ?? 'persona'}`}
                      </Text>
                      <Text style={{ fontFamily: getBodyFont(lang, '400'), fontSize: 13.5, color: TOKENS.ink }}>
                        {msg.text}
                      </Text>
                    </View>
                  ))}
                  {lastOutcome.liveSafeStepsTaken?.length ? (
                    <View style={{ marginTop: 8, gap: 4 }}>
                      <Text style={[styles.labelCap, { fontFamily: getBodyFont(lang, '800') }]}>
                        {t.liveSafeChecklistTitle}
                      </Text>
                      {lastOutcome.liveSafeStepsTaken.map((step, i) => (
                        <Text key={i} style={{ fontFamily: getBodyFont(lang, '600'), fontSize: 13, color: TOKENS.success }}>
                          ✓ {step}
                        </Text>
                      ))}
                    </View>
                  ) : null}
                  {(() => {
                    const spec = getLiveSpecByScriptedId(activeScenario.id);
                    if (!spec) return null;
                    const seenTactics = new Set(
                      (lastOutcome.liveTranscript ?? []).map((m) => m.tacticId).filter(Boolean)
                    );
                    const remainingTactics = spec.tacticLadder.filter((tk) => !seenTactics.has(tk.id));
                    if (remainingTactics.length === 0) return null;
                    return (
                      <View style={{ marginTop: 10, gap: 4 }}>
                        <Text style={[styles.labelCap, { fontFamily: getBodyFont(lang, '800') }]}>
                          {t.liveNextTacticsTitle}
                        </Text>
                        {remainingTactics.map((tk) => (
                          <Text key={tk.id} style={{ fontFamily: getBodyFont(lang, '400'), fontSize: 13, color: TOKENS.muted }}>
                            • {loc(tk.label, lang)}: {tk.whenToUse}
                          </Text>
                        ))}
                      </View>
                    );
                  })()}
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
    flex: Platform.OS === 'web' ? 0 : 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: 36,
    gap: 18,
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
    alignItems: 'baseline',
    gap: 12,
    flexWrap: 'wrap',
  },
  headingTitle: {
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.6,
    color: TOKENS.ink,
  },
  moduleLabel: {
    color: TOKENS.muted,
    fontSize: 12.5,
  },
  grid: {
    gap: 24,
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
    gap: 16,
  },
  debriefTabsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
    alignSelf: 'flex-start',
    backgroundColor: TOKENS.surface,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.sm,
    padding: 2,
  },
  debriefTabBtn: {
    minHeight: 32,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 4,
    justifyContent: 'center',
  },
  debriefTabActive: {
    backgroundColor: TOKENS.ink,
    borderColor: TOKENS.ink,
  },
  debriefTabText: {
    fontSize: 12.5,
    color: TOKENS.muted,
  },
  debriefTabTextActive: {
    color: TOKENS.heroInk,
  },
  outcomeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  outcomePass: {
    backgroundColor: TOKENS.successBg,
  },
  outcomeNear: {
    backgroundColor: TOKENS.warnBg,
  },
  outcomeTrap: {
    backgroundColor: TOKENS.dangerBg,
  },
  outcomeTitle: {
    flex: 1,
  },
  flagCardInner: {
    padding: 20,
    gap: 12,
  },
  flagTopRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  flagCounterLabel: {
    fontSize: 10.5,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: TOKENS.muted,
  },
  pagerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexWrap: 'wrap',
  },
  dotBtn: {
    minWidth: 30,
    minHeight: 30,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    backgroundColor: TOKENS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 7,
  },
  showAllBtn: {
    minHeight: 30,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    backgroundColor: TOKENS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 9,
  },
  dotBtnActive: {
    backgroundColor: TOKENS.accent,
    borderColor: TOKENS.ink,
  },
  dotDisabled: {
    opacity: 0.4,
  },
  dotBtnText: {
    fontSize: 12.5,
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
    letterSpacing: -0.2,
  },
  flagDesc: {
    color: TOKENS.muted,
    lineHeight: 23,
  },
  detailsInner: {
    padding: 20,
    gap: 16,
  },
  sectionBlock: {
    gap: 5,
  },
  labelCap: {
    fontSize: 10.5,
    letterSpacing: 1.3,
    textTransform: 'uppercase',
    color: TOKENS.muted,
  },
  bodyCopy: {
    fontSize: 14.5,
    color: TOKENS.ink,
    lineHeight: 23,
  },
  helplineBox: {
    backgroundColor: TOKENS.accentTint,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.sm,
    padding: 14,
    gap: 5,
  },
  helplineCap: {
    fontSize: 10.5,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: TOKENS.warn,
  },
  helplineCopy: {
    fontSize: 14.5,
    color: TOKENS.ink,
    lineHeight: 22,
  },
  sourceText: {
    fontSize: 12,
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
