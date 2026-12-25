// Helpers for Hebrew text and the word lookup behind the reader.

export interface Entry {
  tr: string;
  lt: string;
}

/** Removes nikud, dagesh and shin/sin dots, keeping letters. */
export function stripNikud(text: string): string {
  return text.normalize('NFC').replace(/[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g, '');
}

/** Text to read aloud: without the dotted circle and pictures. */
export function speakable(text: string): string {
  return text.replace(/[◌\u200D\uFE0F]|\p{Extended_Pictographic}/gu, '').trim();
}

/** The form words are looked up by: no nikud or punctuation, one kind of apostrophe. */
export function normalizeWord(word: string): string {
  return stripNikud(word)
    .replace(/[׳’‘´`]/g, "'")
    .replace(/[^א-ת']/g, '')
    .replace(/^'+/, '');
}

const PREFIXES: Record<string, Entry> = {
  ו: { tr: 've', lt: 'ir' },
  ה: { tr: 'ha', lt: '' },
  ב: { tr: 'be', lt: '(kur)' },
  ל: { tr: 'le', lt: '(kam)' },
  מ: { tr: 'mi', lt: 'iš / nuo' },
  ש: { tr: 'še', lt: 'kad / kuris' },
  כ: { tr: 'ke', lt: 'kaip' },
};

/**
 * Finds a word, trying the exact form first and then without one to three of the
 * one-letter prefixes Hebrew glues to words (ו, ה, ב, ל, מ, ש, כ).
 */
export function lookup(dict: ReadonlyMap<string, Entry>, word: string): Entry | undefined {
  const w = normalizeWord(word);
  const exact = dict.get(w);
  if (exact) return exact;
  const used: Entry[] = [];
  for (let i = 0; i < 3 && w.length - i > 2; i++) {
    const p = PREFIXES[w[i]];
    if (!p) return undefined;
    used.push(p);
    const rest = dict.get(w.slice(i + 1));
    if (rest) {
      return {
        tr: [...used.map((u) => u.tr), rest.tr].join('-'),
        lt: [...used.map((u) => u.lt), rest.lt].filter(Boolean).join(' '),
      };
    }
  }
  return undefined;
}

/** Pasted text → lines of space-separated words; runs of empty lines become one gap (an empty array). */
export function parseLyrics(text: string): string[][] {
  const lines = text.split(/\r?\n/).map((l) => l.replace(/־/g, '־ ').trim().split(/\s+/).filter(Boolean));
  return lines.filter((l, i) => l.length > 0 || (i > 0 && lines[i - 1].length > 0 && i < lines.length - 1));
}

export function isHebrew(word: string): boolean {
  return /[א-ת]/.test(word);
}

/** Fisher–Yates shuffle that does not mutate its input. */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
