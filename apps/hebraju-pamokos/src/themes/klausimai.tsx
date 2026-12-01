import { Example, Examples, H, WordList } from '../components/Hebrew';
import { fill, type Theme, type Word } from './types';

export const QUESTION_WORDS: Word[] = [
  { id: 'mi', he: 'מִי?', tr: 'mi', lt: 'kas? (apie žmogų)', note: 'Klausiama apie gyvą būtybę: kas jis?' },
  { id: 'ma', he: 'מָה?', tr: 'ma', lt: 'kas? ką? (apie daiktą)', note: 'Klausiama apie daiktą ar veiksmą: ko jis mokosi?' },
  { id: 'eifo', he: 'אֵיפֹה?', tr: 'eifo', lt: 'kur?' },
  { id: 'meajin', he: 'מֵאַיִן?', tr: 'meajin', lt: 'iš kur?', note: 'Šnekamojoje kalboje dažnai מֵאֵיפֹה (me-eifo).' },
];

const OPTIONS = QUESTION_WORDS.map((w) => w.he.replace('?', ''));

function Theory() {
  return (
    <>
      <p>Keturi pirmieji klausiamieji žodžiai. Klausiamasis žodis eina sakinio pradžioje, kaip ir lietuviškai.</p>
      <WordList words={QUESTION_WORDS} />
      <h3>
        <H say={false}>מִי</H> ar <H say={false}>מָה</H>?
      </h3>
      <p>
        Abu verčiami „kas?“, bet <H>מִי</H> klausiama apie žmogų (gyvą), o <H>מָה</H> – apie daiktą ar veiksmą
        (negyvą).
      </p>
      <Examples>
        <Example he="מִי הוּא? הוּא דָּנִיֵּאל." tr="mi hu? hu Daniel" lt="Kas jis? Jis Danielius." />
        <Example he="מָה הוּא לוֹמֵד? עִבְרִית." tr="ma hu lomed? ivrit" lt="Ko jis mokosi? Hebrajų kalbos." />
        <Example he="אֵיפֹה הוּא לוֹמֵד? בָּאוּלְפָּן." tr="eifo hu lomed? ba-ulpan" lt="Kur jis mokosi? Ulpane." />
        <Example he="מֵאַיִן הִיא? מֵרוּסְיָה." tr="meajin hi? me-Rusija" lt="Iš kur ji? Iš Rusijos." />
      </Examples>
      <h3>Klausimai be klausiamojo žodžio</h3>
      <p>
        Klausimas „taip / ne“ skiriasi nuo teiginio tik intonacija: <H>אַתָּה תַּיָּר.</H> – „Tu turistas.“,{' '}
        <H>אַתָּה תַּיָּר?</H> – „Ar tu turistas?“ Atsakoma <H>כֵּן</H> (<i>ken</i>, taip) arba <H>לֹא</H> (
        <i>lo</i>, ne).
      </p>
    </>
  );
}

export const klausimai: Theme = {
  id: 'klausimai',
  title: 'Klausiamieji žodžiai',
  he: 'מִלּוֹת שְׁאֵלָה',
  summary: 'Kas? Ką? Kur? Iš kur? Ir kada klausti מִי, o kada מָה.',
  Theory,
  words: QUESTION_WORDS,
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    { id: 'rasysena', kind: 'match', label: 'Spausdintinis ↔ rašytinis', mode: 'styles' },
    {
      id: 'klausk',
      kind: 'fill',
      label: 'Užduok klausimą',
      intro: 'Pagal atsakymą parinkite klausiamąjį žodį.',
      items: fill('klausk', [
        { prompt: '___ הוּא?', text: 'הוּא דָּנִיֵּאל.', options: OPTIONS, answer: 'מִי', lt: '– Kas jis? – Jis Danielius.' },
        { prompt: '___ הוּא?', text: 'הוּא מֵאַנְגְלִיָּה.', options: OPTIONS, answer: 'מֵאַיִן', lt: '– Iš kur jis? – Jis iš Anglijos.' },
        { prompt: '___ הוּא לוֹמֵד?', text: 'בָּאוּלְפָּן.', options: OPTIONS, answer: 'אֵיפֹה', lt: '– Kur jis mokosi? – Ulpane.' },
        { prompt: '___ הוּא לוֹמֵד?', text: 'עִבְרִית.', options: OPTIONS, answer: 'מָה', lt: '– Ko jis mokosi? – Hebrajų kalbos.' },
        { prompt: '___ אַתְּ?', text: 'אֲנִי שָׂרָה.', options: OPTIONS, answer: 'מִי', lt: '– Kas tu? – Aš Sara.' },
        { prompt: '___ אַתָּה?', text: 'מֵרוּסְיָה.', options: OPTIONS, answer: 'מֵאַיִן', lt: '– Iš kur tu? – Iš Rusijos.' },
        { prompt: '___ יְרוּשָׁלַיִם?', text: 'בְּיִשְׂרָאֵל.', options: OPTIONS, answer: 'אֵיפֹה', lt: '– Kur yra Jeruzalė? – Izraelyje.' },
        { prompt: '___ הִיא לוֹמֶדֶת?', text: 'פִיזִיקָה.', options: OPTIONS, answer: 'מָה', lt: '– Ką ji studijuoja? – Fiziką.' },
        { prompt: '___ חַנָּה?', text: 'הִיא מֵחֵיפָה.', options: OPTIONS, answer: 'מֵאַיִן', lt: '– Iš kur Chana? – Ji iš Haifos.' },
        { prompt: '___ פָּרִיז?', text: 'בְּצָרְפַת.', options: OPTIONS, answer: 'אֵיפֹה', lt: '– Kur yra Paryžius? – Prancūzijoje.' },
        { prompt: '___ הִיא?', text: 'הִיא רָחֵל.', options: OPTIONS, answer: 'מִי', lt: '– Kas ji? – Ji Rachelė.' },
      ]),
    },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
