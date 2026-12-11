import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MotionPressable } from '@/components/MotionPressable';
import { PageScrollView } from '@/components/PageScrollView';
import {
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { DeviceFrame } from '@/components/DeviceFrame';
import type { CallerAudioHandle } from '@/components/CallerAudioPlayer';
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
  type TrackId,
} from '@/data/scenarios.schema';
import { TRACK_IDS } from '@/data/tracks';
import { useGame } from '@/engine/gameStore';
import { LEVEL_NUMBERS, shuffleArray } from '@/engine/scoring';
import { SoundFX } from '@/engine/sound';
import {
  MONO_FONT,
  RADII,
  SHADOWS,
  SPACING,
  TOKENS,
  getBodyFont,
  getDisplayFont,
  useSafeWidth,
} from '@/theme/tokens';

export function generateStaticParams(): { level: string }[] {
  return [
    ...LEVEL_NUMBERS.map((lvl) => ({ level: String(lvl) })),
    ...TRACK_IDS.map((id) => ({ level: id })),
  ];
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
  const { level: rawLevel, scenario: rawScenario } = useLocalSearchParams<{
    level?: string;
    scenario?: string;
  }>();
  const {
    lang,
    t,
    device,
    projectorMode,
    reducedMotion,
    scenarios,
    activeTrackId,
    levelQueue,
    queueIndex,
    activeQueueItem,
    activeScenario,
    currentStepId,
    inspectedFlagIds,
    isPaused,
    openModal,
    prepareLevelQueue,
    prepareTrackQueue,
    markFlagInspected,
    advanceToStep,
    recordOutcome,
    skipActiveScenario,
  } = useGame();

  const width = useSafeWidth();
  const isWide = width >= 900;
  const maxWidth = projectorMode ? 1320 : 1160;
  const scale = projectorMode ? 1.1 : 1;

  const [activeClue, setActiveClue] = useState<InspectableClue | null>(null);
  const [hintExpanded, setHintExpanded] = useState(false);
  const [answeredCallKey, setAnsweredCallKey] = useState('');
  const callerAudio = useRef<CallerAudioHandle>(null);
  const bindCallerAudio = React.useCallback((handle: CallerAudioHandle | null) => {
    callerAudio.current = handle;
  }, []);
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
    if (rawLevel && TRACK_IDS.includes(rawLevel as TrackId)) {
      prepareTrackQueue(rawLevel as TrackId, rawScenario);
      return;
    }
    const parsed = Number(rawLevel) as LevelNumber;
    if (LEVEL_NUMBERS.includes(parsed)) {
      prepareLevelQueue(parsed);
    }
  }, [activeScenario, prepareLevelQueue, prepareTrackQueue, rawLevel, rawScenario, scenarios.length]);

  const activeStep = useMemo(() => {
    if (!activeScenario) return null;
    return activeScenario.steps[currentStepId] ?? activeScenario.steps[activeScenario.startStep] ?? null;
  }, [activeScenario, currentStepId]);

  const effectiveStepId = useMemo(() => {
    if (!activeScenario) return '';
    return activeScenario.steps[currentStepId] ? currentStepId : activeScenario.startStep;
  }, [activeScenario, currentStepId]);

  const isScriptedCall = Boolean(activeStep?.audio) &&
    (activeStep?.uiType === 'automated_card_call' || activeStep?.uiType === 'scripted_voice_scene');
  const isIncomingCall = isScriptedCall && effectiveStepId === activeScenario?.startStep
    && answeredCallKey !== scenarioKey;

  const answerCall = () => {
    if (!isIncomingCall || isPaused || !activeStep?.audio) return;
    setAnsweredCallKey(scenarioKey);
    callerAudio.current?.play(activeStep.audio.id);
  };

  const isSensitive = activeScenario?.intensity === 'sensitive';
  const effectiveTimedSeconds = isSensitive ? 0 : activeScenario?.timedSeconds ?? 0;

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
      left: effectiveTimedSeconds,
    });
  }, [activeScenario, effectiveTimedSeconds, scenarioKey]);

  const timerLeft =
    timerState.key === scenarioKey
      ? timerState.left
      : effectiveTimedSeconds;

  useEffect(() => {
    if (!activeScenario || !activeStep || !scenarioKey) return;
    const cueKey = `${scenarioKey}:${effectiveStepId}`;
    if (lastStepCueKeyRef.current === cueKey) return;
    lastStepCueKeyRef.current = cueKey;
    stepStartMsRef.current = Date.now();
    setActiveClue(null);
    if (!activeStep.audio) SoundFX.playStepArrival(activeStep.uiType);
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
      callerAudio.current?.stop();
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
          prev.key === scenarioKey ? prev.left : effectiveTimedSeconds;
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
  }, [activeScenario?.timedSeconds, effectiveTimedSeconds, isPaused, scenarioKey, timerLeft]);

  useEffect(() => {
    if (!activeScenario || !effectiveTimedSeconds || completedRef.current || !scenarioKey) return;
    if (timerState.key === scenarioKey && timerState.left === 0) {
      finishWithOutcome({
        score: 1,
        freezeStep: effectiveStepId || activeScenario.startStep,
        timedOut: true,
        summary: t.timeoutSummary,
      });
    }
  }, [activeScenario, effectiveStepId, effectiveTimedSeconds, finishWithOutcome, scenarioKey, t.timeoutSummary, timerState.key, timerState.left]);

  const handleChoose = React.useCallback(
    (choice: ScenarioChoice) => {
      if (completedRef.current || (choice.nextStep && isIncomingCall)) return;
      elapsedMsRef.current += Date.now() - stepStartMsRef.current;
      setActiveClue(null);

      if (choice.nextStep) {
        const nextAudio = isScriptedCall ? activeScenario?.steps[choice.nextStep]?.audio : undefined;
        if (nextAudio) callerAudio.current?.play(nextAudio.id);
        else SoundFX.play('click');
        advanceToStep(choice.nextStep);
        return;
      }

      if (choice.outcome) {
        finishWithOutcome(choice.outcome);
      }
    },
    [activeScenario, advanceToStep, finishWithOutcome, isIncomingCall, isScriptedCall]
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
    <PageScrollView contentContainerStyle={[styles.scrollContent, { maxWidth }]}>
      {/* Top Mission HUD Bar */}
      <View style={styles.topBarWrap}>
        <View style={styles.topBar}>
          <View style={styles.metaRow}>
            <Text
              style={[
                styles.progressTitle,
                { fontFamily: getBodyFont(lang, '600') },
              ]}
            >
              {activeTrackId
                ? interpolate(t.trackProgress, {
                    track: t.tracks[activeTrackId].title,
                    num: queueIndex + 1,
                    total: levelQueue.length,
                  })
                : interpolate(t.scenarioProgress, {
                    level: activeScenario.level ?? 1,
                    num: queueIndex + 1,
                    total: levelQueue.length,
                  })}
            </Text>
            {activeQueueItem.isRetry ? (
              <View style={styles.retryBadge}>
                <Text
                  style={[
                    styles.retryBadgeText,
                    { fontFamily: getBodyFont(lang, '600') },
                  ]}
                  numberOfLines={1}
                >
                  {t.retryBadge}
                </Text>
              </View>
            ) : null}
          </View>

          <View style={styles.actionsRow}>
            {effectiveTimedSeconds > 0 ? (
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
                    { fontFamily: MONO_FONT },
                  ]}
                >
                  {interpolate(t.timeRemaining, { sec: timerLeft })}
                </Text>
              </View>
            ) : null}
            {isSensitive ? (
              <ArcadeButton
                label={t.skipScenarioBtn}
                variant="secondary"
                compact
                lang={lang}
                reducedMotion={reducedMotion}
                onPress={() => {
                  SoundFX.play('click');
                  const next = skipActiveScenario();
                  if (next === 'level_summary') {
                    router.replace('/level-summary');
                  }
                }}
              />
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

        {isSensitive ? (
          <View
            style={{
              backgroundColor: TOKENS.warnBg,
              borderRadius: RADII.sm,
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderWidth: 1,
              borderColor: TOKENS.warn,
            }}
          >
            <Text style={[{ fontSize: 13, color: TOKENS.ink }, { fontFamily: getBodyFont(lang, '600') }]}>
              {t.sensitiveBannerText}
            </Text>
          </View>
        ) : null}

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
            callerCall={isScriptedCall ? { incoming: isIncomingCall, answer: answerCall, bindAudio: bindCallerAudio } : undefined}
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
                <MotionPressable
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
                </MotionPressable>
              </View>

              <Text
                style={[
                  styles.promptHeading,
                  {
                    fontFamily: getDisplayFont(lang, '700'),
                    fontSize: 21 * scale,
                    letterSpacing: -0.3,
                    ...(Platform.OS === 'web' && lang === 'en'
                      ? { textTransform: 'lowercase' as const }
                      : {}),
                  },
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
                  <MagnifierIcon color={TOKENS.accentText} size={15} />
                  <Text style={[styles.inspectTipText, { fontFamily: getBodyFont(lang, '600') }]}>
                    {t.inspectHint}
                  </Text>
                </View>
              ) : null}
            </View>
          </GameCard>

          <View style={styles.choiceList} accessibilityLabel={t.decisionChoicesAria}>
            {choices.map((c, idx) => (
              <MotionPressable
                key={c.id}
                onPress={() => handleChoose(c)}
                disabled={isIncomingCall && Boolean(c.nextStep)}
                accessibilityRole="button"
                style={(state) => {
                  const hovered =
                    'hovered' in state ? Boolean((state as { hovered?: boolean }).hovered) : false;
                  const lifted = Platform.OS === 'web' && hovered;
                  return [
                    styles.choiceBtn,
                    isIncomingCall && c.nextStep && styles.choiceBtnUnavailable,
                    hovered && styles.choiceBtnHover,
                    state.pressed && styles.choiceBtnPressed,
                    !state.pressed &&
                      (Platform.OS === 'web'
                        ? ({
                            boxShadow: lifted
                              ? '4px 4px 0 #121110'
                              : '2px 2px 0 #121110',
                          } as object)
                        : (SHADOWS.sm as object)),
                  ];
                }}
              >
                <View style={styles.choiceKeyBadge}>
                  <Text style={[styles.choiceKeyText, { fontFamily: MONO_FONT }]}>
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
              </MotionPressable>
            ))}
          </View>
        </View>
      </View>
    </PageScrollView>
  );
}

