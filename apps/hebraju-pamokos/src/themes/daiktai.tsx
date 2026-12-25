import { Example, Examples, H, WordList } from '../components/Hebrew';
import { build, fill, type Theme, type Word } from './types';

const POINT: Word[] = [
  { id: 'ze', he: 'זֶה', tr: 'ze', lt: 'šitas, tai (vyr. g.)' },
  { id: 'zot', he: 'זֹאת', tr: 'zot', lt: 'šita, tai (mot. g.)' },
  { id: 'ele', he: 'אֵלֶּה', tr: 'ele', lt: 'šitie, šitos' },
];

const M: Word[] = [
  { id: 'sefer', he: 'סֵפֶר', tr: 'sefer', lt: 'knyga', emoji: '📕', note: 'Vyr. g.! Daugiskaita: סְפָרִים (sfarim).' },
  { id: 'tik', he: 'תִּיק', tr: 'tik', lt: 'krepšys, kuprinė', emoji: '🎒' },
  { id: 'et', he: 'עֵט', tr: 'et', lt: 'rašiklis', emoji: '🖊️' },
  { id: 'iparon', he: 'עִיפָּרוֹן', tr: 'iparon', lt: 'pieštukas', emoji: '✏️' },
  { id: 'machshev', he: 'מַחְשֵׁב', tr: 'machšev', lt: 'kompiuteris', emoji: '💻', note: 'Ta pati šaknis kaip חוֹשֵׁב – galvoja.' },
  { id: 'iton', he: 'עִיתּוֹן', tr: 'iton', lt: 'laikraštis', emoji: '📰' },
  { id: 'michtav', he: 'מִכְתָּב', tr: 'michtav', lt: 'laiškas', emoji: '✉️' },
  { id: 'kise', he: 'כִּיסֵּא', tr: 'kise', lt: 'kėdė', emoji: '🪑' },
  { id: 'shulchan', he: 'שׁוּלְחָן', tr: 'šulchan', lt: 'stalas' },
  { id: 'mafteach', he: 'מַפְתֵּחַ', tr: 'mafteach', lt: 'raktas', emoji: '🔑' },
  { id: 'kelev', he: 'כֶּלֶב', tr: 'kelev', lt: 'šuo', emoji: '🐕' },
  { id: 'chatul', he: 'חָתוּל', tr: 'chatul', lt: 'katinas', emoji: '🐈' },
];

const F: Word[] = [
  { id: 'tmuna', he: 'תְּמוּנָה', tr: 'tmuna', lt: 'paveikslas, nuotrauka', emoji: '🖼️' },
  { id: 'machberet', he: 'מַחְבֶּרֶת', tr: 'machberet', lt: 'sąsiuvinis', emoji: '📓' },
  { id: 'mapa', he: 'מַפָּה', tr: 'mapa', lt: 'žemėlapis', emoji: '🗺️' },
  { id: 'dira', he: 'דִּירָה', tr: 'dira', lt: 'butas' },
  { id: 'mechonit', he: 'מְכוֹנִית', tr: 'mechonit', lt: 'automobilis', emoji: '🚗' },
  { id: 'uga', he: 'עוּגָה', tr: 'uga', lt: 'tortas, pyragas', emoji: '🍰' },
  { id: 'sheela', he: 'שְׁאֵלָה', tr: 'šeela', lt: 'klausimas', emoji: '❓' },
];

const THIS = ['זֶה', 'זֹאת', 'אֵלֶּה'];

