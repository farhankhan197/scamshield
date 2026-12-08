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
} from '@/data/scenarios.schema';
import { detectDeviceType } from '@/engine/deviceDetect';
import {
  applyScenarioOutcome,
  buildLevelQueue,
  computeTotalScore,
  MAX_LEVEL,
  type MissedFlagEntry,
  type QueueItem,
  type ScenarioResultRecord,
} from '@/engine/scoring';
import { SoundFX } from '@/engine/sound';
import { DEFAULT_PREFS, loadPreferences, savePreferences } from '@/engine/storage';
import { getStrings, type TranslationBundle } from '@/i18n/strings';
import { fetchScenarios } from '@/lib/api';
import type { LanguageCode } from '@/theme/tokens';

export type ModalKind = 'none' | 'pause' | 'facilitator' | 'discuss';

export interface RecordedOutcomeState {
  scenarioId: string;
  useVariant: boolean;
  isRetry: boolean;
  outcome: ScenarioOutcome;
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

interface GameContextValue {
  prefsLoaded: boolean;
  scenarios: Scenario[];
  lang: LanguageCode;
  t: TranslationBundle;
  device: DeviceType;
  muted: boolean;
  projectorMode: boolean;
  reducedMotion: boolean;
  unlockedLevel: LevelNumber;
  completedLevels: Record<LevelNumber, boolean>;
  currentLevel: LevelNumber;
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
  setLang: (next: LanguageCode) => void;
  setDevice: (next: DeviceType) => void;
  toggleMuted: () => void;
  toggleProjector: () => void;
  openModal: (kind: ModalKind) => void;
  closeModal: () => void;
  unlockAllLevels: () => void;
  prepareLevelQueue: (lvl: LevelNumber) => QueueItem[];
  markFlagInspected: (flagId: string) => void;
  advanceToStep: (nextStepId: string) => void;
  recordOutcome: (params: {
    scenario: Scenario;
    isRetry: boolean;
    useVariant: boolean;
    outcome: ScenarioOutcome;
    elapsedMs: number;
  }) => void;
  advanceQueueAfterReveal: () => 'play' | 'level_summary';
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

  // Anonymous in-memory session state
  const [unlockedLevel, setUnlockedLevel] = useState<LevelNumber>(1);
  const [completedLevels, setCompletedLevels] = useState<Record<LevelNumber, boolean>>(
    INITIAL_COMPLETED_LEVELS
  );
  const [currentLevel, setCurrentLevel] = useState<LevelNumber>(1);
  const [levelQueue, setLevelQueue] = useState<QueueItem[]>([]);
  const [queueIndex, setQueueIndex] = useState<number>(0);
  const [currentStepId, setCurrentStepId] = useState<string>('');
  const [inspectedFlagIds, setInspectedFlagIds] = useState<string[]>([]);
  const [lastOutcome, setLastOutcome] = useState<RecordedOutcomeState | null>(null);
  const [results, setResults] = useState<Record<string, ScenarioResultRecord>>({});
  const [missedFlagCounts, setMissedFlagCounts] = useState<Record<string, MissedFlagEntry>>({});
  const [modal, setModal] = useState<ModalKind>('none');
  const [isPaused, setIsPaused] = useState(false);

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
    (patch: Partial<{ lang: LanguageCode; device: DeviceType; muted: boolean; projectorMode: boolean }>) => {
      void savePreferences({
        lang: patch.lang ?? lang,
        device: patch.device ?? device,
        muted: patch.muted ?? muted,
        projectorMode: patch.projectorMode ?? projectorMode,
      });
    },
    [device, lang, muted, projectorMode]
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

  const unlockAllLevels = useCallback(() => {
    setUnlockedLevel(MAX_LEVEL);
  }, []);

  const prepareLevelQueue = useCallback(
    (lvl: LevelNumber): QueueItem[] => {
      const q = buildLevelQueue(scenarios, lvl);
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
      setResults(applied.nextResults);
      setMissedFlagCounts(applied.nextMissedFlagCounts);
      setLevelQueue(applied.nextQueue);
      setLastOutcome({
        scenarioId: scenario.id,
        useVariant,
        isRetry,
        outcome,
      });
    },
    [inspectedFlagIds, levelQueue, missedFlagCounts, results]
  );

  const advanceQueueAfterReveal = useCallback((): 'play' | 'level_summary' => {
    const nextIdx = queueIndex + 1;
    if (nextIdx >= levelQueue.length) {
      setCompletedLevels((prev) => ({ ...prev, [currentLevel]: true }));
      if (currentLevel < MAX_LEVEL) {
        const nextLvl = (currentLevel + 1) as LevelNumber;
        setUnlockedLevel((prev) => (prev < nextLvl ? nextLvl : prev));
      }
      setQueueIndex(nextIdx);
      return 'level_summary';
    }
    const nextItem = levelQueue[nextIdx];
    const nextScn = nextItem ? scenarios.find((s) => s.id === nextItem.scenarioId) : null;
    setQueueIndex(nextIdx);
    setInspectedFlagIds([]);
    setLastOutcome(null);
    setCurrentStepId(nextScn ? nextScn.startStep : '');
    return 'play';
  }, [currentLevel, levelQueue, queueIndex, scenarios]);

  const resetSession = useCallback(() => {
    setUnlockedLevel(1);
    setCompletedLevels(INITIAL_COMPLETED_LEVELS);
    setCurrentLevel(1);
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
    if (!activeQueueItem) return null;
    return scenarios.find((s) => s.id === activeQueueItem.scenarioId) ?? null;
  }, [activeQueueItem, scenarios]);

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
      unlockedLevel,
      completedLevels,
      currentLevel,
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
      setLang,
      setDevice,
      toggleMuted,
      toggleProjector,
      openModal,
      closeModal,
      unlockAllLevels,
      prepareLevelQueue,
      markFlagInspected,
      advanceToStep,
      recordOutcome,
      advanceQueueAfterReveal,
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
      unlockedLevel,
      completedLevels,
      currentLevel,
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
      setLang,
      setDevice,
      toggleMuted,
      toggleProjector,
      openModal,
      closeModal,
      unlockAllLevels,
      prepareLevelQueue,
      markFlagInspected,
      advanceToStep,
      recordOutcome,
      advanceQueueAfterReveal,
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
