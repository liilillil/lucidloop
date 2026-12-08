// Lightweight Web Audio API sound synthesizer for LUCID LOOP
// No external sound files required; cleanly respects user settings.

class LucidAudio {
  constructor() {
    this.ctx = null;
    this.sfxEnabled = true;
    this.bgmEnabled = false;
    this.bgmTimer = null;
    this.bgmStep = 0;
  }

  ensureCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setSettings({ sfx, bgm }) {
    this.sfxEnabled = Boolean(sfx);
    const prevBgm = this.bgmEnabled;
    this.bgmEnabled = Boolean(bgm);
    if (this.bgmEnabled && !prevBgm) {
      this.startBgm();
    } else if (!this.bgmEnabled && prevBgm) {
      this.stopBgm();
    }
  }

  tone(freq, duration = 0.12, type = 'sine', gainVal = 0.09, delay = 0) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.tone(540, 0.07, 'triangle', 0.07);
  }

  playSelect() {
    this.tone(660, 0.08, 'sine', 0.07);
  }

  playSwap() {
    this.tone(420, 0.08, 'sine', 0.06);
    this.tone(520, 0.08, 'sine', 0.06, 0.04);
  }

  playInvalid() {
    this.tone(240, 0.1, 'triangle', 0.07);
    this.tone(190, 0.12, 'triangle', 0.06, 0.06);
  }

  playMatch(combo = 1) {
    const base = 523.25 * Math.pow(1.122, Math.min(combo - 1, 6));
    this.tone(base, 0.14, 'sine', 0.08, 0);
    this.tone(base * 1.25, 0.16, 'triangle', 0.07, 0.05);
    this.tone(base * 1.5, 0.2, 'sine', 0.07, 0.1);
  }

  playHammer() {
    this.tone(180, 0.14, 'square', 0.07, 0);
    this.tone(440, 0.12, 'triangle', 0.06, 0.04);
  }

  playBomb() {
    this.tone(130, 0.28, 'sawtooth', 0.08, 0);
    this.tone(90, 0.34, 'triangle', 0.09, 0.04);
  }

  playShuffle() {
    [440, 554, 659, 880].forEach((f, idx) => {
      this.tone(f, 0.09, 'sine', 0.05, idx * 0.045);
    });
  }

  playClear() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      this.tone(f, 0.24, 'triangle', 0.08, idx * 0.09);
    });
  }

  playFail() {
    const notes = [440, 392, 349.23, 293.66];
    notes.forEach((f, idx) => {
      this.tone(f, 0.22, 'sine', 0.07, idx * 0.11);
    });
  }

  startBgm() {
    if (this.bgmTimer) return;
    // Soft music-box lullaby arpeggio
    const scale = [523.25, 659.25, 783.99, 987.77, 783.99, 659.25, 587.33, 493.88];
    this.bgmTimer = setInterval(() => {
      if (!this.bgmEnabled) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const f = scale[this.bgmStep % scale.length];
      this.bgmStep++;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.025, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.7);
    }, 680);
  }

  stopBgm() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}

export const audio = new LucidAudio();
