// Pronunciation through the browser's own text-to-speech (Web Speech API).
// Most phones and Macs ship a Hebrew voice; where the browser clearly has none, the buttons are hidden.

import { useEffect, useState } from 'react';
import { speakable } from './hebrew';

export interface Speech {
  /** Whether to offer the speak buttons. */
  canSpeak: boolean;
  /** The Hebrew voice, once the browser has listed it. */
  voice: SpeechSynthesisVoice | null;
}

function synth(): SpeechSynthesis | null {
  return typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
}

/** Hebrew is "he", older Android voices report the legacy code "iw". */
export function isHebrewVoice(v: Pick<SpeechSynthesisVoice, 'lang'>): boolean {
  return /^(he|iw)([-_]|$)/i.test(v.lang);
}

export function findHebrewVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const hebrew = voices.filter(isHebrewVoice);
  // Prefer a voice that runs on the device: it starts instantly and works offline.
  return hebrew.find((v) => v.localService) ?? hebrew[0] ?? null;
}

/**
 * An empty voice list means "not loaded yet", not "no voices": iOS Safari fills it in late
 * and often never fires `voiceschanged`. Speaking with lang he-IL still picks the system's
 * Hebrew voice there, so the buttons stay. They are hidden only when the list is loaded
 * and has no Hebrew voice.
 */
export function speechState(voices: SpeechSynthesisVoice[] | null): Speech {
  if (!voices) return { canSpeak: false, voice: null };
  const voice = findHebrewVoice(voices);
  return { canSpeak: voice !== null || voices.length === 0, voice };
}

export function useSpeech(): Speech {
  const [state, setState] = useState<Speech>(() => speechState(synth()?.getVoices() ?? null));
  useEffect(() => {
    const s = synth();
    if (!s) return;
    const update = () => setState(speechState(s.getVoices()));
    update();
    s.addEventListener?.('voiceschanged', update);
    // iOS may never send the event: look again a few times while the list loads.
    const timers = [250, 1000, 3000].map((ms) => setTimeout(update, ms));
    return () => {
      s.removeEventListener?.('voiceschanged', update);
      timers.forEach(clearTimeout);
    };
  }, []);
  return state;
}

/** Kept so that Safari does not garbage-collect the utterance before it is spoken. */
let current: SpeechSynthesisUtterance | null = null;

export function speak(text: string, voice: SpeechSynthesisVoice | null, rate = 0.8): void {
  const s = synth();
  if (!s) return;
  // WebKit may drop an utterance queued right after cancel(), so cancel only when something is playing.
  if (s.speaking || s.pending) s.cancel();
  if (s.paused) s.resume();
  const u = new SpeechSynthesisUtterance(speakable(text));
  u.lang = voice?.lang ?? 'he-IL';
  if (voice) u.voice = voice;
  u.rate = rate;
  u.onend = () => {
    if (current === u) current = null;
  };
  current = u;
  s.speak(u);
}

/** Utterances of a sequence, kept for the same reason as `current`. */
let queue: SpeechSynthesisUtterance[] = [];

/**
 * Reads several texts one after another (a whole dialogue). `onLine` gets the index of the
 * line being read, and -1 when the reading ends or is stopped.
 */
export function speakSequence(
  texts: string[],
  voice: SpeechSynthesisVoice | null,
  onLine?: (index: number) => void,
  rate = 0.8,
): void {
  const s = synth();
  if (!s) return;
  if (s.speaking || s.pending) s.cancel();
  if (s.paused) s.resume();
  const batch = texts.map((text, i) => {
    const u = new SpeechSynthesisUtterance(speakable(text));
    u.lang = voice?.lang ?? 'he-IL';
    if (voice) u.voice = voice;
    u.rate = rate;
    u.onstart = () => onLine?.(i);
    const finish = () => {
      if (queue !== batch) return;
      if (i === texts.length - 1) {
        queue = [];
        onLine?.(-1);
      }
    };
    u.onend = finish;
    u.onerror = () => {
      if (queue === batch) {
        queue = [];
        onLine?.(-1);
      }
    };
    return u;
  });
  queue = batch;
  batch.forEach((u) => s.speak(u));
}

export function stopSpeaking(): void {
  queue = [];
  synth()?.cancel();
}
