import { Example, Examples, H, WordList } from '../components/Hebrew';
import { fill, type Theme, type Word } from './types';

const VERBS: Word[] = [
  { id: 'lilmod', he: 'לִלְמוֹד', tr: 'lilmod', lt: 'mokytis, studijuoti', note: 'Bendratis. Hebrajiškai „mokytis“ ir „studijuoti“ – tas pats žodis.' },
  { id: 'lomed', he: 'לוֹמֵד', tr: 'lomed', lt: 'mokosi, studijuoja (vyras)' },
  { id: 'lomedet', he: 'לוֹמֶדֶת', tr: 'lomedet', lt: 'mokosi, studijuoja (moteris)' },
  { id: 'laavod', he: 'לַעֲבוֹד', tr: 'laavod', lt: 'dirbti', note: 'Bendratis.' },
  { id: 'oved', he: 'עוֹבֵד', tr: 'oved', lt: 'dirba (vyras)' },
  { id: 'ovedet', he: 'עוֹבֶדֶת', tr: 'ovedet', lt: 'dirba (moteris)' },
  { id: 'lagur', he: 'לָגוּר', tr: 'lagur', lt: 'gyventi', note: 'Bendratis.' },
  { id: 'gar', he: 'גָּר', tr: 'gar', lt: 'gyvena (vyras)' },
  { id: 'gara', he: 'גָּרָה', tr: 'gara', lt: 'gyvena (moteris)' },
  { id: 'letajel', he: 'לְטַיֵּיל', tr: 'letajel', lt: 'keliauti, pasivaikščioti', note: 'Bendratis. Keliauti po šalį, vaikščioti ir apžiūrinėti.' },
  { id: 'metajel', he: 'מְטַיֵּיל', tr: 'metajel', lt: 'keliauja (vyras)' },
  { id: 'metajelet', he: 'מְטַיֶּילֶת', tr: 'metajelet', lt: 'keliauja (moteris)' },
];

const PEOPLE: Word[] = [
  { id: 'talmid', he: 'תַּלְמִיד', tr: 'talmid', lt: 'mokinys' },
  { id: 'talmida', he: 'תַּלְמִידָה', tr: 'talmida', lt: 'mokinė' },
  { id: 'more', he: 'מוֹרֶה', tr: 'more', lt: 'mokytojas' },
  { id: 'mora', he: 'מוֹרָה', tr: 'mora', lt: 'mokytoja' },
  { id: 'student', he: 'סְטוּדֶנְט', tr: 'student', lt: 'studentas' },
  { id: 'studentit', he: 'סְטוּדֶנְטִית', tr: 'studentit', lt: 'studentė' },
  { id: 'pakid', he: 'פָּקִיד', tr: 'pakid', lt: 'tarnautojas (banke, įstaigoje)' },
  { id: 'pkida', he: 'פְּקִידָה', tr: 'pkida', lt: 'tarnautoja (banke, įstaigoje)' },
];

const THINGS: Word[] = [
  { id: 'rechov', he: 'רְחוֹב', tr: 'rechov', lt: 'gatvė' },
  { id: 'mispar', he: 'מִסְפָּר', tr: 'mispar', lt: 'numeris, skaičius', note: 'Adrese: רְחוֹב הֶרְצְל מִסְפָּר 5 – Herclio g. 5.' },
  { id: 'bank', he: 'בַּנְק', tr: 'bank', lt: 'bankas' },
  { id: 'otobus', he: 'אוֹטוֹבּוּס', tr: 'otobus', lt: 'autobusas' },
  { id: 'beit-kafe', he: 'בֵּית קָפֶה', tr: 'beit kafe', lt: 'kavinė', note: 'Pažodžiui „kavos namai“.' },
  { id: 'picerija', he: 'פִּיצֵרִיָּה', tr: 'picerija', lt: 'picerija' },
  { id: 'merkaz-klita', he: 'מֶרְכַּז קְלִיטָה', tr: 'merkaz klita', lt: 'imigrantų priėmimo centras', note: 'Ten naujieji imigrantai gyvena pirmuosius mėnesius ir mokosi ulpane.' },
  { id: 'teudat-zehut', he: 'תְּעוּדַת זֶהוּת', tr: 'teudat zehut', lt: 'asmens tapatybės kortelė' },
  { id: 'kartis-ashrai', he: 'כַּרְטִיס אַשְׁרַאי', tr: 'kartis ašrai', lt: 'kredito kortelė' },
  { id: 'pgisha', he: 'פְּגִישָׁה', tr: 'pgiša', lt: 'susitikimas' },
  { id: 'fizika', he: 'פִיזִיקָה', tr: 'fizika', lt: 'fizika' },
];

