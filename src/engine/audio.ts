/**
 * Cozy Chiptune & Lo-Fi Web Audio API Synthesizer for PIXEL PET LIFE.
 * Produces original gentle melodies and SFX without external audio files.
 */

import { RoomBgmMotif } from '../types/game';

export type BgmTheme = 'room' | 'shop' | 'arcade' | 'event' | 'none';

class CozyAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private bgmTimer: number | null = null;
  private currentTheme: BgmTheme = 'none';
  private currentMotif: RoomBgmMotif = 'cozy';
  private stepIdx = 0;

  private masterVol = 0.7;
  private bgmVol = 0.45;
  private sfxVol = 0.75;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.bgmGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.bgmGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.applyVolumes();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock() {
    this.ensureContext();
  }

  public setSettings(master: number, bgm: number, sfx: number, muted: boolean) {
    this.masterVol = master;
    this.bgmVol = bgm;
    this.sfxVol = sfx;
    this.muted = muted;
    this.applyVolumes();
  }

  private applyVolumes() {
    if (!this.ctx || !this.masterGain || !this.bgmGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.setValueAtTime(this.muted ? 0 : this.masterVol, now);
    this.bgmGain.gain.setValueAtTime(this.bgmVol * 0.25, now);
    this.sfxGain.gain.setValueAtTime(this.sfxVol * 0.45, now);
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    target: 'bgm' | 'sfx',
    gainLevel: number = 0.25,
    delay: number = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const dest = target === 'bgm' ? this.bgmGain : this.sfxGain;
    if (!dest) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(gainLevel, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(env);
    env.connect(dest);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public startBgm(theme: BgmTheme, motif: RoomBgmMotif = 'cozy') {
    if (theme === this.currentTheme && (theme !== 'room' || motif === this.currentMotif)) return;
    this.stopBgm();
    this.currentTheme = theme;
    this.currentMotif = motif;
    if (theme === 'none') return;

    const roomMelodies: Record<RoomBgmMotif, number[]> = {
      cozy: [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46, 523.25, 659.25, 783.99, 1046.5],
      woodland: [440.0, 523.25, 659.25, 523.25, 493.88, 587.33, 739.99, 587.33],
      garden: [587.33, 739.99, 880.0, 783.99, 659.25, 739.99, 987.77, 880.0],
      aqua: [440.0, 587.33, 659.25, 880.0, 783.99, 659.25, 587.33, 493.88],
      bamboo: [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 523.25],
      snow: [659.25, 783.99, 987.77, 1174.66, 987.77, 783.99, 659.25, 587.33],
      starlight: [392.0, 493.88, 587.33, 739.99, 659.25, 587.33, 493.88, 440.0],
      playful: [523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33]
    };

    const melodies: Record<Exclude<BgmTheme, 'none'>, number[]> = {
      room: roomMelodies[motif] || roomMelodies.cozy,
      shop: [587.33, 739.99, 880.0, 739.99, 659.25, 783.99, 987.77, 783.99],
      arcade: [659.25, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25],
      event: [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33]
    };

    const tempoMs =
      theme === 'arcade'
        ? 230
        : theme === 'shop'
        ? 340
        : motif === 'playful'
        ? 380
        : motif === 'aqua' || motif === 'bamboo'
        ? 500
        : 440;
    const notes = melodies[theme];

    this.bgmTimer = window.setInterval(() => {
      if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
      const note = notes[this.stepIdx % notes.length];
      const wave: OscillatorType =
        theme === 'arcade' ? 'square' : motif === 'snow' || motif === 'aqua' ? 'sine' : 'triangle';
      this.playTone(note, (tempoMs / 1000) * 0.85, wave, 'bgm', 0.14);
      if (this.stepIdx % 2 === 0) {
        this.playTone(note / 2, (tempoMs / 1000) * 1.4, 'sine', 'bgm', 0.11);
      }
      this.stepIdx += 1;
    }, tempoMs);
  }

  public stopBgm() {
    if (this.bgmTimer !== null) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    this.currentTheme = 'none';
  }

  public playUiClick() {
    this.playTone(680, 0.06, 'triangle', 'sfx', 0.2);
  }

  public playPetHappy() {
    this.playTone(587.33, 0.08, 'sine', 'sfx', 0.25, 0);
    this.playTone(880.0, 0.12, 'sine', 'sfx', 0.25, 0.07);
  }

  public playEat() {
    this.playTone(360, 0.06, 'square', 'sfx', 0.14, 0);
    this.playTone(440, 0.06, 'square', 'sfx', 0.14, 0.08);
    this.playTone(520, 0.08, 'triangle', 'sfx', 0.18, 0.16);
  }

  public playBath() {
    this.playTone(520, 0.09, 'sine', 'sfx', 0.18, 0);
    this.playTone(660, 0.09, 'sine', 'sfx', 0.18, 0.07);
    this.playTone(820, 0.11, 'sine', 'sfx', 0.18, 0.14);
  }

  public playCoin() {
    this.playTone(987.77, 0.07, 'square', 'sfx', 0.16, 0);
    this.playTone(1318.51, 0.18, 'square', 'sfx', 0.18, 0.07);
  }

  public playAchievement() {
    this.playTone(523.25, 0.1, 'triangle', 'sfx', 0.24, 0);
    this.playTone(659.25, 0.1, 'triangle', 'sfx', 0.24, 0.1);
    this.playTone(783.99, 0.1, 'triangle', 'sfx', 0.24, 0.2);
    this.playTone(1046.5, 0.26, 'triangle', 'sfx', 0.28, 0.3);
  }

  public playNote(freq: number) {
    this.playTone(freq, 0.15, 'triangle', 'sfx', 0.25, 0);
  }
}

export const soundEngine = new CozyAudioEngine();
