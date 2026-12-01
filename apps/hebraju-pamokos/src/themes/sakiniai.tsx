import { Example, Examples, H, WordList } from '../components/Hebrew';
import { fill, type Theme, type Word } from './types';

export const SENTENCE_WORDS: Word[] = [
  { id: 'tajar', he: 'תַּיָּר', tr: 'tajar', lt: 'turistas' },
  { id: 'tajeret', he: 'תַּיֶּרֶת', tr: 'tajeret', lt: 'turistė' },
  { id: 'ole', he: 'עוֹלֶה חָדָשׁ', tr: 'ole chadaš', lt: 'naujas imigrantas', note: 'Žydas, neseniai atvykęs gyventi į Izraelį.' },
  { id: 'ola', he: 'עוֹלָה חֲדָשָׁה', tr: 'ola chadaša', lt: 'nauja imigrantė' },
  { id: 'lomed', he: 'לוֹמֵד', tr: 'lomed', lt: 'mokosi (vyras)' },
  { id: 'lomedet', he: 'לוֹמֶדֶת', tr: 'lomedet', lt: 'mokosi (moteris)' },
  { id: 'ulpan', he: 'אוּלְפָּן', tr: 'ulpan', lt: 'ulpanas', note: 'Intensyvūs hebrajų kalbos kursai.' },
  { id: 'ivrit', he: 'עִבְרִית', tr: 'ivrit', lt: 'hebrajų kalba' },
  { id: 'ken', he: 'כֵּן', tr: 'ken', lt: 'taip' },
  { id: 'lo', he: 'לֹא', tr: 'lo', lt: 'ne' },
];

