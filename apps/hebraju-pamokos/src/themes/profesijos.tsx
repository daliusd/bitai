import { Example, Examples, H, WordList } from '../components/Hebrew';
import { build, fill, type Theme, type Word } from './types';

const JOBS: Word[] = [
  { id: 'rofe', he: 'רוֹפֵא', tr: 'rofe', lt: 'gydytojas', emoji: '👨‍⚕️' },
  { id: 'rofa', he: 'רוֹפְאָה', tr: 'rof’a', lt: 'gydytoja' },
  { id: 'tabach', he: 'טַבָּח', tr: 'tabach', lt: 'virėjas', emoji: '👨‍🍳' },
  { id: 'tabachit', he: 'טַבָּחִית', tr: 'tabachit', lt: 'virėja' },
  { id: 'melcar', he: 'מֶלְצַר', tr: 'melcar', lt: 'padavėjas' },
  { id: 'melcarit', he: 'מֶלְצָרִית', tr: 'melcarit', lt: 'padavėja' },
  { id: 'mocher', he: 'מוֹכֵר', tr: 'mocher', lt: 'pardavėjas' },
  { id: 'mocheret', he: 'מוֹכֶרֶת', tr: 'mocheret', lt: 'pardavėja' },
  { id: 'shomer', he: 'שׁוֹמֵר', tr: 'šomer', lt: 'apsaugininkas', emoji: '💂' },
  { id: 'sofer', he: 'סוֹפֵר', tr: 'sofer', lt: 'rašytojas' },
  { id: 'soferet', he: 'סוֹפֶרֶת', tr: 'soferet', lt: 'rašytoja', emoji: '✍️' },
  { id: 'mehandes', he: 'מְהַנְדֵּס', tr: 'mehandes', lt: 'inžinierius' },
  { id: 'mehandeset', he: 'מְהַנְדֶּסֶת', tr: 'mehandeset', lt: 'inžinierė', emoji: '👷‍♀️' },
  { id: 'menahel', he: 'מְנַהֵל', tr: 'menahel', lt: 'vadovas, direktorius' },
  { id: 'menahelet', he: 'מְנַהֶלֶת', tr: 'menahelet', lt: 'vadovė, direktorė' },
  { id: 'itonai', he: 'עִיתּוֹנַאי', tr: 'itonai', lt: 'žurnalistas' },
  { id: 'itonait', he: 'עִיתּוֹנָאִית', tr: 'itonait', lt: 'žurnalistė', emoji: '🎤' },
];

const PLACES: Word[] = [
  { id: 'avoda', he: 'עֲבוֹדָה', tr: 'avoda', lt: 'darbas' },
  { id: 'misrad', he: 'מִשְׂרָד', tr: 'misrad', lt: 'biuras', emoji: '🗄️' },
  { id: 'mifal', he: 'מִפְעָל', tr: 'mifal', lt: 'gamykla', emoji: '🏭' },
  { id: 'beit-cholim', he: 'בֵּית חוֹלִים', tr: 'beit cholim', lt: 'ligoninė', emoji: '🏥', note: 'Pažodžiui „ligonių namai“.' },
  { id: 'chanut', he: 'חֲנוּת', tr: 'chanut', lt: 'parduotuvė', emoji: '🏪' },
  { id: 'kanjon', he: 'קַנְיוֹן', tr: 'kanjon', lt: 'prekybos centras', emoji: '🛍️', note: 'Žodžių žaismas: „kanjonas“ ir לִקְנוֹת (liknot) – pirkti.' },
];

const BK = ['בְּ', 'כְּ'];
const he = (...ids: string[]) => ids.map((id) => JOBS.find((j) => j.id === id)!.he);

