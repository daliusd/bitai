import { Example, Examples, H, WordList } from '../components/Hebrew';
import { build, fill, line, type ConvoItem, type Dialog, type Theme, type Word } from './types';

const GO: Word[] = [
  { id: 'holech', he: 'הוֹלֵךְ', tr: 'holech', lt: 'eina (vyras)' },
  { id: 'holechet', he: 'הוֹלֶכֶת', tr: 'holechet', lt: 'eina (moteris)' },
  { id: 'nosea', he: 'נוֹסֵעַ', tr: 'nosea', lt: 'važiuoja (vyras)' },
  { id: 'nosaat', he: 'נוֹסַעַת', tr: 'nosaat', lt: 'važiuoja (moteris)' },
  { id: 'ba', he: 'בָּא', tr: 'ba', lt: 'ateina, atvyksta (vyras)' },
  { id: 'baa', he: 'בָּאָה', tr: 'baa', lt: 'ateina, atvyksta (moteris)' },
];

const WHERE_TO: Word[] = [
  { id: 'lean', he: 'לְאָן?', tr: 'lean', lt: 'į kur?' },
  { id: 'habaita', he: 'הַבַּיְתָה', tr: 'ha-baita', lt: 'namo', note: 'Be לְ: galūnė ־ָה pati pasako kryptį.' },
  { id: 'baregel', he: 'בָּרֶגֶל', tr: 'ba-regel', lt: 'pėsčiomis', note: 'Pažodžiui „koja“.' },
  { id: 'shuk', he: 'שׁוּק', tr: 'šuk', lt: 'turgus' },
  { id: 'tijul', he: 'טִיּוּל', tr: 'tijul', lt: 'išvyka, žygis', note: 'Iš tos pačios šaknies kaip מְטַיֵּיל – keliauja.' },
  { id: 'kupat-cholim', he: 'קוּפַּת חוֹלִים', tr: 'kupat cholim', lt: 'poliklinika' },
  { id: 'chole', he: 'חוֹלֶה', tr: 'chole', lt: 'serga; ligonis' },
  { id: 'chola', he: 'חוֹלָה', tr: 'chola', lt: 'serga; ligonė' },
  { id: 'hajom', he: 'הַיּוֹם', tr: 'ha-jom', lt: 'šiandien' },
  { id: 'machar', he: 'מָחָר', tr: 'machar', lt: 'rytoj' },
];

const TABLE: [string, [string, string][]][] = [
  ['eiti', [['הוֹלֵךְ', 'holech'], ['הוֹלֶכֶת', 'holechet'], ['הוֹלְכִים', 'holchim'], ['הוֹלְכוֹת', 'holchot']]],
  ['važiuoti', [['נוֹסֵעַ', 'nosea'], ['נוֹסַעַת', 'nosaat'], ['נוֹסְעִים', 'nosim'], ['נוֹסְעוֹת', 'nosot']]],
  ['ateiti', [['בָּא', 'ba'], ['בָּאָה', 'baa'], ['בָּאִים', 'baim'], ['בָּאוֹת', 'baot']]],
];
const [HOLECH, NOSEA, BA] = TABLE.map(([, forms]) => forms.map(([he]) => he));
const PREP = ['לַ', 'בַּ', 'מֵהַ'];
const HOW = [HOLECH[1], NOSEA[1]];

