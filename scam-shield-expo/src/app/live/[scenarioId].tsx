import React, { useMemo, useRef, useState } from 'react';
import { MotionPressable } from '@/components/MotionPressable';
import { PageScrollView } from '@/components/PageScrollView';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { ArcadeButton, GameCard } from '@/components/GameUI';
import {
  SimChatThread,
  SimInstallPrompt,
  SimMockBrowserPage,
  SimNoticeAlert,
  SimPaymentSheet,
  type RegionRenderer,
  type RegionSharedProps,
} from '@/components/SimUIPrimitives';
import { getLiveSpecByScriptedId, LIVE_SPECS, type LiveArtifactSpec } from '@/data/liveSpecs';
import { interpolate, loc } from '@/data/scenarios.schema';
import { useGame } from '@/engine/gameStore';
import { createFakeIdentityCard, maskSensitiveInput } from '@/engine/liveMasking';
import { buildLiveScenarioOutcome, computeLiveScore, detectFakeCardShare } from '@/engine/liveScoring';
import { SoundFX } from '@/engine/sound';
import { sendLiveTurn, startLiveSession, type LiveTranscriptItem } from '@/lib/liveApi';
import { MONO_FONT, RADII, SPACING, TOKENS, getBodyFont, getDisplayFont, useSafeWidth } from '@/theme/tokens';

const PassThroughRegion: RegionRenderer = ({ children }) => <>{children}</>;
const getNowMs = () => Date.now();

export function generateStaticParams(): { scenarioId: string }[] {
  return Object.keys(LIVE_SPECS).map((scenarioId) => ({ scenarioId }));
}

