// Procedural Web Audio API synthesizer — 0 external audio files required.

class CosmicAudio {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.droneNodes = [];
    this.master = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.24;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.ensureContext();
      this.startDrone();
      this.playTone(440, 0.08, "sine", 0.08, 660);
    } else {
      this.stopDrone();
    }
    return this.enabled;
  }

  startDrone() {
    const ctx = this.ensureContext();
    if (!ctx || this.droneNodes.length > 0) return;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 210;
    filter.Q.value = 2.2;

    const droneGain = ctx.createGain();
    droneGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    droneGain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 1.8);

    // Subtle LFO slowly sweeping the filter cutoff for an ethereal space pad
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.09;
    lfoGain.gain.value = 95;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    const freqs = [55, 82.41, 110.2, 164.81];
    const oscs = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.value = freq;
      osc.detune.value = (idx - 1.5) * 4.5;
      g.gain.value = idx === 0 ? 0.36 : 0.14;
      osc.connect(g);
      g.connect(filter);
      osc.start();
      return osc;
    });

    filter.connect(droneGain);
    droneGain.connect(this.master);

    this.droneNodes = [...oscs, lfo, droneGain, filter, lfoGain];
  }

  stopDrone() {
    if (!this.ctx || this.droneNodes.length === 0) return;
    const now = this.ctx.currentTime;
    for (const node of this.droneNodes) {
      if (node.gain && node instanceof GainNode) {
        try {
          node.gain.cancelScheduledValues(now);
          node.gain.setTargetAtTime(0.0001, now, 0.15);
        } catch {}
      }
      if (typeof node.stop === "function") {
        try {
          node.stop(now + 0.55);
        } catch {}
      }
    }
    this.droneNodes = [];
  }

  playTone(freq, duration = 0.12, type = "sine", volume = 0.12, endFreq = null) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  tick() {
    this.playTone(760, 0.045, "sine", 0.04, 980);
  }

  select() {
    this.playTone(340, 0.11, "triangle", 0.08, 520);
  }

  warp() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(60, now);
    osc.frequency.exponentialRampToValueAtTime(840, now + 0.55);
    osc.frequency.exponentialRampToValueAtTime(90, now + 1.15);

    filter.type = "bandpass";
    filter.frequency.setValueAtTime(240, now);
    filter.frequency.exponentialRampToValueAtTime(2600, now + 0.5);
    filter.frequency.exponentialRampToValueAtTime(280, now + 1.15);
    filter.Q.value = 3.5;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + 1.25);
  }

  launch() {
    this.playTone(130, 0.32, "sawtooth", 0.11, 360);
    this.playTone(260, 0.24, "triangle", 0.09, 580);
  }

  boost() {
    this.playTone(220, 0.22, "sawtooth", 0.1, 680);
  }

  star(count = 1) {
    const base = 523.25 * Math.pow(1.122, count);
    this.playTone(base, 0.2, "sine", 0.13);
    window.setTimeout(() => this.playTone(base * 1.5, 0.28, "triangle", 0.1), 65);
  }

  slingshot() {
    this.playTone(290, 0.18, "sine", 0.09, 580);
  }

  crash() {
    this.playTone(120, 0.36, "sawtooth", 0.16, 36);
    this.playTone(85, 0.42, "square", 0.08, 28);
  }

  win() {
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
      window.setTimeout(() => this.playTone(n, 0.34, "triangle", 0.11), i * 75);
    });
  }

  wrong() {
    this.playTone(220, 0.22, "sawtooth", 0.09, 165);
  }
}

export const audio = new CosmicAudio();
