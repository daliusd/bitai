import type { ComponentType } from 'react';

/** A word or phrase to learn. `he` is written with nikud; it is stripped when nikud is off. */
export interface Word {
  id: string;
  he: string;
  /** Lithuanian transcription of the pronunciation. */
  tr: string;
  /** Lithuanian meaning. */
  lt: string;
  note?: string;
  /** Position on the map of Israel, for city exercises. */
  geo?: { lon: number; lat: number };
}

/** A sentence with a gap. `text` marks the gap with ___ (no spaces around it when the answer is a prefix). */
export interface FillItem {
  id: string;
  /** Optional first line, such as the question of a short dialogue. */
  prompt?: string;
  text: string;
  options: string[];
  answer: string;
  /** Lithuanian translation of the finished sentence (or dialogue). */
  lt: string;
}

export type Exercise =
  | { id: string; kind: 'cards'; label: string }
  | { id: string; kind: 'quiz'; label: string }
  | { id: string; kind: 'match'; label: string; mode: 'meaning' | 'styles' }
  | { id: string; kind: 'fill'; label: string; intro: string; items: FillItem[] }
  | { id: string; kind: 'order'; label: string; intro: string }
  | { id: string; kind: 'map'; label: string }
  | { id: string; kind: 'alphabet'; label: string }
  | { id: string; kind: 'writing'; label: string };

export interface Theme {
  id: string;
  title: string;
  /** The theme's name in Hebrew, as in the textbook. */
  he: string;
  summary: string;
  Theory?: ComponentType;
  words: Word[];
  exercises: Exercise[];
}

/** Builds a fill item, generating its id from the position. */
export function fill(prefix: string, items: Omit<FillItem, 'id'>[]): FillItem[] {
  return items.map((it, i) => ({ id: `${prefix}-${i + 1}`, ...it }));
}
