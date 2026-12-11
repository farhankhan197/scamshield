import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, StyleSheet, Text, View } from 'react-native';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { MotionPressable } from '@/components/MotionPressable';
import { useGame } from '@/engine/gameStore';
import { RADII, TOKENS, getBodyFont, type LanguageCode } from '@/theme/tokens';

type SceneAudio = Partial<Record<string, Partial<Record<LanguageCode, number>>>>;
const audioByScenario: Partial<Record<string, SceneAudio>> = {
  'ai-caller-card-alert': {
    alert: {
      en: require('../../assets/audio/ai-caller-card-alert/en/alert.mp3'),
      hi: require('../../assets/audio/ai-caller-card-alert/hi/alert.mp3'),
    },
    verify: {
      en: require('../../assets/audio/ai-caller-card-alert/en/verify.mp3'),
      hi: require('../../assets/audio/ai-caller-card-alert/hi/verify.mp3'),
    },
  },
  'scripted-policy-refund': {
    alert: {
      en: require('../../assets/audio/scripted-policy-refund/en/alert.mp3'),
      hi: require('../../assets/audio/scripted-policy-refund/hi/alert.mp3'),
    },
    verify: {
      en: require('../../assets/audio/scripted-policy-refund/en/verify.mp3'),
      hi: require('../../assets/audio/scripted-policy-refund/hi/verify.mp3'),
    },
  },
  'scripted-scholarship-video': {
    alert: {
      en: require('../../assets/audio/scripted-scholarship-video/en/alert.mp3'),
      hi: require('../../assets/audio/scripted-scholarship-video/hi/alert.mp3'),
    },
    verify: {
      en: require('../../assets/audio/scripted-scholarship-video/en/verify.mp3'),
      hi: require('../../assets/audio/scripted-scholarship-video/hi/verify.mp3'),
    },
  },
  'scripted-relative-voice-note': {
    alert: {
      en: require('../../assets/audio/scripted-relative-voice-note/en/alert.mp3'),
      hi: require('../../assets/audio/scripted-relative-voice-note/hi/alert.mp3'),
    },
    verify: {
      en: require('../../assets/audio/scripted-relative-voice-note/en/verify.mp3'),
      hi: require('../../assets/audio/scripted-relative-voice-note/hi/verify.mp3'),
    },
  },
};

export interface CallerAudioHandle {
  play(audioId: string): void;
  stop(): void;
}

export interface CallerCallControls {
  incoming: boolean;
  answer(): void;
  bindAudio(handle: CallerAudioHandle | null): void;
}

export function CallerAudioPlayer({ call, audioId, scenarioId, voiceNote, answerLabel }: {
  call: CallerCallControls;
  audioId: string;
  scenarioId: string;
  voiceNote: boolean;
  answerLabel?: string;
}) {
  const { lang, t, muted, isPaused } = useGame();
  const assets = audioByScenario[scenarioId];
  const alert = assets?.alert?.[lang];
  const verify = assets?.verify?.[lang];
  const note = lang === 'ta' ? t.callerCaptionsOnly
    : muted ? t.callerAudioMuted
    : !assets?.[audioId]?.[lang] ? t.callerAudioUnavailable : null;
  if (isPaused) return null;
  return (
    <View style={styles.actions}>
      {call.incoming && (
        <MotionPressable accessibilityRole="button" onPress={call.answer} style={[styles.button, !voiceNote && styles.answer]}>
          <Text style={[styles.buttonText, !voiceNote && styles.answerText, { fontFamily: getBodyFont(lang, '700') }]}>
            {answerLabel ?? t.callerAnswer}
          </Text>
        </MotionPressable>
      )}
      {note ? <AudioNote>{note}</AudioNote> : (
        <PlayableCall key={lang} bindAudio={call.bindAudio} alert={alert} verify={verify} audioId={audioId} incoming={call.incoming} />
      )}
    </View>
  );
}

function AudioNote({ children }: { children: string }) {
  const { lang } = useGame();
  return (
    <Text accessibilityLiveRegion="polite" style={[styles.note, { fontFamily: getBodyFont(lang, '600') }]}>
      {children}
    </Text>
  );
}

function PlayableCall({ alert, verify, audioId, incoming, bindAudio }: {
  alert?: number;
  verify?: number;
  audioId: string;
  incoming: boolean;
  bindAudio(handle: CallerAudioHandle | null): void;
}) {
  const { lang, t } = useGame();
  // Keep both lines ready so Answer and Press 1 can play audio within their tap handlers.
  const alertPlayer = useAudioPlayer(alert);
  const verifyPlayer = useAudioPlayer(verify);
  const alertStatus = useAudioPlayerStatus(alertPlayer);
  const verifyStatus = useAudioPlayerStatus(verifyPlayer);
  const status = audioId === 'verify' ? verifyStatus : alertStatus;
  const [failedLine, setFailedLine] = useState<string>();
  const active = useRef(false);
  const pendingPlayback = useRef(0);
  const started = useRef(new Set<string>());

  const stop = useCallback(() => {
    pendingPlayback.current++;
    alertPlayer.pause();
    verifyPlayer.pause();
  }, [alertPlayer, verifyPlayer]);

  useEffect(() => {
    active.current = true;
    const subscription = AppState.addEventListener('change', state => {
      active.current = state === 'active';
      if (!active.current) stop();
    });
    return () => {
      active.current = false;
      subscription.remove();
    };
  }, [stop]);

  const play = useCallback((id: string) => {
    if (!active.current || (id !== 'alert' && id !== 'verify')) return;
    if ((id === 'alert' ? alert : verify) === undefined) return;
    const player = id === 'verify' ? verifyPlayer : alertPlayer;
    stop();
    const request = pendingPlayback.current;
    const fail = () => {
      if (active.current && pendingPlayback.current === request) setFailedLine(id);
    };
    const start = () => {
      if (!active.current || pendingPlayback.current !== request) return;
      try {
        player.play();
        started.current.add(id);
      } catch {
        fail();
      }
    };
    if (started.current.has(id)) {
      void player.seekTo(0).then(start, fail);
    } else {
      start();
    }
  }, [alert, alertPlayer, stop, verify, verifyPlayer]);
  useEffect(() => {
    bindAudio({ play, stop });
    return () => bindAudio(null);
  }, [bindAudio, play, stop]);

  if (failedLine === audioId || status.error) return <AudioNote>{t.callerAudioUnavailable}</AudioNote>;
  if (incoming) return null;
  const label = status.playing ? t.callerAudioStop : t.callerAudioReplay;
  return (
    <MotionPressable accessibilityRole="button" onPress={status.playing ? stop : () => play(audioId)} style={styles.button}>
      <Text style={[styles.buttonText, { fontFamily: getBodyFont(lang, '700') }]}>{label}</Text>
    </MotionPressable>
  );
}

const styles = StyleSheet.create({
  actions: {
    width: '100%',
    alignItems: 'center',
    gap: 8,
  },
  button: {
    alignSelf: 'center',
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: RADII.sm,
    backgroundColor: TOKENS.accentTint,
  },
  answer: {
    paddingHorizontal: 22,
    backgroundColor: TOKENS.success,
  },
  answerText: { color: TOKENS.white },
  buttonText: { color: TOKENS.ink, fontSize: 13, textAlign: 'center' },
  note: { color: '#CBD5E1', fontSize: 12, textAlign: 'center' },
});