function Theory() {
  return (
    <>
      <p>
        „Dirbu ligoninėje“ ir „dirbu gydytoju“ hebrajiškai skiriasi viena raide. <H say={false}>בְּ</H> (<i>be-</i>) sako,
        kur dirbate, <H say={false}>כְּ</H> (<i>ke-</i>, „kaip“) – kuo dirbate.
      </p>
      <Examples>
        <Example he="הִיא עוֹבֶדֶת בְּבֵית חוֹלִים." tr="hi ovedet be-veit cholim" lt="Ji dirba ligoninėje." />
        <Example he="הִיא עוֹבֶדֶת כְּרוֹפְאָה." tr="hi ovedet ke-rof’a" lt="Ji dirba gydytoja." />
        <Example he="הוּא עוֹבֵד כְּמֶלְצַר בְּמִסְעָדָה." tr="hu oved ke-melcar be-misada" lt="Jis dirba padavėju restorane." />
      </Examples>
      <p className="aside">
        <H say={false}>ב</H> ir <H say={false}>כ</H> labai panašios. <H say={false}>ב</H> apačioje turi kampą su „uodegėle“,{' '}
        <H say={false}>כ</H> – apvali.
      </p>
      <h3>Profesijos</h3>
      <WordList words={JOBS} />
      <h3>Darbo vietos</h3>
      <WordList words={PLACES} />
    </>
  );
}

