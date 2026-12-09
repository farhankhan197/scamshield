import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { AccessibilityInfo, Platform, useWindowDimensions } from 'react-native';

import type {
  DeviceType,
  LevelNumber,
  Scenario,
  ScenarioOutcome,
  TrackId,
} from '@/data/scenarios.schema';
import { getTrackScenarios } from '@/data/tracks';
import { detectDeviceType } from '@/engine/deviceDetect';
import {
  applyScenarioOutcome,
  buildLevelQueue,
  buildTrackQueue,
  computeTotalScore,
  type MissedFlagEntry,
  type QueueItem,
  type ScenarioResultRecord,
} from '@/engine/scoring';
import { SoundFX } from '@/engine/sound';
import { DEFAULT_PREFS, loadPreferences, savePreferences } from '@/engine/storage';
import { isLiveFeatureFlagOn } from '@/engine/liveFeature';
import { checkLiveHealth, type LiveTranscriptItem } from '@/lib/liveApi';
import { getStrings, type TranslationBundle } from '@/i18n/strings';
import { fetchScenarios } from '@/lib/api';
import type { LanguageCode } from '@/theme/tokens';

export type ModalKind = 'none' | 'pause' | 'facilitator' | 'discuss';

export interface RecordedOutcomeState {
  scenarioId: string;
  useVariant: boolean;
  isRetry: boolean;
  outcome: ScenarioOutcome;
  mode?: 'scripted' | 'live';
  liveTranscript?: LiveTranscriptItem[];
  liveSafeStepsTaken?: string[];
}

const INITIAL_COMPLETED_LEVELS: Record<LevelNumber, boolean> = {
  1: false,
  2: false,
  3: false,
  4: false,
  5: false,
  6: false,
  7: false,
  8: false,
  9: false,
};

const INITIAL_COMPLETED_TRACKS: Record<TrackId, boolean> = {
  chats: false,
  careers: false,
  campus: false,
  bills: false,
  basics: false,
};

interface GameContextValue {
  prefsLoaded: boolean;
  scenarios: Scenario[];
  lang: LanguageCode;
  t: TranslationBundle;
  device: DeviceType;
  muted: boolean;
  projectorMode: boolean;
  reducedMotion: boolean;
  selectedPersona: TrackId | null;
  completedLevels: Record<LevelNumber, boolean>;
  completedTracks: Record<TrackId, boolean>;
  currentLevel: LevelNumber;
  activeTrackId: TrackId | null;
  levelQueue: QueueItem[];
  queueIndex: number;
  activeQueueItem: QueueItem | null;
  activeScenario: Scenario | null;
  currentStepId: string;
  inspectedFlagIds: string[];
  lastOutcome: RecordedOutcomeState | null;
  results: Record<string, ScenarioResultRecord>;
  missedFlagCounts: Record<string, MissedFlagEntry>;
  totalScore: number;
  modal: ModalKind;
  isPaused: boolean;
  liveAvailable: boolean;
  trainerLiveEnabled: boolean;
  toggleTrainerLive: () => void;
  setLang: (next: LanguageCode) => void;
  setDevice: (next: DeviceType) => void;
  setSelectedPersona: (next: TrackId | null) => void;
  toggleMuted: () => void;
  toggleProjector: () => void;
  openModal: (kind: ModalKind) => void;
  closeModal: () => void;
  prepareLevelQueue: (lvl: LevelNumber) => QueueItem[];
  prepareTrackQueue: (trackId: TrackId, startScenarioId?: string) => QueueItem[];
  markFlagInspected: (flagId: string) => void;
  advanceToStep: (nextStepId: string) => void;
  recordOutcome: (params: {
    scenario: Scenario;
    isRetry: boolean;
    useVariant: boolean;
    outcome: ScenarioOutcome;
    elapsedMs: number;
    mode?: 'scripted' | 'live';
    liveTranscript?: LiveTranscriptItem[];
    liveSafeStepsTaken?: string[];
  }) => void;
  advanceQueueAfterReveal: () => 'play' | 'level_summary';
  skipActiveScenario: () => 'play' | 'level_summary';
  resetSession: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const { width, height } = useWindowDimensions();
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [prefsLoaded, setPrefsLoaded] = useState(false);

  // Persisted UI preferences only (never fake form data or session scores)
  const [lang, setLangState] = useState<LanguageCode>(DEFAULT_PREFS.lang);
  const [muted, setMutedState] = useState<boolean>(DEFAULT_PREFS.muted);
  const [projectorMode, setProjectorState] = useState<boolean>(DEFAULT_PREFS.projectorMode);
  const [selectedPersona, setSelectedPersonaState] = useState<TrackId | null>(
    DEFAULT_PREFS.selectedPersona
  );

