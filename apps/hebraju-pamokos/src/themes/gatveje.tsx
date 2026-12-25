import { Example, Examples, H, WordList } from '../components/Hebrew';
import { build, fill, line, type ConvoItem, type Dialog, type Theme, type Word } from './types';

const VERBS: Word[] = [
  { id: 'jodea', he: 'יוֹדֵעַ', tr: 'jodea', lt: 'žino, moka (vyras)', note: 'Gale rašoma ע su „a“, bet tariama jode-a.' },
  { id: 'jodaat', he: 'יוֹדַעַת', tr: 'jodaat', lt: 'žino, moka (moteris)' },
  { id: 'mevin', he: 'מֵבִין', tr: 'mevin', lt: 'supranta (vyras)' },
  { id: 'mevina', he: 'מְבִינָה', tr: 'mevina', lt: 'supranta (moteris)' },
  { id: 'medaber', he: 'מְדַבֵּר', tr: 'medaber', lt: 'kalba (vyras)' },
  { id: 'medaberet', he: 'מְדַבֶּרֶת', tr: 'medaberet', lt: 'kalba (moteris)' },
  { id: 'mictaer', he: 'מִצְטַעֵר', tr: 'mictaer', lt: 'apgailestauja (vyras)', note: 'אֲנִי מִצְטַעֵר – „man labai gaila, atsiprašau“.' },
  { id: 'mictaeret', he: 'מִצְטַעֶרֶת', tr: 'mictaeret', lt: 'apgailestauja (moteris)' },
];

const RESCUE: Word[] = [
  { id: 'slicha', he: 'סְלִיחָה', tr: 'slicha', lt: 'atsiprašau', note: 'Ir norint užkalbinti, ir užmynus ant kojos.' },
  { id: 'od-paam', he: 'עוֹד פַּעַם', tr: 'od paam', lt: 'dar kartą' },
  { id: 'leat', he: 'לְאַט', tr: 'leat', lt: 'lėtai' },
  { id: 'eich-omrim', he: 'אֵיךְ אוֹמְרִים…?', tr: 'eich omrim', lt: 'kaip sakoma…?' },
  { id: 'nachon', he: 'נָכוֹן', tr: 'nachon', lt: 'teisingai, tiesa' },
  { id: 'aval', he: 'אֲבָל', tr: 'aval', lt: 'bet' },
  { id: 'im', he: 'עִם', tr: 'im', lt: 'su' },
  { id: 'al', he: 'עַל', tr: 'al', lt: 'apie; ant' },
  { id: 'telefon', he: 'טֶלֶפוֹן', tr: 'telefon', lt: 'telefonas' },
];

const TABLE: [string, [string, string][]][] = [
  ['žinoti', [['יוֹדֵעַ', 'jodea'], ['יוֹדַעַת', 'jodaat'], ['יוֹדְעִים', 'jodim'], ['יוֹדְעוֹת', 'jodot']]],
  ['suprasti', [['מֵבִין', 'mevin'], ['מְבִינָה', 'mevina'], ['מְבִינִים', 'mevinim'], ['מְבִינוֹת', 'mevinot']]],
  ['kalbėti', [['מְדַבֵּר', 'medaber'], ['מְדַבֶּרֶת', 'medaberet'], ['מְדַבְּרִים', 'medabrim'], ['מְדַבְּרוֹת', 'medabrot']]],
  ['apgailestauti', [['מִצְטַעֵר', 'mictaer'], ['מִצְטַעֶרֶת', 'mictaeret'], ['מִצְטַעֲרִים', 'mictaarim'], ['מִצְטַעֲרוֹת', 'mictaarot']]],
];
const [JODEA, MEVIN, MEDABER, MICTAER] = TABLE.map(([, forms]) => forms.map(([he]) => he));

function Theory() {
  return (
    <>
      <p>
        Svarbiausia tema visame puslapyje: ką sakyti, kai <b>nieko nesupratote</b>. Su šiais žodžiais pokalbis nenutrūks.
      </p>
      <h3>Gelbėjimosi ratas</h3>
      <WordList words={RESCUE} />
      <Examples>
        <Example he="סְלִיחָה, אֲנִי לֹא מֵבִין. עוֹד פַּעַם, לְאַט, בְּבַקָּשָׁה." tr="slicha, ani lo mevin. od paam, leat, bevakaša" lt="Atsiprašau, nesuprantu. Dar kartą, lėtai, prašau." />
        <Example he="אֵיךְ אוֹמְרִים „labas“ בְּעִבְרִית?" tr="eich omrim „labas“ be-ivrit?" lt="Kaip hebrajiškai pasakyti „labas“?" />
      </Examples>
      <h3>Žinau, suprantu, kalbu</h3>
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
      <h3>Su kuo ir apie ką?</h3>
      <p>
        <H say={false}>עִם</H> – su, <H say={false}>עַל</H> – apie:
      </p>
      <Examples>
        <Example he="הִיא מְדַבֶּרֶת עִם דָּן עַל פִּיצָה." tr="hi medaberet im Dan al pica" lt="Ji kalbasi su Danu apie picą." />
        <Example he="אֲנִי לֹא יוֹדֵעַ אֵיפֹה הַטֶּלֶפוֹן." tr="ani lo jodea eifo ha-telefon" lt="Aš (vyras) nežinau, kur telefonas." />
      </Examples>
    </>
  );
}