export const WORK_WORDS: Word[] = [...VERBS, ...PEOPLE, ...THINGS];

const GAR = ['גָּר', 'גָּרָה'];
const OVED = ['עוֹבֵד', 'עוֹבֶדֶת'];
const LOMED = ['לוֹמֵד', 'לוֹמֶדֶת'];
const METAJEL = ['מְטַיֵּיל', 'מְטַיֶּילֶת'];
const PREP = ['בְּ', 'מִ', 'מֵ'];

const TABLE: [string, string, string, string, string, string, string][] = [
  ['mokytis', 'לִלְמוֹד', 'lilmod', 'לוֹמֵד', 'lomed', 'לוֹמֶדֶת', 'lomedet'],
  ['dirbti', 'לַעֲבוֹד', 'laavod', 'עוֹבֵד', 'oved', 'עוֹבֶדֶת', 'ovedet'],
  ['gyventi', 'לָגוּר', 'lagur', 'גָּר', 'gar', 'גָּרָה', 'gara'],
  ['keliauti', 'לְטַיֵּיל', 'letajel', 'מְטַיֵּיל', 'metajel', 'מְטַיֶּילֶת', 'metajelet'],
];

function Theory() {
  return (
    <>
      <p>Žodžiai, kuriais papasakosite, kur gyvenate, kur dirbate ir ko mokotės.</p>
      <h3>Veiksmažodžiai</h3>
      <p>
        Žodyne veiksmažodis nurodomas bendratimi (<i>lilmod</i> – mokytis). Esamajame laike jis turi vyriškąją ir
        moteriškąją formą, o asmuo nesvarbus: <H>אֲנִי גָּר</H>, <H>אַתָּה גָּר</H>, <H>הוּא גָּר</H> – vis ta pati
        forma, jei kalba ar kalbama apie vyrą.
      </p>
      <table className="gender">
        <thead>
          <tr>
            <th>Bendratis</th>
            <th>Vyras (aš, tu, jis)</th>
            <th>Moteris (aš, tu, ji)</th>
          </tr>
        </thead>
        <tbody>
          {TABLE.map(([lt, inf, infTr, m, mTr, f, fTr]) => (
            <tr key={inf}>
              <td>
                <H>{inf}</H> <i>{infTr}</i> – {lt}
              </td>
              <td>
                <H>{m}</H> <i>{mTr}</i>
              </td>
              <td>
                <H>{f}</H> <i>{fTr}</i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="aside">
        <H say={false}>לִלְמוֹד</H> reiškia ir „mokytis“ (ulpane, mokykloje), ir „studijuoti“ (universitete):{' '}
        <H say={false}>אֲנִי לוֹמֵד עִבְרִית</H> – mokausi hebrajų kalbos, <H say={false}>הִיא לוֹמֶדֶת פִיזִיקָה</H> –
        ji studijuoja fiziką.
      </p>
      <Examples>
        <Example he="אֲנִי גָּר בְּחֵיפָה." tr="ani gar be-Cheifa" lt="Aš (vyras) gyvenu Haifoje." />
        <Example he="הִיא עוֹבֶדֶת בַּבַּנְק." tr="hi ovedet ba-bank" lt="Ji dirba banke." />
        <Example he="אַתָּה לוֹמֵד אוֹ עוֹבֵד?" tr="ata lomed o oved?" lt="Ar tu mokaisi, ar dirbi?" />
        <Example he="תּוֹם מְטַיֵּיל בְּיִשְׂרָאֵל." tr="Tom metajel be-Jisrael" lt="Tomas keliauja po Izraelį." />
      </Examples>
      <h3>Žmonės</h3>
      <WordList words={PEOPLE} />
      <h3>Vietos ir daiktai</h3>
      <WordList words={THINGS} />
      <h3>Kur? Iš kur?</h3>
      <p>
        „Kur“ – priešdėlis <H say={false}>בְּ</H> (<i>be-</i>), „iš kur“ – <H say={false}>מִ</H> /{' '}
        <H say={false}>מֵ</H>. Kai daiktas žinomas, <H say={false}>בְּ</H> susilieja su artikeliu: <H>בַּבַּנְק</H> (
        <i>ba-bank</i>, banke), <H>בָּאוּלְפָּן</H> (<i>ba-ulpan</i>, ulpane).
      </p>
      <Examples>
        <Example he="אֲנִי גָּרָה בְּתֵל־אָבִיב, בִּרְחוֹב הֶרְצְל מִסְפָּר 5." tr="ani gara be-Tel Aviv, bi-rechov Hercl mispar chameš" lt="Aš (moteris) gyvenu Tel Avive, Herclio gatvėje Nr. 5." />
        <Example he="הוּא עוֹלֶה חָדָשׁ מֵאַרְגֶנְטִינָה." tr="hu ole chadaš me-Argentina" lt="Jis naujas imigrantas iš Argentinos." />
      </Examples>
    </>
  );
}

export const darbas: Theme = {
  id: 'darbas',
  title: 'Gyventi, dirbti, mokytis',
  he: 'גָּר, עוֹבֵד, לוֹמֵד',
  summary: 'Veiksmažodžiai (vyriškai ir moteriškai), profesijos, gatvė, numeris, bankas ir kiti 2 pamokos žodžiai.',
  Theory,
  words: WORK_WORDS,
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    {
      id: 'gimine',
      kind: 'fill',
      label: 'Vyras ar moteris?',
      intro: 'Parinkite žodį tinkama gimine.',
      items: fill('darbas-gimine', [
        { text: 'דָּנִי ___ בְּחֵיפָה.', options: GAR, answer: 'גָּר', lt: 'Dani gyvena Haifoje.' },
        { text: 'רוּת ___ בְּתֵל־אָבִיב.', options: GAR, answer: 'גָּרָה', lt: 'Rut gyvena Tel Avive.' },
        { text: 'הִיא ___ בַּבַּנְק.', options: OVED, answer: 'עוֹבֶדֶת', lt: 'Ji dirba banke.' },
        { text: 'אַתָּה ___ עַכְשָׁיו?', options: OVED, answer: 'עוֹבֵד', lt: 'Ar tu dabar dirbi?' },
        { text: 'מַרְקוּס ___ בְּיִשְׂרָאֵל.', options: METAJEL, answer: 'מְטַיֵּיל', lt: 'Markusas keliauja po Izraelį.' },
        { text: 'אָנָה ___ בְּאֵילַת.', options: METAJEL, answer: 'מְטַיֶּילֶת', lt: 'Ana keliauja po Eilatą.' },
        { text: 'אָבִי ___ רַק בָּעֶרֶב.', options: OVED, answer: 'עוֹבֵד', lt: 'Avi dirba tik vakare.' },
        { text: 'אֲנִי ___ וְעוֹבֶדֶת.', options: LOMED, answer: 'לוֹמֶדֶת', lt: 'Aš (moteris) mokausi ir dirbu.' },
        { text: 'אַתְּ ___ בִּרְחוֹב הֶרְצְל?', options: GAR, answer: 'גָּרָה', lt: 'Ar tu gyveni Herclio gatvėje?' },
        { text: 'הוּא ___ פִיזִיקָה.', options: LOMED, answer: 'לוֹמֵד', lt: 'Jis studijuoja fiziką.' },
        { text: 'נוֹעָה ___ טוֹבָה.', options: ['תַּלְמִיד', 'תַּלְמִידָה'], answer: 'תַּלְמִידָה', lt: 'Noa – gera mokinė.' },
        { text: 'יוֹסִי ___ בָּאוּלְפָּן.', options: ['מוֹרֶה', 'מוֹרָה'], answer: 'מוֹרֶה', lt: 'Josi – mokytojas ulpane.' },
        { text: 'אַתְּ ___?', options: ['סְטוּדֶנְט', 'סְטוּדֶנְטִית'], answer: 'סְטוּדֶנְטִית', lt: 'Ar tu studentė?' },
        { text: 'הוּא ___ בַּבַּנְק.', options: ['פָּקִיד', 'פְּקִידָה'], answer: 'פָּקִיד', lt: 'Jis – banko tarnautojas.' },
        { text: 'מִיכָאֵל תַּלְמִיד ___.', options: ['טוֹב', 'טוֹבָה'], answer: 'טוֹב', lt: 'Michaelis – geras mokinys.' },
        { text: 'אַתָּה ___ בְּמֶרְכַּז קְלִיטָה?', options: GAR, answer: 'גָּר', lt: 'Ar tu gyveni imigrantų priėmimo centre?' },
      ]),
    },
    {
      id: 'kur-is-kur',
      kind: 'fill',
      label: 'Kur ar iš kur?',
      intro: 'בְּ – kur, מִ / מֵ – iš kur. Kuris priešdėlis tinka?',
      items: fill('kur-is-kur', [
        { text: 'הוּא גָּר ___חֵיפָה.', options: PREP, answer: 'בְּ', lt: 'Jis gyvena Haifoje.' },
        { text: 'הִיא ___בְּרָזִיל.', options: PREP, answer: 'מִ', lt: 'Ji iš Brazilijos.' },
        { text: 'מֵאַיִן הוּא? הוּא ___אַרְגֶנְטִינָה.', options: PREP, answer: 'מֵ', lt: 'Iš kur jis? Jis iš Argentinos.' },
        { text: 'אַתָּה גָּר ___מֶרְכַּז קְלִיטָה?', options: PREP, answer: 'בְּ', lt: 'Ar tu gyveni imigrantų priėmimo centre?' },
        { text: 'דָּנָה עוֹלָה חֲדָשָׁה ___רוּסְיָה.', options: PREP, answer: 'מֵ', lt: 'Dana – nauja imigrantė iš Rusijos.' },
        { text: 'אֲנִי ___לִיטָא.', options: PREP, answer: 'מִ', lt: 'Aš iš Lietuvos.' },
        { text: 'רוֹבֶּרְטוֹ גָּר ___אַשְׁדּוֹד.', options: PREP, answer: 'בְּ', lt: 'Robertas gyvena Ašdode.' },
        { text: 'הִיא לוֹמֶדֶת עִבְרִית ___אוּלְפָּן.', options: PREP, answer: 'בְּ', lt: 'Ji mokosi hebrajų kalbos ulpane.' },
        { text: 'פִּיטֶר תַּיָּר ___הוֹלַנְד.', options: PREP, answer: 'מֵ', lt: 'Piteris – turistas iš Olandijos.' },
        { text: 'שָׂרָה עוֹבֶדֶת ___תֵּל־אָבִיב.', options: PREP, answer: 'בְּ', lt: 'Sara dirba Tel Avive.' },
        { text: 'מָרְיוֹ ___מֶקְסִיקוֹ.', options: PREP, answer: 'מִ', lt: 'Marijas iš Meksikos.' },
        { text: 'לֵאָה מְטַיֶּילֶת ___אֵילַת.', options: PREP, answer: 'בְּ', lt: 'Lėja keliauja po Eilatą.' },
      ]),
    },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
