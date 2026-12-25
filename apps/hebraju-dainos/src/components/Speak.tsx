import { createContext, useContext } from 'react';
import { stripNikud } from '../lib/hebrew';
import { speak, type Speech } from '../lib/speech';

export const SpeechContext = createContext<Speech>({ canSpeak: false, voice: null });

/** A small button that reads Hebrew text aloud; hidden when the browser has no Hebrew voice. */
export function SpeakButton({ text }: { text: string }) {
  const speech = useContext(SpeechContext);
  if (!speech.canSpeak) return null;
  return (
    <button type="button" className="speak" onClick={() => speak(text, speech.voice)} aria-label={`Paklausyti: ${stripNikud(text)}`} title="Paklausyti">
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      </svg>
    </button>
  );
}
