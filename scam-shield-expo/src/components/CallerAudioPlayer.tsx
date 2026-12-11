import React, { useEffect, useRef, useState } from 'react';
import { AppState, StyleSheet, Text } from 'react-native';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { MotionPressable } from '@/components/MotionPressable';
import { useGame } from '@/engine/gameStore';
import { RADII, TOKENS, getBodyFont, type LanguageCode } from '@/theme/tokens';

const cardAlertAudio: Partial<Record<string, Partial<Record<LanguageCode, number>>>> = {
  alert: {
    en: require('../../assets/audio/ai-caller-card-alert/en/alert.mp3'),
    hi: require('../../assets/audio/ai-caller-card-alert/hi/alert.mp3'),
  },
  verify: {
    en: require('../../assets/audio/ai-caller-card-alert/en/verify.mp3'),
    hi: require('../../assets/audio/ai-caller-card-alert/hi/verify.mp3'),
  },
};

export function CallerAudioPlayer({ scenarioId, audioId }: { scenarioId: string; audioId: string }) {
  const { lang, t, muted, isPaused } = useGame();
  const source = scenarioId === 'ai-caller-card-alert' ? cardAlertAudio[audioId]?.[lang] : undefined;

  if (lang === 'ta') return <AudioNote>{t.callerCaptionsOnly}</AudioNote>;
  if (muted) return <AudioNote>{t.callerAudioMuted}</AudioNote>;
  if (!source) return <AudioNote>{t.callerAudioUnavailable}</AudioNote>;
  if (isPaused) return null;
  return <PlayableClip key={`${scenarioId}:${audioId}:${lang}`} source={source} />;
}

function AudioNote({ children }: { children: string }) {
  const { lang } = useGame();
  return (
    <Text accessibilityLiveRegion="polite" style={[styles.note, { fontFamily: getBodyFont(lang, '600') }]}>
      {children}
    </Text>
  );
}

function PlayableClip({ source }: { source: number }) {
  const { lang, t } = useGame();
  const player = useAudioPlayer(source);
  const status = useAudioPlayerStatus(player);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const active = useRef(false);

  useEffect(() => {
    active.current = true;
    const subscription = AppState.addEventListener('change', state => {
      active.current = state === 'active';
      if (!active.current) player.pause();
    });
    return () => {
      active.current = false;
      subscription.remove();
    };
  }, [player]);

  const onPress = async () => {
    try {
      if (status.playing) {
        player.pause();
        return;
      }
      if (started) await player.seekTo(0);
      if (!active.current) return;
      player.play();
      setStarted(true);
    } catch {
      if (active.current) setFailed(true);
    }
  };

  if (failed || status.error) return <AudioNote>{t.callerAudioUnavailable}</AudioNote>;
  const label = status.playing ? t.callerAudioStop : started ? t.callerAudioReplay : t.callerAudioPlay;
  return (
    <MotionPressable accessibilityRole="button" onPress={() => void onPress()} style={styles.button}>
      <Text style={[styles.buttonText, { fontFamily: getBodyFont(lang, '700') }]}>{label}</Text>
    </MotionPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'center',
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: RADII.sm,
    backgroundColor: TOKENS.accentTint,
  },
  buttonText: { color: TOKENS.ink, fontSize: 13, textAlign: 'center' },
  note: { color: '#CBD5E1', fontSize: 12, textAlign: 'center' },
});
