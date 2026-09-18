import { LanguageCode } from '../types';
import { supabase } from '../supabaseClient';

let currentAudio: HTMLAudioElement | null = null;
// Web Audio API synthesizer for kiosk touch sounds and audio guidance

class SoundManager {
  private ctx: AudioContext | null = null;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  // Soft tactile click for kiosk touchscreen buttons
  playTap() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch {
      // Audio context might be restricted before interaction
    }
  }

  // Pleasant success chime for completion or checkmark
  playSuccess() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.15, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.35);
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.38);
      });
    } catch {}
  }

  // Hospital announcement chime (two-tone ding-dong)
  playCallChime() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      // Tone 1: High
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(587.33, now); // D5
      gain1.gain.setValueAtTime(0.18, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.48);

      // Tone 2: Low
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(440.0, now + 0.35); // A4
      gain2.gain.setValueAtTime(0.18, now + 0.35);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
      osc2.connect(gain2);
      gain2.connect(this.ctx.destination);
      osc2.start(now + 0.35);
      osc2.stop(now + 0.88);
    } catch {}
  }

  // Emergency SOS alert pulsed alarm
  playSos() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      for (let i = 0; i < 3; i++) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(880, now + i * 0.22);
        osc.frequency.linearRampToValueAtTime(440, now + i * 0.22 + 0.18);
        gain.gain.setValueAtTime(0.2, now + i * 0.22);
        gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.22 + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.22);
        osc.stop(now + i * 0.22 + 0.22);
      }
    } catch {}
  }

  // Printer mechanical buzzing/tick
  playPrint() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      for (let i = 0; i < 6; i++) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(150 + Math.random() * 50, now + i * 0.06);
        gain.gain.setValueAtTime(0.08, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.04);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.05);
      }
    } catch {}
  }
}

export const sounds = new SoundManager();

// Browser Speech Synthesis for multi-lingual spoken assistance (Fallback)
function fallbackSpeakText(text: string, lang: LanguageCode, onStart?: () => void, onEnd?: () => void) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) setTimeout(onEnd, 1500);
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  const langMap: Record<LanguageCode, string> = {
    en: 'en-IN', hi: 'hi-IN', ta: 'ta-IN', te: 'te-IN',
    bn: 'bn-IN', mr: 'mr-IN', kn: 'kn-IN', gu: 'gu-IN',
  };
  utterance.lang = langMap[lang] || 'en-IN';
  utterance.rate = 0.92;
  utterance.pitch = 1.0;

  if (onStart) utterance.onstart = onStart;
  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }
  window.speechSynthesis.speak(utterance);
}

export async function speakText(
  text: string,
  lang: LanguageCode,
  onStart?: () => void,
  onEnd?: () => void
) {
  stopSpeaking(); // Stop any currently playing audio

  if (onStart) onStart();

  const langMap: Record<LanguageCode, string> = {
    en: 'en', hi: 'hi', ta: 'ta', te: 'te',
    bn: 'bn', mr: 'mr', kn: 'kn', gu: 'gu',
  };
  
  const gLang = langMap[lang] || 'en';
  
  // Google TTS has a ~200 char limit. Split text safely by words.
  const chunks: string[] = [];
  const words = text.split(' ');
  let currentChunk = '';
  
  for (const word of words) {
    if ((currentChunk + ' ' + word).length > 150) {
      chunks.push(currentChunk.trim());
      currentChunk = word;
    } else {
      currentChunk += (currentChunk ? ' ' : '') + word;
    }
  }
  if (currentChunk) chunks.push(currentChunk.trim());

  let currentChunkIndex = 0;

  const playNextChunk = () => {
    if (currentChunkIndex >= chunks.length) {
      if (onEnd) onEnd();
      currentAudio = null;
      return;
    }

    const chunk = chunks[currentChunkIndex];
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${gLang}&client=tw-ob&q=${encodeURIComponent(chunk)}`;
    
    const audio = new Audio(url);
    currentAudio = audio;
    
    audio.onended = () => {
      currentChunkIndex++;
      playNextChunk();
    };
    
    audio.onerror = (e) => {
      console.error('Google TTS error, falling back to Web Speech API', e);
      fallbackSpeakText(chunk, lang, undefined, onEnd);
    };

    audio.play().catch(e => {
      console.error('Audio play blocked:', e);
      fallbackSpeakText(chunk, lang, undefined, onEnd);
    });
  };

  playNextChunk();
}

export function stopSpeaking() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
