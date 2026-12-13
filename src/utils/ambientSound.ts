// Lightweight Web Audio API ambient soundscape & subtle hover/waypoint chimes (zero external audio files)

class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private isPlaying = false;

  toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  start(): void {
    if (this.isPlaying) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.045, this.ctx.currentTime + 1.4);
    master.connect(this.ctx.destination);
    this.masterGain = master;

    // Warm tanpura-inspired fifth harmonic drone (C2 + G2)
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(340, this.ctx.currentTime);
    filter.connect(master);

    const o1 = this.ctx.createOscillator();
    o1.type = 'sine';
    o1.frequency.setValueAtTime(130.81, this.ctx.currentTime); // C3
    o1.connect(filter);
    o1.start();

    const o2 = this.ctx.createOscillator();
    o2.type = 'triangle';
    o2.frequency.setValueAtTime(196.0, this.ctx.currentTime); // G3
    const o2Gain = this.ctx.createGain();
    o2Gain.gain.setValueAtTime(0.35, this.ctx.currentTime);
    o2.connect(o2Gain);
    o2Gain.connect(filter);
    o2.start();

    this.osc1 = o1;
    this.osc2 = o2;
    this.isPlaying = true;
  }

  playWaypointChime(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.25); // E5
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.6);
  }

  stop(): void {
    if (!this.isPlaying || !this.ctx) return;
    try {
      this.osc1?.stop();
      this.osc2?.stop();
    } catch {
      // ignore if already stopped
    }
    this.osc1 = null;
    this.osc2 = null;
    this.isPlaying = false;
  }
}

export const soundEngine = new AmbientSoundEngine();
