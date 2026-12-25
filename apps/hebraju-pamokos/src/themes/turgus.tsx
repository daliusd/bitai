import { Example, Examples, H, WordList } from '../components/Hebrew';
import { build, fill, line, type Dialog, type Theme, type Word } from './types';

const FOOD: Word[] = [
  { id: 'lechem', he: 'לֶחֶם', tr: 'lechem', lt: 'duona', emoji: '🍞' },
  { id: 'chalav', he: 'חָלָב', tr: 'chalav', lt: 'pienas', emoji: '🥛' },
  { id: 'gvina', he: 'גְּבִינָה', tr: 'gvina', lt: 'sūris', emoji: '🧀' },
  { id: 'beica', he: 'בֵּיצָה', tr: 'beica', lt: 'kiaušinis', emoji: '🥚' },
  { id: 'dag', he: 'דָּג', tr: 'dag', lt: 'žuvis', emoji: '🐟' },
  { id: 'basar', he: 'בָּשָׂר', tr: 'basar', lt: 'mėsa', emoji: '🥩' },
  { id: 'agvanija', he: 'עַגְבָנִיָּה', tr: 'agvanija', lt: 'pomidoras', emoji: '🍅' },
  { id: 'melafefon', he: 'מְלָפְפוֹן', tr: 'melafefon', lt: 'agurkas', emoji: '🥒' },
  { id: 'chacil', he: 'חָצִיל', tr: 'chacil', lt: 'baklažanas', emoji: '🍆' },
  { id: 'bacal', he: 'בָּצָל', tr: 'bacal', lt: 'svogūnas', emoji: '🧅' },
  { id: 'chasa', he: 'חַסָּה', tr: 'chasa', lt: 'salotos', emoji: '🥬' },
  { id: 'gezer', he: 'גֶּזֶר', tr: 'gezer', lt: 'morka', emoji: '🥕' },
  { id: 'tapuach', he: 'תַּפּוּחַ', tr: 'tapuach', lt: 'obuolys', emoji: '🍎' },
  { id: 'tapuz', he: 'תַּפּוּז', tr: 'tapuz', lt: 'apelsinas', emoji: '🍊', note: 'Sutrumpinta iš תַּפּוּחַ זָהָב – „aukso obuolys“.' },
  { id: 'agas', he: 'אַגָּס', tr: 'agas', lt: 'kriaušė', emoji: '🍐' },
  { id: 'anavim', he: 'עֲנָבִים', tr: 'anavim', lt: 'vynuogės', emoji: '🍇' },
  { id: 'tut', he: 'תּוּת שָׂדֶה', tr: 'tut sade', lt: 'braškė', emoji: '🍓' },
  { id: 'avatiach', he: 'אֲבַטִּיחַ', tr: 'avatiach', lt: 'arbūzas', emoji: '🍉' },
];

const VERBS: Word[] = [
  { id: 'kone', he: 'קוֹנֶה', tr: 'kone', lt: 'perka (vyras)' },
  { id: 'kona', he: 'קוֹנָה', tr: 'kona', lt: 'perka (moteris)' },
  { id: 'roe', he: 'רוֹאֶה', tr: 'roe', lt: 'mato, žiūri (vyras)' },
  { id: 'roa', he: 'רוֹאָה', tr: 'roa', lt: 'mato, žiūri (moteris)' },
  { id: 'ose', he: 'עוֹשֶׂה', tr: 'ose', lt: 'daro (vyras)' },
  { id: 'osa', he: 'עוֹשָׂה', tr: 'osa', lt: 'daro (moteris)' },
];

const REST: Word[] = [
  { id: 'jerakot', he: 'יְרָקוֹת', tr: 'jerakot', lt: 'daržovės', note: 'Iš יָרוֹק (jarok) – žalias.' },
  { id: 'perot', he: 'פֵּירוֹת', tr: 'perot', lt: 'vaisiai' },
  { id: 'tari', he: 'טָרִי', tr: 'tari', lt: 'šviežias' },
  { id: 'kama-ole', he: 'כַּמָּה זֶה עוֹלֶה?', tr: 'kama ze ole?', lt: 'Kiek tai kainuoja?', note: 'עוֹלֶה – ir „kainuoja“, ir „imigrantas“: abu „kyla aukštyn“.' },
  { id: 'tamid', he: 'תָּמִיד', tr: 'tamid', lt: 'visada' },
  { id: 'bederech-klal', he: 'בְּדֶרֶךְ כְּלָל', tr: 'bederech klal', lt: 'paprastai, dažniausiai' },
  { id: 'lifamim', he: 'לִפְעָמִים', tr: 'lifamim', lt: 'kartais' },
  { id: 'af-paam', he: 'אַף פַּעַם לֹא', tr: 'af paam lo', lt: 'niekada', note: 'Kaip ir lietuviškai, reikia dvigubo neiginio: אֲנִי אַף פַּעַם לֹא קוֹנֶה דָּגִים.' },
];

