import { Example, Examples, H, WordList } from '../components/Hebrew';
import { build, fill, type Theme, type Word } from './types';

const FAMILY: Word[] = [
  { id: 'mishpacha', he: 'מִשְׁפָּחָה', tr: 'mišpacha', lt: 'šeima' },
  { id: 'aba', he: 'אַבָּא', tr: 'aba', lt: 'tėtis' },
  { id: 'ima', he: 'אִימָּא', tr: 'ima', lt: 'mama' },
  { id: 'horim', he: 'הוֹרִים', tr: 'horim', lt: 'tėvai' },
  { id: 'ben', he: 'בֵּן', tr: 'ben', lt: 'sūnus', note: 'Daugiskaita: בָּנִים (banim).' },
  { id: 'bat', he: 'בַּת', tr: 'bat', lt: 'dukra', note: 'Daugiskaita: בָּנוֹת (banot).' },
  { id: 'ach', he: 'אָח', tr: 'ach', lt: 'brolis' },
  { id: 'achot', he: 'אָחוֹת', tr: 'achot', lt: 'sesuo; slaugytoja', note: 'Slaugytoja ligoninėje irgi „sesuo“ – kaip lietuviškai „medicinos sesuo“.' },
  { id: 'baal', he: 'בַּעַל', tr: 'baal', lt: 'vyras (sutuoktinis)' },
  { id: 'isha', he: 'אִישָּׁה', tr: 'iša', lt: 'moteris; žmona' },
  { id: 'saba', he: 'סַבָּא', tr: 'saba', lt: 'senelis' },
  { id: 'savta', he: 'סָבְתָא', tr: 'savta', lt: 'močiutė' },
  { id: 'neched', he: 'נֶכֶד', tr: 'neched', lt: 'anūkas' },
  { id: 'nechda', he: 'נֶכְדָּה', tr: 'nechda', lt: 'anūkė' },
  { id: 'dod', he: 'דּוֹד', tr: 'dod', lt: 'dėdė' },
  { id: 'doda', he: 'דּוֹדָה', tr: 'doda', lt: 'teta' },
];

const ABOUT: Word[] = [
  { id: 'nasui', he: 'נָשׂוּי', tr: 'nasui', lt: 'vedęs' },
  { id: 'nesua', he: 'נְשׂוּאָה', tr: 'nesua', lt: 'ištekėjusi' },
  { id: 'cair', he: 'צָעִיר', tr: 'cair', lt: 'jaunas' },
  { id: 'ceira', he: 'צְעִירָה', tr: 'ceira', lt: 'jauna' },
  { id: 'zaken', he: 'זָקֵן', tr: 'zaken', lt: 'senas (žmogus)' },
  { id: 'zkena', he: 'זְקֵנָה', tr: 'zkena', lt: 'sena (moteris)' },
  { id: 'vatik', he: 'וָתִיק', tr: 'vatik', lt: 'ilgametis, patyręs', note: 'וָתִיק – kas jau seniai čia: ilgametis mokytojas, seniai atvykęs imigrantas.' },
];

const OLD = ['זָקֵן', 'יָשָׁן', 'צָעִיר', 'וָתִיק'];
const OLD_F = ['זְקֵנָה', 'יְשָׁנָה', 'צְעִירָה', 'וָתִיקָה'];
const he = (...ids: string[]) => ids.map((id) => FAMILY.find((w) => w.id === id)!.he);

function Theory() {
  return (
    <>
      <p>Šeimos žodžiai – vieni seniausių kalboje, todėl trumpi ir kiek išdykę daugiskaitoje.</p>
      <WordList words={FAMILY} />
      <h3>Mano šeima</h3>
      <p>
        Kasdienėje kalboje prie giminystės žodžių artikelis dažnai praleidžiamas: <H>אָח שֶׁלִּי</H> – mano brolis,{' '}
        <H>אִימָּא שֶׁלָּהּ</H> – jos mama. Su artikeliu irgi teisinga: <H>הָאָח שֶׁלִּי</H>.
      </p>
      <h3>Daugiskaitos staigmenos</h3>
      <Examples>
        <Example he="אָח – אַחִים" tr="ach – achim" lt="brolis – broliai" />
        <Example he="אָחוֹת – אֲחָיוֹת" tr="achot – achajot" lt="sesuo – seserys" />
        <Example he="אִישׁ – אֲנָשִׁים" tr="iš – anašim" lt="vyras, žmogus – žmonės" />
        <Example he="אִישָּׁה – נָשִׁים" tr="iša – našim" lt="moteris – moterys (nors ir -im!)" />
      </Examples>
      <h3>Keturi „seni“ ir „jauni“</h3>
      <WordList words={ABOUT} />
      <p className="aside">
        <H>סַבָּא זָקֵן</H> – senas senelis, <H>סֵפֶר יָשָׁן</H> – sena knyga, <H>מוֹרֶה וָתִיק</H> – ilgametis mokytojas.
        Ilgametis mokytojas gali būti dar visai jaunas!
      </p>
    </>
  );
}