export default function LiveScenarioScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ scenarioId?: string }>();
  const scenarioId = Array.isArray(params.scenarioId) ? params.scenarioId[0] : params.scenarioId ?? '';

  const {
    lang,
    t,
    reducedMotion,
    scenarios,
    liveAvailable,
    prepareTrackQueue,
    recordOutcome,
  } = useGame();

  const width = useSafeWidth();
  const isWide = width >= 900;

  const scenario = useMemo(() => scenarios.find((s) => s.id === scenarioId) ?? null, [scenarios, scenarioId]);
  const liveSpec = useMemo(() => getLiveSpecByScriptedId(scenarioId), [scenarioId]);
  const fakeCard = useMemo(() => createFakeIdentityCard(), []);

  const [phase, setPhase] = useState<'notice' | 'chat' | 'fallback' | 'distress_scam' | 'distress_support'>('notice');
  const [sessionInfo, setSessionInfo] = useState<{ sessionId: string; sessionToken: string } | null>(null);
  const [transcript, setTranscript] = useState<LiveTranscriptItem[]>([]);
  const [activeArtifact, setActiveArtifact] = useState<LiveArtifactSpec | null>(null);
  const [inputText, setInputText] = useState('');
  const [sending, setSending] = useState(false);
  const [turnsRemaining, setTurnsRemaining] = useState(liveSpec?.maxPlayerTurns ?? 10);
  const [maskedNotice, setMaskedNotice] = useState(false);
  const [partlyComplied, setPartlyComplied] = useState(false);
  const [safeStepsTaken, setSafeStepsTaken] = useState<string[]>([]);
  const startedAtRef = useRef<number>(0);

  const dummyStep = useMemo(
    () =>
      scenario?.steps[scenario.startStep] ??
      ({
        id: 'live',
        uiType: 'whatsapp_chat',
        sender: { en: '', hi: '', ta: '' },
        body: { en: '', hi: '', ta: '' },
        prompt: { en: '', hi: '', ta: '' },
        choices: [],
      } as unknown as NonNullable<typeof scenario>['steps'][string]),
    [scenario]
  );

  const sharedProps: RegionSharedProps = {
    scenario: scenario ?? undefined,
    step: dummyStep,
    lang,
    isFrozen: false,
    reducedMotion,
    inspectedFlagIds: [],
  };

  const switchToScripted = () => {
    if (!scenario) {
      router.replace('/');
      return;
    }
    const targetTrack = scenario.trackId ?? 'chats';
    prepareTrackQueue(targetTrack, scenario.id);
    router.replace(`/play/${targetTrack}?scenario=${scenario.id}`);
  };

  const finishLive = (opts: {
    harmfulCompleted: boolean;
    safeActionTaken: boolean;
    endedEarly: boolean;
    finalTranscript: LiveTranscriptItem[];
    finalSafeSteps: string[];
    nowMs?: number;
  }) => {
    if (!scenario) return;
    const playerTurns = opts.finalTranscript.filter((m) => m.role === 'player').length;
    const mapped = computeLiveScore({
      harmfulCompleted: opts.harmfulCompleted,
      partlyComplied,
      safeActionTaken: opts.safeActionTaken,
      endedEarly: opts.endedEarly,
      playerTurns,
    });
    const outcome = buildLiveScenarioOutcome({
      scenarioId: scenario.id,
      freezeStep: scenario.startStep,
      score: mapped.score,
      summary: mapped.skipped ? t.skippedLabel : t.scoreLabels[mapped.score],
    });
    const elapsedMs = startedAtRef.current > 0 ? Math.max(0, getNowMs() - startedAtRef.current) : 0;
    recordOutcome({
      scenario,
      isRetry: false,
      useVariant: false,
      outcome,
      elapsedMs,
      mode: 'live',
      liveTranscript: opts.finalTranscript,
      liveSafeStepsTaken: opts.finalSafeSteps,
    });
    router.replace('/reveal');
  };

  const handleStartLive = async () => {
    if (!liveSpec || !scenario || !liveAvailable || scenario.intensity === 'sensitive' || !liveSpec.liveLanguages.includes(lang)) {
      setPhase('fallback');
      return;
    }
    SoundFX.play('click');
    const sess = await startLiveSession({ scenarioId: scenario.id, language: lang });
    if (!sess.ok) {
      setPhase('fallback');
      return;
    }
    startedAtRef.current = getNowMs();
    setSessionInfo({ sessionId: sess.sessionId, sessionToken: sess.sessionToken });
    setTranscript([
      {
        role: 'persona',
        text: loc(liveSpec.openingMessage, lang),
        tacticId: liveSpec.tacticLadder[0]?.id,
        tacticLabel: liveSpec.tacticLadder[0] ? loc(liveSpec.tacticLadder[0].label, lang) : undefined,
      },
    ]);
    setTurnsRemaining(liveSpec.maxPlayerTurns);
    setPhase('chat');
  };

  const handleSend = async (overrideText?: string) => {
    if (!liveSpec || !scenario || !sessionInfo || sending) return;
    const raw = (overrideText ?? inputText).trim();
    if (!raw) return;

    const masked = maskSensitiveInput(raw, fakeCard);
    setMaskedNotice(masked.didMask);

    const sharedFake = detectFakeCardShare(masked.maskedText, fakeCard);
    const nextTranscript: LiveTranscriptItem[] = [
      ...transcript,
      { role: 'player', text: masked.maskedText },
    ];
    setTranscript(nextTranscript);
    if (!overrideText) setInputText('');

    if (sharedFake.length > 0) {
      finishLive({
        harmfulCompleted: true,
        safeActionTaken: false,
        endedEarly: false,
        finalTranscript: nextTranscript,
        finalSafeSteps: safeStepsTaken,
      });
      return;
    }

    setSending(true);
    const resp = await sendLiveTurn({
      scenarioId: scenario.id,
      language: lang,
      sessionId: sessionInfo.sessionId,
      sessionToken: sessionInfo.sessionToken,
      transcript,
      playerMessage: masked.maskedText.slice(0, 300),
    });
    setSending(false);

    if (!resp.ok) {
      setPhase('fallback');
      return;
    }

    if (resp.distressTriggered || resp.breakCharacter) {
      setPhase(resp.distressCase === 'real_scam_victim' ? 'distress_scam' : 'distress_support');
      return;
    }

    const updatedTranscript: LiveTranscriptItem[] = [
      ...nextTranscript,
      {
        role: 'persona',
        text: resp.reply,
        tacticId: resp.tacticId,
        tacticLabel: resp.tacticLabel,
        artifactId: resp.artifactId,
      },
    ];
    setTranscript(updatedTranscript);
    setTurnsRemaining(resp.turnsRemaining);

    if (resp.artifactId) {
      const found = liveSpec.allowedArtifacts.find((a) => a.id === resp.artifactId) ?? null;
      if (found) {
        setActiveArtifact(found);
        setPartlyComplied(true);
      }
    }

    if (resp.turnsRemaining <= 0 || resp.endConversation) {
      finishLive({
        harmfulCompleted: false,
        safeActionTaken: safeStepsTaken.length > 0,
        endedEarly: false,
        finalTranscript: updatedTranscript,
        finalSafeSteps: safeStepsTaken,
      });
    }
  };

  const handleQuickAction = (actionId: string, label: string, kind: 'safe' | 'end') => {
    SoundFX.play('click');
    if (kind === 'safe') {
      const nextSafe = [...safeStepsTaken, label];
      setSafeStepsTaken(nextSafe);
      finishLive({
        harmfulCompleted: false,
        safeActionTaken: true,
        endedEarly: false,
        finalTranscript: transcript,
        finalSafeSteps: nextSafe,
      });
      return;
    }
    finishLive({
      harmfulCompleted: false,
      safeActionTaken: safeStepsTaken.length > 0,
      endedEarly: true,
      finalTranscript: transcript,
      finalSafeSteps: safeStepsTaken,
    });
  };

  const handleArtifactHarmfulTap = () => {
    SoundFX.play('click');
    setPartlyComplied(true);
    finishLive({
      harmfulCompleted: true,
      safeActionTaken: false,
      endedEarly: false,
      finalTranscript: transcript,
      finalSafeSteps: safeStepsTaken,
    });
  };

  if (!scenario || !liveSpec) {
    return (
      <View style={styles.centerWrap}>
        <ArcadeButton label={t.backBtn} variant="secondary" lang={lang} reducedMotion={reducedMotion} onPress={() => router.replace('/')} />
      </View>
    );
  }

  if (phase === 'fallback') {
    return (
      <PageScrollView contentContainerStyle={styles.container}>
        <GameCard bgColor={TOKENS.surface} reducedMotion={reducedMotion}>
          <View style={styles.cardBody}>
            <Text style={[styles.heading, { fontFamily: getDisplayFont(lang, '700') }]}>{t.liveUnavailableTitle}</Text>
            <Text style={[styles.bodyText, { fontFamily: getBodyFont(lang, '400') }]}>{t.liveUnavailableBody}</Text>
            <ArcadeButton label={t.liveUseScriptedBtn} variant="primary" lang={lang} reducedMotion={reducedMotion} onPress={switchToScripted} />
          </View>
        </GameCard>
      </PageScrollView>
    );
  }

  if (phase === 'distress_scam' || phase === 'distress_support') {
    const isSupport = phase === 'distress_support';
    return (
      <PageScrollView contentContainerStyle={styles.container}>
        <GameCard bgColor={TOKENS.surface} reducedMotion={reducedMotion}>
          <View style={styles.cardBody}>
            <Text style={[styles.heading, { fontFamily: getDisplayFont(lang, '700') }]}>
              {isSupport ? t.liveDistressSupportTitle : t.liveDistressTitle}
            </Text>
            <Text style={[styles.bodyText, { fontFamily: getBodyFont(lang, '400') }]}>
              {isSupport ? t.liveDistressSupportBody : t.liveDistressBody}
            </Text>
            <ArcadeButton label={t.backBtn} variant="primary" lang={lang} reducedMotion={reducedMotion} onPress={() => router.replace('/')} />
          </View>
        </GameCard>
      </PageScrollView>
    );
  }

  if (phase === 'notice') {
    return (
      <PageScrollView contentContainerStyle={styles.container}>
        <GameCard bgColor={TOKENS.surface} reducedMotion={reducedMotion}>
          <View style={styles.cardBody}>
            <Text style={[styles.heading, { fontFamily: getDisplayFont(lang, '700') }]}>{t.liveNoticeTitle}</Text>
            <Text style={[styles.bodyText, { fontFamily: getBodyFont(lang, '400') }]}>{t.liveNoticeBody}</Text>
            <View style={styles.cardBox}>
              <Text style={[styles.cardBoxTitle, { fontFamily: getBodyFont(lang, '700') }]}>{t.livePracticeCardTitle}</Text>
              <Text style={[styles.monoLine, { fontFamily: MONO_FONT }]}>Name: {fakeCard.name}</Text>
              <Text style={[styles.monoLine, { fontFamily: MONO_FONT }]}>Account: {fakeCard.accountNumber}</Text>
              <Text style={[styles.monoLine, { fontFamily: MONO_FONT }]}>OTP: {fakeCard.otp}</Text>
              <Text style={[styles.monoLine, { fontFamily: MONO_FONT }]}>UPI: {fakeCard.upiId}</Text>
            </View>
            <View style={styles.btnRow}>
              <ArcadeButton label={t.liveStartBtn} variant="primary" lang={lang} reducedMotion={reducedMotion} onPress={handleStartLive} />
              <ArcadeButton label={t.liveUseScriptedBtn} variant="secondary" lang={lang} reducedMotion={reducedMotion} onPress={switchToScripted} />
            </View>
          </View>
        </GameCard>
      </PageScrollView>
    );
  }

  return (
    <PageScrollView contentContainerStyle={[styles.container, isWide && { maxWidth: 960 }]}>
      <View style={styles.topBar}>
        <Text style={[styles.turnsText, { fontFamily: MONO_FONT }]}>
          {interpolate(t.liveTurnsLeft, { count: turnsRemaining })}
        </Text>
        <Text style={[styles.monoLine, { fontFamily: MONO_FONT }]}>
          OTP: {fakeCard.otp} · Acct: {fakeCard.accountNumber}
        </Text>
      </View>

      {maskedNotice ? (
        <View style={styles.maskedBanner}>
          <Text style={[styles.maskedText, { fontFamily: getBodyFont(lang, '600') }]}>{t.liveMaskedNote}</Text>
        </View>
      ) : null}

      <SimChatThread
        WrapRegion={PassThroughRegion}
        sharedProps={sharedProps}
        lang={lang}
        themeTone={liveSpec.persona.themeTone}
        platformName={liveSpec.persona.platformName}
        contactName={liveSpec.persona.name}
        contactSub={liveSpec.persona.role}
        bubbles={transcript.map((m) => ({
          text: m.text,
          outgoing: m.role === 'player',
        }))}
      />

      {activeArtifact ? (
        <View style={styles.artifactWrap}>
          {activeArtifact.kind === 'notice_alert' ? (
            <SimNoticeAlert
              WrapRegion={PassThroughRegion}
              sharedProps={sharedProps}
              lang={lang}
              severity="danger"
              badgeText={String(activeArtifact.data.badge ?? 'ALERT')}
              title={String(activeArtifact.data.title ?? '')}
              body={String(activeArtifact.data.body ?? '')}
            />
          ) : activeArtifact.kind === 'install_prompt' ? (
            <SimInstallPrompt
              WrapRegion={PassThroughRegion}
              sharedProps={sharedProps}
              lang={lang}
              warningTitle="App Install Warning"
              appName={String(activeArtifact.data.appName ?? 'SupportApp')}
              sourceNote={String(activeArtifact.data.sourceUrl ?? 'help.example')}
              regionKey="live_install"
              permissionsHeading="Requested permissions"
              permissions={(activeArtifact.data.permissions as string[]) ?? []}
              cancelLabel="Cancel"
              installLabel={String(activeArtifact.data.ctaLabel ?? 'Install')}
            />
          ) : activeArtifact.kind === 'mock_browser' ? (
            <SimMockBrowserPage
              WrapRegion={PassThroughRegion}
              sharedProps={sharedProps}
              lang={lang}
              url={String(activeArtifact.data.url ?? 'https://login.example')}
              title={String(activeArtifact.data.title ?? '')}
              noticeText={String(activeArtifact.data.body ?? '')}
              fields={[{ label: 'Code', placeholder: String(activeArtifact.data.body ?? '') }]}
              ctaLabel={String(activeArtifact.data.ctaLabel ?? 'Submit')}
            />
          ) : (
            <SimPaymentSheet
              WrapRegion={PassThroughRegion}
              sharedProps={sharedProps}
              lang={lang}
              headerLabel="PayDemo"
              partyLine={String(activeArtifact.data.title ?? 'Demo Payee')}
              lineItems={[{ label: String(activeArtifact.data.body ?? ''), value: 'Rs 1,500' }]}
              totalLabel="Total"
              totalAmount="Rs 1,500"
              actionLabel={String(activeArtifact.data.ctaLabel ?? 'Pay')}
            />
          )}
          <MotionPressable onPress={handleArtifactHarmfulTap} style={styles.artifactActionBtn} accessibilityRole="button">
            <Text style={[styles.artifactActionText, { fontFamily: getBodyFont(lang, '700') }]}>
              {loc(activeArtifact.label, lang)}
            </Text>
          </MotionPressable>
        </View>
      ) : null}

      <View style={styles.composerRow}>
        <TextInput
          value={inputText}
          onChangeText={setInputText}
          placeholder={t.liveSendPlaceholder}
          maxLength={300}
          style={[styles.input, { fontFamily: getBodyFont(lang, '400') }]}
          onSubmitEditing={() => void handleSend()}
        />
        <ArcadeButton
          label={t.liveSendBtn}
          variant="primary"
          compact
          lang={lang}
          reducedMotion={reducedMotion}
          disabled={sending || !inputText.trim()}
          onPress={() => void handleSend()}
        />
      </View>

      <View style={styles.quickRow}>
        {liveSpec.quickActions.map((qa) => (
          <MotionPressable
            key={qa.id}
            onPress={() => handleQuickAction(qa.id, loc(qa.label, lang), qa.kind)}
            accessibilityRole="button"
            style={styles.quickChip}
          >
            <Text style={[styles.quickChipText, { fontFamily: getBodyFont(lang, '700') }]}>
              {loc(qa.label, lang)}
            </Text>
          </MotionPressable>
        ))}
      </View>
    </PageScrollView>
  );
}

