import { Example, Examples, H, WordList } from '../components/Hebrew';
import { build, fill, type Theme, type Word } from './types';

const LANGUAGES: Word[] = [
  { id: 'ivrit', he: 'עִבְרִית', tr: 'ivrit', lt: 'hebrajų kalba' },
  { id: 'litait', he: 'לִיטָאִית', tr: 'litait', lt: 'lietuvių kalba' },
  { id: 'anglit', he: 'אַנְגְּלִית', tr: 'anglit', lt: 'anglų kalba' },
  { id: 'carfatit', he: 'צָרְפָתִית', tr: 'carfatit', lt: 'prancūzų kalba' },
  { id: 'sfaradit', he: 'סְפָרַדִּית', tr: 'sfaradit', lt: 'ispanų kalba' },
  { id: 'germanit', he: 'גֶּרְמָנִית', tr: 'germanit', lt: 'vokiečių kalba' },
  { id: 'italkit', he: 'אִיטַלְקִית', tr: 'italkit', lt: 'italų kalba' },
  { id: 'rusit', he: 'רוּסִית', tr: 'rusit', lt: 'rusų kalba' },
  { id: 'aravit', he: 'עֲרָבִית', tr: 'aravit', lt: 'arabų kalba' },
  { id: 'japanit', he: 'יַפָּנִית', tr: 'japanit', lt: 'japonų kalba' },
  { id: 'sinit', he: 'סִינִית', tr: 'sinit', lt: 'kinų kalba' },
];

const REST: Word[] = [
  { id: 'safa', he: 'שָׂפָה', tr: 'safa', lt: 'kalba; lūpa', note: 'Kaip ir lietuviškai „liežuvis“ – kalbama lūpomis. Daugiskaita: שָׂפוֹת (safot).' },
  { id: 'mila', he: 'מִילָּה', tr: 'mila', lt: 'žodis', note: 'Moteriškosios giminės, bet daugiskaita מִילִּים (milim).' },
  { id: 'kore', he: 'קוֹרֵא', tr: 'kore', lt: 'skaito (vyras)' },
  { id: 'koret', he: 'קוֹרֵאת', tr: 'koret', lt: 'skaito (moteris)' },
  { id: 'kotev', he: 'כּוֹתֵב', tr: 'kotev', lt: 'rašo (vyras)' },
  { id: 'kotevet', he: 'כּוֹתֶבֶת', tr: 'kotevet', lt: 'rašo (moteris)' },
];

const KORE = ['קוֹרֵא', 'קוֹרֵאת', 'קוֹרְאִים', 'קוֹרְאוֹת'];
const KOTEV = ['כּוֹתֵב', 'כּוֹתֶבֶת', 'כּוֹתְבִים', 'כּוֹתְבוֹת'];

/** Four languages as options, always in the order of the list. */
function langs(...ids: string[]): string[] {
  return LANGUAGES.filter((l) => ids.includes(l.id)).map((l) => l.he);
}

function Theory() {
  return (
    <>
      <p>
        Kalbos pavadinimą dažnai galite susikurti patys: prie šalies kamieno pridėkite <H say={false}>־ִית</H> (<i>-it</i>).
      </p>
      <Examples>
        <Example he="רוּסְיָה – רוּסִית" tr="Rusija – rusit" lt="Rusija – rusų kalba" />
        <Example he="צָרְפַת – צָרְפָתִית" tr="Carfat – carfatit" lt="Prancūzija – prancūzų kalba" />
        <Example he="לִיטָא – לִיטָאִית" tr="Lita – litait" lt="Lietuva – lietuvių kalba" />
      </Examples>
      <WordList words={LANGUAGES} />
      <p className="aside">
        Visos kalbos moteriškosios giminės: <H>עִבְרִית יָפָה</H> – hebrajų kalba graži.
      </p>
      <h3>Skaityti ir rašyti</h3>
      <WordList words={REST} />
      <p>
        Daugiskaita: <H>קוֹרְאִים</H>, <H>קוֹרְאוֹת</H>, <H>כּוֹתְבִים</H>, <H>כּוֹתְבוֹת</H>. „Lietuviškai“, „angliškai“
        – su <H say={false}>בְּ</H>: <H>אֲנִי כּוֹתֵב בְּלִיטָאִית</H>.
      </p>
      <Examples>
        <Example he="הִיא קוֹרֵאת סֵפֶר בְּאַנְגְּלִית." tr="hi koret sefer be-anglit" lt="Ji skaito knygą angliškai." />
        <Example he="כַּמָּה שָׂפוֹת אַתָּה יוֹדֵעַ?" tr="kama safot ata jodea?" lt="Kiek kalbų moki?" />
      </Examples>
    </>
  );
}

