/**
 * Motor de sonido y ambientación victoriana para «Érase una vez la Navidad».
 * - Desactivado inicialmente (sin autoplay).
 * - Síntesis acústica mediante Web Audio API (dominio público / generativo local) para:
 *   1. Crepitar suave de chimenea y brisa invernal.
 *   2. Campanas lejanas de la iglesia de la aldea.
 *   3. Apertura de puertas antiguas de madera y pasos en la nieve.
 *   4. Caja musical de «Noche de paz» (Stille Nacht, Franz Xaver Gruber, 1818, dominio público).
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isEnabled: boolean = false;
  private ambientInterval: number | null = null;
  private musicBoxTimeouts: number[] = [];
  private isMusicBoxPlaying: boolean = false;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setSoundEnabled(enabled: boolean): void {
    this.isEnabled = enabled;
    if (!enabled) {
      this.stopVillageAmbience();
      this.stopMusicBox();
    }
  }

  public getSoundEnabled(): boolean {
    return this.isEnabled;
  }

  /**
   * Sonido de campana lejana de la iglesia y calor de hogar al abrir una puerta de la aldea.
   */
  public playDoorOpenSound(): void {
    if (!this.isEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Acorde cálido de campanas de bronce (Do - Sol - Mi - Do)
    const freqs = [261.63, 392.0, 659.25, 1046.5];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.08);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.032 / (idx + 1), now + idx * 0.08 + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 2.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 2.5);
    });
  }

  public playDistantBell(frequency = 587.33, duration = 2.0): void {
    if (!this.isEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, now);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(frequency * 2.0, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    overtone.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  public playChime(frequency = 528, duration = 1.2): void {
    this.playDistantBell(frequency, duration);
  }

  /**
   * Reproduce la melodía histórica de «Noche de paz» (Stille Nacht, 1818, Franz Xaver Gruber - Dominio Público)
   * en timbre de caja musical / celesta victoriana.
   */
  public playSilentNightMusicBox(onComplete?: () => void): void {
    const ctx = this.getContext();
    if (!ctx) return;

    this.stopMusicBox();
    this.isMusicBoxPlaying = true;

    // Notas de Stille Nacht en Do Mayor (frecuencia Hz, inicio en seg, duración en seg)
    const melody: { f: number; t: number; d: number; b?: number }[] = [
      // Stil-le Nacht (Sol - La - Sol - Mi)
      { f: 392.0, t: 0.0, d: 0.9, b: 130.81 },
      { f: 440.0, t: 0.9, d: 0.35 },
      { f: 392.0, t: 1.25, d: 0.75 },
      { f: 329.63, t: 2.0, d: 1.7, b: 196.0 },
      // Hei-li-ge Nacht (Sol - La - Sol - Mi)
      { f: 392.0, t: 3.8, d: 0.9, b: 130.81 },
      { f: 440.0, t: 4.7, d: 0.35 },
      { f: 392.0, t: 5.05, d: 0.75 },
      { f: 329.63, t: 5.8, d: 1.7, b: 196.0 },
      // Al-les schläft (Re5 - Re5 - Si4)
      { f: 587.33, t: 7.6, d: 1.2, b: 196.0 },
      { f: 587.33, t: 8.8, d: 0.65 },
      { f: 493.88, t: 9.45, d: 1.75, b: 246.94 },
      // Ein-sam wacht (Do5 - Do5 - Sol4)
      { f: 523.25, t: 11.3, d: 1.2, b: 130.81 },
      { f: 523.25, t: 12.5, d: 0.65 },
      { f: 392.0, t: 13.15, d: 1.75, b: 196.0 },
      // Trau-tes hoch-hei-li-ges Paar (La4 - La4 - Do5 - Si4 - La4 - Sol4 - La4 - Sol4 - Mi4)
      { f: 440.0, t: 15.0, d: 1.1, b: 174.61 },
      { f: 440.0, t: 16.1, d: 0.6 },
      { f: 523.25, t: 16.7, d: 0.9, b: 261.63 },
      { f: 493.88, t: 17.6, d: 0.4 },
      { f: 440.0, t: 18.0, d: 0.7 },
      { f: 392.0, t: 18.7, d: 0.9, b: 130.81 },
      { f: 440.0, t: 19.6, d: 0.4 },
      { f: 392.0, t: 20.0, d: 0.7 },
      { f: 329.63, t: 20.7, d: 1.8, b: 196.0 },
      // Schlafe in himmlischer Ruh (Re5 - Re5 - Fa5 - Re5 - Si4 - Do5 - Mi5)
      { f: 587.33, t: 22.6, d: 1.1, b: 196.0 },
      { f: 587.33, t: 23.7, d: 0.6 },
      { f: 698.46, t: 24.3, d: 0.9, b: 246.94 },
      { f: 587.33, t: 25.2, d: 0.4 },
      { f: 493.88, t: 25.6, d: 0.7 },
      { f: 523.25, t: 26.3, d: 1.6, b: 130.81 },
      { f: 659.25, t: 27.9, d: 1.8, b: 261.63 },
      // Schlafe in himmlischer Ruh (Do5 - Sol4 - Mi4 - Sol4 - Fa4 - Re4 - Do4)
      { f: 523.25, t: 29.8, d: 0.9, b: 196.0 },
      { f: 392.0, t: 30.7, d: 0.6 },
      { f: 329.63, t: 31.3, d: 0.8 },
      { f: 392.0, t: 32.1, d: 0.85, b: 196.0 },
      { f: 349.23, t: 32.95, d: 0.4 },
      { f: 293.66, t: 33.35, d: 0.7 },
      { f: 261.63, t: 34.05, d: 2.6, b: 130.81 }
    ];

    melody.forEach((note) => {
      const timerId = window.setTimeout(() => {
        if (!this.isMusicBoxPlaying || !this.ctx) return;
        const now = this.ctx.currentTime;

        // Melodic chime
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(note.f, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.06, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + note.d + 0.8);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + note.d + 0.85);

        // Gentle accompaniment bass pluck
        if (note.b) {
          const bassOsc = this.ctx.createOscillator();
          const bassGain = this.ctx.createGain();
          bassOsc.type = 'triangle';
          bassOsc.frequency.setValueAtTime(note.b, now);

          bassGain.gain.setValueAtTime(0.0001, now);
          bassGain.gain.exponentialRampToValueAtTime(0.03, now + 0.05);
          bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

          bassOsc.connect(bassGain);
          bassGain.connect(this.ctx.destination);
          bassOsc.start(now);
          bassOsc.stop(now + 2.3);
        }
      }, note.t * 1000);

      this.musicBoxTimeouts.push(timerId);
    });

    const endTimer = window.setTimeout(() => {
      this.isMusicBoxPlaying = false;
      if (onComplete) onComplete();
    }, 36800);
    this.musicBoxTimeouts.push(endTimer);
  }

  public stopMusicBox(): void {
    this.isMusicBoxPlaying = false;
    this.musicBoxTimeouts.forEach((id) => window.clearTimeout(id));
    this.musicBoxTimeouts = [];
  }

  private startVillageAmbience(): void {
    this.stopVillageAmbience();
    // Reproduce cada 9 segundos una campanada lejana o acorde suave de viento/chimenea
    this.ambientInterval = window.setInterval(() => {
      if (!this.isEnabled) return;
      const bellNotes = [392.0, 440.0, 523.25, 659.25];
      const chosen = bellNotes[Math.floor(Math.random() * bellNotes.length)];
      this.playDistantBell(chosen, 3.2);
    }, 11000);
  }

  private stopVillageAmbience(): void {
    if (this.ambientInterval !== null) {
      window.clearInterval(this.ambientInterval);
      this.ambientInterval = null;
    }
  }
}

export const soundEngine = new SoundEngine();
