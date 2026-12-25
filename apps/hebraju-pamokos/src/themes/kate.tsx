import { Example, Examples, H, WordList } from '../components/Hebrew';
import { build, fill, type Theme, type Word } from './types';

const WHERE: Word[] = [
  { id: 'al', he: 'עַל', tr: 'al', lt: 'ant' },
  { id: 'tachat', he: 'תַּחַת', tr: 'tachat', lt: 'po' },
  { id: 'al-jad', he: 'עַל־יַד', tr: 'al-jad', lt: 'prie, šalia' },
  { id: 'betoch', he: 'בְּתוֹךְ', tr: 'betoch', lt: 'viduje' },
  { id: 'mul', he: 'מוּל', tr: 'mul', lt: 'priešais' },
  { id: 'bein', he: 'בֵּין', tr: 'bein', lt: 'tarp', note: 'Kartojamas: בֵּין הַשּׁוּלְחָן וּבֵין הַכִּיסֵּא – tarp stalo ir kėdės.' },
];

const THERE: Word[] = [
  { id: 'jesh', he: 'יֵשׁ', tr: 'ješ', lt: 'yra', note: 'Nekaitomas: יֵשׁ חָתוּל, יֵשׁ חֲתוּלִים.' },
  { id: 'ein', he: 'אֵין', tr: 'ein', lt: 'nėra' },
  { id: 'nimca', he: 'נִמְצָא', tr: 'nimca', lt: 'yra, randasi (vyr. g.)' },
  { id: 'nimcet', he: 'נִמְצֵאת', tr: 'nimcet', lt: 'yra, randasi (mot. g.)' },
  { id: 'shel', he: 'שֶׁל', tr: 'šel', lt: 'priklausymas: „kieno“', note: 'הֶחָתוּל שֶׁל רוּת – Rut katinas. שֶׁל מִי? – kieno?' },
];

const THINGS: Word[] = [
  { id: 'kufsa', he: 'קוּפְסָה', tr: 'kufsa', lt: 'dėžė' },
  { id: 'mita', he: 'מִיטָּה', tr: 'mita', lt: 'lova' },
  { id: 'ec', he: 'עֵץ', tr: 'ec', lt: 'medis' },
  { id: 'aron', he: 'אָרוֹן', tr: 'aron', lt: 'spinta' },
  { id: 'chalon', he: 'חַלּוֹן', tr: 'chalon', lt: 'langas' },
  { id: 'bait', he: 'בַּיִת', tr: 'bait', lt: 'namas, namai' },
];

const YESH = ['יֵשׁ', 'אֵין'];
const IS = ['יֵשׁ', 'נִמְצָא', 'נִמְצֵאת'];

function Theory() {
  return (
    <>
      <p>Katinas vėl dingo. Kad jį rastumėte, reikia kelių mažų žodžių.</p>
      <h3>Kur?</h3>
      <WordList words={WHERE} />
      <Examples>
        <Example he="הֶחָתוּל עַל הָאָרוֹן." tr="he-chatul al ha-aron" lt="Katinas ant spintos." />
        <Example he="הַכֶּלֶב תַּחַת הַמִּיטָּה." tr="ha-kelev tachat ha-mita" lt="Šuo po lova." />
      </Examples>
      <h3>
        Artikelis <H say={false}>הַ</H>
      </h3>
      <p>
        <H>חָתוּל</H> – bet koks katinas, <H>הֶחָתוּל</H> – tas pats, mūsų katinas. Artikelis rašomas kartu su žodžiu ir
        dažniausiai tariamas <i>ha-</i>. Taisyklingai prieš <H say={false}>חָ</H> jis virsta <i>he-</i>, bet gatvėje
        išgirsite ir <i>ha-chatul</i>.
      </p>
      <h3>Yra ir nėra</h3>
      <p>
        <H say={false}>יֵשׁ</H> ir <H say={false}>אֵין</H> pasako, ar kažkas apskritai yra. Kai ieškote konkretaus daikto (su{' '}
        <H say={false}>הַ</H>), vartokite <H say={false}>נִמְצָא</H> arba nieko.
      </p>
      <Examples>
        <Example he="בַּקּוּפְסָה יֵשׁ חָתוּל." tr="ba-kufsa ješ chatul" lt="Dėžėje yra katinas." />
        <Example he="הֶחָתוּל נִמְצָא בַּקּוּפְסָה." tr="he-chatul nimca ba-kufsa" lt="(Tas) katinas yra dėžėje." />
        <Example he="אֵין פִּיצָה בַּבַּיִת!" tr="ein pica ba-bait!" lt="Namie nėra picos!" />
      </Examples>
      <WordList words={THERE} />
      <h3>Daiktai</h3>
      <WordList words={THINGS} />
    </>
  );
}

