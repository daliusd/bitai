import { Example, Examples, H, WordList } from '../components/Hebrew';
import { numberWords } from '../lib/numbers';
import { build, fill, type Theme, type Word } from './types';

const AGE: Word[] = [
  { id: 'ben-kama', he: 'בֶּן כַּמָּה אַתָּה?', tr: 'ben kama ata?', lt: 'Kiek tau metų? (vyrui)' },
  { id: 'bat-kama', he: 'בַּת כַּמָּה אַתְּ?', tr: 'bat kama at?', lt: 'Kiek tau metų? (moteriai)' },
  { id: 'ben', he: 'בֶּן', tr: 'ben', lt: 'sūnus; … metų (vyras)' },
  { id: 'bat', he: 'בַּת', tr: 'bat', lt: 'dukra; … metų (moteris)' },
  { id: 'kama', he: 'כַּמָּה?', tr: 'kama', lt: 'kiek?' },
  { id: 'gil', he: 'גִּיל', tr: 'gil', lt: 'amžius' },
  { id: 'kvar', he: 'כְּבָר', tr: 'kvar', lt: 'jau' },
  { id: 'katan', he: 'קָטָן', tr: 'katan', lt: 'mažas' },
  { id: 'ktana', he: 'קְטַנָּה', tr: 'ktana', lt: 'maža' },
  { id: 'gadol', he: 'גָּדוֹל', tr: 'gadol', lt: 'didelis' },
  { id: 'gdola', he: 'גְּדוֹלָה', tr: 'gdola', lt: 'didelė' },
];

const THINK: Word[] = [
  { id: 'choshev', he: 'חוֹשֵׁב', tr: 'chošev', lt: 'galvoja, mano (vyras)' },
  { id: 'choshevet', he: 'חוֹשֶׁבֶת', tr: 'choševet', lt: 'galvoja, mano (moteris)' },
  { id: 'she', he: 'שֶׁ־', tr: 'še-', lt: 'kad', note: 'Rašoma kartu su kitu žodžiu: אֲנִי חוֹשֵׁב שֶׁהִיא נֶחְמָדָה.' },
];

const CARD: Word[] = [
  { id: 'shem-prati', he: 'שֵׁם פְּרָטִי', tr: 'šem prati', lt: 'vardas (dokumente)' },
  { id: 'shem-mishpacha', he: 'שֵׁם מִשְׁפָּחָה', tr: 'šem mišpacha', lt: 'pavardė', note: 'Pažodžiui „šeimos vardas“.' },
  { id: 'ktovet', he: 'כְּתוֹבֶת', tr: 'ktovet', lt: 'adresas' },
  { id: 'ir', he: 'עִיר', tr: 'ir', lt: 'miestas' },
  { id: 'erec-moca', he: 'אֶרֶץ מוֹצָא', tr: 'erec moca', lt: 'kilmės šalis' },
];

const BEN = ['בֶּן', 'בַּת', 'בְּנֵי', 'בְּנוֹת'];
const CHOSHEV = ['חוֹשֵׁב', 'חוֹשֶׁבֶת', 'חוֹשְׁבִים', 'חוֹשְׁבוֹת'];
const FIELDS = CARD.map((w) => w.he).concat('גִּיל');
const n = (x: number) => numberWords(x).he;

