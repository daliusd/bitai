// Pronunciation through the browser's own text-to-speech (Web Speech API).
// Most phones and Macs ship a Hebrew voice; where none is installed the button is hidden.

import { useEffect, useState } from 'react';
import { speakable } from './hebrew';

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

/** The Hebrew voice once the browser has loaded its voice list, otherwise null. */
export function useHebrewVoice(): SpeechSynthesisVoice | null {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(() => {
    const s = synth();
    return s ? findHebrewVoice(s.getVoices()) : null;
  });
  useEffect(() => {
    const s = synth();
    if (!s) return;
    const update = () => setVoice(findHebrewVoice(s.getVoices()));
    update();
    s.addEventListener?.('voiceschanged', update);
    return () => s.removeEventListener?.('voiceschanged', update);
  }, []);
  return voice;
}

export function speak(text: string, voice: SpeechSynthesisVoice, rate = 0.8): void {
  const s = synth();
  if (!s) return;
  s.cancel();
  const u = new SpeechSynthesisUtterance(speakable(text));
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = rate;
  s.speak(u);
}