const TABLE: [string, [string, string][]][] = [
  ['pirkti', [['קוֹנֶה', 'kone'], ['קוֹנָה', 'kona'], ['קוֹנִים', 'konim'], ['קוֹנוֹת', 'konot']]],
  ['matyti', [['רוֹאֶה', 'roe'], ['רוֹאָה', 'roa'], ['רוֹאִים', 'roim'], ['רוֹאוֹת', 'root']]],
  ['daryti', [['עוֹשֶׂה', 'ose'], ['עוֹשָׂה', 'osa'], ['עוֹשִׂים', 'osim'], ['עוֹשׂוֹת', 'osot']]],
];
const [KONE, ROE, OSE] = TABLE.map(([, forms]) => forms.map(([he]) => he));
const OFTEN = ['תָּמִיד', 'לִפְעָמִים', 'אַף פַּעַם לֹא'];
const he = (...ids: string[]) => ids.map((id) => FOOD.find((w) => w.id === id)!.he);

function Theory() {
  return (
    <>
      <p>Penktadienio rytas, turgus šurmuliuoja, močiutė derasi. Štai jūsų pirkinių krepšelis.</p>
      <h3>Maistas</h3>
      <WordList words={FOOD} />
      <h3>Perka, mato, daro</h3>
      <p>
        Šių veiksmažodžių vyriškoji forma baigiasi <H say={false}>־ֶה</H> (<i>-e</i>), moteriškoji –{' '}
        <H say={false}>־ָה</H> (<i>-a</i>). Be nikudo jos parašytos vienodai!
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
                {forms.map(([h, tr]) => (
                  <td key={h}>
                    <H>{h}</H> <i>{tr}</i>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3>Kaip dažnai? Kiek kainuoja?</h3>
      <WordList words={REST} />
      <Examples>
        <Example he="בְּדֶרֶךְ כְּלָל אֲנִי קוֹנָה פֵּירוֹת בַּשּׁוּק." tr="bederech klal ani kona perot ba-šuk" lt="Dažniausiai vaisius perku (moteris) turguje." />
        <Example he="מָה אַתָּה עוֹשֶׂה בָּעֶרֶב?" tr="ma ata ose ba-erev?" lt="Ką veiki vakare?" />
      </Examples>
    </>
  );
}

const HAGGLE: Dialog = {
  scene: 'Turgus. Močiutė Rivka nusižiūrėjo arbūzą.',
  speakers: { m: { he: 'מוֹכֵר', lt: 'pardavėjas' }, r: { he: 'רִבְקָה', lt: 'Rivka' } },
  lines: [
    { who: 'm', ...line('פֵּירוֹת טְרִיִּים! הַכּוֹל זוֹל!', 'perot trijim! ha-kol zol!', 'Švieži vaisiai! Viskas pigu!') },
    { who: 'r', ...line('שָׁלוֹם. כַּמָּה עוֹלֶה הָאֲבַטִּיחַ?', 'šalom. kama ole ha-avatiach?', 'Laba diena. Kiek kainuoja arbūzas?') },
    { who: 'm', ...line('אַרְבָּעִים שֶׁקֶל, סָבְתָא.', 'arbaim šekel, savta', 'Keturiasdešimt šekelių, močiute.') },
    { who: 'r', ...line('אַרְבָּעִים?! זֶה אֲבַטִּיחַ אוֹ מְכוֹנִית? עֶשְׂרִים!', 'arbaim?! ze avatiach o mechonit? esrim!', 'Keturiasdešimt?! Tai arbūzas ar automobilis? Dvidešimt!') },
    { who: 'm', ...line('אֲבָל הוּא גָּדוֹל, יָפֶה וְטָרִי! שְׁלוֹשִׁים.', 'aval hu gadol, jafe ve-tari! šlošim', 'Bet jis didelis, gražus ir šviežias! Trisdešimt.') },
    { who: 'r', ...line('אֲנִי תָּמִיד קוֹנָה פֹּה!', 'ani tamid kona po!', 'Aš visada čia perku!') },
    { who: 'm', ...line('תָּמִיד? אֲנִי אַף פַּעַם לֹא רוֹאֶה אוֹתָךְ!', 'tamid? ani af paam lo roe otach!', 'Visada? Niekada tavęs nematau!') },
    { who: 'r', ...line('כִּי אַתָּה רוֹאֶה רַק כֶּסֶף. עֶשְׂרִים!', 'ki ata roe rak kesef. esrim!', 'Nes matai tik pinigus. Dvidešimt!') },
    { who: 'm', ...line('טוֹב, טוֹב. עֶשְׂרִים. אַתְּ אִישָּׁה חֲכָמָה.', 'tov, tov. esrim. at iša chachama', 'Gerai, gerai. Dvidešimt. Tu protinga moteris.') },
    { who: 'r', ...line('תּוֹדָה! וְאֵיךְ אֲנִי הוֹלֶכֶת הַבַּיְתָה עִם הָאֲבַטִּיחַ?', 'toda! ve-eich ani holechet ha-baita im ha-avatiach?', 'Ačiū! O kaip man eiti namo su arbūzu?') },
    { who: 'm', ...line('לְאַט, סָבְתָא. לְאַט.', 'leat, savta. leat', 'Lėtai, močiute. Lėtai.') },
  ],
};

export const turgus: Theme = {
  id: 'turgus',
  title: 'Turguje',
  he: 'בַּשּׁוּק',
  summary: 'Vaisiai, daržovės ir derybos dėl arbūzo. Įsiminkite pirkinių sąrašą. Visada, kartais, niekada.',
  Theory,
  words: [...FOOD, ...VERBS, ...REST],
  exercises: [
    { id: 'pirkiniai', kind: 'market', label: 'Pirkinių sąrašas' },
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'atmintis', kind: 'memory', label: 'Atmintis' },
    { id: 'dialogas', kind: 'dialog', label: 'Derybos', dialog: HAGGLE },
    {
      id: 'formos',
      kind: 'fill',
      label: 'Perka, mato, daro',
      intro: 'Parinkite veiksmažodžio formą.',
      items: fill('turgus-formos', [
        { text: 'סָבְתָא ___ יְרָקוֹת בַּשּׁוּק.', options: KONE, answer: 'קוֹנָה', lt: 'Močiutė perka daržoves turguje.' },
        { text: 'מָה אַתָּה ___ בְּשַׁבָּת?', options: OSE, answer: 'עוֹשֶׂה', lt: 'Ką (tu, vyras) veiki šeštadienį?' },
        { text: 'הַחֲתוּלִים ___ דָּג עַל הַשּׁוּלְחָן.', options: ROE, answer: 'רוֹאִים', lt: 'Katinai mato žuvį ant stalo.' },
        { text: 'נוֹעָה וּמַאיָה ___ לֶחֶם וְחָלָב.', options: KONE, answer: 'קוֹנוֹת', lt: 'Noa ir Maja perka duonos ir pieno.' },
        { text: 'רוּת ___ סֶרֶט עִם הַבַּעַל שֶׁלָּהּ.', options: ROE, answer: 'רוֹאָה', lt: 'Rut su vyru žiūri filmą.' },
        { text: 'הַיְּלָדִים ___ עוּגָה לְאִימָּא.', options: OSE, answer: 'עוֹשִׂים', lt: 'Vaikai daro tortą mamai.' },
        { text: 'סַבָּא תָּמִיד ___ אֲבַטִּיחַ גָּדוֹל.', options: KONE, answer: 'קוֹנֶה', lt: 'Senelis visada perka didelį arbūzą.' },
      ]),
    },
    {
      id: 'daznai',
      kind: 'fill',
      label: 'Visada ar niekada?',
      intro: 'Kuris žodis čia logiškas?',
      items: fill('turgus-daznai', [
        { text: 'הֶחָתוּל ___ קוֹרֵא עִיתּוֹן.', options: OFTEN, answer: 'אַף פַּעַם לֹא', lt: 'Katinas niekada neskaito laikraščio.' },
        { text: 'אֲנִי צִמְחוֹנִי. אֲנִי ___ קוֹנֶה בָּשָׂר.', options: OFTEN, answer: 'אַף פַּעַם לֹא', lt: 'Aš vegetaras. Niekada neperku mėsos.' },
        { text: 'אַחֲרֵי יוֹם רִאשׁוֹן ___ בָּא יוֹם שֵׁנִי.', options: OFTEN, answer: 'תָּמִיד', lt: 'Po sekmadienio visada ateina pirmadienis.' },
        { text: 'לֹא כָּל יוֹם, אֲבָל ___ אֲנַחְנוּ נוֹסְעִים לַיָּם.', options: OFTEN, answer: 'לִפְעָמִים', lt: 'Ne kasdien, bet kartais važiuojame prie jūros.' },
        { text: 'בְּאֵילַת ___ יֵשׁ יָם.', options: OFTEN, answer: 'תָּמִיד', lt: 'Eilate jūra yra visada.' },
      ]),
    },
    {
      id: 'misles',
      kind: 'fill',
      label: 'Kas krepšyje?',
      intro: 'Atspėkite iš užuominos.',
      items: fill('turgus-misles', [
        { prompt: 'פְּרִי גָּדוֹל מְאוֹד. סָבְתָא לֹא הוֹלֶכֶת אִיתּוֹ בָּרֶגֶל.', text: 'זֶה ___!', options: he('avatiach', 'agas', 'tapuz', 'gezer'), answer: 'אֲבַטִּיחַ', lt: '– Labai didelis vaisius. Močiutė su juo pėsčiomis neina. – Tai arbūzas!' },
        { prompt: 'הוּא גָּר בַּיָּם, וְהֶחָתוּל חוֹשֵׁב עָלָיו תָּמִיד.', text: 'זֶה ___!', options: he('dag', 'lechem', 'basar', 'chacil'), answer: 'דָּג', lt: '– Gyvena jūroje, o katinas visada apie ją galvoja. – Tai žuvis!' },
        { prompt: 'הִיא אֲדוּמָּה, טְרִיָּה וְטוֹבָה לַפִּיצָה.', text: 'זֹאת ___!', options: he('agvanija', 'melafefon', 'bacal', 'chasa'), answer: 'עַגְבָנִיָּה', lt: '– Raudonas, šviežias ir tinka picai. – Tai pomidoras!' },
        { prompt: 'אֲנִי עוֹשֶׂה סָלָט וּבוֹכֶה. לָמָּה?', text: 'כִּי יֵשׁ ___ בַּסָּלָט!', options: he('bacal', 'gezer', 'chasa', 'melafefon'), answer: 'בָּצָל', lt: '– Darau salotas ir verkiu. Kodėl? – Nes salotose yra svogūnas!' },
      ]),
    },
    {
      id: 'sakiniai',
      kind: 'build',
      label: 'Sudėliok sakinį',
      items: build('turgus-sakiniai', [
        { he: 'כַּמָּה עוֹלֶה הָאֲבַטִּיחַ הַגָּדוֹל?', tr: 'kama ole ha-avatiach ha-gadol?', lt: 'Kiek kainuoja didysis arbūzas?', alt: ['כַּמָּה הָאֲבַטִּיחַ הַגָּדוֹל עוֹלֶה'], extra: ['קוֹנֶה'] },
        { he: 'אֲנִי אַף פַּעַם לֹא קוֹנֶה חֲצִילִים.', tr: 'ani af paam lo kone chacilim', lt: 'Aš (vyras) niekada neperku baklažanų.', alt: ['אַף פַּעַם אֲנִי לֹא קוֹנֶה חֲצִילִים'], extra: ['תָּמִיד'] },
        { he: 'הִיא רוֹאָה פֵּירוֹת טְרִיִּים בַּשּׁוּק.', tr: 'hi roa perot trijim ba-šuk', lt: 'Ji mato turguje šviežių vaisių.', alt: ['הִיא רוֹאָה בַּשּׁוּק פֵּירוֹת טְרִיִּים'], extra: ['רוֹאִים'] },
        { he: 'מָה אַתֶּם עוֹשִׂים מָחָר בָּעֶרֶב?', tr: 'ma atem osim machar ba-erev?', lt: 'Ką veikiate rytoj vakare?', extra: ['עוֹשֶׂה'] },
      ]),
    },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
