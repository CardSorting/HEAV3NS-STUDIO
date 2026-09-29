/** [LAYER: CORE] Dedicated audio engine for the HEAV3NS Manifesto soundtrack (mandate.mp3).
 * Integrates Web Audio API AnalyserNode, GainNode, Master Transport, and mutual exclusivity with Chiptune.
 */

import { chiptune } from './chiptune';

export interface MandateAudioState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isLoaded: boolean;
  hasInteracted: boolean;
  isLooping: boolean;
  playbackRate: number;
}

type AudioListener = (state: MandateAudioState) => void;

class MandateAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private gainNode: GainNode | null = null;
  private sourceNode: MediaElementAudioSourceNode | null = null;
  private listeners: Set<AudioListener> = new Set();

  // Initial volume starts low (0.35 = 35%) for comfortable listening
  private state: MandateAudioState = {
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 0.35,
    isMuted: false,
    isLoaded: false,
    hasInteracted: false,
    isLooping: true,
    playbackRate: 1.0,
  };

  private initialized = false;
  private webAudioSetup = false;

  public init() {
    if (typeof window === 'undefined' || this.initialized) return;
    this.initialized = true;

    try {
      this.audio = new Audio('/music/mandate.mp3');
      this.audio.loop = this.state.isLooping;
      this.audio.volume = this.state.volume;
      this.audio.preload = 'auto';

      this.audio.addEventListener('loadedmetadata', () => {
        this.updateState({
          duration: this.audio?.duration || 0,
          isLoaded: true,
        });
      });

      this.audio.addEventListener('timeupdate', () => {
        this.updateState({
          currentTime: this.audio?.currentTime || 0,
        });
      });

      this.audio.addEventListener('play', () => {
        this.ensureWebAudio();
        // Pause chiptune so only one audio source is active
        try {
          if (chiptune.getIsPlaying()) {
            chiptune.pause();
          }
        } catch {
          // chiptune engine guard
        }
        this.updateState({ isPlaying: true });
      });

      this.audio.addEventListener('pause', () => {
        this.updateState({ isPlaying: false });
      });

      this.audio.addEventListener('ended', () => {
        if (!this.state.isLooping) {
          this.updateState({ isPlaying: false });
        }
      });

      // Browser history popstate & unload listeners to ensure audio ends when navigating away
      window.addEventListener('popstate', () => {
        if (window.location.pathname !== '/manifesto') {
          this.pause();
        }
      });

      window.addEventListener('beforeunload', () => {
        this.pause();
      });

      // Browser autoplay policy handler with gesture listener
      this.attemptAutoplay();
    } catch (err) {
      console.warn('Mandate audio initialization error:', err);
    }
  }

  /** Initialize Web Audio API AnalyserNode and GainNode */
  public ensureWebAudio() {
    if (typeof window === 'undefined' || !this.audio || this.webAudioSetup) {
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(() => {});
      }
      return;
    }

    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;

      this.audioCtx = new AudioContextClass();
      this.analyser = this.audioCtx.createAnalyser();
      this.analyser.fftSize = 256; // 128 frequency bins for rich spectrum resolution
      this.analyser.smoothingTimeConstant = 0.82;

      this.gainNode = this.audioCtx.createGain();
      this.gainNode.gain.value = this.state.isMuted ? 0 : this.state.volume;

      this.sourceNode = this.audioCtx.createMediaElementSource(this.audio);
      this.sourceNode.connect(this.analyser);
      this.analyser.connect(this.gainNode);
      this.gainNode.connect(this.audioCtx.destination);

      this.webAudioSetup = true;

      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(() => {});
      }
    } catch {
      this.webAudioSetup = true;
    }
  }

  private attemptAutoplay() {
    if (!this.audio) return;

    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          this.ensureWebAudio();
          this.updateState({ isPlaying: true, hasInteracted: true });
        })
        .catch(() => {
          const onFirstInteraction = () => {
            this.ensureWebAudio();
            if (!this.state.isPlaying && this.audio) {
              this.audio
                .play()
                .then(() => {
                  this.updateState({ isPlaying: true, hasInteracted: true });
                })
                .catch(() => {});
            }
            window.removeEventListener('click', onFirstInteraction);
            window.removeEventListener('keydown', onFirstInteraction);
            window.removeEventListener('touchstart', onFirstInteraction);
            window.removeEventListener('scroll', onFirstInteraction);
          };

          window.addEventListener('click', onFirstInteraction, { once: true });
          window.addEventListener('keydown', onFirstInteraction, { once: true });
          window.addEventListener('touchstart', onFirstInteraction, { once: true });
          window.addEventListener('scroll', onFirstInteraction, { once: true });
        });
    }
  }

  public play() {
    if (!this.audio) this.init();
    if (!this.audio) return;

    this.ensureWebAudio();
    // Stop chiptune if active
    try {
      if (chiptune.getIsPlaying()) {
        chiptune.pause();
      }
    } catch {
      // chiptune guard
    }

    // Gentle gain ramping to prevent pops
    if (this.gainNode && this.audioCtx) {
      const targetGain = this.state.isMuted ? 0 : this.state.volume;
      this.gainNode.gain.cancelScheduledValues(this.audioCtx.currentTime);
      this.gainNode.gain.setValueAtTime(0.01, this.audioCtx.currentTime);
      this.gainNode.gain.linearRampToValueAtTime(targetGain, this.audioCtx.currentTime + 0.3);
    }

    this.audio
      .play()
      .then(() => {
        this.updateState({ isPlaying: true, hasInteracted: true });
      })
      .catch(() => {});
  }

  public pause(smooth = false) {
    if (!this.audio) return;
    if (smooth && this.gainNode && this.audioCtx && this.state.isPlaying) {
      this.gainNode.gain.cancelScheduledValues(this.audioCtx.currentTime);
      this.gainNode.gain.linearRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.15);
      setTimeout(() => {
        this.audio?.pause();
        this.updateState({ isPlaying: false });
      }, 150);
    } else {
      this.audio.pause();
      this.updateState({ isPlaying: false });
    }
  }

  public stop() {
    if (!this.audio) return;
    this.pause(false);
    this.audio.currentTime = 0;
    this.updateState({ currentTime: 0, isPlaying: false });
  }

  public toggle(): boolean {
    if (!this.audio) {
      this.init();
      this.play();
      return true;
    }

    if (this.state.isPlaying) {
      this.pause(true);
      return false;
    } else {
      this.play();
      return true;
    }
  }

  public seek(seconds: number) {
    if (!this.audio) return;
    const clamped = Math.max(0, Math.min(seconds, this.state.duration || 1000));
    this.audio.currentTime = clamped;
    this.updateState({ currentTime: clamped });
  }

  public restart() {
    if (!this.audio) return;
    this.audio.currentTime = 0;
    this.play();
  }

  public setVolume(vol: number) {
    const clamped = Math.max(0, Math.min(1, vol));
    const isMuted = clamped === 0;

    if (this.audio) {
      this.audio.volume = clamped;
      this.audio.muted = isMuted;
    }

    if (this.gainNode && this.audioCtx) {
      this.gainNode.gain.cancelScheduledValues(this.audioCtx.currentTime);
      this.gainNode.gain.setValueAtTime(isMuted ? 0 : clamped, this.audioCtx.currentTime);
    }

    this.updateState({ volume: clamped, isMuted });
  }

  public toggleMute(): boolean {
    const nextMuted = !this.state.isMuted;

    if (this.audio) {
      this.audio.muted = nextMuted;
    }

    if (this.gainNode && this.audioCtx) {
      const targetGain = nextMuted ? 0 : this.state.volume;
      this.gainNode.gain.cancelScheduledValues(this.audioCtx.currentTime);
      this.gainNode.gain.setValueAtTime(targetGain, this.audioCtx.currentTime);
    }

    this.updateState({ isMuted: nextMuted });
    return nextMuted;
  }

  public toggleLoop(): boolean {
    if (!this.audio) return true;
    const nextLoop = !this.state.isLooping;
    this.audio.loop = nextLoop;
    this.updateState({ isLooping: nextLoop });
    return nextLoop;
  }

  public setPlaybackRate(rate: number) {
    if (!this.audio) return;
    this.audio.playbackRate = rate;
    this.updateState({ playbackRate: rate });
  }

  /** Real-time Frequency Spectrum Data (0-255 per bin, 128 bins) */
  public getFrequencyData(buffer?: Uint8Array): Uint8Array {
    if (!this.analyser) {
      return buffer || new Uint8Array(128);
    }
    const output = buffer || new Uint8Array(this.analyser.frequencyBinCount);
    (this.analyser as unknown as { getByteFrequencyData: (arr: Uint8Array) => void }).getByteFrequencyData(output);
    return output;
  }

  /** Real-time Waveform / Oscilloscope Time-Domain Data (0-255, center 128) */
  public getTimeDomainData(buffer?: Uint8Array): Uint8Array {
    if (!this.analyser) {
      const arr = buffer || new Uint8Array(128);
      arr.fill(128);
      return arr;
    }
    const output = buffer || new Uint8Array(this.analyser.frequencyBinCount);
    (this.analyser as unknown as { getByteTimeDomainData: (arr: Uint8Array) => void }).getByteTimeDomainData(output);
    return output;
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public getState(): MandateAudioState {
    return { ...this.state };
  }

  public subscribe(listener: AudioListener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private updateState(partial: Partial<MandateAudioState>) {
    this.state = { ...this.state, ...partial };
    this.listeners.forEach((listener) => listener(this.state));
  }

  public destroy() {
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
      this.audio = null;
    }
    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      this.audioCtx.close().catch(() => {});
      this.audioCtx = null;
    }
    this.analyser = null;
    this.gainNode = null;
    this.sourceNode = null;
    this.webAudioSetup = false;
    this.initialized = false;
    this.state.isPlaying = false;
    this.listeners.clear();
  }
}

export const mandateAudio = new MandateAudioEngine();