const LOST: Dialog = {
  scene: 'Tel Avivas. Tomas ieško jūros ir užkalbina pirmą sutiktą praeivę.',
  speakers: { t: { he: 'תּוֹם', lt: 'Tomas' }, m: { he: 'מַאיָה', lt: 'Maja' } },
  lines: [
    { who: 't', ...line('סְלִיחָה, אַתְּ יוֹדַעַת אֵיפֹה חוֹף הַיָּם?', 'slicha, at jodaat eifo chof ha-jam?', 'Atsiprašau, ar žinai, kur paplūdimys?') },
    { who: 'm', ...line('סְלִיחָה, אֲנִי מְדַבֶּרֶת רַק קְצָת עִבְרִית. לְאַט, בְּבַקָּשָׁה.', 'slicha, ani medaberet rak kcat ivrit. leat, bevakaša', 'Atsiprašau, hebrajiškai kalbu tik truputį. Lėtai, prašau.') },
    { who: 't', ...line('אֵיפֹה… הַ…יָּם?', 'eifo… ha-… jam?', 'Kur… jū…ra?') },
    { who: 'm', ...line('אָה, עַכְשָׁיו אֲנִי מְבִינָה! אֲבָל אֲנִי לֹא יוֹדַעַת. אֲנִי תַּיֶּרֶת.', 'a, achšav ani mevina! aval ani lo jodaat. ani tajeret', 'A, dabar suprantu! Bet nežinau. Aš turistė.') },
    { who: 't', ...line('גַּם אֲנִי תַּיָּר! מֵאַיִן אַתְּ?', 'gam ani tajar! meajin at?', 'Ir aš turistas! Iš kur tu?') },
    { who: 'm', ...line('אֲנִי מִלִּיטָא.', 'ani mi-Lita', 'Aš iš Lietuvos.') },
    { who: 't', ...line('לֹא! גַּם אֲנִי מִלִּיטָא!', 'lo! gam ani mi-Lita!', 'Negali būti! Ir aš iš Lietuvos!') },
    { who: 'm', ...line('אָז לָמָּה אֲנַחְנוּ מְדַבְּרִים עִבְרִית?', 'az lama anachnu medabrim ivrit?', 'Tai kodėl mes kalbamės hebrajiškai?') },
    { who: 't', ...line('כִּי אֲנַחְנוּ תַּלְמִידִים טוֹבִים!', 'ki anachnu talmidim tovim!', 'Nes mes geri mokiniai!') },
    { who: 'm', ...line('נָכוֹן. תּוֹם… מָה זֶה?', 'nachon. Tom… ma ze?', 'Tiesa. Tomai… o kas čia?') },
    { who: 't', ...line('זֶה? זֶה… הַיָּם!', 'ze? ze… ha-jam!', 'Čia? Čia… jūra!') },
  ],
};

const g = (m: [string, string, string], f: [string, string, string?]) => ({ m: line(...m), f: line(f[0], f[1], f[2] ?? m[2]) });

