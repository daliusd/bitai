import { Example, Examples, H } from '../components/Hebrew';
import { fill, type FillItem, type Theme, type Word } from './types';

interface Place {
  city: Word;
  country: Word;
  /** "In <country>" with the prefix ב, as it is written and read. */
  inHe: string;
  inLt: string;
}

const PLACES: Place[] = [
  {
    city: { id: 'jerusalajim', he: 'יְרוּשָׁלַיִם', tr: 'Jerušalajim', lt: 'Jeruzalė' },
    country: { id: 'jisrael', he: 'יִשְׂרָאֵל', tr: 'Jisrael', lt: 'Izraelis' },
    inHe: 'בְּיִשְׂרָאֵל',
    inLt: 'Izraelyje',
  },
  {
    city: { id: 'pariz', he: 'פָּרִיז', tr: 'Pariz', lt: 'Paryžius' },
    country: { id: 'carfat', he: 'צָרְפַת', tr: 'Carfat', lt: 'Prancūzija' },
    inHe: 'בְּצָרְפַת',
    inLt: 'Prancūzijoje',
  },
  {
    city: { id: 'moskva', he: 'מוֹסְקְבָה', tr: 'Moskva', lt: 'Maskva' },
    country: { id: 'rusija', he: 'רוּסְיָה', tr: 'Rusija', lt: 'Rusija' },
    inHe: 'בְּרוּסְיָה',
    inLt: 'Rusijoje',
  },
  {
    city: { id: 'berlin', he: 'בֶּרְלִין', tr: 'Berlin', lt: 'Berlynas' },
    country: { id: 'germanija', he: 'גֶּרְמַנְיָה', tr: 'Germanija', lt: 'Vokietija' },
    inHe: 'בְּגֶרְמַנְיָה',
    inLt: 'Vokietijoje',
  },
  {
    city: { id: 'vasington', he: 'ווֹשִׁינְגְטוֹן', tr: 'Vašington', lt: 'Vašingtonas' },
    country: { id: 'arcot-habrit', he: 'אַרְצוֹת הַבְּרִית', tr: 'Arcot ha-Brit', lt: 'JAV', note: 'Pažodžiui „Sąjungos šalys“.' },
    inHe: 'בְּאַרְצוֹת הַבְּרִית',
    inLt: 'JAV',
  },
  {
    city: { id: 'london', he: 'לוֹנְדוֹן', tr: 'London', lt: 'Londonas' },
    country: { id: 'anglija', he: 'אַנְגְלִיָּה', tr: 'Anglija', lt: 'Anglija' },
    inHe: 'בְּאַנְגְלִיָּה',
    inLt: 'Anglijoje',
  },
  {
    city: { id: 'madrid', he: 'מַדְרִיד', tr: 'Madrid', lt: 'Madridas' },
    country: { id: 'sfarad', he: 'סְפָרַד', tr: 'Sfarad', lt: 'Ispanija' },
    inHe: 'בִּסְפָרַד',
    inLt: 'Ispanijoje',
  },
  {
    city: { id: 'roma', he: 'רוֹמָא', tr: 'Roma', lt: 'Roma' },
    country: { id: 'italija', he: 'אִיטַלְיָה', tr: 'Italija', lt: 'Italija' },
    inHe: 'בְּאִיטַלְיָה',
    inLt: 'Italijoje',
  },
  {
    city: { id: 'tokjo', he: 'טוֹקְיוֹ', tr: 'Tokjo', lt: 'Tokijas' },
    country: { id: 'japan', he: 'יַפָּן', tr: 'Japan', lt: 'Japonija' },
    inHe: 'בְּיַפָּן',
    inLt: 'Japonijoje',
  },
];

export const PLACE_WORDS: Word[] = [
  { id: 'eifo', he: 'אֵיפֹה?', tr: 'eifo', lt: 'kur?' },
  ...PLACES.flatMap((p) => [p.city, p.country]),
];

/** "<city> in ___": the right country plus the two that follow it in the list. */
function cityItems(): FillItem[] {
  return fill(
    'kur',
    PLACES.map((p, i) => ({
      prompt: `אֵיפֹה ${p.city.he}?`,
      text: `${p.city.he} ___.`,
      options: [p.inHe, PLACES[(i + 3) % PLACES.length].inHe, PLACES[(i + 5) % PLACES.length].inHe],
      answer: p.inHe,
      lt: `– Kur yra ${p.city.lt}? – ${p.city.lt} yra ${p.inLt}.`,
    })),
  );
}

function Theory() {
  return (
    <>
      <p>
        Į klausimą <H>אֵיפֹה?</H> (<i>eifo</i> – kur?) atsakoma su priešdėliu <H say={false}>בְּ</H> (<i>be-</i>),
        kuris reiškia „-e, -oje, viduje“. Jis rašomas kartu su kitu žodžiu, ne atskirai.
      </p>
      <Examples>
        <Example he="יְרוּשָׁלַיִם בְּיִשְׂרָאֵל." tr="Jerušalajim be-Jisrael" lt="Jeruzalė (yra) Izraelyje." />
        <Example he="פָּרִיז בְּצָרְפַת." tr="Pariz be-Carfat" lt="Paryžius (yra) Prancūzijoje." />
        <Example he="לוֹנְדוֹן בְּאַנְגְלִיָּה." tr="London be-Anglija" lt="Londonas (yra) Anglijoje." />
      </Examples>
      <h3>Kada ne be-</h3>
      <ul>
        <li>
          Jei žodis prasideda raide su ševa (<H say={false}>◌ְ</H>), priešdėlis tampa <i>bi-</i>:{' '}
          <H>בִּסְפָרַד</H> (<i>bi-Sfarad</i>, Ispanijoje), <H>בִּירוּשָׁלַיִם</H> (<i>bi-Jerušalajim</i>,
          Jeruzalėje).
        </li>
        <li>
          Su artikeliu <H say={false}>הַ</H> (<i>ha</i>, „tas“) susilieja į <i>ba-</i>: <H>בָּאוּלְפָּן</H> (
          <i>ba-ulpan</i>, ulpane).
        </li>
      </ul>
      <h3>Miestai ir šalys</h3>
      <Examples>
        {PLACES.map((p) => (
          <Example
            key={p.city.id}
            he={`${p.city.he} ${p.inHe}`}
            tr={`${p.city.tr} ${p.inHe.startsWith('בִּ') ? 'bi' : 'be'}-${p.country.tr}`}
            lt={`${p.city.lt} – ${p.inLt}`}
          />
        ))}
      </Examples>
    </>
  );
}

export const kur: Theme = {
  id: 'kur',
  title: 'Kur? בְּ…',
  he: 'אֵיפֹה? בְּ…',
  summary: 'Pasaulio sostinės ir šalys. Priešdėlis בְּ – „kur“.',
  Theory,
  words: PLACE_WORDS,
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    {
      id: 'sostines',
      kind: 'fill',
      label: 'Kur yra miestas?',
      intro: 'Parinkite, kurioje šalyje yra miestas (vadovėlio 25 psl.).',
      items: cityItems(),
    },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
