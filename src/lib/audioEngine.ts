import { Track } from '../data/artistData';

/**
 * Safe Web Audio API polyphonic synthesizer used for interactive track playback
 * without relying on external audio files that may fail to load on static hosts.
 */
class StudioAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private schedulerId: number | null = null;
  private currentTrack: Track | null = null;
  private stepIndex = 0;
  private isPlaying = false;
  private volume = 0.72;
  private muted = false;
  private frequencyData: Uint8Array<ArrayBuffer> = new Uint8Array(new ArrayBuffer(64));

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.84;

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.ratio.value = 3.5;

      this.masterGain.gain.value = this.muted ? 0 : this.volume * 0.4;
      this.masterGain.connect(compressor);
      compressor.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
      this.frequencyData = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Ignore resume rejections before user gesture.
      });
    }
    return this.ctx;
  }

  public setVolume(value: number, muted = false): void {
    this.volume = Math.max(0, Math.min(1, value));
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      const target = this.muted ? 0 : this.volume * 0.4;
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.04);
    }
  }

  public start(track: Track, initialStep = 0): void {
    this.stop();
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.currentTrack = track;
    this.stepIndex = initialStep;
    this.isPlaying = true;

    const eighthMs = (60 / track.synth.bpm / 2) * 1000;

    // Trigger first bar immediately so sound begins with zero latency
    this.triggerStep(this.stepIndex);
    this.stepIndex += 1;

    this.schedulerId = window.setInterval(() => {
      if (!this.isPlaying || !this.currentTrack) return;
      this.triggerStep(this.stepIndex);
      this.stepIndex += 1;
    }, eighthMs);
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
  }

  public getFrequencyLevels(barCount = 28): number[] {
    if (!this.analyser || !this.isPlaying) {
      return new Array(barCount).fill(0.08);
    }
    this.analyser.getByteFrequencyData(this.frequencyData);
    const levels: number[] = [];
    const usableBins = Math.max(1, Math.floor(this.frequencyData.length * 0.65));
    for (let i = 0; i < barCount; i++) {
      const binIndex = Math.min(usableBins - 1, Math.floor((i / barCount) * usableBins));
      const raw = this.frequencyData[binIndex] / 255;
      levels.push(Math.max(0.08, raw));
    }
    return levels;
  }

  private triggerStep(step: number): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    const track = this.currentTrack;
    if (!ctx || !master || !track) return;

    const now = ctx.currentTime;
    const { bpm, chords, bassline, arpeggio, cutoffHz, waveform } = track.synth;
    const eighthSec = 60 / bpm / 2;
    const barIndex = Math.floor(step / 8) % chords.length;
    const stepInBar = step % 8;

    // Lush analog chord pad at the start of every bar
    if (stepInBar === 0) {
      const chord = chords[barIndex];
      const padDuration = eighthSec * 8.2;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(cutoffHz * 0.65, now);
      filter.frequency.linearRampToValueAtTime(cutoffHz, now + padDuration * 0.35);
      filter.frequency.linearRampToValueAtTime(cutoffHz * 0.55, now + padDuration);
      filter.Q.value = 1.1;

      const padGain = ctx.createGain();
      padGain.gain.setValueAtTime(0.0001, now);
      padGain.gain.linearRampToValueAtTime(0.11, now + 0.35);
      padGain.gain.exponentialRampToValueAtTime(0.0001, now + padDuration);

      filter.connect(padGain);
      padGain.connect(master);

      chord.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = waveform;
        // Subtle tape-chorus detune between voices
        osc.frequency.value = freq;
        osc.detune.value = (idx % 2 === 0 ? -1 : 1) * 4.5;
        osc.connect(filter);
        osc.start(now);
        osc.stop(now + padDuration + 0.05);
      });

      // Warm sub-bass root note
      const bassOsc = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bassOsc.type = 'sine';
      bassOsc.frequency.value = bassline[barIndex];
      bassGain.gain.setValueAtTime(0.0001, now);
      bassGain.gain.linearRampToValueAtTime(0.24, now + 0.08);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + eighthSec * 7.6);
      bassOsc.connect(bassGain);
      bassGain.connect(master);
      bassOsc.start(now);
      bassOsc.stop(now + eighthSec * 7.8);
    }

    // Soft analog kick pulse on beats 1 and 3
    if (stepInBar === 0 || stepInBar === 4) {
      const kickOsc = ctx.createOscillator();
      const kickGain = ctx.createGain();
      kickOsc.type = 'sine';
      kickOsc.frequency.setValueAtTime(118, now);
      kickOsc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
      kickGain.gain.setValueAtTime(0.28, now);
      kickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
      kickOsc.connect(kickGain);
      kickGain.connect(master);
      kickOsc.start(now);
      kickOsc.stop(now + 0.26);
    }

    // Sparse delicate chime arpeggio
    if (stepInBar === 0 || stepInBar === 2 || stepInBar === 3 || stepInBar === 6) {
      const noteFreq = arpeggio[(stepInBar + barIndex * 2) % arpeggio.length];
      const arpOsc = ctx.createOscillator();
      const arpFilter = ctx.createBiquadFilter();
      const arpGain = ctx.createGain();

      arpOsc.type = 'sine';
      arpOsc.frequency.value = noteFreq;
      arpFilter.type = 'lowpass';
      arpFilter.frequency.value = cutoffHz * 1.9;

      const noteLen = eighthSec * 2.2;
      arpGain.gain.setValueAtTime(0.0001, now);
      arpGain.gain.linearRampToValueAtTime(0.075, now + 0.02);
      arpGain.gain.exponentialRampToValueAtTime(0.0001, now + noteLen);

      arpOsc.connect(arpFilter);
      arpFilter.connect(arpGain);
      arpGain.connect(master);
      arpOsc.start(now);
      arpOsc.stop(now + noteLen + 0.04);
    }
  }
}

export const audioEngine = new StudioAudioEngine();

export function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
