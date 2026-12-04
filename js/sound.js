class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  isMuted() {
    return this.muted;
  }

  _ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _playTone(freq, duration, type = 'sine', delay = 0, gainVal = 0.14) {
    const ctx = this._ensureContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(gainVal, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  playFlip() {
    this._playTone(340, 0.08, 'triangle', 0, 0.08);
  }

  playMatch() {
    this._playTone(440, 0.12, 'sine', 0, 0.12);
    this._playTone(554.37, 0.16, 'sine', 0.09, 0.12);
  }

  playCorrect() {
    this._playTone(523.25, 0.13, 'triangle', 0, 0.14);
    this._playTone(659.25, 0.13, 'triangle', 0.1, 0.14);
    this._playTone(783.99, 0.22, 'triangle', 0.2, 0.16);
  }

  playWrong() {
    this._playTone(260, 0.18, 'sawtooth', 0, 0.1);
    this._playTone(195, 0.28, 'sawtooth', 0.14, 0.1);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this._playTone(freq, idx === notes.length - 1 ? 0.45 : 0.15, 'triangle', idx * 0.12, 0.16);
    });
  }
}

export const sound = new SoundEngine();