function Theory() {
  return (
    <>
      <p>
        Klausiate <H>מָה זֶה?</H> (<i>ma ze?</i>, kas tai?) ir rodote pirštu. Atsakymas priklauso nuo daikto giminės ir
        skaičiaus.
      </p>
      <Examples>
        <Example he="זֶה סֵפֶר." tr="ze sefer" lt="Tai knyga (vyr. g.)." />
        <Example he="זֹאת תְּמוּנָה." tr="zot tmuna" lt="Tai paveikslas (mot. g.)." />
        <Example he="אֵלֶּה סְפָרִים וּתְמוּנוֹת." tr="ele sfarim u-tmunot" lt="Tai knygos ir paveikslai." />
      </Examples>
      <h3>Kaip atspėti giminę?</h3>
      <p>
        Žodžiai su galūne <H say={false}>־ָה</H> (<i>-a</i>) arba <H say={false}>־ת</H> dažniausiai moteriškosios
        giminės: <H>תְּמוּנָה</H>, <H>מַחְבֶּרֶת</H>. Kiti dažniausiai vyriškosios. Lietuviška giminė nepadės: knyga
        hebrajiškai – „jis“.
      </p>
      <h3>Vyriškoji giminė</h3>
      <WordList words={M} />
      <h3>Moteriškoji giminė</h3>
      <WordList words={F} />
      <h3>Apsimetėliai</h3>
      <p>
        Kai kurie vyriškosios giminės daiktai daugiskaitoje apsirengia moteriška galūne <i>-ot</i>, bet širdyje lieka
        vyrai – būdvardis juos išduoda:
      </p>
      <Examples>
        <Example he="שׁוּלְחָן – שׁוּלְחָנוֹת גְּדוֹלִים" tr="šulchan – šulchanot gdolim" lt="stalas – dideli stalai" />
        <Example he="כִּיסֵּא – כִּיסְאוֹת חֲדָשִׁים" tr="kise – kis’ot chadašim" lt="kėdė – naujos kėdės" />
        <Example he="רְחוֹב – רְחוֹבוֹת קְטַנִּים" tr="rechov – rechovot ktanim" lt="gatvė – mažos gatvės" />
      </Examples>
    </>
  );
}