function Theory() {
  return (
    <>
      <p>
        Hebrajiškai jums ne „trisdešimt metų“ – jūs esate „trisdešimties <b>sūnus</b>“ arba <b>„dukra“</b>.
      </p>
      <table className="gender">
        <thead>
          <tr>
            <th>Kas</th>
            <th>Žodis</th>
            <th>Pavyzdys</th>
          </tr>
        </thead>
        <tbody>
          {(
            [
              ['vyras', 'בֶּן', 'ben', 'הוּא בֶּן שְׁלוֹשִׁים'],
              ['moteris', 'בַּת', 'bat', 'הִיא בַּת שְׁלוֹשִׁים'],
              ['vyrai, grupė', 'בְּנֵי', 'bnei', 'הֵם בְּנֵי שְׁלוֹשִׁים'],
              ['moterys', 'בְּנוֹת', 'bnot', 'הֵן בְּנוֹת שְׁלוֹשִׁים'],
            ] as const
          ).map(([lt, he, tr, ex]) => (
            <tr key={he}>
              <td>{lt}</td>
              <td>
                <H>{he}</H> <i>{tr}</i>
              </td>
              <td>
                <H>{ex}</H>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Skaičius sakomas moteriškąja forma – ta pačia, kurią mokėtės temoje <a href="#/skaiciai">„Skaičiai“</a>, nes „metai“
        (<H>שָׁנָה</H>, <i>šana</i>) hebrajiškai moteriškosios giminės.
      </p>
      <WordList words={AGE} />
      <h3>Aš manau, kad…</h3>
      <p>
        Spėliojant amžių praverčia <H>אֲנִי חוֹשֵׁב שֶׁ…</H> (vyras) arba <H>אֲנִי חוֹשֶׁבֶת שֶׁ…</H> (moteris).
      </p>
      <Examples>
        <Example he="אֲנִי חוֹשֵׁב שֶׁהוּא בֶּן עֶשְׂרִים." tr="ani chošev še-hu ben esrim" lt="Manau, kad jam dvidešimt." />
        <Example he="הִיא חוֹשֶׁבֶת שֶׁזֶּה קָשֶׁה." tr="hi choševet še-ze kaše" lt="Ji mano, kad tai sunku." />
      </Examples>
      <h3>Asmens dokumentas</h3>
      <WordList words={CARD} />
    </>
  );
}

export const amzius: Theme = {
  id: 'amzius',
  title: 'Kiek tau metų?',
  he: 'בֶּן כַּמָּה? · בַּת כַּמָּה?',
  summary: 'Amžius – „trisdešimties sūnus“ ir „dukra“. Spėjame: „aš manau, kad…“. Asmens dokumento laukeliai.',
  Theory,
  words: [...AGE, ...THINK, ...CARD],
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    {
      id: 'ben-bat',
      kind: 'fill',
      label: 'Sūnus ar dukra?',
      intro: 'Parinkite בֶּן, בַּת, בְּנֵי arba בְּנוֹת.',
      items: fill('amzius-ben', [
        { text: `סָבְתָא רִבְקָה ___ ${n(90)}, וְהִיא לוֹמֶדֶת עִבְרִית!`, options: BEN, answer: 'בַּת', lt: 'Močiutei Rivkai 90 metų, ir ji mokosi hebrajų kalbos!' },
        { text: `הֶחָתוּל ___ ${n(3)}.`, options: BEN, answer: 'בֶּן', lt: 'Katinui treji metai.' },
        { text: `דָּן וְנוֹעָה ___ ${n(25)}.`, options: BEN, answer: 'בְּנֵי', lt: 'Danui ir Noai po 25 metus.' },
        { text: `מַאיָה וְרוּת ___ ${n(17)}.`, options: BEN, answer: 'בְּנוֹת', lt: 'Majai ir Rut po 17 metų.' },
        { prompt: '___ כַּמָּה אַתְּ?', text: 'אֲנִי לֹא אוֹמֶרֶת!', options: BEN, answer: 'בַּת', lt: '– Kiek tau metų? – Nesakysiu!' },
        { prompt: '___ כַּמָּה הַיְּלָדִים?', text: `הֵם בְּנֵי ${n(6)}.`, options: BEN, answer: 'בְּנֵי', lt: '– Kiek metų vaikams? – Jiems po šešerius.' },
        { text: `יוֹסִי כְּבָר ___ ${n(40)}, אֲבָל הוּא גָּר עִם אִימָּא.`, options: BEN, answer: 'בֶּן', lt: 'Josiui jau 40, bet jis gyvena su mama.' },
        { text: `תֵּל־אָבִיב הִיא עִיר חֲדָשָׁה. הִיא לֹא ___ אֶלֶף!`, options: BEN, answer: 'בַּת', lt: 'Tel Avivas – naujas miestas. Jam ne tūkstantis metų!' },
      ]),
    },
    {
      id: 'manau',
      kind: 'fill',
      label: 'Aš manau, kad…',
      intro: 'Kas ką mano? Parinkite formą.',
      items: fill('amzius-manau', [
        { text: 'תּוֹם ___ שֶׁהַפִּיצָה טוֹבָה מְאוֹד.', options: CHOSHEV, answer: 'חוֹשֵׁב', lt: 'Tomas mano, kad pica labai gera.' },
        { text: 'סָבְתָא ___ שֶׁהוּא יֶלֶד קָטָן. הוּא בֶּן אַרְבָּעִים.', options: CHOSHEV, answer: 'חוֹשֶׁבֶת', lt: 'Močiutė mano, kad jis mažas vaikas. Jam keturiasdešimt.' },
        { text: 'הַתַּיָּרִים ___ שֶׁעִבְרִית קָשָׁה.', options: CHOSHEV, answer: 'חוֹשְׁבִים', lt: 'Turistai mano, kad hebrajų kalba sunki.' },
        { text: 'מַאיָה וְנוֹעָה ___ שֶׁהַמּוֹרֶה נֶחְמָד.', options: CHOSHEV, answer: 'חוֹשְׁבוֹת', lt: 'Maja ir Noa mano, kad mokytojas malonus.' },
        { text: 'אַתָּה ___ שֶׁאֲנִי מֵבִין? לֹא!', options: CHOSHEV, answer: 'חוֹשֵׁב', lt: 'Manai, kad aš suprantu? Ne!' },
      ]),
    },
    {
      id: 'dokumentas',
      kind: 'fill',
      label: 'Užpildyk dokumentą',
      intro: 'Kuriam laukeliui priklauso šis įrašas?',
      items: fill('amzius-dokumentas', [
        { text: '___: מַאיָה', options: FIELDS, answer: 'שֵׁם פְּרָטִי', lt: 'Vardas: Maja' },
        { text: '___: כֹּהֵן', options: FIELDS, answer: 'שֵׁם מִשְׁפָּחָה', lt: 'Pavardė: Kohen (viena dažniausių Izraelio pavardžių)' },
        { text: '___: רְחוֹב הַכַּרְמֶל מִסְפָּר 12', options: FIELDS, answer: 'כְּתוֹבֶת', lt: 'Adresas: Karmelio g. 12' },
        { text: '___: חֵיפָה', options: FIELDS, answer: 'עִיר', lt: 'Miestas: Haifa' },
        { text: '___: לִיטָא', options: FIELDS, answer: 'אֶרֶץ מוֹצָא', lt: 'Kilmės šalis: Lietuva' },
        { text: '___: 31', options: FIELDS, answer: 'גִּיל', lt: 'Amžius: 31' },
      ]),
    },
    {
      id: 'sakiniai',
      kind: 'build',
      label: 'Sudėliok sakinį',
      items: build('amzius-sakiniai', [
        { he: 'בֶּן כַּמָּה הֶחָתוּל?', tr: 'ben kama he-chatul?', lt: 'Kiek metų katinui?', extra: ['בַּת'] },
        { he: 'אֲנִי חוֹשֶׁבֶת שֶׁהוּא בֶּן עֶשְׂרִים.', tr: 'ani choševet še-hu ben esrim', lt: 'Aš (moteris) manau, kad jam dvidešimt.', extra: ['חוֹשֵׁב', 'בַּת'] },
        { he: 'הִיא כְּבָר יַלְדָּה גְּדוֹלָה.', tr: 'hi kvar jalda gdola', lt: 'Ji jau didelė mergaitė.', extra: ['גָּדוֹל'] },
        { he: 'הֵם בְּנֵי שְׁלוֹשִׁים וְחָמֵשׁ.', tr: 'hem bnei šlošim ve-chameš', lt: 'Jiems trisdešimt penkeri.', extra: ['בְּנוֹת'] },
        { he: 'מָה שֵׁם הַמִּשְׁפָּחָה שֶׁל תּוֹם?', tr: 'ma šem ha-mišpacha šel Tom?', lt: 'Kokia Tomo pavardė?' },
      ]),
    },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
