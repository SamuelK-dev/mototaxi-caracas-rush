export type RadioStation = 'salsa' | 'synth' | 'off';

export const RADIO_LABELS: Record<RadioStation, string> = {
  salsa: '🎺 SALSA BRAVA 99.1',
  synth: '🌆 NOCHE CARAQUEÑA 104.5',
  off: '🔇 RADIO APAGADA',
};

/**
 * Procedural Web Audio synthesizer for Mototaxi: Caracas Rush.
 * Generates engine RPM, Venezuelan moto corneta, near-miss whooshes,
 * rain ambience, ambulance siren, walkie-talkie chirp, and 2 radio stations!
 */
export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private engineOsc1: OscillatorNode | null = null;
  private engineOsc2: OscillatorNode | null = null;
  private engineGain: GainNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private rainGain: GainNode | null = null;
  private sirenOsc: OscillatorNode | null = null;
  private sirenGain: GainNode | null = null;
  private sirenTimer = 0;

  // Procedural Radio Sequencer
  private station: RadioStation = 'salsa';
  private musicTimer = 0;
  private musicStep = 0;
  private musicPlaying = false;

  private muted = false;
  private running = false;

  public unlock(): void {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.42;
      this.masterGain.connect(this.ctx.destination);
      this.setupEngine();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.42, this.ctx.currentTime, 0.03);
    }
    return this.muted;
  }

  private setupEngine(): void {
    if (!this.ctx || !this.masterGain) return;

    this.engineFilter = this.ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.frequency.value = 320;
    this.engineFilter.Q.value = 3.0;

    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0.0;

    this.engineOsc1 = this.ctx.createOscillator();
    this.engineOsc1.type = 'sawtooth';
    this.engineOsc1.frequency.value = 65;

    this.engineOsc2 = this.ctx.createOscillator();
    this.engineOsc2.type = 'square';
    this.engineOsc2.frequency.value = 32.5;

    const subGain = this.ctx.createGain();
    subGain.gain.value = 0.35;

    this.engineOsc1.connect(this.engineFilter);
    this.engineOsc2.connect(subGain);
    subGain.connect(this.engineFilter);
    this.engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.masterGain);

    this.engineOsc1.start();
    this.engineOsc2.start();

    // Soft looping procedural rain ambience
    const rainLen = this.ctx.sampleRate * 2;
    const rainBuf = this.ctx.createBuffer(1, rainLen, this.ctx.sampleRate);
    const rainData = rainBuf.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < rainLen; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.06 * white) / 1.06;
      rainData[i] = lastOut * 2.2;
    }
    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = rainBuf;
    rainSrc.loop = true;

    const rainFilter = this.ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 1450;
    rainFilter.Q.value = 0.7;

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.0;

    rainSrc.connect(rainFilter);
    rainFilter.connect(this.rainGain);
    this.rainGain.connect(this.masterGain);
    rainSrc.start();

    // Ambulance siren oscillator (WEE-WOO WEE-WOO!)
    this.sirenOsc = this.ctx.createOscillator();
    this.sirenOsc.type = 'triangle';
    this.sirenOsc.frequency.value = 660;

    this.sirenGain = this.ctx.createGain();
    this.sirenGain.gain.value = 0.0;

    this.sirenOsc.connect(this.sirenGain);
    this.sirenGain.connect(this.masterGain);
    this.sirenOsc.start();

    this.running = true;
  }

  public setSiren(active: boolean): void {
    if (!this.running || !this.ctx || !this.sirenGain || !this.sirenOsc) return;
    const now = this.ctx.currentTime;
    window.clearInterval(this.sirenTimer);
    if (!active) {
      this.sirenGain.gain.setTargetAtTime(0.0, now, 0.12);
      return;
    }

    this.sirenGain.gain.setTargetAtTime(0.2, now, 0.12);
    let hi = true;
    const toggleTone = () => {
      if (!this.ctx || !this.sirenOsc) return;
      this.sirenOsc.frequency.setTargetAtTime(hi ? 880 : 620, this.ctx.currentTime, 0.06);
      hi = !hi;
    };
    toggleTone();
    this.sirenTimer = window.setInterval(toggleTone, 420);
  }

  public getStation(): RadioStation {
    return this.station;
  }

  public cycleStation(): RadioStation {
    const order: RadioStation[] = ['salsa', 'synth', 'off'];
    const idx = order.indexOf(this.station);
    this.station = order[(idx + 1) % order.length];
    if (this.musicPlaying) {
      this.setMusicActive(this.station !== 'off');
    }
    return this.station;
  }

  public setMusicActive(active: boolean): void {
    this.musicPlaying = active;
    window.clearInterval(this.musicTimer);
    if (!active || this.station === 'off' || !this.ctx) return;

    this.musicStep = 0;
    const stepMs = this.station === 'salsa' ? 145 : 125; // ~103 BPM salsa / 120 BPM synthwave
    this.musicTimer = window.setInterval(() => {
      if (!this.ctx || !this.masterGain || this.muted || this.station === 'off') return;
      if (this.station === 'salsa') {
        this.playSalsaStep(this.musicStep);
      } else {
        this.playSynthStep(this.musicStep);
      }
      this.musicStep = (this.musicStep + 1) % 16;
    }, stepMs);
  }

  /** Groovy procedural Salsa Brava step: tumbao bass + 3-2 clave + cowbell campana + montuno piano! */
  private playSalsaStep(step: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    // 3-2 Son Clave hits on 16th steps: 0, 3, 6, 10, 12
    if ([0, 3, 6, 10, 12].includes(step)) {
      const clave = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      clave.type = 'sine';
      clave.frequency.setValueAtTime(1680, now);
      clave.frequency.exponentialRampToValueAtTime(1150, now + 0.03);
      g.gain.setValueAtTime(0.06, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      clave.connect(g);
      g.connect(this.masterGain);
      clave.start(now);
      clave.stop(now + 0.045);
    }

    // Metallic Cowbell (Campana) on strong beats
    if ([0, 4, 8, 12, 14].includes(step)) {
      const bell = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      bell.type = 'square';
      bell.frequency.setValueAtTime(step % 4 === 0 ? 785 : 587, now);
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1400;
      g.gain.setValueAtTime(0.035, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      bell.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      bell.start(now);
      bell.stop(now + 0.075);
    }

    // Syncopated Latin Tumbao Bass (Am - G - F - E7 feel)
    const bassMap: Record<number, number> = {
      0: 110.0,   // A2
      3: 164.81,  // E3
      6: 130.81,  // C3
      8: 98.0,    // G2
      11: 146.83, // D3
      14: 123.47, // B2
    };
    const bassFreq = bassMap[step];
    if (bassFreq) {
      const bass = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      bass.type = 'triangle';
      bass.frequency.setValueAtTime(bassFreq, now);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      bass.connect(g);
      g.connect(this.masterGain);
      bass.start(now);
      bass.stop(now + 0.22);
    }

    // Bright piano montuno stabs
    const pianoNotes: Record<number, number[]> = {
      2: [440, 523.25],
      5: [440, 659.25],
      9: [392, 493.88],
      13: [392, 587.33],
    };
    if (pianoNotes[step]) {
      for (const f of pianoNotes[step]) {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now);
        g.gain.setValueAtTime(0.045, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.13);
      }
    }
  }

  /** Retro Noche Caraqueña Synthwave step: pulsing arpeggio bass + kick + lead sparkle */
  private playSynthStep(step: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    // 4-on-the-floor kick
    if (step % 4 === 0) {
      const kick = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      kick.type = 'sine';
      kick.frequency.setValueAtTime(135, now);
      kick.frequency.exponentialRampToValueAtTime(42, now + 0.11);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      kick.connect(g);
      g.connect(this.masterGain);
      kick.start(now);
      kick.stop(now + 0.14);
    }

    // Driving 8th-note synthwave bassline
    if (step % 2 === 0) {
      const seq = [82.41, 82.41, 98.0, 98.0, 110.0, 110.0, 73.42, 98.0];
      const f = seq[(step / 2) % seq.length];
      const bass = this.ctx.createOscillator();
      const flt = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      bass.type = 'sawtooth';
      bass.frequency.setValueAtTime(f, now);
      flt.type = 'lowpass';
      flt.frequency.value = 540;
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      bass.connect(flt);
      flt.connect(g);
      g.connect(this.masterGain);
      bass.start(now);
      bass.stop(now + 0.18);
    }

    // Shimmering neon synth lead notes
    const leadMap: Record<number, number> = {
      0: 329.63,
      4: 392.0,
      6: 493.88,
      10: 440.0,
      12: 392.0,
      14: 329.63,
    };
    if (leadMap[step]) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(leadMap[step], now);
      const flt = this.ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.value = 1200;
      g.gain.setValueAtTime(0.032, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(flt);
      flt.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.24);
    }
  }

  /** Mototaxi radio walkie-talkie chirp ("kshhh-bip!") */
  public playRadioChirp(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1480, now);
    osc.frequency.setValueAtTime(1920, now + 0.06);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  public setRainAmbience(active: boolean): void {
    if (!this.running || !this.ctx || !this.rainGain) return;
    this.rainGain.gain.setTargetAtTime(active ? 0.14 : 0.0, this.ctx.currentTime, 0.25);
  }

  public updateEngine(
    speedRatio: number,
    throttle: boolean,
    turbo: boolean,
    exhaustLevel: number,
    active: boolean,
    bikePitchFactor = 1.0
  ): void {
    if (!this.running || !this.ctx || !this.engineOsc1 || !this.engineOsc2 || !this.engineGain || !this.engineFilter) return;

    const now = this.ctx.currentTime;
    if (!active) {
      this.engineGain.gain.setTargetAtTime(0.0, now, 0.08);
      return;
    }

    // Simulated 5-gear moto RPM sawtooth sweep
    const gearFloat = speedRatio * 4.5;
    const gearSaw = (gearFloat % 1) * 0.55 + speedRatio * 0.45;
    const baseFreq = (58 - exhaustLevel * 4) * bikePitchFactor;
    const freq = baseFreq + gearSaw * (115 + exhaustLevel * 10) * bikePitchFactor + (turbo ? 42 : 0);

    this.engineOsc1.frequency.setTargetAtTime(freq, now, 0.04);
    this.engineOsc2.frequency.setTargetAtTime(freq * 0.5, now, 0.04);

    const filterFreq = 260 + gearSaw * 620 + (turbo ? 750 : 0) + exhaustLevel * 90;
    this.engineFilter.frequency.setTargetAtTime(filterFreq, now, 0.05);

    const vol = (throttle ? 0.16 : 0.09) + (turbo ? 0.07 : 0);
    this.engineGain.gain.setTargetAtTime(vol, now, 0.05);
  }

  /** Classic Venezuelan double-tap moto horn ("pi-piiip!") */
  public playHorn(exhaustLevel: number): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const pitchBase = 430 - exhaustLevel * 22;

    const beep = (start: number, dur: number) => {
      if (!this.ctx || !this.masterGain) return;
      const oscA = this.ctx.createOscillator();
      const oscB = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      oscA.type = 'sawtooth';
      oscB.type = 'square';
      oscA.frequency.setValueAtTime(pitchBase, start);
      oscB.frequency.setValueAtTime(pitchBase * 1.25, start);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1100;
      filter.Q.value = 1.4;

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.28, start + 0.015);
      gain.gain.setValueAtTime(0.25, start + dur - 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

      oscA.connect(filter);
      oscB.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      oscA.start(start);
      oscB.start(start);
      oscA.stop(start + dur + 0.02);
      oscB.stop(start + dur + 0.02);
    };

    beep(now, 0.09);
    beep(now + 0.12, 0.2);
  }

  /** Rising-pitch arcade whoosh + chime on Chupar Espejo (Near-Miss) */
  public playNearMiss(combo: number): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    const root = Math.min(980, 390 + combo * 55);
    osc.frequency.setValueAtTime(root, now);
    osc.frequency.exponentialRampToValueAtTime(root * 1.5, now + 0.14);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  /** Wheelie over pothole or Alcabala clean dodge bonus chime */
  public playStuntBonus(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.045);
      gain.gain.setValueAtTime(0.16, now + i * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.14);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + i * 0.045);
      osc.stop(now + i * 0.045 + 0.15);
    });
  }

  /** Tire screech / wet slide sound when hitting a gasoil oil slick! */
  public playSkid(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const dur = 0.55;
    const bufSize = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      const env = Math.sin((i / bufSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buf;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1650, now);
    bp.frequency.exponentialRampToValueAtTime(920, now + dur);
    bp.Q.value = 5.5;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(bp);
    bp.connect(gain);
    gain.connect(this.masterGain);
    src.start(now);
  }

  /** Crash / Pothole thud */
  public playCrash(heavy: boolean): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;

    // Noise burst
    const bufferSize = this.ctx.sampleRate * (heavy ? 0.34 : 0.18);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = heavy ? 520 : 880;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(heavy ? 0.45 : 0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.34 : 0.18));

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);

    // Low thump
    const thump = this.ctx.createOscillator();
    const thumpGain = this.ctx.createGain();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(heavy ? 120 : 160, now);
    thump.frequency.exponentialRampToValueAtTime(34, now + 0.22);
    thumpGain.gain.setValueAtTime(0.38, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    thump.connect(thumpGain);
    thumpGain.connect(this.masterGain);
    thump.start(now);
    thump.stop(now + 0.25);
  }

  /** Victory or fail fanfare */
  public playResult(win: boolean): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const seq = win ? [523.25, 659.25, 783.99, 1046.5] : [349.23, 311.13, 277.18, 233.08];
    seq.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = win ? 'triangle' : 'sawtooth';
      const t = now + idx * 0.11;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.2, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.28);
    });
  }
}