export const daiktai: Theme = {
  id: 'daiktai',
  title: 'Kas tai? Daiktai aplink mus',
  he: 'זֶה · זֹאת · אֵלֶּה',
  summary: 'Knyga, raktas, katinas, tortas. Šitas, šita, šitie – ir daiktai, kurie apsimeta. Atminties žaidimas.',
  Theory,
  words: [...POINT, ...M, ...F],
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'atmintis', kind: 'memory', label: 'Atmintis' },
    {
      id: 'ze-zot',
      kind: 'fill',
      label: 'Šitas ar šita?',
      intro: 'Parinkite זֶה, זֹאת arba אֵלֶּה.',
      items: fill('daiktai-ze', [
        { prompt: 'מָה זֶה? 🎒', text: '___ תִּיק.', options: THIS, answer: 'זֶה', lt: '– Kas tai? – Tai kuprinė.' },
        { prompt: 'מָה זֶה? 🍰', text: '___ עוּגָה!', options: THIS, answer: 'זֹאת', lt: '– Kas tai? – Tai tortas!' },
        { prompt: 'מָה זֶה? 🔑🔑', text: '___ מַפְתְּחוֹת.', options: THIS, answer: 'אֵלֶּה', lt: '– Kas tai? – Tai raktai.' },
        { prompt: 'מָה זֶה? 🐈', text: '___ חָתוּל.', options: THIS, answer: 'זֶה', lt: '– Kas tai? – Tai katinas.' },
        { prompt: 'מָה זֶה? 🐕🐕🐕', text: '___ כְּלָבִים.', options: THIS, answer: 'אֵלֶּה', lt: '– Kas tai? – Tai šunys.' },
        { prompt: 'מָה זֶה? 🚗', text: '___ מְכוֹנִית חֲדָשָׁה.', options: THIS, answer: 'זֹאת', lt: '– Kas tai? – Tai naujas automobilis.' },
        { prompt: 'מָה זֶה? 📚', text: '___ סְפָרִים.', options: THIS, answer: 'אֵלֶּה', lt: '– Kas tai? – Tai knygos.' },
        { prompt: 'מִי זֹאת? 👵', text: '___ סָבְתָא רִבְקָה.', options: THIS, answer: 'זֹאת', lt: '– Kas ji? – Tai močiutė Rivka.' },
        { prompt: 'מָה זֶה? 📰', text: '___ עִיתּוֹן בְּעִבְרִית.', options: THIS, answer: 'זֶה', lt: '– Kas tai? – Tai laikraštis hebrajų kalba.' },
        { prompt: 'מָה זֶה? 📓', text: '___ מַחְבֶּרֶת.', options: THIS, answer: 'זֹאת', lt: '– Kas tai? – Tai sąsiuvinis.' },
      ]),
    },
    {
      id: 'daug',
      kind: 'fill',
      label: 'Vienas – daug',
      intro: 'Kokia daugiskaita? Saugokitės apsimetėlių!',
      items: fill('daiktai-daug', [
        { text: 'סֵפֶר אֶחָד – הַרְבֵּה ___', options: ['סְפָרִים', 'סְפָרוֹת'], answer: 'סְפָרִים', lt: 'viena knyga – daug knygų' },
        { text: 'תְּמוּנָה אַחַת – הַרְבֵּה ___', options: ['תְּמוּנִים', 'תְּמוּנוֹת'], answer: 'תְּמוּנוֹת', lt: 'vienas paveikslas – daug paveikslų' },
        { text: 'שׁוּלְחָן אֶחָד – הַרְבֵּה ___', options: ['שׁוּלְחָנִים', 'שׁוּלְחָנוֹת'], answer: 'שׁוּלְחָנוֹת', lt: 'vienas stalas – daug stalų (apsimetėlis!)' },
        { text: 'חָתוּל אֶחָד – הַרְבֵּה ___', options: ['חֲתוּלִים', 'חֲתוּלוֹת'], answer: 'חֲתוּלִים', lt: 'vienas katinas – daug katinų' },
        { text: 'כִּיסֵּא אֶחָד – הַרְבֵּה ___', options: ['כִּיסְאִים', 'כִּיסְאוֹת'], answer: 'כִּיסְאוֹת', lt: 'viena kėdė – daug kėdžių (apsimetėlis!)' },
        { text: 'עוּגָה אַחַת – הַרְבֵּה ___', options: ['עוּגִים', 'עוּגוֹת'], answer: 'עוּגוֹת', lt: 'vienas tortas – daug tortų' },
        { text: 'מַחְשֵׁב אֶחָד – הַרְבֵּה ___', options: ['מַחְשְׁבִים', 'מַחְשְׁבוֹת'], answer: 'מַחְשְׁבִים', lt: 'vienas kompiuteris – daug kompiuterių' },
        { text: 'רְחוֹב אֶחָד – הַרְבֵּה ___', options: ['רְחוֹבִים', 'רְחוֹבוֹת'], answer: 'רְחוֹבוֹת', lt: 'viena gatvė – daug gatvių (apsimetėlis!)' },
      ]),
    },
    {
      id: 'sakiniai',
      kind: 'build',
      label: 'Sudėliok sakinį',
      items: build('daiktai-sakiniai', [
        { he: 'זֹאת לֹא עוּגָה, זֹאת פִּיצָה!', tr: 'zot lo uga, zot pica!', lt: 'Tai ne tortas, tai pica!', extra: ['זֶה'] },
        { he: 'אֵלֶּה הַסְּפָרִים שֶׁל הַמּוֹרָה.', tr: 'ele ha-sfarim šel ha-mora', lt: 'Tai mokytojos knygos.', extra: ['זֶה'] },
        { he: 'זֶה חָתוּל אוֹ כֶּלֶב קָטָן?', tr: 'ze chatul o kelev katan?', lt: 'Ar tai katinas, ar mažas šuo?', extra: ['קְטַנָּה'] },
        { he: 'אֵיפֹה הַמַּפְתֵּחַ שֶׁל הַדִּירָה?', tr: 'eifo ha-mafteach šel ha-dira?', lt: 'Kur buto raktas?', extra: ['מִי'] },
        { he: 'זֹאת שְׁאֵלָה טוֹבָה מְאוֹד.', tr: 'zot šeela tova meod', lt: 'Tai labai geras klausimas.', extra: ['טוֹב'] },
      ]),
    },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