  // Responsive automatic device sensing from OS + live viewport + browser UA
  const device: DeviceType = useMemo(() => {
    const userAgent =
      Platform.OS === 'web' && typeof navigator !== 'undefined'
        ? navigator.userAgent
        : '';
    const maxTouchPoints =
      Platform.OS === 'web' && typeof navigator !== 'undefined'
        ? navigator.maxTouchPoints ?? 0
        : 0;
    return detectDeviceType({
      platformOS: Platform.OS,
      width,
      height,
      userAgent,
      maxTouchPoints,
    });
  }, [height, width]);

  // Accessibility: reduced motion
  const [reducedMotion, setReducedMotion] = useState(false);

  // Anonymous in-memory session state (all tracks & levels playable with zero gating)
  const [completedLevels, setCompletedLevels] = useState<Record<LevelNumber, boolean>>(
    INITIAL_COMPLETED_LEVELS
  );
  const [completedTracks, setCompletedTracks] = useState<Record<TrackId, boolean>>(
    INITIAL_COMPLETED_TRACKS
  );
  const [currentLevel, setCurrentLevel] = useState<LevelNumber>(1);
  const [activeTrackId, setActiveTrackId] = useState<TrackId | null>(null);
  const [levelQueue, setLevelQueue] = useState<QueueItem[]>([]);
  const [queueIndex, setQueueIndex] = useState<number>(0);
  const [currentStepId, setCurrentStepId] = useState<string>('');
  const [inspectedFlagIds, setInspectedFlagIds] = useState<string[]>([]);
  const [lastOutcome, setLastOutcome] = useState<RecordedOutcomeState | null>(null);
  const [results, setResults] = useState<Record<string, ScenarioResultRecord>>({});
  const [missedFlagCounts, setMissedFlagCounts] = useState<Record<string, MissedFlagEntry>>({});
  const [modal, setModal] = useState<ModalKind>('none');
  const [isPaused, setIsPaused] = useState(false);
  const liveFeatureFlagOn = useMemo(() => isLiveFeatureFlagOn(), []);
  const [trainerLiveEnabled, setTrainerLiveEnabled] = useState(true);
  const [liveServerHealthy, setLiveServerHealthy] = useState(false);

  useEffect(() => {
    if (!liveFeatureFlagOn || !trainerLiveEnabled) {
      return;
    }
    let mounted = true;
    void checkLiveHealth().then((ok) => {
      if (mounted) setLiveServerHealthy(ok);
    });
    return () => {
      mounted = false;
    };
  }, [liveFeatureFlagOn, trainerLiveEnabled]);

  const toggleTrainerLive = useCallback(() => {
    SoundFX.play('click');
    setTrainerLiveEnabled((v) => !v);
  }, []);

  const liveAvailable = liveFeatureFlagOn && trainerLiveEnabled && liveServerHealthy;

