import { Example, Examples, H, WordList } from '../components/Hebrew';
import type { Theme, Word } from './types';

/** In week order, starting on Sunday as the Israeli week does. */
export const DAYS: Word[] = [
  { id: 'rishon', he: 'יוֹם רִאשׁוֹן', tr: 'jom rišon', lt: 'sekmadienis', note: 'Pažodžiui „pirma diena“. Izraelyje – pirma darbo diena.' },
  { id: 'sheni', he: 'יוֹם שֵׁנִי', tr: 'jom šeni', lt: 'pirmadienis', note: 'Pažodžiui „antra diena“.' },
  { id: 'shlishi', he: 'יוֹם שְׁלִישִׁי', tr: 'jom šliši', lt: 'antradienis', note: 'Pažodžiui „trečia diena“.' },
  { id: 'revii', he: 'יוֹם רְבִיעִי', tr: 'jom revi-i', lt: 'trečiadienis', note: 'Pažodžiui „ketvirta diena“.' },
  { id: 'chamishi', he: 'יוֹם חֲמִישִׁי', tr: 'jom chamiši', lt: 'ketvirtadienis', note: 'Pažodžiui „penkta diena“.' },
  { id: 'shishi', he: 'יוֹם שִׁשִּׁי', tr: 'jom šiši', lt: 'penktadienis', note: 'Pažodžiui „šešta diena“. Šabas prasideda vakare.' },
  { id: 'shabat', he: 'שַׁבָּת', tr: 'šabat', lt: 'šeštadienis', note: 'Poilsio diena. Dar sakoma יוֹם שַׁבָּת.' },
];

function Theory() {
  return (
    <>
      <p>
        Izraelio savaitė prasideda sekmadienį. Šešios dienos neturi atskirų vardų – jos tiesiog numeruojamos: „pirma
        diena“, „antra diena“ ir t. t. Septintoji diena – <H>שַׁבָּת</H> (<i>šabat</i>), poilsio diena. Šabas
        prasideda penktadienį saulei leidžiantis ir baigiasi šeštadienio vakarą, todėl savaitgalis Izraelyje – penktadienis
        ir šeštadienis.
      </p>
      <p>
        <H>יוֹם</H> (<i>jom</i>) reiškia „diena“.
      </p>
      <WordList words={DAYS} />
      <h3>Raidės kaip skaičiai</h3>
      <p>
        Kalendoriuose dienos dažnai žymimos raidėmis, nes kiekviena hebrajų raidė turi skaitinę vertę:{' '}
        <H say={false}>א</H> = 1, <H say={false}>ב</H> = 2, <H say={false}>ג</H> = 3, <H say={false}>ד</H> = 4,{' '}
        <H say={false}>ה</H> = 5, <H say={false}>ו</H> = 6.
      </p>
      <Examples>
        <Example he="יוֹם א׳" tr="jom alef" lt="sekmadienis (1 diena)" />
        <Example he="יוֹם ב׳" tr="jom bet" lt="pirmadienis (2 diena)" />
        <Example he="יוֹם ו׳" tr="jom vav" lt="penktadienis (6 diena)" />
        <Example he="יוֹם ש׳" tr="jom šin" lt="šeštadienis (šabas)" />
      </Examples>
      <p className="aside">
        Kad lengviau įsimintumėte: <i>šeni</i> panašus į <H say={false}>שְׁנַיִם</H> (<i>šnaim</i>, du),{' '}
        <i>šliši</i> – į <H say={false}>שָׁלוֹשׁ</H> (<i>šaloš</i>, trys), <i>chamiši</i> – į{' '}
        <H say={false}>חָמֵשׁ</H> (<i>chameš</i>, penki).
      </p>
    </>
  );
}

export const dienos: Theme = {
  id: 'dienos',
  title: 'Savaitės dienos',
  he: 'יְמֵי הַשָּׁבוּעַ',
  summary: 'Nuo יוֹם רִאשׁוֹן iki שַׁבָּת: savaitė, kuri prasideda sekmadienį.',
  Theory,
  words: DAYS,
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'tvarka', kind: 'order', label: 'Sudėliokite tvarka', intro: 'Spauskite dienas iš eilės, pradėdami nuo pirmos savaitės dienos.' },
    { id: 'rasysena', kind: 'match', label: 'Spausdintinis ↔ rašytinis', mode: 'styles' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