export const kate: Theme = {
  id: 'kate',
  title: 'Kur katinas?',
  he: 'אֵיפֹה הֶחָתוּל?',
  summary: 'Ant, po, šalia, tarp. Ieškome katino paveikslėliuose, mokomės „yra“, „nėra“ ir artikelio ha-.',
  Theory,
  words: [...WHERE, ...THERE, ...THINGS],
  exercises: [
    { id: 'paveiksleliai', kind: 'scene', label: 'Rask katiną' },
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    {
      id: 'yra-nera',
      kind: 'fill',
      label: 'Yra ar nėra?',
      intro: 'Tiesa apie pasaulį: יֵשׁ ar אֵין?',
      items: fill('kate-yra', [
        { text: 'בְּתֵל־אָבִיב ___ יָם.', options: YESH, answer: 'יֵשׁ', lt: 'Tel Avive yra jūra.' },
        { text: 'בִּירוּשָׁלַיִם ___ יָם.', options: YESH, answer: 'אֵין', lt: 'Jeruzalėje nėra jūros.' },
        { text: 'בְּפָרִיז ___ מִסְעָדוֹת טוֹבוֹת.', options: YESH, answer: 'יֵשׁ', lt: 'Paryžiuje yra gerų restoranų.' },
        { text: 'בְּעִבְרִית ___ אוֹתִיּוֹת גְּדוֹלוֹת.', options: YESH, answer: 'אֵין', lt: 'Hebrajų kalboje nėra didžiųjų raidžių.' },
        { text: 'בַּסִּפְרִיָּה ___ סְפָרִים.', options: YESH, answer: 'יֵשׁ', lt: 'Bibliotekoje yra knygų.' },
        { text: 'לַחָתוּל ___ מַחְשֵׁב.', options: YESH, answer: 'אֵין', lt: 'Katinas neturi kompiuterio (pažodžiui: „katinui nėra kompiuterio“).' },
      ]),
    },
    {
      id: 'nimca',
      kind: 'fill',
      label: 'Kažkoks ar tas?',
      intro: 'Yra kažkoks daiktas – יֵשׁ. Tas daiktas yra kažkur – נִמְצָא / נִמְצֵאת.',
      items: fill('kate-nimca', [
        { text: 'תַּחַת הַמִּיטָּה ___ כֶּלֶב.', options: IS, answer: 'יֵשׁ', lt: 'Po lova yra (kažkoks) šuo.' },
        { text: 'הַכֶּלֶב ___ תַּחַת הַמִּיטָּה.', options: IS, answer: 'נִמְצָא', lt: 'Šuo yra po lova.' },
        { text: 'הַמְּכוֹנִית שֶׁל דָּן ___ מוּל הַבַּיִת.', options: IS, answer: 'נִמְצֵאת', lt: 'Dano automobilis yra priešais namą.' },
        { text: 'בָּאָרוֹן ___ עוּגָה!', options: IS, answer: 'יֵשׁ', lt: 'Spintoje yra tortas!' },
        { text: 'הָעוּגָה ___ בָּאָרוֹן.', options: IS, answer: 'נִמְצֵאת', lt: 'Tortas yra spintoje.' },
        { text: 'הַמַּפְתֵּחַ ___ בַּתִּיק שֶׁל רוּת.', options: IS, answer: 'נִמְצָא', lt: 'Raktas yra Rut krepšyje.' },
      ]),
    },
    {
      id: 'sakiniai',
      kind: 'build',
      label: 'Sudėliok sakinį',
      items: build('kate-sakiniai', [
        { he: 'הֶחָתוּל שֶׁל רוּת עַל הָאָרוֹן.', tr: 'he-chatul šel Rut al ha-aron', lt: 'Rut katinas ant spintos.', extra: ['תַּחַת'] },
        { he: 'שֶׁל מִי הַכֶּלֶב הַגָּדוֹל?', tr: 'šel mi ha-kelev ha-gadol?', lt: 'Kieno tas didelis šuo?', extra: ['מָה'] },
        { he: 'אֵין חָתוּל בְּתוֹךְ הַקּוּפְסָה.', tr: 'ein chatul betoch ha-kufsa', lt: 'Dėžėje nėra katino.', alt: ['בְּתוֹךְ הַקּוּפְסָה אֵין חָתוּל'], extra: ['יֵשׁ'] },
        { he: 'הַמִּיטָּה בֵּין הָאָרוֹן וּבֵין הַחַלּוֹן.', tr: 'ha-mita bein ha-aron u-vein ha-chalon', lt: 'Lova tarp spintos ir lango.', extra: ['עַל'] },
        { he: 'הַבַּנְק נִמְצָא מוּל הַסִּפְרִיָּה.', tr: 'ha-bank nimca mul ha-sifrija', lt: 'Bankas yra priešais biblioteką.', extra: ['נִמְצֵאת'] },
      ]),
    },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
