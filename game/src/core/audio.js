// Procedural WebAudio: no audio files, everything is oscillators.
// A warm chime for a find, a dull thud for a miss, a soft lantern
// ambience underneath, and a little arpeggio when a case closes.

export class ArchiveAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.ambience = null;
  }
  ensure() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      this.master.connect(this.ctx.destination);
      this.startAmbience();
    } catch { this.ctx = null; }
  }
  startAmbience() {
    if (!this.ctx || this.ambience) return;
    const ctx = this.ctx;
    const gain = ctx.createGain();
    gain.gain.value = 0.016;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    const oscA = ctx.createOscillator();
    oscA.type = 'sine';
    oscA.frequency.value = 110;
    const oscB = ctx.createOscillator();
    oscB.type = 'sine';
    oscB.frequency.value = 164.8;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.006;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    oscA.connect(filter); oscB.connect(filter);
    filter.connect(gain); gain.connect(this.master);
    oscA.start(); oscB.start(); lfo.start();
    this.ambience = { gain };
  }
  tone(freq, dur, type = 'sine', vol = 0.2, delay = 0, slideTo = null) {
    if (!this.ctx || this.muted) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain); gain.connect(this.master);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  }
  found(combo = 1) {
    const base = 660 * Math.pow(1.059, Math.min(combo, 8));
    this.tone(base, 0.34, 'sine', 0.22);
    this.tone(base * 1.5, 0.42, 'sine', 0.14, 0.06);
    this.tone(base * 2, 0.3, 'triangle', 0.07, 0.12);
  }
  miss() {
    this.tone(118, 0.28, 'sine', 0.3, 0, 72);
    this.tone(59, 0.34, 'triangle', 0.22, 0.02, 44);
  }
  hint() {
    this.tone(880, 0.5, 'sine', 0.1, 0, 1320);
    this.tone(440, 0.6, 'triangle', 0.06, 0.08, 660);
  }
  complete() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.55, 'triangle', 0.16, i * 0.11));
    this.tone(261.6, 0.9, 'sine', 0.1, 0);
  }
  failed() {
    [392, 329.6, 261.6, 196].forEach((f, i) => this.tone(f, 0.5, 'sine', 0.14, i * 0.16));
  }
  tick() { this.tone(1560, 0.06, 'square', 0.03); }
  toggleMute() {
    this.muted = !this.muted;
    if (this.master) this.master.gain.value = this.muted ? 0 : 0.5;
    return this.muted;
  }
}
