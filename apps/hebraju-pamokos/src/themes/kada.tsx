import { Example, Examples, H, WordList } from '../components/Hebrew';
import { fill, type Theme, type Word } from './types';

const TIME_AND_QUESTIONS: Word[] = [
  { id: 'achshav', he: 'עַכְשָׁיו', tr: 'achšav', lt: 'dabar' },
  { id: 'baboker', he: 'בַּבֹּקֶר', tr: 'ba-boker', lt: 'ryte', note: 'בֹּקֶר – rytas. Be nikudo rašoma בבוקר.' },
  { id: 'baerev', he: 'בָּעֶרֶב', tr: 'ba-erev', lt: 'vakare', note: 'עֶרֶב – vakaras.' },
  { id: 'matai', he: 'מָתַי?', tr: 'matai', lt: 'kada?' },
  { id: 'lama', he: 'לָמָּה?', tr: 'lama', lt: 'kodėl?' },
  { id: 'ki', he: 'כִּי', tr: 'ki', lt: 'nes, todėl kad', note: 'Atsakymas į לָמָּה?' },
];

const SMALL: Word[] = [
  { id: 'tov', he: 'טוֹב', tr: 'tov', lt: 'geras' },
  { id: 'tova', he: 'טוֹבָה', tr: 'tova', lt: 'gera' },
  { id: 'meod', he: 'מְאוֹד', tr: 'meod', lt: 'labai', note: 'Eina po žodžio: טוֹב מְאוֹד – labai geras.' },
  { id: 'kcat', he: 'קְצָת', tr: 'kcat', lt: 'truputį' },
  { id: 'rak', he: 'רַק', tr: 'rak', lt: 'tik' },
  { id: 'gam', he: 'גַּם', tr: 'gam', lt: 'taip pat, irgi' },
  { id: 'o', he: 'אוֹ', tr: 'o', lt: 'arba, ar' },
  { id: 've', he: 'וְ־', tr: 've-', lt: 'ir', note: 'Rašoma kartu su kitu žodžiu: לוֹמֵד וְעוֹבֵד.' },
  { id: 'ze', he: 'זֶה', tr: 'ze', lt: 'tai, šitas' },
  { id: 'kashe', he: 'קָשֶׁה', tr: 'kaše', lt: 'sunku, sunkus' },
];

const PHRASES: Word[] = [
  { id: 'shalom', he: 'שָׁלוֹם', tr: 'šalom', lt: 'labas; viso gero', note: 'Pažodžiui „taika“. Sakoma ir sveikinantis, ir atsisveikinant.' },
  { id: 'naim-meod', he: 'נָעִים מְאוֹד', tr: 'naim meod', lt: 'malonu susipažinti', note: 'Pažodžiui „labai malonu“.' },
  { id: 'bevakasha', he: 'בְּבַקָּשָׁה', tr: 'bevakaša', lt: 'prašom; prašau' },
  { id: 'toda-raba', he: 'תּוֹדָה רַבָּה', tr: 'toda raba', lt: 'labai ačiū' },
  { id: 'hine', he: 'הִנֵּה', tr: 'hine', lt: 'štai', note: 'Paduodant daiktą: הִנֵּה תְּעוּדַת זֶהוּת – štai tapatybės kortelė.' },
  { id: 'kol-hakavod', he: 'כָּל הַכָּבוֹד', tr: 'kol ha-kavod', lt: 'šaunuolis! puiku!' },
  { id: 'lehitraot', he: 'לְהִתְרָאוֹת', tr: 'lehitraot', lt: 'iki pasimatymo' },
];

const NUMBERS: Word[] = [
  { id: 'shalosh', he: 'שָׁלוֹשׁ', tr: 'šaloš', lt: 'trys (3)' },
  { id: 'chamesh', he: 'חָמֵשׁ', tr: 'chameš', lt: 'penki (5)' },
  { id: 'sheva', he: 'שֶׁבַע', tr: 'ševa', lt: 'septyni (7)' },
];

