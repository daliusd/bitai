import { Example, Examples, H, WordList } from '../components/Hebrew';
import { fill, type Theme, type Word } from './types';

export const PRONOUNS: Word[] = [
  { id: 'ani', he: 'אֲנִי', tr: 'ani', lt: 'aš', note: 'Vienodai sako ir vyras, ir moteris.' },
  { id: 'ata', he: 'אַתָּה', tr: 'ata', lt: 'tu (vyrui)' },
  { id: 'at', he: 'אַתְּ', tr: 'at', lt: 'tu (moteriai)' },
  { id: 'hu', he: 'הוּא', tr: 'hu', lt: 'jis' },
  { id: 'hi', he: 'הִיא', tr: 'hi', lt: 'ji' },
];

const OPTIONS = PRONOUNS.map((p) => p.he);

function Theory() {
  return (
    <>
      <p>
        Vienaskaitoje hebrajai turi penkis asmeninius įvardžius. „Aš“ yra vienas visiems, o „tu“ yra du: su vyru
        sakoma <H>אַתָּה</H> (<i>ata</i>), su moterimi – <H>אַתְּ</H> (<i>at</i>).
      </p>
      <WordList words={PRONOUNS} />
      <h3>Nėra žodžio „būti“</h3>
      <p>
        Esamajame laike veiksmažodis „būti“ praleidžiamas: tiesiog sakoma „aš Dani“, „jis turistas“.
      </p>
      <Examples>
        <Example he="אֲנִי דָּנִי." tr="ani Dani" lt="Aš (esu) Dani." />
        <Example he="הוּא דָּנִיֵּאל." tr="hu Daniel" lt="Jis (yra) Danielius." />
        <Example he="הִיא חַנָּה." tr="hi Chana" lt="Ji – Chana." />
        <Example he="אַתָּה תַּיָּר?" tr="ata tajar?" lt="Ar tu turistas?" />
        <Example he="אַתְּ תַּיֶּרֶת?" tr="at tajeret?" lt="Ar tu turistė?" />
      </Examples>
      <h3>Į ką atkreipti dėmesį skaitant</h3>
      <ul>
        <li>
          Be nikudo <H say={false}>אתה</H> ir <H say={false}>את</H> skiriasi tik galine <H say={false}>ה</H>, kuri
          netariama.
        </li>
        <li>
          <H say={false}>הוא</H> ir <H say={false}>היא</H> skiriasi viena raide: <H say={false}>ו</H> (u) ar{' '}
          <H say={false}>י</H> (i). Galinė <H say={false}>א</H> netariama.
        </li>
        <li>Klausimas be klausiamojo žodžio sudaromas tik intonacija – žodelio „ar“ nėra.</li>
      </ul>
    </>
  );
}