function Theory() {
  return (
    <>
      <p>Pirmieji žodžiai, kuriais galima papasakoti apie save: kas esate ir ką veikiate.</p>
      <WordList words={SENTENCE_WORDS} />
      <h3>Vyriškoji ir moteriškoji giminė</h3>
      <p>
        Hebrajų kalboje giminę turi ne tik daiktavardžiai ir būdvardžiai, bet ir veiksmažodžiai: vyras sako{' '}
        <H>אֲנִי לוֹמֵד</H>, moteris – <H>אֲנִי לוֹמֶדֶת</H>. Moteriškoji forma dažniausiai gaunama pridėjus galūnę{' '}
        <H say={false}>◌ָה</H> (<i>-a</i>) arba <H say={false}>◌ֶת</H> (<i>-et</i>).
      </p>
      <table className="gender">
        <thead>
          <tr>
            <th>Vyriškoji</th>
            <th>Moteriškoji</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['תַּיָּר', 'tajar', 'תַּיֶּרֶת', 'tajeret'],
            ['עוֹלֶה חָדָשׁ', 'ole chadaš', 'עוֹלָה חֲדָשָׁה', 'ola chadaša'],
            ['לוֹמֵד', 'lomed', 'לוֹמֶדֶת', 'lomedet'],
          ].map(([m, mt, f, ft]) => (
            <tr key={m}>
              <td>
                <H>{m}</H> <i>{mt}</i>
              </td>
              <td>
                <H>{f}</H> <i>{ft}</i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Būdvardis eina po daiktavardžio ir derinamas su juo: <H>עוֹלֶה חָדָשׁ</H> – pažodžiui „imigrantas naujas“.
      </p>
      <h3>Sakiniai</h3>
      <p>Prisiminkite: esamajame laike žodis „būti“ praleidžiamas.</p>
      <Examples>
        <Example he="אֲנִי תַּיָּר." tr="ani tajar" lt="Aš turistas." />
        <Example he="הִיא עוֹלָה חֲדָשָׁה." tr="hi ola chadaša" lt="Ji nauja imigrantė." />
        <Example he="הוּא לוֹמֵד עִבְרִית." tr="hu lomed ivrit" lt="Jis mokosi hebrajų kalbos." />
        <Example he="אֲנִי לוֹמֶדֶת בָּאוּלְפָּן." tr="ani lomedet ba-ulpan" lt="Aš (moteris) mokausi ulpane." />
        <Example he="אַתָּה תַּיָּר? לֹא, אֲנִי עוֹלֶה חָדָשׁ." tr="ata tajar? lo, ani ole chadaš" lt="Ar tu turistas? Ne, aš naujas imigrantas." />
      </Examples>
    </>
  );
}

const TAJAR = ['תַּיָּר', 'תַּיֶּרֶת'];
const LOMED = ['לוֹמֵד', 'לוֹמֶדֶת'];
const OLE = ['עוֹלֶה', 'עוֹלָה'];
const CHADASH = ['חָדָשׁ', 'חֲדָשָׁה'];
const KEN = ['כֵּן', 'לֹא'];

export const sakiniai: Theme = {
  id: 'sakiniai',
  title: 'Pirmieji sakiniai',
  he: 'מִי אַתָּה? מִי אַתְּ?',
  summary: 'Turistas ar naujas imigrantas, mokosi ulpane. Vyriškoji ir moteriškoji giminė.',
  Theory,
  words: SENTENCE_WORDS,
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    {
      id: 'gimine',
      kind: 'fill',
      label: 'Vyras ar moteris?',
      intro: 'Parinkite žodį tinkama gimine.',
      items: fill('gimine', [
        { text: 'הוּא ___.', options: TAJAR, answer: 'תַּיָּר', lt: 'Jis turistas.' },
        { text: 'הִיא ___.', options: TAJAR, answer: 'תַּיֶּרֶת', lt: 'Ji turistė.' },
        { text: 'דָּנִי ___ בָּאוּלְפָּן.', options: LOMED, answer: 'לוֹמֵד', lt: 'Dani mokosi ulpane.' },
        { text: 'שָׂרָה ___ עִבְרִית.', options: LOMED, answer: 'לוֹמֶדֶת', lt: 'Sara mokosi hebrajų kalbos.' },
        { text: 'הִיא עוֹלָה ___.', options: CHADASH, answer: 'חֲדָשָׁה', lt: 'Ji nauja imigrantė.' },
        { text: 'הוּא ___ חָדָשׁ.', options: OLE, answer: 'עוֹלֶה', lt: 'Jis naujas imigrantas.' },
        { text: 'אַתְּ ___?', options: TAJAR, answer: 'תַּיֶּרֶת', lt: 'Ar tu turistė?' },
        { text: 'אַתָּה ___ עִבְרִית?', options: LOMED, answer: 'לוֹמֵד', lt: 'Ar tu mokaisi hebrajų kalbos?' },
        { text: 'חַנָּה ___ בָּאוּלְפָּן.', options: LOMED, answer: 'לוֹמֶדֶת', lt: 'Chana mokosi ulpane.' },
        { text: 'יוֹסֵף ___ חָדָשׁ מֵרוּסְיָה.', options: OLE, answer: 'עוֹלֶה', lt: 'Josefas – naujas imigrantas iš Rusijos.' },
        { text: 'רָחֵל ___ מִצָּרְפַת.', options: TAJAR, answer: 'תַּיֶּרֶת', lt: 'Rachelė – turistė iš Prancūzijos.' },
        { text: 'אֲנִי עוֹלֶה ___.', options: CHADASH, answer: 'חָדָשׁ', lt: 'Aš naujas imigrantas.' },
      ]),
    },
    {
      id: 'taip-ne',
      kind: 'fill',
      label: 'Taip ar ne?',
      intro: 'Perskaitykite klausimą ir atsakymą: kuris žodis tinka – taip ar ne?',
      items: fill('taip-ne', [
        { prompt: 'אַתָּה תַּיָּר?', text: '___, אֲנִי עוֹלֶה חָדָשׁ.', options: KEN, answer: 'לֹא', lt: '– Ar tu turistas? – Ne, aš naujas imigrantas.' },
        { prompt: 'הִיא לוֹמֶדֶת עִבְרִית?', text: '___, הִיא לוֹמֶדֶת עִבְרִית.', options: KEN, answer: 'כֵּן', lt: '– Ar ji mokosi hebrajų kalbos? – Taip, ji mokosi hebrajų kalbos.' },
        { prompt: 'אַתְּ תַּיֶּרֶת?', text: '___, אֲנִי תַּיֶּרֶת.', options: KEN, answer: 'כֵּן', lt: '– Ar tu turistė? – Taip, aš turistė.' },
        { prompt: 'הוּא לוֹמֵד פִיזִיקָה?', text: '___, הוּא לוֹמֵד עִבְרִית.', options: KEN, answer: 'לֹא', lt: '– Ar jis studijuoja fiziką? – Ne, jis mokosi hebrajų kalbos.' },
        { prompt: 'אַתָּה לוֹמֵד בָּאוּלְפָּן?', text: '___, אֲנִי לוֹמֵד בָּאוּלְפָּן.', options: KEN, answer: 'כֵּן', lt: '– Ar tu mokaisi ulpane? – Taip, aš mokausi ulpane.' },
        { prompt: 'הִיא עוֹלָה חֲדָשָׁה?', text: '___, הִיא תַּיֶּרֶת.', options: KEN, answer: 'לֹא', lt: '– Ar ji nauja imigrantė? – Ne, ji turistė.' },
      ]),
    },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
