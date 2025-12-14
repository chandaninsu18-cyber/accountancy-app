
class SoundManager {
  private ctx: AudioContext | null = null;
  private enabled: boolean = true;
  private masterGain: GainNode | null = null;

  constructor() {
    this.init();
  }

  private init() {
    try {
      // @ts-ignore
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
        this.masterGain = this.ctx.createGain();
        this.masterGain.connect(this.ctx.destination);
        this.masterGain.gain.value = 0.3; // Global volume
      }
    } catch (e) {
      console.error('AudioContext not supported');
    }
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (this.enabled && this.ctx?.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  getEnabled() {
    return this.enabled;
  }

  private playOscillator(
    freq: number, 
    type: OscillatorType, 
    duration: number, 
    startTime: number = 0,
    vol: number = 1
  ) {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    
    // Resume context if suspended (browser policy)
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = type;
    osc.frequency.value = freq;
    
    osc.connect(gain);
    gain.connect(this.masterGain);
    
    const now = this.ctx.currentTime + startTime;
    
    osc.start(now);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.02); // Attack
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration); // Release
    osc.stop(now + duration);
  }

  playClick() {
    // Soft high pitch click
    this.playOscillator(800, 'sine', 0.1, 0, 0.5);
  }

  playPop() {
    // Lower pitched interaction sound
    this.playOscillator(400, 'sine', 0.1, 0, 0.5);
  }

  playCorrect() {
    // Ascending major third (C5 -> E5)
    this.playOscillator(523.25, 'sine', 0.2, 0, 0.6);
    this.playOscillator(659.25, 'sine', 0.4, 0.1, 0.6);
  }

  playIncorrect() {
    // Descending or dissonant
    this.playOscillator(300, 'sawtooth', 0.3, 0, 0.3);
    this.playOscillator(200, 'sawtooth', 0.4, 0.1, 0.3);
  }

  playStart() {
    // Major triad arpeggio (C4 E4 G4 C5)
    const now = 0;
    this.playOscillator(261.63, 'triangle', 0.3, now, 0.5);
    this.playOscillator(329.63, 'triangle', 0.3, now + 0.1, 0.5);
    this.playOscillator(392.00, 'triangle', 0.3, now + 0.2, 0.5);
    this.playOscillator(523.25, 'triangle', 0.6, now + 0.3, 0.5);
  }

  playWin() {
    // Victory fanfare snippet
    const now = 0;
    this.playOscillator(523.25, 'sine', 0.2, now, 0.6); // C
    this.playOscillator(523.25, 'sine', 0.2, now + 0.2, 0.6); // C
    this.playOscillator(523.25, 'sine', 0.2, now + 0.4, 0.6); // C
    this.playOscillator(659.25, 'sine', 0.8, now + 0.6, 0.6); // E (Long)
  }
}

export const soundManager = new SoundManager();
