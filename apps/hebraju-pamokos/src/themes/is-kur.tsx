import { Example, Examples, H } from '../components/Hebrew';
import { fill, type Theme, type Word } from './types';

export const COUNTRIES: Word[] = [
  { id: 'meajin', he: 'מֵאַיִן?', tr: 'meajin', lt: 'iš kur?' },
  { id: 'kanada', he: 'קָנָדָה', tr: 'Kanada', lt: 'Kanada' },
  { id: 'ukraina', he: 'אוּקְרָאִינָה', tr: 'Ukraina', lt: 'Ukraina' },
  { id: 'etiopija', he: 'אֶתְיוֹפְּיָה', tr: 'Etjopija', lt: 'Etiopija' },
  { id: 'marokas', he: 'מָרוֹקוֹ', tr: 'Maroko', lt: 'Marokas' },
  { id: 'austrija', he: 'אוֹסְטְרִיָּה', tr: 'Ostrija', lt: 'Austrija' },
  { id: 'argentina', he: 'אַרְגֶנְטִינָה', tr: 'Argentina', lt: 'Argentina' },
  { id: 'meksika', he: 'מֶקְסִיקוֹ', tr: 'Meksiko', lt: 'Meksika' },
  { id: 'peru', he: 'פֵּרוּ', tr: 'Peru', lt: 'Peru' },
  { id: 'olandija', he: 'הוֹלַנְד', tr: 'Holand', lt: 'Olandija (Nyderlandai)' },
  { id: 'irakas', he: 'עִירָאק', tr: 'Irak', lt: 'Irakas' },
  { id: 'kazachstanas', he: 'קָזַחְסְטָן', tr: 'Kazachstan', lt: 'Kazachstanas' },
  { id: 'brazilija', he: 'בְּרָזִיל', tr: 'Brazil', lt: 'Brazilija' },
  { id: 'danija', he: 'דֶּנְמַרְק', tr: 'Denmark', lt: 'Danija' },
  { id: 'kolumbija', he: 'קוֹלוֹמְבְּיָה', tr: 'Kolombija', lt: 'Kolumbija' },
  { id: 'vengrija', he: 'הוּנְגַרְיָה', tr: 'Hungarija', lt: 'Vengrija' },
  { id: 'australija', he: 'אוֹסְטְרַלְיָה', tr: 'Ostralija', lt: 'Australija' },
];

const MI = ['מִ', 'מֵ'];

/** People and where they come from (textbook p. 26). [name, place, Lithuanian sentence] */
const PEOPLE: [string, string, string][] = [
  ['טוֹם', 'אַנְגְלִיָּה', 'Tomas iš Anglijos.'],
  ['לִיז', 'קָנָדָה', 'Liz iš Kanados.'],
  ['חַנָּה', 'חֵיפָה', 'Chana iš Haifos.'],
  ['סוֹנְיָה', 'אוּקְרָאִינָה', 'Sonia iš Ukrainos.'],
  ['אַבְרָהָם', 'אֶתְיוֹפְּיָה', 'Abraomas iš Etiopijos.'],
  ['טִינָה', 'אִיטַלְיָה', 'Tina iš Italijos.'],
  ['ג׳וֹן', 'אַרְצוֹת הַבְּרִית', 'Džonas iš JAV.'],
  ['מוֹרִיס', 'מָרוֹקוֹ', 'Morisas iš Maroko.'],
  ['פְרַנְץ', 'אוֹסְטְרִיָּה', 'Francas iš Austrijos.'],
  ['מַקְסִים', 'אַרְגֶנְטִינָה', 'Maksimas iš Argentinos.'],
  ['יוֹסֵף', 'יִשְׂרָאֵל', 'Josefas iš Izraelio.'],
  ['מִישֶׁל', 'צָרְפַת', 'Mišel iš Prancūzijos.'],
  ['מָרְיוֹ', 'מֶקְסִיקוֹ', 'Marijas iš Meksikos.'],
  ['רוֹבֶּרְטוֹ', 'פֵּרוּ', 'Robertas iš Peru.'],
  ['אָנָה', 'הוֹלַנְד', 'Ana iš Olandijos.'],
  ['סָמִי', 'עִירָאק', 'Samis iš Irako.'],
  ['דוֹנָה', 'סְפָרַד', 'Dona iš Ispanijos.'],
  ['יוּרִי', 'רוּסְיָה', 'Jurijus iš Rusijos.'],
  ['סֶרְגֵּי', 'קָזַחְסְטָן', 'Sergejus iš Kazachstano.'],
  ['קִים', 'יַפָּן', 'Kim iš Japonijos.'],
];

