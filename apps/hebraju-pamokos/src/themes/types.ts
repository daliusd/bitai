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
  /** A picture of the thing, for the memory game. */
  emoji?: string;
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

/** One line in Hebrew with its transcription and Lithuanian translation. */
export interface Line {
  he: string;
  tr: string;
  lt: string;
}

/** A man's and a woman's version of the same line. */
export interface Gendered {
  m: Line;
  f: Line;
}

/** A question asked to "you", in the form for a man and for a woman, with example answers. */
export interface ConvoItem {
  id: string;
  q: Gendered;
  /** Example answers; the first is the main one. The man answers in the masculine, the woman in the feminine. */
  a: Gendered[];
  note?: string;
}

export interface Speaker {
  he: string;
  lt: string;
}

/** A short dialogue to read and listen to. */
export interface Dialog {
  /** Where it happens, in Lithuanian. */
  scene: string;
  speakers: Record<string, Speaker>;
  lines: (Line & { who: string })[];
}

/** A sentence to put together from its words. */
export interface BuildItem extends Line {
  id: string;
  /** Other correct word orders. */
  alt?: string[];
  /** Words that do not belong to the sentence. */
  extra?: string[];
}

export interface Suspect {
  id: string;
  emoji: string;
  name: Line;
  /** What the "file" says, in Hebrew. */
  facts: string[];
}

/** A detective case: every clue narrows down the suspects until one is left. */
export interface Case {
  id: string;
  /** The question to solve, in Lithuanian. */
  title: string;
  story: string;
  suspects: Suspect[];
  /** `fits` – ids of the suspects this clue (on its own) allows. */
  clues: (Line & { fits: string[] })[];
  culprit: string;
  /** What is shown once the case is solved. */
  ending: string;
}

export type Exercise =
  | { id: string; kind: 'cards'; label: string }
  | { id: string; kind: 'quiz'; label: string }
  | { id: string; kind: 'match'; label: string; mode: 'meaning' | 'styles' }
  | { id: string; kind: 'fill'; label: string; intro: string; items: FillItem[] }
  | { id: string; kind: 'order'; label: string; intro: string }
  | { id: string; kind: 'map'; label: string }
  | { id: string; kind: 'alphabet'; label: string }
  | { id: string; kind: 'writing'; label: string }
  | { id: string; kind: 'conversation'; label: string; items: ConvoItem[] }
  | { id: string; kind: 'dialog'; label: string; dialog: Dialog }
  | { id: string; kind: 'dictation'; label: string }
  | { id: string; kind: 'build'; label: string; items: BuildItem[] }
  | { id: string; kind: 'memory'; label: string }
  | { id: string; kind: 'scene'; label: string }
  | { id: string; kind: 'family'; label: string }
  | { id: string; kind: 'market'; label: string }
  | { id: string; kind: 'detective'; label: string; cases: Case[] };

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

/** Builds a line from Hebrew, transcription and translation. */
export function line(he: string, tr: string, lt: string): Line {
  return { he, tr, lt };
}

/** Builds sentence-building items, generating ids from the position. */
export function build(prefix: string, items: Omit<BuildItem, 'id'>[]): BuildItem[] {
  return items.map((it, i) => ({ id: `${prefix}-${i + 1}`, ...it }));
}