const QUESTIONS: ConvoItem[] = [
  {
    id: 'kalbi',
    q: g(['אַתָּה מְדַבֵּר עִבְרִית?', 'ata medaber ivrit?', 'Ar kalbi hebrajiškai?'], ['אַתְּ מְדַבֶּרֶת עִבְרִית?', 'at medaberet ivrit?']),
    a: [g(['כֵּן, אֲנִי מְדַבֵּר קְצָת עִבְרִית.', 'ken, ani medaber kcat ivrit', 'Taip, truputį kalbu hebrajiškai.'], ['כֵּן, אֲנִי מְדַבֶּרֶת קְצָת עִבְרִית.', 'ken, ani medaberet kcat ivrit'])],
  },
  {
    id: 'supranti',
    q: g(['אַתָּה מֵבִין?', 'ata mevin?', 'Ar supranti?'], ['אַתְּ מְבִינָה?', 'at mevina?']),
    a: [
      g(['לֹא, אֲנִי לֹא מֵבִין. עוֹד פַּעַם, בְּבַקָּשָׁה.', 'lo, ani lo mevin. od paam, bevakaša', 'Ne, nesuprantu. Dar kartą, prašau.'], ['לֹא, אֲנִי לֹא מְבִינָה. עוֹד פַּעַם, בְּבַקָּשָׁה.', 'lo, ani lo mevina. od paam, bevakaša']),
      g(['כֵּן, עַכְשָׁיו אֲנִי מֵבִין.', 'ken, achšav ani mevin', 'Taip, dabar suprantu.'], ['כֵּן, עַכְשָׁיו אֲנִי מְבִינָה.', 'ken, achšav ani mevina']),
    ],
  },
  {
    id: 'zinai-kur',
    q: g(['סְלִיחָה, אַתָּה יוֹדֵעַ אֵיפֹה הַבַּנְק?', 'slicha, ata jodea eifo ha-bank?', 'Atsiprašau, ar žinai, kur bankas?'], ['סְלִיחָה, אַתְּ יוֹדַעַת אֵיפֹה הַבַּנְק?', 'slicha, at jodaat eifo ha-bank?']),
    a: [
      g(['אֲנִי מִצְטַעֵר, אֲנִי לֹא יוֹדֵעַ.', 'ani mictaer, ani lo jodea', 'Apgailestauju, nežinau.'], ['אֲנִי מִצְטַעֶרֶת, אֲנִי לֹא יוֹדַעַת.', 'ani mictaeret, ani lo jodaat']),
      g(['כֵּן, הַבַּנְק עַל־יַד הַסִּפְרִיָּה.', 'ken, ha-bank al-jad ha-sifrija', 'Taip, bankas šalia bibliotekos.'], ['כֵּן, הַבַּנְק עַל־יַד הַסִּפְרִיָּה.', 'ken, ha-bank al-jad ha-sifrija']),
    ],
  },
  {
    id: 'su-kuo',
    q: g(['עִם מִי אַתָּה מְדַבֵּר עִבְרִית?', 'im mi ata medaber ivrit?', 'Su kuo kalbi hebrajiškai?'], ['עִם מִי אַתְּ מְדַבֶּרֶת עִבְרִית?', 'im mi at medaberet ivrit?']),
    a: [g(['אֲנִי מְדַבֵּר עִם הַמּוֹרָה בָּאוּלְפָּן.', 'ani medaber im ha-mora ba-ulpan', 'Kalbu su mokytoja ulpane.'], ['אֲנִי מְדַבֶּרֶת עִם הַמּוֹרָה בָּאוּלְפָּן.', 'ani medaberet im ha-mora ba-ulpan'])],
    note: '„Su kuo?“ – עִם מִי? Prielinksnis eina prieš klausiamąjį žodį, kaip ir lietuviškai.',
  },
];

const SMALL = ['עִם', 'עַל', 'אֲבָל', 'כִּי'];

