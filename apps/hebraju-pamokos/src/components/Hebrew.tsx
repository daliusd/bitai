import type { ReactNode } from 'react';
import { stripNikud } from '../lib/hebrew';
import { speak } from '../lib/speech';
import { useSettings } from '../lib/settings';
import type { StyleId } from '../lib/styles';
import type { Word } from '../themes/types';

/** Stable pseudo-random choice of one of the chosen styles for an item, so it doesn't flicker on re-render. */
export function pickStyle(styles: StyleId[], key: string): StyleId {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) | 0;
  return styles[Math.abs(h) % styles.length];
}

interface HeProps {
  text: string;
  /** A fixed style; otherwise one of the chosen styles is picked using `styleKey`. */
  style?: StyleId;
  styleKey?: string;
  /** Show nikud regardless of the setting (theory pages). */
  alwaysNikud?: boolean;
  className?: string;
}

/** Hebrew text in the chosen letter style, with or without nikud. */
export function He({ text, style, styleKey, alwaysNikud, className }: HeProps) {
  const { styles, nikud } = useSettings();
  const st = style ?? pickStyle(styles, styleKey ?? text);
  return (
    <span className={`he style-${st}${className ? ` ${className}` : ''}`} lang="he" dir="rtl">
      {nikud || alwaysNikud ? text : stripNikud(text)}
    </span>
  );
}

/** A small button that reads Hebrew text aloud; hidden when the browser has no Hebrew voice. */
export function SpeakButton({ text, label }: { text: string; label?: string }) {
  const { speech } = useSettings();
  if (!speech.canSpeak) return null;
  return (
    <button
      type="button"
      className="speak"
      onClick={(e) => {
        e.stopPropagation();
        speak(text, speech.voice);
      }}
      aria-label={`Paklausyti: ${label ?? stripNikud(text)}`}
      title="Paklausyti"
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        <path d="M18.5 5.5a9 9 0 0 1 0 13" />
      </svg>
    </button>
  );
}

/** Inline Hebrew inside Lithuanian prose: book print with nikud, plus a speak button. */
export function H({ children, say = true }: { children: string; say?: boolean }) {
  return (
    <span className="h-inline">
      <span className="he style-knyginis" lang="he" dir="rtl">
        {children}
      </span>
      {say && <SpeakButton text={children} />}
    </span>
  );
}

/** One example line: Hebrew, transcription and translation. */
export function Example({ he, tr, lt }: { he: string; tr: string; lt: string }) {
  return (
    <li className="example">
      <span className="example-he">
        <He text={he} style="knyginis" alwaysNikud />
        <SpeakButton text={he} />
      </span>
      <span className="example-tr">{tr}</span>
      <span className="example-lt">{lt}</span>
    </li>
  );
}

export function Examples({ children }: { children: ReactNode }) {
  return <ul className="examples">{children}</ul>;
}

/** A vocabulary table for theory pages. */
export function WordList({ words }: { words: Word[] }) {
  return (
    <Examples>
      {words.map((w) => (
        <Example key={w.id} he={w.he} tr={w.tr} lt={w.lt} />
      ))}
    </Examples>
  );
}