export const SMALL_WORDS: Word[] = [...TIME_AND_QUESTIONS, ...SMALL, ...PHRASES, ...NUMBERS];

const QUESTIONS = ['מִי', 'מָה', 'אֵיפֹה', 'מֵאַיִן', 'מָתַי', 'לָמָּה'];
const POLITE = ['שָׁלוֹם', 'נָעִים מְאוֹד', 'תּוֹדָה רַבָּה', 'בְּבַקָּשָׁה', 'הִנֵּה', 'כָּל הַכָּבוֹד', 'לְהִתְרָאוֹת'];

function Theory() {
  return (
    <>
      <h3>Kada? Kodėl?</h3>
      <p>
        Prie pažįstamų <H say={false}>מִי</H>, <H say={false}>מָה</H>, <H say={false}>אֵיפֹה</H>,{' '}
        <H say={false}>מֵאַיִן</H> prisideda dar du klausiamieji žodžiai.
      </p>
      <WordList words={TIME_AND_QUESTIONS} />
      <Examples>
        <Example he="מָתַי אַתָּה עוֹבֵד? בָּעֶרֶב." tr="matai ata oved? ba-erev" lt="Kada tu dirbi? Vakare." />
        <Example he="לָמָּה אַתְּ לוֹמֶדֶת עִבְרִית? כִּי אֲנִי גָּרָה בְּיִשְׂרָאֵל." tr="lama at lomedet ivrit? ki ani gara be-Jisrael" lt="Kodėl mokaisi hebrajų? Nes gyvenu Izraelyje." />
      </Examples>
      <h3>Mažieji žodžiai</h3>
      <WordList words={SMALL} />
      <p>
        Būdvardis derinamas su daiktavardžiu: <H>תַּלְמִיד טוֹב</H>, <H>מוֹרָה טוֹבָה</H>. O <H say={false}>קָשֶׁה</H>{' '}
        dažnai vartojamas su <H say={false}>זֶה</H>: <H>זֶה קָשֶׁה?</H> – Ar tai sunku?
      </p>
      <h3>Mandagumo frazės</h3>
      <WordList words={PHRASES} />
      <h3>Skaičiai adrese</h3>
      <p>
        Namo numeris sakomas po žodžio <H say={false}>מִסְפָּר</H>: <H>רְחוֹב בֶּן יְהוּדָה מִסְפָּר שָׁלוֹשׁ</H> – Ben
        Jehudos g. 3.
      </p>
      <WordList words={NUMBERS} />
    </>
  );
}