const styles = StyleSheet.create({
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
  topBarWrap: {
    gap: 12,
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
    fontSize: 13.5,
    color: TOKENS.ink,
  },
  retryBadge: {
    backgroundColor: TOKENS.accentTint,
    borderColor: TOKENS.ink,
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 7,
    paddingVertical: 2,
    transform: [{ rotate: '-1.5deg' }],
  },
  retryBadgeText: {
    color: TOKENS.ink,
    fontSize: 9.5,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  moduleText: {
    fontSize: 12.5,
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
    backgroundColor: TOKENS.surface,
    borderColor: TOKENS.ink,
    borderWidth: 1,
    borderRadius: RADII.sm,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  timerPillUrgent: {
    backgroundColor: TOKENS.danger,
    borderColor: TOKENS.ink,
  },
  timerText: {
    fontSize: 12,
    color: TOKENS.ink,
    letterSpacing: 0.3,
  },
  timerTextUrgent: {
    color: TOKENS.white,
  },
  playGrid: {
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
  decisionCol: {
    flex: 1,
    width: '100%',
    gap: 16,
  },
  promptInner: {
    padding: 20,
    gap: 13,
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
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.sm,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  tipChipLabel: {
    flex: 1,
    color: TOKENS.muted,
    fontSize: 12.5,
  },
  tipChevron: {
    fontSize: 15,
    color: TOKENS.ink,
  },
  promptHeading: {
    color: TOKENS.ink,
    lineHeight: 29,
  },
  inspectTipBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: TOKENS.accentTint,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.sm,
    paddingHorizontal: 10,
    paddingVertical: 9,
  },
  inspectTipText: {
    flex: 1,
    fontSize: 12.5,
    color: TOKENS.ink,
    lineHeight: 18,
  },
  choiceList: {
    gap: 10,
  },
  choiceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: TOKENS.surface,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.md,
    paddingHorizontal: 15,
    paddingVertical: 15,
    minHeight: 60,
  },
  choiceBtnHover: {
    borderColor: TOKENS.ink,
    backgroundColor: TOKENS.surfaceSubtle,
  },
  choiceBtnUnavailable: {
    backgroundColor: TOKENS.disabledBg,
    opacity: 0.65,
  },
  choiceBtnPressed: {
    backgroundColor: TOKENS.accentTint,
    borderColor: TOKENS.ink,
    transform: [{ translateX: 2 }, { translateY: 2 }],
  },
  choiceKeyBadge: {
    width: 30,
    height: 30,
    borderRadius: RADII.sm,
    backgroundColor: TOKENS.surfaceSubtle,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  choiceKeyText: {
    fontSize: 12.5,
    color: TOKENS.ink,
  },
  choiceLabel: {
    flex: 1,
    color: TOKENS.ink,
    lineHeight: 22,
  },
});