  useEffect(() => {
    let mounted = true;
    void (async () => {
      const [loadedPrefs, loadedScenarios] = await Promise.all([
        loadPreferences(),
        fetchScenarios(),
      ]);
      if (!mounted) return;
      setLangState(loadedPrefs.lang);
      setMutedState(loadedPrefs.muted);
      setProjectorState(loadedPrefs.projectorMode);
      setSelectedPersonaState(loadedPrefs.selectedPersona);
      SoundFX.setMuted(loadedPrefs.muted);
      setScenarios(loadedScenarios);
      setPrefsLoaded(true);
    })();

    void AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (mounted) setReducedMotion(enabled);
    });
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', (enabled) => {
      setReducedMotion(enabled);
    });

    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);

  const persistPrefs = useCallback(
    (
      patch: Partial<{
        lang: LanguageCode;
        device: DeviceType;
        muted: boolean;
        projectorMode: boolean;
        selectedPersona: TrackId | null;
      }>
    ) => {
      void savePreferences({
        lang: patch.lang ?? lang,
        device: patch.device ?? device,
        muted: patch.muted ?? muted,
        projectorMode: patch.projectorMode ?? projectorMode,
        selectedPersona:
          patch.selectedPersona !== undefined ? patch.selectedPersona : selectedPersona,
      });
    },
    [device, lang, muted, projectorMode, selectedPersona]
  );

  const setSelectedPersona = useCallback(
    (next: TrackId | null) => {
      SoundFX.play('click');
      setSelectedPersonaState(next);
      persistPrefs({ selectedPersona: next });
    },
    [persistPrefs]
  );

  const setLang = useCallback(
    (next: LanguageCode) => {
      if (next === lang) return;
      SoundFX.play('click');
      setLangState(next);
      persistPrefs({ lang: next });
    },
    [lang, persistPrefs]
  );

  const setDevice = useCallback(
    (_next: DeviceType) => {
      // Device mode now auto-adapts cleanly from live viewport & OS
    },
    []
  );

  const toggleMuted = useCallback(() => {
    const next = !muted;
    setMutedState(next);
    SoundFX.setMuted(next);
    if (!next) {
      SoundFX.play('click');
    }
    persistPrefs({ muted: next });
  }, [muted, persistPrefs]);

  const toggleProjector = useCallback(() => {
    const next = !projectorMode;
    SoundFX.play('click');
    setProjectorState(next);
    persistPrefs({ projectorMode: next });
  }, [persistPrefs, projectorMode]);

  const openModal = useCallback((kind: ModalKind) => {
    setModal(kind);
    setIsPaused(kind !== 'none');
  }, []);

  const closeModal = useCallback(() => {
    setModal('none');
    setIsPaused(false);
  }, []);

  const prepareLevelQueue = useCallback(
    (lvl: LevelNumber): QueueItem[] => {
      const q = buildLevelQueue(scenarios, lvl);
      setActiveTrackId(null);
      setCurrentLevel(lvl);
      setLevelQueue(q);
      setQueueIndex(0);
      setInspectedFlagIds([]);
      setLastOutcome(null);
      const firstScn = q[0] ? scenarios.find((s) => s.id === q[0].scenarioId) : null;
      setCurrentStepId(firstScn ? firstScn.startStep : '');
      return q;
    },
    [scenarios]
  );

  const prepareTrackQueue = useCallback(
    (trackId: TrackId, startScenarioId?: string): QueueItem[] => {
      const trackScns = getTrackScenarios(trackId, scenarios);
      let q: QueueItem[];
      if (startScenarioId && trackScns.some((s) => s.id === startScenarioId)) {
        const picked = trackScns.find((s) => s.id === startScenarioId)!;
        const rest = trackScns.filter((s) => s.id !== startScenarioId);
        q = [picked, ...rest].map((s) => ({
          scenarioId: s.id,
          useVariant: false,
          isRetry: false,
        }));
      } else {
        q = buildTrackQueue(trackScns);
      }
      setActiveTrackId(trackId);
      const firstScn = q[0] ? scenarios.find((s) => s.id === q[0].scenarioId) : null;
      setCurrentLevel(firstScn?.level ?? 1);
      setLevelQueue(q);
      setQueueIndex(0);
      setInspectedFlagIds([]);
      setLastOutcome(null);
      setCurrentStepId(firstScn ? firstScn.startStep : '');
      return q;
    },
    [scenarios]
  );

  const markFlagInspected = useCallback((flagId: string) => {
    setInspectedFlagIds((prev) => (prev.includes(flagId) ? prev : [...prev, flagId]));
  }, []);

  const advanceToStep = useCallback((nextStepId: string) => {
    setCurrentStepId(nextStepId);
  }, []);

  const recordOutcome = useCallback(
    (params: {
      scenario: Scenario;
      isRetry: boolean;
      useVariant: boolean;
      outcome: ScenarioOutcome;
      elapsedMs: number;
      mode?: 'scripted' | 'live';
      liveTranscript?: LiveTranscriptItem[];
      liveSafeStepsTaken?: string[];
    }) => {
      const { scenario, isRetry, useVariant, outcome, elapsedMs } = params;
      const applied = applyScenarioOutcome({
        scenario,
        isRetry,
        outcome,
        elapsedMs,
        inspectedFlagIds: new Set(inspectedFlagIds),
        results,
        missedFlagCounts,
        levelQueue,
      });
      const nextResults = params.mode === 'live'
        ? {
            ...applied.nextResults,
            [scenario.id]: {
              ...applied.nextResults[scenario.id],
              mode: 'live' as const,
            },
          }
        : applied.nextResults;
      setResults(nextResults);
      setMissedFlagCounts(applied.nextMissedFlagCounts);
      setLevelQueue(applied.nextQueue);
      setLastOutcome({
        scenarioId: scenario.id,
        useVariant,
        isRetry,
        outcome,
        mode: params.mode,
        liveTranscript: params.liveTranscript,
        liveSafeStepsTaken: params.liveSafeStepsTaken,
      });
    },
    [inspectedFlagIds, levelQueue, missedFlagCounts, results]
  );

  const advanceQueueAfterReveal = useCallback((): 'play' | 'level_summary' => {
    const nextIdx = queueIndex + 1;
    if (nextIdx >= levelQueue.length) {
      if (activeTrackId) {
        setCompletedTracks((prev) => ({ ...prev, [activeTrackId]: true }));
      } else {
        setCompletedLevels((prev) => ({ ...prev, [currentLevel]: true }));
      }
      setQueueIndex(nextIdx);
      return 'level_summary';
    }
    const nextItem = levelQueue[nextIdx];
    const nextScn = nextItem ? scenarios.find((s) => s.id === nextItem.scenarioId) : null;
    if (nextScn?.level) {
      setCurrentLevel(nextScn.level);
    }
    setQueueIndex(nextIdx);
    setInspectedFlagIds([]);
    setLastOutcome(null);
    setCurrentStepId(nextScn ? nextScn.startStep : '');
    return 'play';
  }, [activeTrackId, currentLevel, levelQueue, queueIndex, scenarios]);

  const skipActiveScenario = useCallback((): 'play' | 'level_summary' => {
    const currentItem = levelQueue[queueIndex];
    const currentScn = currentItem
      ? scenarios.find((s) => s.id === currentItem.scenarioId)
      : null;
    if (currentScn) {
      setResults((prev) => ({
        ...prev,
        [currentScn.id]: {
          firstScore: 0,
          finalScore: 0,
          skipped: true,
          retried: false,
          masteredOnRetry: false,
          timeMs: 0,
          inspectedCount: 0,
          totalFlags: currentScn.redFlags.length,
        },
      }));
    }
    const nextIdx = queueIndex + 1;
    if (nextIdx >= levelQueue.length) {
      if (activeTrackId) {
        setCompletedTracks((prev) => ({ ...prev, [activeTrackId]: true }));
      } else {
        setCompletedLevels((prev) => ({ ...prev, [currentLevel]: true }));
      }
      return 'level_summary';
    }
    const nextItem = levelQueue[nextIdx];
    const nextScn = nextItem ? scenarios.find((s) => s.id === nextItem.scenarioId) : null;
    setQueueIndex(nextIdx);
    setInspectedFlagIds([]);
    setLastOutcome(null);
    setCurrentStepId(nextScn ? nextScn.startStep : '');
    return 'play';
  }, [activeTrackId, currentLevel, levelQueue, queueIndex, scenarios]);

  const resetSession = useCallback(() => {
    setCompletedLevels(INITIAL_COMPLETED_LEVELS);
    setCompletedTracks(INITIAL_COMPLETED_TRACKS);
    setCurrentLevel(1);
    setActiveTrackId(null);
    setLevelQueue([]);
    setQueueIndex(0);
    setCurrentStepId('');
    setInspectedFlagIds([]);
    setLastOutcome(null);
    setResults({});
    setMissedFlagCounts({});
    setModal('none');
    setIsPaused(false);
  }, []);

  const activeQueueItem = useMemo(
    () => levelQueue[queueIndex] ?? null,
    [levelQueue, queueIndex]
  );

  const activeScenario = useMemo(() => {
    const targetId = activeQueueItem?.scenarioId ?? lastOutcome?.scenarioId;
    if (!targetId) return null;
    return scenarios.find((s) => s.id === targetId) ?? null;
  }, [activeQueueItem, lastOutcome, scenarios]);

  const totalScore = useMemo(
    () => computeTotalScore(scenarios, results),
    [results, scenarios]
  );

  const t = useMemo(() => getStrings(lang), [lang]);

  const value: GameContextValue = useMemo(
    () => ({
      prefsLoaded,
      scenarios,
      lang,
      t,
      device,
      muted,
      projectorMode,
      reducedMotion,
      selectedPersona,
      completedLevels,
      completedTracks,
      currentLevel,
      activeTrackId,
      levelQueue,
      queueIndex,
      activeQueueItem,
      activeScenario,
      currentStepId,
      inspectedFlagIds,
      lastOutcome,
      results,
      missedFlagCounts,
      totalScore,
      modal,
      isPaused,
      liveAvailable,
      trainerLiveEnabled,
      toggleTrainerLive,
      setLang,
      setDevice,
      setSelectedPersona,
      toggleMuted,
      toggleProjector,
      openModal,
      closeModal,
      prepareLevelQueue,
      prepareTrackQueue,
      markFlagInspected,
      advanceToStep,
      recordOutcome,
      advanceQueueAfterReveal,
      skipActiveScenario,
      resetSession,
    }),
    [
      prefsLoaded,
      scenarios,
      lang,
      t,
      device,
      muted,
      projectorMode,
      reducedMotion,
      selectedPersona,
      completedLevels,
      completedTracks,
      currentLevel,
      activeTrackId,
      levelQueue,
      queueIndex,
      activeQueueItem,
      activeScenario,
      currentStepId,
      inspectedFlagIds,
      lastOutcome,
      results,
      missedFlagCounts,
      totalScore,
      modal,
      isPaused,
      liveAvailable,
      trainerLiveEnabled,
      toggleTrainerLive,
      setLang,
      setDevice,
      setSelectedPersona,
      toggleMuted,
      toggleProjector,
      openModal,
      closeModal,
      prepareLevelQueue,
      prepareTrackQueue,
      markFlagInspected,
      advanceToStep,
      recordOutcome,
      advanceQueueAfterReveal,
      skipActiveScenario,
      resetSession,
    ]
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error('useGame must be used inside GameProvider');
  }
  return ctx;
}