export const ivardziai: Theme = {
  id: 'ivardziai',
  title: 'Asmeniniai įvardžiai',
  he: 'כִּנּוּיֵי הַגּוּף – יָחִיד',
  summary: 'Aš, tu (vyrui ir moteriai), jis, ji. Ir kodėl hebrajų kalboje nėra žodžio „būti“.',
  Theory,
  words: PRONOUNS,
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    { id: 'rasysena', kind: 'match', label: 'Spausdintinis ↔ rašytinis', mode: 'styles' },
    {
      id: 'dialogai',
      kind: 'fill',
      label: 'Dialogai',
      intro: 'Įrašykite tinkamą įvardį (pagal vadovėlio 27 psl.).',
      items: fill('dialogai', [
        { prompt: 'מִי הוּא?', text: '___ דָּנִיֵּאל.', options: OPTIONS, answer: 'הוּא', lt: '– Kas jis? – Jis Danielius.' },
        { prompt: 'מֵאַיִן הוּא?', text: '___ מֵאַנְגְלִיָּה.', options: OPTIONS, answer: 'הוּא', lt: '– Iš kur jis? – Jis iš Anglijos.' },
        { prompt: 'הִיא חַנָּה?', text: 'כֵּן, ___ חַנָּה.', options: OPTIONS, answer: 'הִיא', lt: '– Ar ji Chana? – Taip, ji Chana.' },
        { prompt: 'אַתָּה תַּיָּר?', text: 'כֵּן, ___ תַּיָּר.', options: OPTIONS, answer: 'אֲנִי', lt: '– Ar tu turistas? – Taip, aš turistas.' },
        { prompt: 'אַתְּ מֵרוּסְיָה?', text: 'לֹא, ___ מֵאוּקְרָאִינָה.', options: OPTIONS, answer: 'אֲנִי', lt: '– Ar tu iš Rusijos? – Ne, aš iš Ukrainos.' },
        { prompt: 'הִיא תַּיֶּרֶת?', text: 'לֹא, ___ עוֹלָה חֲדָשָׁה.', options: OPTIONS, answer: 'הִיא', lt: '– Ar ji turistė? – Ne, ji nauja imigrantė.' },
        { prompt: '___ עוֹלֶה חָדָשׁ?', text: 'כֵּן, אֲנִי עוֹלֶה חָדָשׁ.', options: OPTIONS, answer: 'אַתָּה', lt: '– Ar tu naujas imigrantas? – Taip, aš naujas imigrantas.' },
        { prompt: 'מִי אַתְּ?', text: '___ רָחֵל.', options: OPTIONS, answer: 'אֲנִי', lt: '– Kas tu? – Aš Rachelė.' },
        { prompt: 'מֵאַיִן הִיא?', text: '___ מֵאַרְגֶנְטִינָה.', options: OPTIONS, answer: 'הִיא', lt: '– Iš kur ji? – Ji iš Argentinos.' },
        { prompt: 'אֵיפֹה הוּא לוֹמֵד?', text: '___ לוֹמֵד בָּאוּלְפָּן.', options: OPTIONS, answer: 'הוּא', lt: '– Kur jis mokosi? – Jis mokosi ulpane.' },
        { prompt: 'מִי ___?', text: 'אֲנִי דָּנִי.', options: OPTIONS, answer: 'אַתָּה', lt: '– Kas tu? – Aš Dani.' },
        { prompt: 'מִי ___?', text: 'אֲנִי שָׂרָה.', options: OPTIONS, answer: 'אַתְּ', lt: '– Kas tu? – Aš Sara.' },
        { prompt: 'מָה הוּא לוֹמֵד?', text: '___ לוֹמֵד עִבְרִית.', options: OPTIONS, answer: 'הוּא', lt: '– Ko jis mokosi? – Jis mokosi hebrajų kalbos.' },
        { prompt: 'הִיא לוֹמֶדֶת בָּאוּלְפָּן?', text: 'כֵּן, ___ לוֹמֶדֶת בָּאוּלְפָּן.', options: OPTIONS, answer: 'הִיא', lt: '– Ar ji mokosi ulpane? – Taip, ji mokosi ulpane.' },
        { prompt: 'אַתָּה לוֹמֵד בָּאוּלְפָּן?', text: 'כֵּן, ___ לוֹמֵד בָּאוּלְפָּן.', options: OPTIONS, answer: 'אֲנִי', lt: '– Ar tu mokaisi ulpane? – Taip, aš mokausi ulpane.' },
        { prompt: 'הִיא תַּיֶּרֶת?', text: 'כֵּן, ___ תַּיֶּרֶת מִצָּרְפַת.', options: OPTIONS, answer: 'הִיא', lt: '– Ar ji turistė? – Taip, ji turistė iš Prancūzijos.' },
        { prompt: '___ עוֹלָה חֲדָשָׁה?', text: 'כֵּן, אֲנִי עוֹלָה חֲדָשָׁה.', options: OPTIONS, answer: 'אַתְּ', lt: '– Ar tu nauja imigrantė? – Taip, aš nauja imigrantė.' },
        { prompt: '___ לוֹמֵד פִיזִיקָה?', text: 'לֹא, אֲנִי לוֹמֵד עִבְרִית.', options: OPTIONS, answer: 'אַתָּה', lt: '– Ar tu studijuoji fiziką? – Ne, aš mokausi hebrajų kalbos.' },
      ]),
    },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
