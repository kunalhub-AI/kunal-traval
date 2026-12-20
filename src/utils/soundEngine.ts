export type SoundEvent =
  | 'heroEntrance'
  | 'click'
  | 'nav'
  | 'cardHover'
  | 'formSubmit'
  | 'bookingConfirm'
  | 'paymentEnter'
  | 'paymentVerified'
  | 'error'
  | 'loadComplete';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private unlocked = false;
  private lastPlayed: Record<string, number> = {};

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock() {
    if (this.unlocked) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.unlocked = true;
  }

  private playTone(
    freq: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'sine',
    delay = 0,
    endFreq?: number
  ) {
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    const peak = Math.max(0.001, Math.min(0.22, volume));
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public play(event: SoundEvent, enabled: boolean, masterVolume: number) {
    if (!enabled || masterVolume <= 0 || !this.unlocked) return;

    const now = performance.now();
    const cooldown = event === 'cardHover' ? 180 : 90;
    if (this.lastPlayed[event] && now - this.lastPlayed[event] < cooldown) {
      return;
    }
    this.lastPlayed[event] = now;

    const v = Math.max(0, Math.min(1, masterVolume)) * 0.16;

    switch (event) {
      case 'heroEntrance':
        // Soft warm cinematic chord swell
        this.playTone(261.63, 0.55, v * 0.7, 'sine', 0);
        this.playTone(329.63, 0.6, v * 0.6, 'triangle', 0.07);
        this.playTone(392.0, 0.7, v * 0.5, 'sine', 0.14);
        break;
      case 'click':
        // Subtle tactile glass click
        this.playTone(760, 0.06, v * 0.65, 'sine', 0, 520);
        break;
      case 'nav':
        // Soft airy navigation transition
        this.playTone(440, 0.11, v * 0.55, 'sine', 0, 587.33);
        break;
      case 'cardHover':
        // Ultra-subtle crystalline hover tick
        this.playTone(980, 0.045, v * 0.28, 'sine', 0, 1120);
        break;
      case 'formSubmit':
        // Clean ascending submit blip
        this.playTone(523.25, 0.12, v * 0.75, 'sine', 0);
        this.playTone(659.25, 0.16, v * 0.75, 'sine', 0.08);
        break;
      case 'bookingConfirm':
        // Warm booking saved chime
        this.playTone(523.25, 0.18, v * 0.8, 'sine', 0);
        this.playTone(659.25, 0.22, v * 0.8, 'sine', 0.1);
        this.playTone(783.99, 0.3, v * 0.75, 'triangle', 0.2);
        break;
      case 'paymentEnter':
        // Sleek PhonePe portal entrance tone
        this.playTone(392.0, 0.22, v * 0.65, 'sine', 0);
        this.playTone(587.33, 0.28, v * 0.7, 'sine', 0.1);
        break;
      case 'paymentVerified':
        // Celebratory verified payment harmonic chord (Admin Verified only)
        this.playTone(523.25, 0.22, v * 0.9, 'sine', 0);
        this.playTone(659.25, 0.26, v * 0.85, 'sine', 0.09);
        this.playTone(783.99, 0.3, v * 0.85, 'sine', 0.18);
        this.playTone(1046.5, 0.45, v * 0.8, 'triangle', 0.27);
        break;
      case 'error':
        // Soft low double-tone error notification
        this.playTone(240, 0.14, v * 0.85, 'triangle', 0, 195);
        this.playTone(195, 0.18, v * 0.8, 'triangle', 0.15, 165);
        break;
      case 'loadComplete':
        // Subtle intro completion shimmer
        this.playTone(587.33, 0.18, v * 0.55, 'sine', 0);
        this.playTone(880.0, 0.26, v * 0.5, 'sine', 0.09);
        break;
    }
  }
}

export const soundEngine = new SoundEngine();
