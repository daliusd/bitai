// Hebrew numbers in the feminine (counting) form: the one used for counting, addresses,
// phone numbers and prices.

export interface NumberWords {
  he: string;
  tr: string;
}

const UNITS: [string, string][] = [
  ['אֶפֶס', 'efes'],
  ['אַחַת', 'achat'],
  ['שְׁתַּיִם', 'štaim'],
  ['שָׁלוֹשׁ', 'šaloš'],
  ['אַרְבַּע', 'arba'],
  ['חָמֵשׁ', 'chameš'],
  ['שֵׁשׁ', 'šeš'],
  ['שֶׁבַע', 'ševa'],
  ['שְׁמוֹנֶה', 'šmone'],
  ['תֵּשַׁע', 'teša'],
  ['עֶשֶׂר', 'eser'],
];

const TEENS: [string, string][] = [
  ['אַחַת־עֶשְׂרֵה', 'achat-esre'],
  ['שְׁתֵּים־עֶשְׂרֵה', 'štem-esre'],
  ['שְׁלוֹשׁ־עֶשְׂרֵה', 'šloš-esre'],
  ['אַרְבַּע־עֶשְׂרֵה', 'arba-esre'],
  ['חֲמֵשׁ־עֶשְׂרֵה', 'chameš-esre'],
  ['שֵׁשׁ־עֶשְׂרֵה', 'šeš-esre'],
  ['שְׁבַע־עֶשְׂרֵה', 'šva-esre'],
  ['שְׁמוֹנֶה־עֶשְׂרֵה', 'šmone-esre'],
  ['תְּשַׁע־עֶשְׂרֵה', 'tša-esre'],
];

const TENS: [string, string][] = [
  ['עֶשְׂרִים', 'esrim'],
  ['שְׁלוֹשִׁים', 'šlošim'],
  ['אַרְבָּעִים', 'arbaim'],
  ['חֲמִשִּׁים', 'chamišim'],
  ['שִׁשִּׁים', 'šišim'],
  ['שִׁבְעִים', 'šivim'],
  ['שְׁמוֹנִים', 'šmonim'],
  ['תִּשְׁעִים', 'tišim'],
];

/** "And": וּ before a shva (שְׁתַּיִם, שְׁמוֹנֶה), וְ otherwise. */
function and(unit: number): [string, string] {
  return unit === 2 || unit === 8 ? ['וּ', 'u-'] : ['וְ', 've-'];
}

/** The feminine Hebrew words for 0–100. */
export function numberWords(n: number): NumberWords {
  if (!Number.isInteger(n) || n < 0 || n > 100) throw new RangeError(`number out of range: ${n}`);
  if (n <= 10) return { he: UNITS[n][0], tr: UNITS[n][1] };
  if (n < 20) return { he: TEENS[n - 11][0], tr: TEENS[n - 11][1] };
  if (n === 100) return { he: 'מֵאָה', tr: 'mea' };
  const [tenHe, tenTr] = TENS[Math.floor(n / 10) - 2];
  const unit = n % 10;
  if (unit === 0) return { he: tenHe, tr: tenTr };
  const [andHe, andTr] = and(unit);
  return { he: `${tenHe} ${andHe}${UNITS[unit][0]}`, tr: `${tenTr} ${andTr}${UNITS[unit][1]}` };
}

/** A phone number read digit by digit, as Israelis usually do. */
export function digitsWords(digits: string): NumberWords {
  const ds = [...digits].filter((c) => c >= '0' && c <= '9').map(Number);
  return { he: ds.map((d) => UNITS[d][0]).join(', '), tr: ds.map((d) => UNITS[d][1]).join(', ') };
}

/** Masculine forms of 1–10, used when counting masculine nouns. */
export const MASCULINE: [string, string][] = [
  ['אֶחָד', 'echad'],
  ['שְׁנַיִם', 'šnaim'],
  ['שְׁלוֹשָׁה', 'šloša'],
  ['אַרְבָּעָה', 'arbaa'],
  ['חֲמִשָּׁה', 'chamiša'],
  ['שִׁשָּׁה', 'šiša'],
  ['שִׁבְעָה', 'šiva'],
  ['שְׁמוֹנָה', 'šmona'],
  ['תִּשְׁעָה', 'tiša'],
  ['עֲשָׂרָה', 'asara'],
];