export const gatveje: Theme = {
  id: 'gatveje',
  title: 'Atsiprašau, nesupratau!',
  he: 'סְלִיחָה, אֲנִי לֹא מֵבִין',
  summary: 'Kaip išgyventi pokalbį: nesuprantu, dar kartą, lėtai, prašau. Žinoti, suprasti, kalbėti – ir dialogas gatvėje.',
  Theory,
  words: [...RESCUE, ...VERBS],
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    { id: 'dialogas', kind: 'dialog', label: 'Dialogas', dialog: LOST },
    {
      id: 'formos',
      kind: 'fill',
      label: 'Kuri forma?',
      intro: 'Žinau, suprantu, kalbu – parinkite formą.',
      items: fill('gatveje-formos', [
        { text: 'תּוֹם לֹא ___ אֵיפֹה הַיָּם.', options: JODEA, answer: 'יוֹדֵעַ', lt: 'Tomas nežino, kur jūra.' },
        { text: 'מַאיָה ___ קְצָת עִבְרִית.', options: MEDABER, answer: 'מְדַבֶּרֶת', lt: 'Maja truputį kalba hebrajiškai.' },
        { text: 'תּוֹם וּמַאיָה ___ עַל הַיָּם.', options: MEDABER, answer: 'מְדַבְּרִים', lt: 'Tomas ir Maja kalbasi apie jūrą.' },
        { text: 'סְלִיחָה, אַתְּ ___ אֵיפֹה הַמִּסְעָדָה?', options: JODEA, answer: 'יוֹדַעַת', lt: 'Atsiprašau, ar žinai, kur restoranas?' },
        { text: 'הַיְּלָדִים לֹא ___ לָמָּה זֶה קָשֶׁה.', options: MEVIN, answer: 'מְבִינִים', lt: 'Vaikai nesupranta, kodėl tai sunku.' },
        { text: 'רוּת וְנוֹעָה ___ בַּטֶּלֶפוֹן.', options: MEDABER, answer: 'מְדַבְּרוֹת', lt: 'Rut ir Noa kalbasi telefonu.' },
        { text: 'הִיא ___, הִיא לֹא יוֹדַעַת.', options: MICTAER, answer: 'מִצְטַעֶרֶת', lt: 'Ji apgailestauja, ji nežino.' },
        { text: 'אַתָּה ___ מָה הַמּוֹרָה אוֹמֶרֶת?', options: MEVIN, answer: 'מֵבִין', lt: 'Ar supranti, ką sako mokytoja?' },
      ]),
    },
    {
      id: 'su-apie',
      kind: 'fill',
      label: 'Su, apie, bet, nes',
      intro: 'Kuris mažasis žodis tinka?',
      items: fill('gatveje-mazi', [
        { text: 'אֲנִי מְדַבֵּר ___ רוּת בַּטֶּלֶפוֹן.', options: SMALL, answer: 'עִם', lt: 'Kalbuosi su Rut telefonu.' },
        { text: 'הֵם מְדַבְּרִים ___ פִּיצָה כָּל הָעֶרֶב.', options: SMALL, answer: 'עַל', lt: 'Jie visą vakarą kalba apie picą.' },
        { text: 'אֲנִי לוֹמֶדֶת עִבְרִית, ___ אֲנִי לֹא מְבִינָה!', options: SMALL, answer: 'אֲבָל', lt: 'Mokausi hebrajų kalbos, bet nesuprantu!' },
        { text: 'הוּא לֹא מֵבִין ___ הוּא תַּיָּר.', options: SMALL, answer: 'כִּי', lt: 'Jis nesupranta, nes yra turistas.' },
        { text: 'מַאיָה מְטַיֶּילֶת ___ תּוֹם בְּחוֹף הַיָּם.', options: SMALL, answer: 'עִם', lt: 'Maja vaikšto su Tomu pajūriu.' },
        { prompt: 'אַתָּה יוֹדֵעַ אֵיפֹה הַבַּנְק?', text: 'כֵּן, ___ הוּא לֹא עוֹבֵד עַכְשָׁיו.', options: SMALL, answer: 'אֲבָל', lt: '– Ar žinai, kur bankas? – Taip, bet jis dabar nedirba.' },
      ]),
    },
    { id: 'klausimai', kind: 'conversation', label: 'Atsakyk garsiai', items: QUESTIONS },
    {
      id: 'sakiniai',
      kind: 'build',
      label: 'Sudėliok sakinį',
      items: build('gatveje-sakiniai', [
        { he: 'סְלִיחָה, אֲנִי לֹא מֵבִין עִבְרִית.', tr: 'slicha, ani lo mevin ivrit', lt: 'Atsiprašau, aš (vyras) nesuprantu hebrajiškai.', extra: ['מְבִינָה'] },
        { he: 'אַתְּ יוֹדַעַת אֵיפֹה חוֹף הַיָּם?', tr: 'at jodaat eifo chof ha-jam?', lt: 'Ar žinai (moteriai), kur paplūdimys?', extra: ['אַתָּה'] },
        { he: 'הִיא מְדַבֶּרֶת עִם הַמּוֹרָה.', tr: 'hi medaberet im ha-mora', lt: 'Ji kalbasi su mokytoja.', extra: ['עַל'] },
        { he: 'עוֹד פַּעַם, לְאַט, בְּבַקָּשָׁה.', tr: 'od paam, leat, bevakaša', lt: 'Dar kartą, lėtai, prašau.', alt: ['עוֹד פַּעַם בְּבַקָּשָׁה לְאַט', 'בְּבַקָּשָׁה עוֹד פַּעַם לְאַט', 'לְאַט עוֹד פַּעַם בְּבַקָּשָׁה', 'לְאַט בְּבַקָּשָׁה עוֹד פַּעַם', 'בְּבַקָּשָׁה לְאַט עוֹד פַּעַם'] },
        { he: 'אֲנַחְנוּ מִצְטַעֲרִים, אֲנַחְנוּ לֹא יוֹדְעִים.', tr: 'anachnu mictaarim, anachnu lo jodim', lt: 'Apgailestaujame, mes nežinome.' },
        { he: 'לָמָּה הֵם מְדַבְּרִים עַל פִּיצָה?', tr: 'lama hem medabrim al pica?', lt: 'Kodėl jie kalba apie picą?', extra: ['עִם'] },
      ]),
    },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
