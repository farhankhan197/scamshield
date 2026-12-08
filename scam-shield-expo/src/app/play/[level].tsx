import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { DeviceFrame } from '@/components/DeviceFrame';
import { AnimatedXPBar, ArcadeButton, GameCard } from '@/components/GameUI';
import { ClockIcon, MagnifierIcon } from '@/components/Icons';
import {
  interpolate,
  loc,
  renderScnText,
  type InspectableClue,
  type LevelNumber,
  type ScenarioChoice,
  type ScenarioOutcome,
} from '@/data/scenarios.schema';
import { useGame } from '@/engine/gameStore';
import { LEVEL_NUMBERS, shuffleArray } from '@/engine/scoring';
import { SoundFX } from '@/engine/sound';
import {
  RADII,
  SPACING,
  TOKENS,
  getBodyFont,
  getDisplayFont,
  useSafeWidth,
} from '@/theme/tokens';

export function generateStaticParams(): { level: string }[] {
  return LEVEL_NUMBERS.map((lvl) => ({ level: String(lvl) }));
}

const CHOICE_KEYS = ['A', 'B', 'C', 'D'];

function makeSeededRng(seedText: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    h ^= seedText.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function ScenarioStageScreen() {
  const router = useRouter();
  const { level: rawLevel } = useLocalSearchParams<{ level?: string }>();
  const {
    lang,
    t,
    device,
    projectorMode,
    reducedMotion,
    scenarios,
    levelQueue,
    queueIndex,
    activeQueueItem,
    activeScenario,
    currentStepId,
    inspectedFlagIds,
    isPaused,
    openModal,
    prepareLevelQueue,
    markFlagInspected,
    advanceToStep,
    recordOutcome,
  } = useGame();

  const width = useSafeWidth();
  const isWide = width >= 900;
  const maxWidth = projectorMode ? 1320 : 1160;
  const scale = projectorMode ? 1.1 : 1;

  const [activeClue, setActiveClue] = useState<InspectableClue | null>(null);
  const [hintExpanded, setHintExpanded] = useState(false);
  const [sessionSalt] = useState(() => Math.floor(Math.random() * 1000000));
  const [timerState, setTimerState] = useState<{ key: string; left: number }>({
    key: '',
    left: 0,
  });

  const elapsedMsRef = useRef<number>(0);
  const stepStartMsRef = useRef<number>(0);
  const lastScenarioKeyRef = useRef<string>('');
  const lastStepCueKeyRef = useRef<string>('');
  const completedRef = useRef<boolean>(false);

  const scenarioKey =
    activeScenario && activeQueueItem
      ? `${queueIndex}:${activeScenario.id}:${activeQueueItem.useVariant ? 'v' : 'b'}`
      : '';

  useEffect(() => {
    if (scenarios.length === 0 || activeScenario) return;
    const parsed = Number(rawLevel) as LevelNumber;
    if (LEVEL_NUMBERS.includes(parsed)) {
      prepareLevelQueue(parsed);
    }
  }, [activeScenario, prepareLevelQueue, rawLevel, scenarios.length]);

  const activeStep = useMemo(() => {
    if (!activeScenario) return null;
    return activeScenario.steps[currentStepId] ?? activeScenario.steps[activeScenario.startStep] ?? null;
  }, [activeScenario, currentStepId]);

  const effectiveStepId = useMemo(() => {
    if (!activeScenario) return '';
    return activeScenario.steps[currentStepId] ? currentStepId : activeScenario.startStep;
  }, [activeScenario, currentStepId]);

  useEffect(() => {
    if (!activeScenario || !scenarioKey) return;
    if (lastScenarioKeyRef.current === scenarioKey) return;
    lastScenarioKeyRef.current = scenarioKey;
    completedRef.current = false;
    elapsedMsRef.current = 0;
    stepStartMsRef.current = Date.now();
    setActiveClue(null);
    setTimerState({
      key: scenarioKey,
      left: activeScenario.timedSeconds ?? 0,
    });
  }, [activeScenario, scenarioKey]);

  const timerLeft =
    timerState.key === scenarioKey
      ? timerState.left
      : activeScenario?.timedSeconds ?? 0;

  useEffect(() => {
    if (!activeScenario || !activeStep || !scenarioKey) return;
    const cueKey = `${scenarioKey}:${effectiveStepId}`;
    if (lastStepCueKeyRef.current === cueKey) return;
    lastStepCueKeyRef.current = cueKey;
    stepStartMsRef.current = Date.now();
    setActiveClue(null);
    SoundFX.playStepArrival(activeStep.uiType);
  }, [activeScenario, activeStep, effectiveStepId, scenarioKey]);

  const choices = useMemo(() => {
    if (!activeStep || !scenarioKey) return [];
    const rng = makeSeededRng(`${sessionSalt}:${scenarioKey}:${effectiveStepId}`);
    return shuffleArray(activeStep.choices, rng);
  }, [activeStep, effectiveStepId, scenarioKey, sessionSalt]);

  const finishWithOutcome = React.useCallback(
    (outcome: ScenarioOutcome) => {
      if (!activeScenario || !activeQueueItem || completedRef.current) return;
      completedRef.current = true;
      elapsedMsRef.current += Date.now() - stepStartMsRef.current;

      if (outcome.score === 2) SoundFX.play('pass');
      else if (outcome.score === 1) SoundFX.play('nearmiss');
      else SoundFX.play('fail');

      recordOutcome({
        scenario: activeScenario,
        isRetry: activeQueueItem.isRetry,
        useVariant: activeQueueItem.useVariant,
        outcome,
        elapsedMs: elapsedMsRef.current,
      });
      router.replace('/reveal');
    },
    [activeQueueItem, activeScenario, recordOutcome, router]
  );

  useEffect(() => {
    if (!activeScenario?.timedSeconds || isPaused || !scenarioKey) return;
    if (timerLeft <= 0) return;

    const id = setInterval(() => {
      setTimerState((prev) => {
        const current =
          prev.key === scenarioKey ? prev.left : activeScenario.timedSeconds ?? 0;
        if (current <= 1) {
          clearInterval(id);
          return { key: scenarioKey, left: 0 };
        }
        const next = current - 1;
        if (next <= 10) {
          SoundFX.play('tick');
        }
        return { key: scenarioKey, left: next };
      });
    }, 1000);

    return () => clearInterval(id);
  }, [activeScenario?.timedSeconds, isPaused, scenarioKey, timerLeft]);

  useEffect(() => {
    if (!activeScenario?.timedSeconds || completedRef.current || !scenarioKey) return;
    if (timerState.key === scenarioKey && timerState.left === 0) {
      finishWithOutcome({
        score: 1,
        freezeStep: effectiveStepId || activeScenario.startStep,
        timedOut: true,
        summary: t.timeoutSummary,
      });
    }
  }, [activeScenario, effectiveStepId, finishWithOutcome, scenarioKey, t.timeoutSummary, timerState.key, timerState.left]);

  const handleChoose = React.useCallback(
    (choice: ScenarioChoice) => {
      if (completedRef.current) return;
      elapsedMsRef.current += Date.now() - stepStartMsRef.current;
      setActiveClue(null);

      if (choice.nextStep) {
        SoundFX.play('click');
        advanceToStep(choice.nextStep);
        return;
      }

      if (choice.outcome) {
        finishWithOutcome(choice.outcome);
      }
    },
    [advanceToStep, finishWithOutcome]
  );

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (isPaused) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const idx = ['1', '2', '3', '4'].indexOf(e.key);
      if (idx !== -1 && choices[idx]) {
        e.preventDefault();
        handleChoose(choices[idx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [choices, handleChoose, isPaused]);

  if (!activeScenario || !activeQueueItem || !activeStep) {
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

  const progressRatio =
    levelQueue.length > 0 ? (queueIndex + 1) / levelQueue.length : 1;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.scrollContent, { maxWidth }]}
    >
      {/* Top Mission HUD Bar */}
      <View style={styles.topBarWrap}>
        <View style={styles.topBar}>
          <View style={styles.metaRow}>
            <Text
              style={[
                styles.progressTitle,
                { fontFamily: getBodyFont(lang, '700') },
              ]}
            >
              {interpolate(t.scenarioProgress, {
                level: activeScenario.level,
                num: queueIndex + 1,
                total: levelQueue.length,
              })}
            </Text>
            {activeQueueItem.isRetry ? (
              <View style={styles.retryBadge}>
                <Text style={[styles.retryBadgeText, { fontFamily: getBodyFont(lang, '600') }]}>
                  {t.retryBadge}
                </Text>
              </View>
            ) : null}
            <Text style={[styles.moduleText, { fontFamily: getBodyFont(lang, '400') }]}>
              {interpolate(t.moduleLabel, { mod: activeScenario.courseModule })}
            </Text>
          </View>

          <View style={styles.actionsRow}>
            {activeScenario.timedSeconds ? (
              <View
                style={[styles.timerPill, timerLeft <= 10 && styles.timerPillUrgent]}
              >
                <ClockIcon
                  color={timerLeft <= 10 ? TOKENS.white : TOKENS.warn}
                  size={15}
                />
                <Text
                  style={[
                    styles.timerText,
                    timerLeft <= 10 && styles.timerTextUrgent,
                    { fontFamily: getBodyFont(lang, '800') },
                  ]}
                >
                  {interpolate(t.timeRemaining, { sec: timerLeft })}
                </Text>
              </View>
            ) : null}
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
        </View>

        <AnimatedXPBar
          progress={progressRatio}
          color={TOKENS.heroBg}
          height={6}
          reducedMotion={reducedMotion}
        />
      </View>

      {/* Main Split Stage */}
      <View
        style={[
          styles.playGrid,
          { flexDirection: isWide ? 'row' : 'column' },
        ]}
      >
        <View style={[styles.deviceCol, isWide && styles.deviceColWide]}>
          <DeviceFrame
            scenario={activeScenario}
            step={activeStep}
            useVariant={activeQueueItem.useVariant}
            lang={lang}
            device={device}
            t={t}
            isFrozen={false}
            reducedMotion={reducedMotion}
            activeClue={activeClue}
            inspectedFlagIds={inspectedFlagIds}
            onInspectClue={(clue) => {
              SoundFX.play('inspect');
              markFlagInspected(clue.flagId);
              setActiveClue(clue);
            }}
            onCloseClue={() => setActiveClue(null)}
          />
        </View>

        <View style={styles.decisionCol}>
          <GameCard
            bgColor={TOKENS.surface}
            reducedMotion={reducedMotion}
          >
            <View style={styles.promptInner}>
              <View style={styles.promptTopBar}>
                <Pressable
                  onPress={() => {
                    SoundFX.play('click');
                    setHintExpanded((prev) => !prev);
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: hintExpanded }}
                  style={({ pressed }) => [styles.tipChipBtn, pressed && { opacity: 0.8 }]}
                >
                  <MagnifierIcon color={TOKENS.muted} size={14} />
                  <Text
                    style={[styles.tipChipLabel, { fontFamily: getBodyFont(lang, '700') }]}
                    numberOfLines={1}
                  >
                    {loc(activeScenario.learningObjective, lang)}
                  </Text>
                  <Text style={[styles.tipChevron, { fontFamily: getBodyFont(lang, '800') }]}>
                    {hintExpanded ? '−' : '+'}
                  </Text>
                </Pressable>
              </View>

              <Text
                style={[
                  styles.promptHeading,
                  { fontFamily: getDisplayFont(lang, '700'), fontSize: 18.5 * scale },
                ]}
              >
                {renderScnText(
                  activeStep.prompt,
                  activeScenario,
                  activeQueueItem.useVariant,
                  lang
                )}
              </Text>

              {hintExpanded ? (
                <View style={styles.inspectTipBar}>
                  <MagnifierIcon color={TOKENS.heroBg} size={15} />
                  <Text style={[styles.inspectTipText, { fontFamily: getBodyFont(lang, '600') }]}>
                    {t.inspectHint}
                  </Text>
                </View>
              ) : null}
            </View>
          </GameCard>

          <View style={styles.choiceList} accessibilityLabel={t.decisionChoicesAria}>
            {choices.map((c, idx) => (
              <Pressable
                key={c.id}
                onPress={() => handleChoose(c)}
                accessibilityRole="button"
                style={(state) => {
                  const hovered =
                    'hovered' in state ? Boolean((state as { hovered?: boolean }).hovered) : false;
                  return [
                    styles.choiceBtn,
                    hovered && styles.choiceBtnHover,
                    state.pressed && styles.choiceBtnPressed,
                  ];
                }}
              >
                <View style={styles.choiceKeyBadge}>
                  <Text style={[styles.choiceKeyText, { fontFamily: getBodyFont(lang, '800') }]}>
                    {CHOICE_KEYS[idx]}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.choiceLabel,
                    { fontFamily: getBodyFont(lang, '600'), fontSize: 14.5 * scale },
                  ]}
                >
                  {renderScnText(c.label, activeScenario, activeQueueItem.useVariant, lang)}
                </Text>
              </Pressable>
            ))}
          </View>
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
  topBarWrap: {
    gap: 10,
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
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  progressTitle: {
    fontSize: 14,
    color: TOKENS.ink,
  },
  retryBadge: {
    backgroundColor: TOKENS.accentTint,
    borderColor: TOKENS.ruleStrong,
    borderWidth: 1,
    borderRadius: RADII.sm,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  retryBadgeText: {
    color: TOKENS.ink,
    fontSize: 12.5,
  },
  moduleText: {
    fontSize: 13,
    color: TOKENS.muted,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: TOKENS.warnBg,
    borderColor: TOKENS.warnBorder,
    borderWidth: 1,
    borderRadius: RADII.sm,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  timerPillUrgent: {
    backgroundColor: TOKENS.danger,
    borderColor: TOKENS.danger,
  },
  timerText: {
    fontSize: 13.5,
    color: TOKENS.warn,
  },
  timerTextUrgent: {
    color: TOKENS.white,
  },
  playGrid: {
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
  decisionCol: {
    flex: 1,
    width: '100%',
    gap: 14,
  },
  promptInner: {
    padding: 18,
    gap: 12,
  },
  promptTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tipChipBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: TOKENS.surfaceSubtle,
    borderRadius: RADII.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  tipChipLabel: {
    flex: 1,
    color: TOKENS.muted,
    fontSize: 13,
  },
  tipChevron: {
    fontSize: 15,
    color: TOKENS.ink,
  },
  promptHeading: {
    color: TOKENS.ink,
    lineHeight: 26,
  },
  inspectTipBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: TOKENS.accentTint,
    borderWidth: 1,
    borderColor: TOKENS.rule,
    borderRadius: RADII.sm,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  inspectTipText: {
    flex: 1,
    fontSize: 13,
    color: TOKENS.ink,
    lineHeight: 19,
  },
  choiceList: {
    gap: 10,
  },
  choiceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: TOKENS.surface,
    borderWidth: 1.5,
    borderBottomWidth: 3.5,
    borderColor: TOKENS.ruleStrong,
    borderBottomColor: TOKENS.ruleStrong,
    borderRadius: RADII.md,
    paddingHorizontal: 15,
    paddingVertical: 14,
    minHeight: 58,
  },
  choiceBtnHover: {
    borderColor: TOKENS.ink,
    backgroundColor: TOKENS.surfaceSubtle,
  },
  choiceBtnPressed: {
    backgroundColor: TOKENS.accentTint,
    borderColor: TOKENS.ink,
    borderBottomWidth: 1.5,
    transform: [{ translateY: 2 }],
  },
  choiceKeyBadge: {
    width: 30,
    height: 30,
    borderRadius: RADII.sm,
    backgroundColor: TOKENS.surfaceSubtle,
    borderWidth: 1,
    borderColor: TOKENS.ruleStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  choiceKeyText: {
    fontSize: 13.5,
    color: TOKENS.ink,
  },
  choiceLabel: {
    flex: 1,
    color: TOKENS.ink,
    lineHeight: 22,
  },
});