export const kada: Theme = {
  id: 'kada',
  title: 'Kada? Kodėl? Mažieji žodžiai',
  he: 'מָתַי? לָמָּה? כִּי…',
  summary: 'Ryte, vakare, dabar. Kada ir kodėl, labai, tik, irgi. Mandagumo frazės ir pirmieji skaičiai.',
  Theory,
  words: SMALL_WORDS,
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    {
      id: 'klausk',
      kind: 'fill',
      label: 'Užduok klausimą',
      intro: 'Pagal atsakymą parinkite klausiamąjį žodį.',
      items: fill('kada-klausk', [
        { prompt: '___ אַתָּה עוֹבֵד?', text: 'בָּעֶרֶב.', options: QUESTIONS, answer: 'מָתַי', lt: '– Kada tu dirbi? – Vakare.' },
        { prompt: '___ אַתְּ עוֹבֶדֶת רַק בַּבֹּקֶר?', text: 'כִּי בָּעֶרֶב אֲנִי לוֹמֶדֶת.', options: QUESTIONS, answer: 'לָמָּה', lt: '– Kodėl dirbi tik ryte? – Nes vakare mokausi.' },
        { prompt: '___ הִיא גָּרָה?', text: 'בְּחֵיפָה.', options: QUESTIONS, answer: 'אֵיפֹה', lt: '– Kur ji gyvena? – Haifoje.' },
        { prompt: '___ אַתָּה?', text: 'מֵרוּסְיָה.', options: QUESTIONS, answer: 'מֵאַיִן', lt: '– Iš kur tu? – Iš Rusijos.' },
        { prompt: '___ מוֹרָה טוֹבָה?', text: 'רוּת.', options: QUESTIONS, answer: 'מִי', lt: '– Kas yra gera mokytoja? – Rut.' },
        { prompt: '___ הוּא לוֹמֵד?', text: 'פִיזִיקָה.', options: QUESTIONS, answer: 'מָה', lt: '– Ką jis studijuoja? – Fiziką.' },
        { prompt: '___ אַתְּ לוֹמֶדֶת בָּאוּלְפָּן?', text: 'בַּבֹּקֶר.', options: QUESTIONS, answer: 'מָתַי', lt: '– Kada mokaisi ulpane? – Ryte.' },
        { prompt: '___ הוּא עוֹבֵד?', text: 'בַּבַּנְק.', options: QUESTIONS, answer: 'אֵיפֹה', lt: '– Kur jis dirba? – Banke.' },
        { prompt: '___ אַתָּה לוֹמֵד עִבְרִית?', text: 'כִּי אֲנִי עוֹלֶה חָדָשׁ.', options: QUESTIONS, answer: 'לָמָּה', lt: '– Kodėl mokaisi hebrajų? – Nes esu naujas imigrantas.' },
        { prompt: '___ מְטַיֵּיל בְּיִשְׂרָאֵל?', text: 'מַרְקוּס.', options: QUESTIONS, answer: 'מִי', lt: '– Kas keliauja po Izraelį? – Markusas.' },
        { prompt: '___ זֶה?', text: 'זֶה כַּרְטִיס אַשְׁרַאי.', options: QUESTIONS, answer: 'מָה', lt: '– Kas tai? – Tai kredito kortelė.' },
        { prompt: '___ הִיא עוֹבֶדֶת?', text: 'עַכְשָׁיו? לֹא, רַק בָּעֶרֶב.', options: QUESTIONS, answer: 'מָתַי', lt: '– Kada ji dirba? – Dabar? Ne, tik vakare.' },
      ]),
    },
    {
      id: 'frazes',
      kind: 'fill',
      label: 'Ką atsakyti?',
      intro: 'Kokia frazė tinka šiame pokalbyje?',
      items: fill('kada-frazes', [
        { prompt: 'שְׁמִי אָבִי.', text: '___, שְׁמִי נוֹעָה.', options: POLITE, answer: 'נָעִים מְאוֹד', lt: '– Mano vardas Avi. – Malonu susipažinti, mano vardas Noa.' },
        { prompt: 'הִנֵּה כַּרְטִיס אַשְׁרַאי.', text: '___!', options: POLITE, answer: 'תּוֹדָה רַבָּה', lt: '– Štai kredito kortelė. – Labai ačiū!' },
        { prompt: 'תּוֹדָה רַבָּה!', text: '___.', options: POLITE, answer: 'בְּבַקָּשָׁה', lt: '– Labai ačiū! – Prašom.' },
        { prompt: 'אֲנִי לוֹמֵד וְגַם עוֹבֵד.', text: '___!', options: POLITE, answer: 'כָּל הַכָּבוֹד', lt: '– Aš mokausi ir dar dirbu. – Šaunuolis!' },
        { prompt: 'תְּעוּדַת זֶהוּת, בְּבַקָּשָׁה.', text: '___ תְּעוּדַת זֶהוּת.', options: POLITE, answer: 'הִנֵּה', lt: '– Tapatybės kortelę, prašau. – Štai tapatybės kortelė.' },
        { prompt: 'לְהִתְרָאוֹת, רוּת!', text: '___, דָּנִי!', options: POLITE, answer: 'לְהִתְרָאוֹת', lt: '– Iki pasimatymo, Rut! – Iki pasimatymo, Dani!' },
        { prompt: '___, דָּנִי!', text: 'שָׁלוֹם, רוּת!', options: POLITE, answer: 'שָׁלוֹם', lt: '– Labas, Dani! – Labas, Rut!' },
      ]),
    },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
