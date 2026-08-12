// Web Audio API engine for generating ambient sounds procedurally
// Produces real, audible soundscapes in the browser

type ActiveSound = {
  id: string;
  gain: GainNode;
  nodes: AudioNode[];
  volume: number;
};

class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private active: Map<string, ActiveSound> = new Map();
  private _masterVolume = 0.6;

  private ensureContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this._masterVolume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  }

  setMasterVolume(v: number) {
    this._masterVolume = v;
    if (this.masterGain) this.masterGain.gain.value = v;
  }

  getMasterVolume() { return this._masterVolume; }

  isPlaying(id?: string) {
    if (id) return this.active.has(id);
    return this.active.size > 0;
  }

  getActiveIds() { return Array.from(this.active.keys()); }

  setVolume(id: string, v: number) {
    const a = this.active.get(id);
    if (a) {
      a.volume = v;
      a.gain.gain.setTargetAtTime(v, this.ctx!.currentTime, 0.1);
    }
  }

  stop(id: string) {
    const a = this.active.get(id);
    if (!a || !this.ctx) return;
    a.gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.3);
    setTimeout(() => {
      a.nodes.forEach((n) => { try { (n as any).stop?.(); } catch {} try { n.disconnect(); } catch {} });
      a.gain.disconnect();
    }, 500);
    this.active.delete(id);
  }

  stopAll() {
    Array.from(this.active.keys()).forEach((id) => this.stop(id));
  }

  play(id: string, params: any, volume = 0.5) {
    if (this.active.has(id)) return;
    const ctx = this.ensureContext();
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(this.masterGain!);
    gain.gain.setTargetAtTime(volume, ctx.currentTime, 0.4);

    const nodes: AudioNode[] = [];
    const type = params.type;

    if (type === "noise" || type === "rain" || type === "waves" || type === "fire" || type === "forest") {
      // Pink/brown noise via buffer
      const bufferSize = 2 * ctx.sampleRate;
      const buffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const data = buffer.getChannelData(ch);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          if (type === "fire" || type === "noise") {
            b0 = 0.99765 * b0 + white * 0.0990460;
            b1 = 0.96300 * b1 + white * 0.2965164;
            b2 = 0.57000 * b2 + white * 1.0526913;
            data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.15;
          } else {
            b0 = 0.99886 * b0 + white * 0.0555179;
            b1 = 0.99332 * b1 + white * 0.0750759;
            b2 = 0.96900 * b2 + white * 0.1538520;
            b3 = 0.86650 * b3 + white * 0.3104856;
            b4 = 0.55000 * b4 + white * 0.5329522;
            b5 = -0.7616 * b5 - white * 0.0168980;
            data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
            b6 = white * 0.115926;
          }
        }
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = params.filterFreq || 2000;
      filter.Q.value = 0.7;

      // Add slow modulation for waves/forest
      if (type === "waves") {
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 0.15;
        lfoGain.gain.value = 600;
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        lfo.start();
        nodes.push(lfo, lfoGain);
      }

      src.connect(filter);
      filter.connect(gain);
      src.start();
      nodes.push(src, filter);
    } else if (type === "binaural") {
      // Two oscillators with slight frequency difference
      const leftOsc = ctx.createOscillator();
      const rightOsc = ctx.createOscillator();
      leftOsc.type = "sine";
      rightOsc.type = "sine";
      leftOsc.frequency.value = params.baseFreq;
      rightOsc.frequency.value = params.baseFreq + params.beatFreq;

      const merger = ctx.createChannelMerger(2);
      const leftGain = ctx.createGain();
      const rightGain = ctx.createGain();
      leftGain.gain.value = 0.25;
      rightGain.gain.value = 0.25;
      leftOsc.connect(leftGain).connect(merger, 0, 0);
      rightOsc.connect(rightGain).connect(merger, 0, 1);
      merger.connect(gain);

      // Add subtle pink noise layer
      const bufferSize = 2 * ctx.sampleRate;
      const buffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const data = buffer.getChannelData(ch);
        let b0 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + white * 0.03;
          data[i] = b0 * 0.3;
        }
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;
      const nGain = ctx.createGain();
      nGain.gain.value = 0.15;
      noise.connect(nGain).connect(gain);
      noise.start();

      leftOsc.start();
      rightOsc.start();
      nodes.push(leftOsc, rightOsc, merger, leftGain, rightGain, noise, nGain);
    } else if (type === "tone") {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = params.baseFreq;
      const g = ctx.createGain();
      g.gain.value = 0.15;
      osc.connect(g).connect(gain);
      osc.start();
      nodes.push(osc, g);
    } else if (type === "chord") {
      // Simple ambient pad - multiple detuned oscillators
      const freqs = [params.baseFreq, params.baseFreq * 1.25, params.baseFreq * 1.5, params.baseFreq * 2];
      freqs.forEach((f) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.value = f;
        const g = ctx.createGain();
        g.gain.value = 0.06;
        osc.connect(g).connect(gain);
        osc.start();
        nodes.push(osc, g);
      });
    }

    this.active.set(id, { id, gain, nodes, volume });
  }
}

export const audioEngine = new AudioEngine();