/** Letters that take מֵ instead of מִ. */
export const GUTTURALS = ['א', 'ה', 'ח', 'ע', 'ר'];

export function fromPrefix(place: string): 'מִ' | 'מֵ' {
  return GUTTURALS.includes(place[0]) ? 'מֵ' : 'מִ';
}

function Theory() {
  return (
    <>
      <p>
        Į klausimą <H>מֵאַיִן?</H> (<i>meajin</i> – iš kur?) atsakoma su priešdėliu <H say={false}>מִ</H> (
        <i>mi-</i>), kuris reiškia „iš“. Kaip ir <H say={false}>בְּ</H>, jis rašomas kartu su žodžiu.
      </p>
      <Examples>
        <Example he="סִימָה מִפָּרִיז." tr="Sima mi-Pariz" lt="Sima iš Paryžiaus." />
        <Example he="אִינְגָה מִגֶּרְמַנְיָה." tr="Inga mi-Germanija" lt="Inga iš Vokietijos." />
        <Example he="דָּנִי מִיִּשְׂרָאֵל." tr="Dani mi-Jisrael" lt="Dani iš Izraelio." />
        <Example he="סָמִי מִמָּרוֹקוֹ." tr="Sami mi-Maroko" lt="Samis iš Maroko." />
        <Example he="אָנִיטָה מִבְּרָזִיל." tr="Anita mi-Brazil" lt="Anita iš Brazilijos." />
      </Examples>
      <h3>
        <H say={false}>מִ</H> ar <H say={false}>מֵ</H>?
      </h3>
      <p>
        Prieš raides <H say={false}>א</H>, <H say={false}>ה</H>, <H say={false}>ח</H>, <H say={false}>ע</H> ir{' '}
        <H say={false}>ר</H> priešdėlis tariamas <i>me-</i> ir rašomas <H say={false}>מֵ</H>. Šios raidės negali turėti
        dagešo (taško viduje), todėl balsė pailgėja.
      </p>
      <Examples>
        <Example he="מֵאוֹסְטְרַלְיָה" tr="me-Ostralija" lt="iš Australijos" />
        <Example he="מֵהוּנְגַרְיָה" tr="me-Hungarija" lt="iš Vengrijos" />
        <Example he="מֵחֵיפָה" tr="me-Cheifa" lt="iš Haifos" />
        <Example he="מֵעַכּוֹ" tr="me-Ako" lt="iš Akos" />
        <Example he="מֵרוּסְיָה" tr="me-Rusija" lt="iš Rusijos" />
      </Examples>
      <p className="aside">
        Po <H say={false}>מִ</H> kita raidė gauna dagešą: <H say={false}>מִלּוֹנְדוֹן</H>, <H say={false}>מִדֶּנְמַרְק</H>.
        Tarimui tai svarbu tik raidėms <H say={false}>ב כ פ</H>: jos tariamos <i>b, k, p</i>.
      </p>
    </>
  );
}

export const isKur: Theme = {
  id: 'is-kur',
  title: 'Iš kur? מִ / מֵ',
  he: 'מֵאַיִן? מִ… / מֵ…',
  summary: 'Iš kur esate? Priešdėlis מִ ir kada jis virsta מֵ.',
  Theory,
  words: COUNTRIES,
  exercises: [
    {
      id: 'mi-me',
      kind: 'fill',
      label: 'מִ ar מֵ?',
      intro: 'Kuris priešdėlis tinka? (vadovėlio 26 psl.)',
      items: fill(
        'mi-me',
        PEOPLE.map(([name, place, lt]) => ({
          text: `${name} ___${place}`,
          options: MI,
          answer: fromPrefix(place),
          lt,
        })),
      ),
    },
    { id: 'korteles', kind: 'cards', label: 'Šalys: kortelės' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