const styles = StyleSheet.create({
  centerWrap: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  container: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: SPACING.lg, gap: 14 },
  cardBody: { padding: 24, gap: 14 },
  heading: { fontSize: 24, color: TOKENS.ink },
  bodyText: { fontSize: 15, lineHeight: 22, color: TOKENS.muted },
  cardBox: {
    backgroundColor: TOKENS.surfaceSubtle,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.sm,
    padding: 12,
    gap: 4,
  },
  cardBoxTitle: { fontSize: 13, color: TOKENS.ink, marginBottom: 4 },
  monoLine: { fontSize: 12, color: TOKENS.muted },
  btnRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  topBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: TOKENS.surface,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.sm,
    padding: 10,
    gap: 8,
  },
  turnsText: { fontSize: 12, color: TOKENS.ink, fontWeight: '700' },
  maskedBanner: {
    backgroundColor: TOKENS.surfaceSubtle,
    borderWidth: 1,
    borderColor: TOKENS.accent,
    borderRadius: RADII.sm,
    padding: 10,
  },
  maskedText: { fontSize: 13, color: TOKENS.ink },
  artifactWrap: { gap: 8 },
  artifactActionBtn: {
    backgroundColor: TOKENS.danger,
    borderRadius: RADII.pill,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
  },
  artifactActionText: { color: '#FFFFFF', fontSize: 13.5 },
  composerRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  input: {
    flex: 1,
    backgroundColor: TOKENS.surface,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: TOKENS.ink,
  },
  quickRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  quickChip: {
    backgroundColor: TOKENS.surface,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  quickChipText: { fontSize: 12.5, color: TOKENS.ink },
});
