// Synthesized Web Audio API sound effects for HotSeat (zero external assets)

class SoundFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  _ensureCtx() {
    if (!this.enabled) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
  }

  isEnabled() {
    return this.enabled;
  }

  _tone(freq, startOffset, duration, type = 'sine', volume = 0.15) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  _noiseBurst(startOffset, duration, volume = 0.08, highpass = 1200) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const sampleRate = ctx.sampleRate;
    const frameCount = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = ctx.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (frameCount * 0.45));
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = highpass;

    const gain = ctx.createGain();
    const now = ctx.currentTime + startOffset;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
  }

  playTick() {
    this._tone(620, 0, 0.055, 'sine', 0.08);
  }

  playUrgentTick() {
    this._tone(880, 0, 0.07, 'triangle', 0.12);
    this._tone(1100, 0.03, 0.05, 'sine', 0.07);
  }

  playVoteIn() {
    this._tone(520, 0, 0.07, 'sine', 0.1);
    this._tone(780, 0.05, 0.09, 'triangle', 0.11);
  }

  playDrumrollAndPop() {
    // Quick 0.45s snare roll buildup + punchy reveal pop chord
    const hits = 9;
    for (let i = 0; i < hits; i++) {
      const t = i * 0.048;
      const vol = 0.04 + (i / hits) * 0.08;
      this._noiseBurst(t, 0.04, vol, 1400);
      this._tone(130 + i * 12, t, 0.045, 'triangle', vol * 0.9);
    }
    const popAt = hits * 0.048 + 0.04;
    this._tone(392.0, popAt, 0.24, 'triangle', 0.18); // G4
    this._tone(523.25, popAt + 0.03, 0.28, 'triangle', 0.2); // C5
    this._tone(659.25, popAt + 0.06, 0.34, 'triangle', 0.2); // E5
    this._tone(783.99, popAt + 0.09, 0.42, 'sine', 0.22); // G5
  }

  playFanfare() {
    const notes = [
      { f: 523.25, t: 0.0, d: 0.14 },
      { f: 659.25, t: 0.12, d: 0.14 },
      { f: 783.99, t: 0.24, d: 0.14 },
      { f: 1046.5, t: 0.36, d: 0.22 },
      { f: 783.99, t: 0.56, d: 0.14 },
      { f: 1046.5, t: 0.7, d: 0.55 },
    ];
    for (const n of notes) {
      this._tone(n.f, n.t, n.d, 'triangle', 0.2);
      this._tone(n.f * 0.5, n.t, n.d, 'sine', 0.1);
    }
  }
}

export const sfx = new SoundFX();