export const kalbos: Theme = {
  id: 'kalbos',
  title: 'Kalbos: kas kaip kalba?',
  he: 'שָׂפוֹת',
  summary: 'Lietuviškai, itališkai, japoniškai. Atspėkite kalbą iš vieno žodžio. Skaityti ir rašyti.',
  Theory,
  words: [...LANGUAGES, ...REST],
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    {
      id: 'atspek',
      kind: 'fill',
      label: 'Atspėk kalbą',
      intro: 'Kokia kalba šis žodis?',
      items: fill('kalbos-atspek', [
        { prompt: 'Grazie', text: 'זֹאת מִילָּה בְּ___.', options: langs('italkit', 'sfaradit', 'carfatit', 'rusit'), answer: 'אִיטַלְקִית', lt: '„Grazie!“ (ačiū) – tai itališkas žodis.' },
        { prompt: 'Ačiū', text: 'זֹאת מִילָּה בְּ___.', options: langs('litait', 'rusit', 'germanit', 'japanit'), answer: 'לִיטָאִית', lt: '„Ačiū!“ – tai lietuviškas žodis.' },
        { prompt: 'Merci', text: 'זֹאת מִילָּה בְּ___.', options: langs('italkit', 'carfatit', 'anglit', 'sinit'), answer: 'צָרְפָתִית', lt: '„Merci!“ (ačiū) – tai prancūziškas žodis.' },
        { prompt: 'Arigato', text: 'זֹאת מִילָּה בְּ___.', options: langs('japanit', 'sinit', 'aravit', 'sfaradit'), answer: 'יַפָּנִית', lt: '„Arigato!“ (ačiū) – tai japoniškas žodis.' },
        { prompt: 'Danke', text: 'זֹאת מִילָּה בְּ___.', options: langs('germanit', 'anglit', 'rusit', 'litait'), answer: 'גֶּרְמָנִית', lt: '„Danke!“ (ačiū) – tai vokiškas žodis.' },
        { prompt: 'Gracias', text: 'זֹאת מִילָּה בְּ___.', options: langs('italkit', 'sfaradit', 'carfatit', 'aravit'), answer: 'סְפָרַדִּית', lt: '„Gracias!“ (ačiū) – tai ispaniškas žodis.' },
        { prompt: 'Shukran', text: 'זֹאת מִילָּה בְּ___.', options: langs('aravit', 'japanit', 'rusit', 'anglit'), answer: 'עֲרָבִית', lt: '„Shukran!“ (ačiū) – tai arabiškas žodis.' },
        { prompt: 'תּוֹדָה!', text: 'זֹאת מִילָּה בְּ___.', options: langs('ivrit', 'aravit', 'sinit', 'litait'), answer: 'עִבְרִית', lt: '„Toda!“ (ačiū) – tai hebrajiškas žodis. Dabar mokate padėkoti aštuoniomis kalbomis!' },
      ]),
    },
    {
      id: 'skaito-raso',
      kind: 'fill',
      label: 'Skaito ar rašo?',
      intro: 'Parinkite veiksmažodžio formą.',
      items: fill('kalbos-skaito', [
        { text: 'סַבָּא ___ עִיתּוֹן בַּבֹּקֶר.', options: KORE, answer: 'קוֹרֵא', lt: 'Senelis ryte skaito laikraštį.' },
        { text: 'נוֹעָה ___ מִכְתָּב בְּצָרְפָתִית.', options: KOTEV, answer: 'כּוֹתֶבֶת', lt: 'Noa rašo laišką prancūziškai.' },
        { text: 'הַיְּלָדִים ___ מִילִּים בַּמַּחְבֶּרֶת.', options: KOTEV, answer: 'כּוֹתְבִים', lt: 'Vaikai rašo žodžius sąsiuvinyje.' },
        { text: 'רוּת וּמַאיָה ___ סֵפֶר בַּסִּפְרִיָּה.', options: KORE, answer: 'קוֹרְאוֹת', lt: 'Rut ir Maja bibliotekoje skaito knygą.' },
        { text: 'אַתָּה ___ בְּעִבְרִית בְּלִי נִיקוּד? כָּל הַכָּבוֹד!', options: KORE, answer: 'קוֹרֵא', lt: 'Skaitai hebrajiškai be nikudo? Šaunuolis!' },
        { text: 'אֲנַחְנוּ חֲבֵרוֹת. אֲנַחְנוּ ___ שִׁיר.', options: KOTEV, answer: 'כּוֹתְבוֹת', lt: 'Mes draugės. Mes rašome dainą.' },
        { text: 'הַמּוֹרָה ___ סִיפּוּר בְּעִבְרִית קַלָּה.', options: KORE, answer: 'קוֹרֵאת', lt: 'Mokytoja skaito pasakojimą lengva hebrajų kalba.' },
      ]),
    },
    {
      id: 'sakiniai',
      kind: 'build',
      label: 'Sudėliok sakinį',
      items: build('kalbos-sakiniai', [
        { he: 'אֲנִי מְדַבֵּר לִיטָאִית וּקְצָת עִבְרִית.', tr: 'ani medaber litait u-kcat ivrit', lt: 'Aš (vyras) kalbu lietuviškai ir truputį hebrajiškai.', extra: ['מְדַבֶּרֶת'] },
        { he: 'כַּמָּה שָׂפוֹת אַתְּ יוֹדַעַת?', tr: 'kama safot at jodaat?', lt: 'Kiek kalbų tu (moteris) moki?', extra: ['יוֹדֵעַ'] },
        { he: 'אֵיךְ אוֹמְרִים תּוֹדָה בְּסִינִית?', tr: 'eich omrim toda be-sinit?', lt: 'Kaip kiniškai pasakyti „ačiū“?', extra: ['אֵיפֹה'], alt: ['אֵיךְ אוֹמְרִים בְּסִינִית תּוֹדָה'] },
        { he: 'הִיא קוֹרֵאת סֵפֶר מְעַנְיֵין בְּאַנְגְּלִית.', tr: 'hi koret sefer meanjen be-anglit', lt: 'Ji skaito įdomią knygą angliškai.', extra: ['קוֹרֵא'] },
        { he: 'הֶחָתוּל לֹא מֵבִין צָרְפָתִית.', tr: 'he-chatul lo mevin carfatit', lt: 'Katinas nesupranta prancūziškai.', extra: ['מְבִינָה'] },
      ]),
    },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