export const seima: Theme = {
  id: 'seima',
  title: 'Mano šeima',
  he: 'הַמִּשְׁפָּחָה שֶׁלִּי',
  summary: 'Mama, tėtis, senelis ir teta. Keliaukite po šeimos medį. Kuo skiriasi senas senelis ir sena knyga.',
  Theory,
  words: [...FAMILY, ...ABOUT],
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'medis', kind: 'family', label: 'Šeimos medis' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    {
      id: 'misles',
      kind: 'fill',
      label: 'Šeimos mįslės',
      intro: 'Kas tai šeimoje?',
      items: fill('seima-misles', [
        { text: 'אַבָּא שֶׁל אַבָּא שֶׁלִּי הוּא ___ שֶׁלִּי.', options: he('saba', 'dod', 'ach', 'neched'), answer: 'סַבָּא', lt: 'Mano tėčio tėtis yra mano senelis.' },
        { text: 'הָאָחוֹת שֶׁל אִימָּא שֶׁלִּי הִיא ___ שֶׁלִּי.', options: he('savta', 'doda', 'achot', 'bat'), answer: 'דּוֹדָה', lt: 'Mano mamos sesuo yra mano teta.' },
        { text: 'הַבֵּן שֶׁל הַהוֹרִים שֶׁלִּי הוּא ___ שֶׁלִּי.', options: he('ben', 'ach', 'dod', 'aba'), answer: 'אָח', lt: 'Mano tėvų sūnus yra mano brolis.' },
        { text: 'הַבַּת שֶׁל הַבֵּן שֶׁלִּי הִיא ___ שֶׁלִּי.', options: he('nechda', 'achot', 'doda', 'bat'), answer: 'נֶכְדָּה', lt: 'Mano sūnaus dukra yra mano anūkė.' },
        { text: 'אִימָּא שֶׁל אִימָּא שֶׁלִּי הִיא ___ שֶׁלִּי.', options: he('doda', 'savta', 'isha', 'nechda'), answer: 'סָבְתָא', lt: 'Mano mamos mama yra mano močiutė.' },
        { text: 'אַבָּא וְאִימָּא הֵם הַ___ שֶׁלִּי.', options: he('horim', 'mishpacha', 'ben'), answer: 'הוֹרִים', lt: 'Tėtis ir mama yra mano tėvai.' },
      ]),
    },
    {
      id: 'senas',
      kind: 'fill',
      label: 'Senas ar sena knyga?',
      intro: 'Žmogus, daiktas ar patirtis – kuris „senas“ tinka?',
      items: fill('seima-senas', [
        { text: 'סַבָּא בֶּן תִּשְׁעִים. הוּא אִישׁ ___.', options: OLD, answer: 'זָקֵן', lt: 'Seneliui devyniasdešimt. Jis senas žmogus.' },
        { text: 'הַמַּחְשֵׁב שֶׁלִּי לֹא חָדָשׁ. הוּא ___.', options: OLD, answer: 'יָשָׁן', lt: 'Mano kompiuteris nenaujas. Jis senas.' },
        { text: 'תּוֹם בֶּן עֶשְׂרִים. הוּא ___.', options: OLD, answer: 'צָעִיר', lt: 'Tomui dvidešimt. Jis jaunas.' },
        { text: 'רוּת כְּבָר שְׁלוֹשִׁים שָׁנָה מוֹרָה. הִיא מוֹרָה ___.', options: OLD_F, answer: 'וָתִיקָה', lt: 'Rut jau trisdešimt metų mokytoja. Ji ilgametė mokytoja.' },
        { text: 'הַמְּכוֹנִית שֶׁל דָּן ___, אֲבָל הִיא נוֹסַעַת!', options: OLD_F, answer: 'יְשָׁנָה', lt: 'Dano automobilis senas, bet važiuoja!' },
        { text: 'סָבְתָא בַּת תִּשְׁעִים וְחוֹשֶׁבֶת שֶׁהִיא ___!', options: OLD_F, answer: 'צְעִירָה', lt: 'Močiutei devyniasdešimt, ir ji mano, kad yra jauna!' },
      ]),
    },
    {
      id: 'sakiniai',
      kind: 'build',
      label: 'Sudėliok sakinį',
      items: build('seima-sakiniai', [
        { he: 'הָאָחוֹת שֶׁלִּי נְשׂוּאָה לְרוֹפֵא.', tr: 'ha-achot šeli nesua le-rofe', lt: 'Mano sesuo ištekėjusi už gydytojo.', extra: ['נָשׂוּי'] },
        { he: 'סָבְתָא שֶׁלּוֹ מְדַבֶּרֶת חָמֵשׁ שָׂפוֹת.', tr: 'savta šelo medaberet chameš safot', lt: 'Jo močiutė kalba penkiomis kalbomis.', extra: ['סַבָּא'] },
        { he: 'הַמִּשְׁפָּחָה שֶׁלָּנוּ קְטַנָּה וְנֶחְמָדָה.', tr: 'ha-mišpacha šelanu ktana ve-nechmada', lt: 'Mūsų šeima maža ir maloni.', extra: ['קָטָן'] },
        { he: 'הַדּוֹד שֶׁל נוֹעָה גָּר בְּחֵיפָה.', tr: 'ha-dod šel Noa gar be-Cheifa', lt: 'Noos dėdė gyvena Haifoje.', extra: ['גָּרָה'] },
        { he: 'יֵשׁ לִי שְׁתֵּי אֲחָיוֹת וְחָתוּל.', tr: 'ješ li štei achajot ve-chatul', lt: 'Turiu dvi seseris ir katiną.', extra: ['אָחוֹת'] },
      ]),
    },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