export const profesijos: Theme = {
  id: 'profesijos',
  title: 'Darbas ir profesijos',
  he: 'עֲבוֹדָה וּמִקְצוֹעַ',
  summary: 'Virėjas, apsaugininkas, rašytoja. Kur dirbi ir kuo dirbi – viena raidė skirtumo. Mįslės „Kas aš?“.',
  Theory,
  words: [...JOBS, ...PLACES],
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'atmintis', kind: 'memory', label: 'Atmintis' },
    {
      id: 'kas-as',
      kind: 'fill',
      label: 'Mįslės: kas aš?',
      intro: 'Kas aš pagal profesiją? Giminė – irgi užuomina.',
      items: fill('prof-kas', [
        { prompt: 'אֲנִי עוֹבֶדֶת בַּבַּיִת וְכוֹתֶבֶת סְפָרִים. מִי אֲנִי?', text: 'אַתְּ ___!', options: he('sofer', 'soferet', 'mocheret', 'mehandeset'), answer: 'סוֹפֶרֶת', lt: '– Dirbu namie ir rašau knygas. Kas aš? – Tu rašytoja!' },
        { prompt: 'אֲנִי עוֹבֵד בַּמִּסְעָדָה, אֲבָל הַתַּיָּרִים לֹא מְדַבְּרִים אִיתִּי. הֵם רַק אוֹכְלִים! מִי אֲנִי?', text: 'אַתָּה ___!', options: he('melcar', 'tabach', 'tabachit', 'sofer'), answer: 'טַבָּח', lt: '– Dirbu restorane, bet turistai su manimi nekalba, tik valgo! Kas aš? – Tu virėjas!' },
        { prompt: 'אֲנִי עוֹבֵד בַּקַּנְיוֹן. אֲנִי לֹא מוֹכֵר, אֲבָל אֲנִי רוֹאֶה תִּיקִים. מִי אֲנִי?', text: 'אַתָּה ___!', options: he('mocher', 'shomer', 'rofe', 'menahel'), answer: 'שׁוֹמֵר', lt: '– Dirbu prekybos centre. Nieko neparduodu, bet matau krepšius. Kas aš? – Tu apsaugininkas!' },
        { prompt: 'אֲנִי עוֹבֶדֶת בְּבֵית חוֹלִים בַּבֹּקֶר וּבָעֶרֶב. מִי אֲנִי?', text: 'אַתְּ ___!', options: he('rofe', 'rofa', 'melcarit', 'itonait'), answer: 'רוֹפְאָה', lt: '– Ryte ir vakare dirbu ligoninėje. Kas aš? – Tu gydytoja!' },
        { prompt: 'אֲנִי מְדַבֵּר עִם אֲנָשִׁים מְפוּרְסָמִים וְכוֹתֵב בָּעִיתּוֹן. מִי אֲנִי?', text: 'אַתָּה ___!', options: he('itonai', 'itonait', 'shomer', 'mocher'), answer: 'עִיתּוֹנַאי', lt: '– Kalbuosi su įžymiais žmonėmis ir rašau laikraštyje. Kas aš? – Tu žurnalistas!' },
        { prompt: 'יֵשׁ לִי מִשְׂרָד גָּדוֹל, וְכָל הַפְּקִידִים עוֹבְדִים. אֲנִי? רַק קָפֶה! מִי אֲנִי?', text: 'אַתְּ ___!', options: he('menahelet', 'menahel', 'melcarit', 'rofa'), answer: 'מְנַהֶלֶת', lt: '– Turiu didelį biurą, visi tarnautojai dirba. O aš? Tik kava! Kas aš? – Tu vadovė!' },
      ]),
    },
    {
      id: 'be-ke',
      kind: 'fill',
      label: 'Kur ar kuo?',
      intro: 'בְּ – kur, כְּ – kuo dirba.',
      items: fill('prof-be', [
        { text: 'דָּן עוֹבֵד ___טַבָּח.', options: BK, answer: 'כְּ', lt: 'Danas dirba virėju.' },
        { text: 'נוֹעָה עוֹבֶדֶת ___מִפְעָל גָּדוֹל.', options: BK, answer: 'בְּ', lt: 'Noa dirba didelėje gamykloje.' },
        { text: 'אָבִי עוֹבֵד בַּקַּנְיוֹן ___שׁוֹמֵר.', options: BK, answer: 'כְּ', lt: 'Avi dirba prekybos centre apsaugininku.' },
        { text: 'מַאיָה עוֹבֶדֶת כְּמֶלְצָרִית ___מִסְעָדָה יְקָרָה.', options: BK, answer: 'בְּ', lt: 'Maja dirba padavėja brangiame restorane.' },
        { text: 'הוּא סוֹפֵר, אֲבָל הוּא עוֹבֵד ___מוֹכֵר.', options: BK, answer: 'כְּ', lt: 'Jis rašytojas, bet dirba pardavėju.' },
        { text: 'אַתְּ עוֹבֶדֶת ___מִשְׂרָד?', options: BK, answer: 'בְּ', lt: 'Ar tu dirbi biure?' },
        { text: 'סָבְתָא עוֹבֶדֶת ___עִיתּוֹנָאִית!', options: BK, answer: 'כְּ', lt: 'Močiutė dirba žurnaliste!' },
        { text: 'הֵם עוֹבְדִים ___קַנְיוֹן חָדָשׁ.', options: BK, answer: 'בְּ', lt: 'Jie dirba naujame prekybos centre.' },
      ]),
    },
    {
      id: 'sakiniai',
      kind: 'build',
      label: 'Sudėliok sakinį',
      items: build('prof-sakiniai', [
        { he: 'הוּא עוֹבֵד כְּטַבָּח בְּמִסְעָדָה.', tr: 'hu oved ke-tabach be-misada', lt: 'Jis dirba virėju restorane.', alt: ['הוּא עוֹבֵד בְּמִסְעָדָה כְּטַבָּח'], extra: ['עוֹבֶדֶת'] },
        { he: 'הָרוֹפְאָה מְדַבֶּרֶת בַּטֶּלֶפוֹן.', tr: 'ha-rof’a medaberet ba-telefon', lt: 'Gydytoja kalba telefonu.', extra: ['מְדַבֵּר'] },
        { he: 'הַמְּנַהֵל לֹא יוֹדֵעַ אֵיפֹה הַמִּשְׂרָד.', tr: 'ha-menahel lo jodea eifo ha-misrad', lt: 'Vadovas nežino, kur biuras.', extra: ['יוֹדַעַת'] },
        { he: 'הֵן עוֹבְדוֹת כְּמוֹכְרוֹת בַּקַּנְיוֹן.', tr: 'hen ovdot ke-mochrot ba-kanjon', lt: 'Jos dirba pardavėjomis prekybos centre.', alt: ['הֵן עוֹבְדוֹת בַּקַּנְיוֹן כְּמוֹכְרוֹת'], extra: ['עוֹבְדִים'] },
        { he: 'הַשּׁוֹמֵר קוֹרֵא סֵפֶר מְעַנְיֵין.', tr: 'ha-šomer kore sefer meanjen', lt: 'Apsaugininkas skaito įdomią knygą.', extra: ['כּוֹתֵב'] },
      ]),
    },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
