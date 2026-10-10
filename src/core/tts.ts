/**
 * [LAYER: CORE] Web Audio API Activated Text-To-Speech (TTS) Engine for MAJO v2.0.
 * Character Voice: Google UK English Female (en-GB)
 *
 * Requirements:
 * 1. Must activate from the Web Audio API AudioContext hardware graph (dual-tone carrier pulse).
 * 2. Character Voice must strictly resolve to Google UK English Female (en-GB).
 * 3. Text is normalized to speak naturally without pronouncing markdown brackets or symbols.
 */

import { sound } from './audio';

export interface MajoTtsState {
  isPlaying: boolean;
  activeMessageId: string | null;
  voiceName: string;
}

type TtsListener = (state: MajoTtsState) => void;

class MajoVoiceEngine {
  private currentMessageId: string | null = null;
  private isPlaying: boolean = false;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private cachedVoice: SpeechSynthesisVoice | null = null;
  private listeners: Set<TtsListener> = new Set();

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.refreshVoice();
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        this.refreshVoice();
      });
    }
  }

  /**
   * Resolves Google UK English Female (en-GB) voice with robust fallbacks.
   */
  public resolveVoice(): SpeechSynthesisVoice | null {
    if (this.cachedVoice) return this.cachedVoice;
    this.refreshVoice();
    return this.cachedVoice;
  }

  private refreshVoice(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return;

    // 1. Exact match for 'Google UK English Female'
    const exact = voices.find(
      (v) => v.name.toLowerCase() === 'google uk english female'
    );
    if (exact) {
      this.cachedVoice = exact;
      return;
    }

    // 2. Contains 'google' and ('uk english female' or ('uk' and 'female'))
    const googleUkFemale = voices.find((v) => {
      const n = v.name.toLowerCase();
      const l = v.lang.toLowerCase();
      return (
        n.includes('google') &&
        (n.includes('uk english female') || (l === 'en-gb' && n.includes('female')))
      );
    });
    if (googleUkFemale) {
      this.cachedVoice = googleUkFemale;
      return;
    }

    // 3. Contains 'google' and 'en-gb'
    const googleEnGb = voices.find(
      (v) =>
        v.name.toLowerCase().includes('google') &&
        (v.lang.toLowerCase() === 'en-gb' || v.lang.toLowerCase() === 'en_gb')
    );
    if (googleEnGb) {
      this.cachedVoice = googleEnGb;
      return;
    }

    // 4. Any en-GB female voice (Victoria, Serena, Fiona, Libby, Sonia, Hazel, etc.)
    const femaleTokens = [
      'female',
      'victoria',
      'serena',
      'fiona',
      'libby',
      'sonia',
      'hazel',
      'stephanie',
      'amy',
      'olivia',
      'emily',
      'alice',
      'kate',
      'martha',
    ];
    const ukFemale = voices.find((v) => {
      const isUk = v.lang.toLowerCase() === 'en-gb' || v.lang.toLowerCase() === 'en_gb';
      const isNamedFemale = femaleTokens.some((t) => v.name.toLowerCase().includes(t));
      return isUk && isNamedFemale;
    });
    if (ukFemale) {
      this.cachedVoice = ukFemale;
      return;
    }

    // 5. Any en-GB voice
    const anyUk = voices.find(
      (v) => v.lang.toLowerCase() === 'en-gb' || v.lang.toLowerCase() === 'en_gb'
    );
    if (anyUk) {
      this.cachedVoice = anyUk;
      return;
    }

    // 6. Any English female voice
    const anyEnFemale = voices.find((v) => {
      const isEn = v.lang.toLowerCase().startsWith('en');
      const isNamedFemale = femaleTokens.some((t) => v.name.toLowerCase().includes(t));
      return isEn && isNamedFemale;
    });
    if (anyEnFemale) {
      this.cachedVoice = anyEnFemale;
      return;
    }

    // Fallback
    this.cachedVoice = voices[0] || null;
  }

  /**
   * Normalizes raw markdown content into fluid spoken speech.
   */
  public cleanTextForSpeech(raw: string): string {
    if (!raw) return '';

    return (
      raw
        // Remove code blocks
        .replace(/```[\s\S]*?```/g, 'Code block omitted.')
        // Convert citation brackets [Manifesto §04: Joyzoning] -> Manifesto Section 4, Joyzoning
        .replace(/\[(Manifesto §\d+[^\]]*)\]/g, (_, m) => m.replace('§', 'Section '))
        .replace(/\[(Amendment [I|V|X]+[^\]]*)\]/g, '$1')
        .replace(/\[(Charter Art\.[^\]]*)\]/g, '$1')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
        .replace(/\[([^\]]+)\]/g, '$1')
        // Strip markdown headers
        .replace(/^#{1,6}\s+/gm, '')
        // Strip markdown list bullets
        .replace(/^[-*]\s+/gm, '')
        // Strip bold & italics asterisks
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1')
        // Strip inline code backticks
        .replace(/`([^`]+)`/g, '$1')
        // Strip blockquote markers
        .replace(/^>\s+/gm, '')
        .trim()
    );
  }

  /**
   * Speaks the message content with Web Audio API activation and Google UK English Female voice.
   */
  public async speak(text: string, messageId: string): Promise<void> {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    // If already playing this message, toggle off
    if (this.isPlaying && this.currentMessageId === messageId) {
      this.stop();
      return;
    }

    // Stop any existing playback
    this.stop(false);

    // 1. MUST ACTIVATE FROM WEB AUDIO API
    await sound.playTtsCarrierActivation();

    const spokenText = this.cleanTextForSpeech(text);
    if (!spokenText) return;

    const utterance = new SpeechSynthesisUtterance(spokenText);
    const voice = this.resolveVoice();

    if (voice) {
      utterance.voice = voice;
    }
    // Strictly specify British English
    utterance.lang = 'en-GB';
    // Subtle lift for 20-year-old bright, warm auntie tone
    utterance.pitch = 1.06;
    // Articulate London cadence
    utterance.rate = 1.02;
    utterance.volume = 1.0;

    this.currentUtterance = utterance;
    this.currentMessageId = messageId;
    this.isPlaying = true;

    utterance.onstart = () => {
      this.isPlaying = true;
      this.notify();
    };

    utterance.onend = () => {
      this.isPlaying = false;
      this.currentMessageId = null;
      this.currentUtterance = null;
      sound.playTtsCarrierDeactivation();
      this.notify();
    };

    utterance.onerror = () => {
      this.isPlaying = false;
      this.currentMessageId = null;
      this.currentUtterance = null;
      sound.playTtsCarrierDeactivation();
      this.notify();
    };

    this.notify();
    window.speechSynthesis.speak(utterance);
  }

  /**
   * Stops current playback.
   */
  public stop(playDeactivationSound: boolean = true): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (playDeactivationSound && this.isPlaying) {
      sound.playTtsCarrierDeactivation();
    }
    this.isPlaying = false;
    this.currentMessageId = null;
    this.currentUtterance = null;
    this.notify();
  }

  public getState(): MajoTtsState {
    const voice = this.resolveVoice();
    return {
      isPlaying: this.isPlaying,
      activeMessageId: this.currentMessageId,
      voiceName: voice?.name || 'Google UK English Female (en-GB)',
    };
  }

  public subscribe(listener: TtsListener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    const st = this.getState();
    this.listeners.forEach((l) => l(st));
  }
}

export const majoVoice = new MajoVoiceEngine();
