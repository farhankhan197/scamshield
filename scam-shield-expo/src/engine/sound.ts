import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import type { ScreenUIType } from '@/data/scenarios.schema';

export type SoundCue =
  | 'click'
  | 'deviceSelect'
  | 'inspect'
  | 'notify'
  | 'ring'
  | 'flagPing'
  | 'pass'
  | 'nearmiss'
  | 'fail'
  | 'levelUp'
  | 'tick';

const SOUND_ASSETS: Record<SoundCue, number> = {
  click: require('../../assets/sfx/click.wav'),
  deviceSelect: require('../../assets/sfx/device_select.wav'),
  inspect: require('../../assets/sfx/inspect.wav'),
  notify: require('../../assets/sfx/notify.wav'),
  ring: require('../../assets/sfx/ring.wav'),
  flagPing: require('../../assets/sfx/flag_ping.wav'),
  pass: require('../../assets/sfx/pass.wav'),
  nearmiss: require('../../assets/sfx/nearmiss.wav'),
  fail: require('../../assets/sfx/fail.wav'),
  levelUp: require('../../assets/sfx/level_up.wav'),
  tick: require('../../assets/sfx/tick.wav'),
};

class SoundController {
  private players: Partial<Record<SoundCue, AudioPlayer>> = {};
  private muted = false;
  private unlocked = false;

  setMuted(nextMuted: boolean) {
    this.muted = nextMuted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  async unlock(): Promise<void> {
    if (this.unlocked) return;
    this.unlocked = true;
    try {
      await setAudioModeAsync({
        playsInSilentMode: true,
        interruptionMode: 'mixWithOthers',
      });
    } catch {
      // Safe fallback on web/environments where audio mode is ignored
    }
  }

  private getPlayer(cue: SoundCue): AudioPlayer | null {
    try {
      if (!this.players[cue]) {
        this.players[cue] = createAudioPlayer(SOUND_ASSETS[cue]);
      }
      return this.players[cue] ?? null;
    } catch {
      return null;
    }
  }

  play(cue: SoundCue): void {
    if (this.muted) return;
    void this.unlock();
    const player = this.getPlayer(cue);
    if (!player) return;
    try {
      player.volume = cue === 'tick' ? 0.55 : 0.85;
      void player.seekTo(0).then(() => {
        player.play();
      }).catch(() => {
        player.play();
      });
    } catch {
      // Ignore audio playback issues gracefully
    }
  }

  playStepArrival(uiType: ScreenUIType): void {
    if (
      uiType === 'voice_call' ||
      uiType === 'voice_call_2' ||
      uiType === 'video_arrest' ||
      uiType === 'video_arrest_2' ||
      uiType === 'fake_otp_call' ||
      uiType === 'support_screenshare_call' ||
      uiType === 'trai_ivr_call' ||
      uiType === 'deepfake_meet_call'
    ) {
      this.play('ring');
    } else {
      this.play('notify');
    }
  }
}

export const SoundFX = new SoundController();
