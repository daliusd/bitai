import { Example, Examples, H } from '../components/Hebrew';
import { MASCULINE, numberWords } from '../lib/numbers';
import { fill, type Theme, type Word } from './types';

const LT = [
  'nulis', 'vienas', 'du', 'trys', 'keturi', 'penki', 'šeši', 'septyni', 'aštuoni', 'devyni', 'dešimt',
  'vienuolika', 'dvylika', 'trylika', 'keturiolika', 'penkiolika', 'šešiolika', 'septyniolika', 'aštuoniolika',
  'devyniolika', 'dvidešimt',
];
const TENS_LT: Record<number, string> = {
  30: 'trisdešimt', 40: 'keturiasdešimt', 50: 'penkiasdešimt', 60: 'šešiasdešimt',
  70: 'septyniasdešimt', 80: 'aštuoniasdešimt', 90: 'devyniasdešimt', 100: 'šimtas',
};

function word(n: number, lt: string): Word {
  const { he, tr } = numberWords(n);
  return { id: `n${n}`, he, tr, lt: `${n} – ${lt}` };
}

export const NUMBERS: Word[] = [
  ...LT.map((lt, n) => word(n, lt)),
  ...Object.entries(TENS_LT).map(([n, lt]) => word(Number(n), lt)),
];

/** Sums for the "count" exercise: [a, b]. */
const SUMS: [number, number][] = [
  [1, 2], [3, 4], [2, 6], [5, 5], [4, 7], [6, 6], [8, 5], [9, 9], [7, 3], [10, 10], [2, 8], [6, 9],
];

function sumItem(a: number, b: number) {
  const c = a + b;
  const near = [c - 1, c + 1, c + 2].filter((x) => x >= 0 && x <= 20 && x !== c);
  const options = [c, ...near].slice(0, 3).sort((x, y) => x - y).map((x) => numberWords(x).he);
  return {
    text: `${numberWords(a).he} + ${numberWords(b).he} = ___`,
    options,
    answer: numberWords(c).he,
    lt: `${a} + ${b} = ${c}`,
  };
}

function Theory() {
  return (
    <>
      <p>
        Hebrajų skaitvardžiai turi dvi formas – moteriškąją ir vyriškąją. Skaičiuojant, sakant adresą, telefono numerį ar
        kainą vartojama <b>moteriškoji</b> forma, todėl jos ir mokomės pirmiausia.
      </p>
      <h3>0–10</h3>
      <Examples>
        {NUMBERS.slice(0, 11).map((w) => (
          <Example key={w.id} he={w.he} tr={w.tr} lt={w.lt} />
        ))}
      </Examples>
      <h3>11–19: „vienas-dešimt“</h3>
      <p>
        Prie vienetų pridedama <H say={false}>־עֶשְׂרֵה</H> (<i>-esre</i>). Kai kurie vienetai šiek tiek sutrumpėja:{' '}
        <H>שְׁתֵּים־עֶשְׂרֵה</H> (12), <H>שְׁבַע־עֶשְׂרֵה</H> (17), <H>תְּשַׁע־עֶשְׂרֵה</H> (19).
      </p>
      <Examples>
        {NUMBERS.slice(11, 20).map((w) => (
          <Example key={w.id} he={w.he} tr={w.tr} lt={w.lt} />
        ))}
      </Examples>
      <h3>Dešimtys</h3>
      <p>
        Dešimtys gaunamos iš vienetų su galūne <H say={false}>־ִים</H> (<i>-im</i>): <H say={false}>שָׁלוֹשׁ</H> →{' '}
        <H say={false}>שְׁלוֹשִׁים</H>. Išimtis – 20: <H>עֶשְׂרִים</H> (iš <i>eser</i>, 10).
      </p>
      <Examples>
        {NUMBERS.slice(20).map((w) => (
          <Example key={w.id} he={w.he} tr={w.tr} lt={w.lt} />
        ))}
      </Examples>
      <h3>21, 35, 99…</h3>
      <p>
        Dešimtys ir vienetai jungiami žodeliu <H say={false}>וְ</H> (<i>ve-</i>, „ir“): pažodžiui „dvidešimt ir
        vienas“. Prieš <H say={false}>שְׁתַּיִם</H> ir <H say={false}>שְׁמוֹנֶה</H> jis tariamas <i>u-</i>.
      </p>
      <Examples>
        {[21, 22, 35, 48, 99].map((n) => {
          const w = numberWords(n);
          return <Example key={n} he={w.he} tr={w.tr} lt={String(n)} />;
        })}
      </Examples>
      <h3>Adresai ir telefonai</h3>
      <Examples>
        <Example he="רְחוֹב הֶרְצְל מִסְפָּר שְׁבַע־עֶשְׂרֵה" tr="rechov Hercl mispar šva-esre" lt="Herclio g. 17" />
        <Example he="אֶפֶס, חָמֵשׁ, שְׁתַּיִם, שָׁלוֹשׁ, אַרְבַּע…" tr="efes, chameš, štaim, šaloš, arba…" lt="052-34… – telefono numeris skaitomas po vieną skaitmenį" />
      </Examples>
      <h3>Vyriškoji forma</h3>
      <p>
        Skaičiuojant vyriškosios giminės daiktus (pvz., <i>du mokiniai</i>) vartojama kita forma. Įdomu, kad ji baigiasi{' '}
        <i>-a</i>, nors paprastai ši galūnė būdinga moteriškajai giminei. Kol kas užtenka ją atpažinti.
      </p>
      <table className="gender">
        <thead>
          <tr>
            <th>Skaičius</th>
            <th>Moteriškoji (skaičiuojant)</th>
            <th>Vyriškoji</th>
          </tr>
        </thead>
        <tbody>
          {MASCULINE.map(([m, mTr], i) => {
            const f = numberWords(i + 1);
            return (
              <tr key={m}>
                <td>{i + 1}</td>
                <td>
                  <H>{f.he}</H> <i>{f.tr}</i>
                </td>
                <td>
                  <H>{m}</H> <i>{mTr}</i>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="aside">
        „Vienas“ eina po daiktavardžio, kaip būdvardis: <H say={false}>תַּלְמִיד אֶחָד</H> – vienas mokinys,{' '}
        <H say={false}>תַּלְמִידָה אַחַת</H> – viena mokinė.
      </p>
    </>
  );
}

export const skaiciai: Theme = {
  id: 'skaiciai',
  title: 'Skaičiai',
  he: 'מִסְפָּרִים',
  summary: 'Nuo 0 iki 100: kaip skaičiuoti, pasakyti adresą ir telefono numerį. Klausykite ir užrašykite skaičius.',
  Theory,
  words: NUMBERS,
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'diktantas', kind: 'dictation', label: 'Klausyk ir užrašyk' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    {
      id: 'skaiciuok',
      kind: 'fill',
      label: 'Skaičiuok',
      intro: 'Kiek bus?',
      items: fill(
        'skaiciuok',
        SUMS.map(([a, b]) => sumItem(a, b)),
      ),
    },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