function Theory() {
  return (
    <>
      <p>
        Lietuviškai „kur?“ tinka viskam, o hebrajiškai yra trys klausimai: <H>אֵיפֹה?</H> – kur esi, <H>מֵאַיִן?</H> – iš
        kur, <H>לְאָן?</H> – į kur.
      </p>
      <h3>
        Į kur? <H say={false}>לְ</H>
      </h3>
      <p>
        Kryptį rodo <H say={false}>לְ</H> (<i>le-</i>). Kai vieta žinoma, <H say={false}>לְ</H> susilieja su artikeliu:{' '}
        <H say={false}>לְ + הַ = לַ</H> (<i>la-</i>).
      </p>
      <Examples>
        <Example he="אֲנִי נוֹסֵעַ לְחֵיפָה." tr="ani nosea le-Cheifa" lt="Aš (vyras) važiuoju į Haifą." />
        <Example he="הִיא הוֹלֶכֶת לַשּׁוּק." tr="hi holechet la-šuk" lt="Ji eina į turgų." />
        <Example he="אֲנַחְנוּ הוֹלְכִים הַבַּיְתָה." tr="anachnu holchim ha-baita" lt="Mes einame namo." />
      </Examples>
      <h3>Eiti ar važiuoti?</h3>
      <p>
        <H say={false}>הוֹלֵךְ</H> – savo kojomis, <H say={false}>נוֹסֵעַ</H> – bet kuo su ratais.
      </p>
      <div className="table-scroll">
        <table className="gender">
          <thead>
            <tr>
              <th></th>
              <th>Vyras</th>
              <th>Moteris</th>
              <th>Vyrai, grupė</th>
              <th>Moterys</th>
            </tr>
          </thead>
          <tbody>
            {TABLE.map(([lt, forms]) => (
              <tr key={lt}>
                <td>{lt}</td>
                {forms.map(([he, tr]) => (
                  <td key={he}>
                    <H>{he}</H> <i>{tr}</i>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3>Žodžiai kelionei</h3>
      <WordList words={WHERE_TO} />
    </>
  );
}

const ESCAPE: Dialog = {
  scene: 'Ankstus rytas. Noa pamato senelį su krepšiu prie durų.',
  speakers: { n: { he: 'נוֹעָה', lt: 'Noa' }, s: { he: 'סַבָּא', lt: 'senelis' } },
  lines: [
    { who: 'n', ...line('סַבָּא, לְאָן אַתָּה הוֹלֵךְ?', 'saba, lean ata holech?', 'Seneli, kur eini?') },
    { who: 's', ...line('אֲנִי לֹא הוֹלֵךְ. אֲנִי נוֹסֵעַ!', 'ani lo holech. ani nosea!', 'Aš neinu. Aš važiuoju!') },
    { who: 'n', ...line('לְאָן?', 'lean?', 'Į kur?') },
    { who: 's', ...line('לַיָּם! בָּאוֹטוֹבּוּס.', 'la-jam! ba-otobus', 'Prie jūros! Autobusu.') },
    { who: 'n', ...line('עִם סָבְתָא?', 'im savta?', 'Su močiute?') },
    { who: 's', ...line('לֹא, סָבְתָא הוֹלֶכֶת הַיּוֹם לַשּׁוּק.', 'lo, savta holechet ha-jom la-šuk', 'Ne, močiutė šiandien eina į turgų.') },
    { who: 'n', ...line('וּמָה יֵשׁ בַּתִּיק?', 'u-ma ješ ba-tik?', 'O kas krepšyje?') },
    { who: 's', ...line('עוּגָה, סֵפֶר… וְהֶחָתוּל.', 'uga, sefer… ve-he-chatul', 'Tortas, knyga… ir katinas.') },
    { who: 'n', ...line('הֶחָתוּל?!', 'he-chatul?!', 'Katinas?!') },
    { who: 's', ...line('כֵּן, גַּם הוּא נוֹסֵעַ. בַּיָּם יֵשׁ דָּגִים!', 'ken, gam hu nosea. ba-jam ješ dagim!', 'Taip, jis irgi važiuoja. Jūroje yra žuvų!') },
    { who: 'n', ...line('סַבָּא, גַּם אֲנִי בָּאָה!', 'saba, gam ani baa!', 'Seneli, ir aš einu kartu!') },
    { who: 's', ...line('טוֹב מְאוֹד! אֲבָל סָבְתָא לֹא יוֹדַעַת…', 'tov meod! aval savta lo jodaat…', 'Puiku! Bet močiutė nežino…') },
  ],
};

const g = (m: [string, string, string], f: [string, string, string?]) => ({ m: line(...m), f: line(f[0], f[1], f[2] ?? m[2]) });

const QUESTIONS: ConvoItem[] = [
  {
    id: 'kur-eini',
    q: g(['לְאָן אַתָּה הוֹלֵךְ?', 'lean ata holech?', 'Kur eini?'], ['לְאָן אַתְּ הוֹלֶכֶת?', 'lean at holechet?']),
    a: [
      g(['אֲנִי הוֹלֵךְ הַבַּיְתָה.', 'ani holech ha-baita', 'Einu namo.'], ['אֲנִי הוֹלֶכֶת הַבַּיְתָה.', 'ani holechet ha-baita']),
      g(['אֲנִי הוֹלֵךְ לָאוּלְפָּן.', 'ani holech la-ulpan', 'Einu į ulpaną.'], ['אֲנִי הוֹלֶכֶת לָאוּלְפָּן.', 'ani holechet la-ulpan']),
    ],
  },
  {
    id: 'rytoj',
    q: g(['לְאָן אַתָּה נוֹסֵעַ מָחָר?', 'lean ata nosea machar?', 'Kur rytoj važiuoji?'], ['לְאָן אַתְּ נוֹסַעַת מָחָר?', 'lean at nosaat machar?']),
    a: [g(['מָחָר אֲנִי נוֹסֵעַ לִירוּשָׁלַיִם.', 'machar ani nosea li-Jerušalajim', 'Rytoj važiuoju į Jeruzalę.'], ['מָחָר אֲנִי נוֹסַעַת לִירוּשָׁלַיִם.', 'machar ani nosaat li-Jerušalajim'])],
  },
  {
    id: 'pesciomis',
    q: g(['אַתָּה בָּא בָּרֶגֶל אוֹ בָּאוֹטוֹבּוּס?', 'ata ba ba-regel o ba-otobus?', 'Ateini pėsčiomis ar atvažiuoji autobusu?'], ['אַתְּ בָּאָה בָּרֶגֶל אוֹ בָּאוֹטוֹבּוּס?', 'at baa ba-regel o ba-otobus?']),
    a: [g(['אֲנִי בָּא בָּרֶגֶל.', 'ani ba ba-regel', 'Ateinu pėsčiomis.'], ['אֲנִי בָּאָה בָּרֶגֶל.', 'ani baa ba-regel'])],
  },
];

export const kurEini: Theme = {
  id: 'kur-eini',
  title: 'Kur eini?',
  he: 'לְאָן אַתָּה הוֹלֵךְ?',
  summary: 'Į turgų, prie jūros, namo. Eiti ir važiuoti, pėsčiomis ir autobusu – ir slaptas senelio pabėgimas.',
  Theory,
  words: [...WHERE_TO, ...GO],
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    { id: 'dialogas', kind: 'dialog', label: 'Senelis bėga', dialog: ESCAPE },
    {
      id: 'kryptis',
      kind: 'fill',
      label: 'Į, iš ar -e?',
      intro: 'לַ – į, בַּ – kur, מֵהַ – iš.',
      items: fill('eini-kryptis', [
        { text: 'סָבְתָא הוֹלֶכֶת ___שּׁוּק.', options: PREP, answer: 'לַ', lt: 'Močiutė eina į turgų.' },
        { text: 'סַבָּא יוֹשֵׁב ___בַּיִת.', options: PREP, answer: 'בַּ', lt: 'Senelis sėdi namie.' },
        { prompt: 'מֵאַיִן אַתְּ בָּאָה?', text: 'אֲנִי בָּאָה ___סִּפְרִיָּה.', options: PREP, answer: 'מֵהַ', lt: '– Iš kur ateini? – Ateinu iš bibliotekos.' },
        { prompt: 'לְאָן אַתֶּם נוֹסְעִים?', text: 'אֲנַחְנוּ נוֹסְעִים ___יָּם!', options: PREP, answer: 'לַ', lt: '– Kur važiuojate? – Važiuojame prie jūros!' },
        { prompt: 'אֵיפֹה דָּן?', text: 'הוּא עוֹבֵד ___מִּסְעָדָה.', options: PREP, answer: 'בַּ', lt: '– Kur Danas? – Jis dirba restorane.' },
        { prompt: 'לְאָן הֶחָתוּל הוֹלֵךְ?', text: '___מִּיטָּה שֶׁל סָבְתָא.', options: PREP, answer: 'לַ', lt: '– Kur eina katinas? – Į močiutės lovą.' },
        { prompt: 'מֵאַיִן הֵם בָּאִים?', text: 'הֵם בָּאִים ___מִּשְׂרָד.', options: PREP, answer: 'מֵהַ', lt: '– Iš kur jie ateina? – Jie ateina iš biuro.' },
      ]),
    },
    {
      id: 'eina-vaziuoja',
      kind: 'fill',
      label: 'Eina ar važiuoja?',
      intro: 'Parinkite veiksmažodį ir jo formą.',
      items: fill('eini-formos', [
        { text: 'נוֹעָה ___ לַבַּנְק בָּרֶגֶל.', options: HOW, answer: 'הוֹלֶכֶת', lt: 'Noa eina į banką pėsčiomis.' },
        { text: 'מַאיָה ___ לְאֵילַת בָּאוֹטוֹבּוּס.', options: HOW, answer: 'נוֹסַעַת', lt: 'Maja važiuoja į Eilatą autobusu.' },
        { text: 'תּוֹם חוֹלֶה. הוּא ___ לְקוּפַּת חוֹלִים בָּרֶגֶל.', options: HOLECH, answer: 'הוֹלֵךְ', lt: 'Tomas serga. Jis eina į polikliniką pėsčiomis.' },
        { text: 'מָחָר הַתַּלְמִידִים ___ לְטִיּוּל בִּירוּשָׁלַיִם.', options: NOSEA, answer: 'נוֹסְעִים', lt: 'Rytoj mokiniai važiuoja į išvyką Jeruzalėje.' },
        { text: 'רוּת וְנוֹעָה ___ לָאוּלְפָּן מֵהַבַּיִת.', options: BA, answer: 'בָּאוֹת', lt: 'Rut ir Noa ateina į ulpaną iš namų.' },
        { text: 'לָמָּה אַתָּה לֹא ___ לַכִּיתָּה הַיּוֹם?', options: BA, answer: 'בָּא', lt: 'Kodėl šiandien neateini į klasę?' },
        { text: 'הַיְּלָדִים ___ הַבַּיְתָה בָּרֶגֶל.', options: HOLECH, answer: 'הוֹלְכִים', lt: 'Vaikai eina namo pėsčiomis.' },
        { text: 'סַבָּא ___ לַיָּם בָּאוֹטוֹבּוּס עִם הֶחָתוּל.', options: NOSEA, answer: 'נוֹסֵעַ', lt: 'Senelis važiuoja prie jūros autobusu su katinu.' },
      ]),
    },
    { id: 'klausimai', kind: 'conversation', label: 'Atsakyk garsiai', items: QUESTIONS },
    {
      id: 'sakiniai',
      kind: 'build',
      label: 'Sudėliok sakinį',
      items: build('eini-sakiniai', [
        { he: 'לְאָן הֶחָתוּל נוֹסֵעַ עִם סַבָּא?', tr: 'lean he-chatul nosea im saba?', lt: 'Kur katinas važiuoja su seneliu?', alt: ['לְאָן נוֹסֵעַ הֶחָתוּל עִם סַבָּא'], extra: ['אֵיפֹה'] },
        { he: 'אֲנַחְנוּ הוֹלְכִים הַבַּיְתָה בָּרֶגֶל.', tr: 'anachnu holchim ha-baita ba-regel', lt: 'Mes einame namo pėsčiomis.', alt: ['אֲנַחְנוּ הוֹלְכִים בָּרֶגֶל הַבַּיְתָה'], extra: ['נוֹסְעִים'] },
        { he: 'הִיא לֹא בָּאָה כִּי הִיא חוֹלָה.', tr: 'hi lo baa ki hi chola', lt: 'Ji neateina, nes serga.', extra: ['חוֹלֶה'] },
        { he: 'מָחָר הֵם נוֹסְעִים לְטִיּוּל.', tr: 'machar hem nosim le-tijul', lt: 'Rytoj jie važiuoja į išvyką.', alt: ['הֵם נוֹסְעִים מָחָר לְטִיּוּל', 'הֵם נוֹסְעִים לְטִיּוּל מָחָר'], extra: ['נוֹסֵעַ'] },
        { he: 'סָבְתָא בָּאָה מֵהַשּׁוּק בָּאוֹטוֹבּוּס.', tr: 'savta baa me-ha-šuk ba-otobus', lt: 'Močiutė atvažiuoja iš turgaus autobusu.', alt: ['סָבְתָא בָּאָה בָּאוֹטוֹבּוּס מֵהַשּׁוּק'], extra: ['לַשּׁוּק'] },
      ]),
    },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
