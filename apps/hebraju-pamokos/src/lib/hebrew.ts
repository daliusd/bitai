// Helpers for Hebrew text.

/**
 * Words whose everyday spelling without nikud (ktiv male) adds a letter that simply
 * dropping the marks would miss: a doubled consonantal yod.
 */
const PLAIN_SPELLING: Record<string, string> = {
  'תַּיָּר': 'תייר',
  'תַּיֶּרֶת': 'תיירת',
  'פִּיצֵרִיָּה': 'פיצרייה',
  'סִפְרִיָּה': 'ספרייה',
  'עַגְבָנִיָּה': 'עגבנייה',
  'טְרִיָּה': 'טרייה',
  // Holam written without vav in pointed text, with it in everyday spelling.
  'בֹּקֶר': 'בוקר',
};

/**
 * Removes nikud (vowel points), dagesh and shin/sin dots, keeping letters,
 * the maqaf (־) and the geresh/gershayim used in loanwords (ג׳, צ׳).
 */
export function stripNikud(text: string): string {
  let out = text.normalize('NFC');
  for (const [pointed, plain] of Object.entries(PLAIN_SPELLING)) out = out.split(pointed.normalize('NFC')).join(plain);
  return out.replace(/[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g, '');
}

/** Text to read aloud: without the dotted circle that carries vowel marks, and without pictures. */
export function speakable(text: string): string {
  return text.replace(/[◌\u200D\uFE0F]|\p{Extended_Pictographic}/gu, '').trim();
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

/** Picks `count` items other than `exclude`, in random order. */
export function sample<T>(items: readonly T[], count: number, random: () => number = Math.random, exclude?: T): T[] {
  return shuffle(
    items.filter((i) => i !== exclude),
    random,
  ).slice(0, count);
}
