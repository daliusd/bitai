import { Example, Examples, H, WordList } from '../components/Hebrew';
import { build, fill, type Theme, type Word } from './types';

const PRONOUNS: Word[] = [
  { id: 'anachnu', he: 'אֲנַחְנוּ', tr: 'anachnu', lt: 'mes', note: 'Tas pats žodis vyrams ir moterims.' },
  { id: 'atem', he: 'אַתֶּם', tr: 'atem', lt: 'jūs (vyrai arba mišri grupė)' },
  { id: 'aten', he: 'אַתֶּן', tr: 'aten', lt: 'jūs (tik moterys)' },
  { id: 'hem', he: 'הֵם', tr: 'hem', lt: 'jie (vyrai arba mišri grupė)' },
  { id: 'hen', he: 'הֵן', tr: 'hen', lt: 'jos' },
];

const PEOPLE: Word[] = [
  { id: 'jeled', he: 'יֶלֶד', tr: 'jeled', lt: 'berniukas, vaikas' },
  { id: 'jalda', he: 'יַלְדָּה', tr: 'jalda', lt: 'mergaitė' },
  { id: 'jeladim', he: 'יְלָדִים', tr: 'jeladim', lt: 'vaikai, berniukai' },
  { id: 'jeladot', he: 'יְלָדוֹת', tr: 'jeladot', lt: 'mergaitės' },
  { id: 'chaver', he: 'חָבֵר', tr: 'chaver', lt: 'draugas' },
  { id: 'chavera', he: 'חֲבֵרָה', tr: 'chavera', lt: 'draugė' },
  { id: 'chaverim', he: 'חֲבֵרִים', tr: 'chaverim', lt: 'draugai' },
  { id: 'chaverot', he: 'חֲבֵרוֹת', tr: 'chaverot', lt: 'draugės' },
  { id: 'nechmad', he: 'נֶחְמָד', tr: 'nechmad', lt: 'mielas, malonus' },
  { id: 'nechmada', he: 'נֶחְמָדָה', tr: 'nechmada', lt: 'miela, maloni' },
];

const PLACES: Word[] = [
  { id: 'jam', he: 'יָם', tr: 'jam', lt: 'jūra' },
  { id: 'chof-hajam', he: 'חוֹף הַיָּם', tr: 'chof ha-jam', lt: 'pajūris, paplūdimys' },
  { id: 'al-jad', he: 'עַל־יַד', tr: 'al-jad', lt: 'prie, šalia', note: 'Pažodžiui „ant rankos“ – po ranka: עַל־יַד הַיָּם – prie jūros.' },
  { id: 'misada', he: 'מִסְעָדָה', tr: 'misada', lt: 'restoranas' },
  { id: 'sifrija', he: 'סִפְרִיָּה', tr: 'sifrija', lt: 'biblioteka', note: 'Iš סֵפֶר (sefer) – knyga.' },
  { id: 'universita', he: 'אוּנִיבֶרְסִיטָה', tr: 'universita', lt: 'universitetas' },
  { id: 'beit-sefer', he: 'בֵּית סֵפֶר', tr: 'beit sefer', lt: 'mokykla', note: 'Pažodžiui „knygos namai“.' },
];

const VERBS: [string, [string, string][]][] = [
  ['gyventi', [['גָּר', 'gar'], ['גָּרָה', 'gara'], ['גָּרִים', 'garim'], ['גָּרוֹת', 'garot']]],
  ['mokytis', [['לוֹמֵד', 'lomed'], ['לוֹמֶדֶת', 'lomedet'], ['לוֹמְדִים', 'lomdim'], ['לוֹמְדוֹת', 'lomdot']]],
  ['dirbti', [['עוֹבֵד', 'oved'], ['עוֹבֶדֶת', 'ovedet'], ['עוֹבְדִים', 'ovdim'], ['עוֹבְדוֹת', 'ovdot']]],
  ['keliauti', [['מְטַיֵּיל', 'metajel'], ['מְטַיֶּילֶת', 'metajelet'], ['מְטַיְּילִים', 'metajlim'], ['מְטַיְּילוֹת', 'metajlot']]],
];

const PRON = ['אֲנַחְנוּ', 'אַתֶּם', 'אַתֶּן', 'הֵם', 'הֵן'];
const GAR = VERBS[0][1].map(([he]) => he);
const LOMED = VERBS[1][1].map(([he]) => he);
const OVED = VERBS[2][1].map(([he]) => he);
const METAJEL = VERBS[3][1].map(([he]) => he);

function Theory() {
  return (
    <>
      <p>Iki šiol kalbėjome apie vieną žmogų. Dabar – apie visą kompaniją.</p>
      <h3>Mes, jūs, jie</h3>
      <WordList words={PRONOUNS} />
      <p className="aside">
        Jei grupėje yra bent vienas vyras, vartojama vyriškoji forma: dešimt moterų ir vienas vyras – <H>הֵם</H>.
      </p>
      <h3>
        Galūnės <H say={false}>־ִים</H> ir <H say={false}>־וֹת</H>
      </h3>
      <p>
        Vyriškosios giminės daugiskaita dažniausiai baigiasi <i>-im</i>, moteriškosios – <i>-ot</i>. Tą pačią galūnę gauna
        ir daiktavardis, ir būdvardis, ir veiksmažodis, todėl sakiniai net rimuojasi.
      </p>
      <Examples>
        <Example he="יֶלֶד טוֹב – יְלָדִים טוֹבִים" tr="jeled tov – jeladim tovim" lt="geras vaikas – geri vaikai" />
        <Example he="חֲבֵרָה טוֹבָה – חֲבֵרוֹת טוֹבוֹת" tr="chavera tova – chaverot tovot" lt="gera draugė – geros draugės" />
        <Example he="עוֹלֶה חָדָשׁ – עוֹלִים חֲדָשִׁים" tr="ole chadaš – olim chadašim" lt="naujas imigrantas – nauji imigrantai" />
      </Examples>
      <h3>Veiksmažodžiai: keturios formos</h3>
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
            {VERBS.map(([lt, forms]) => (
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
      <p>
        Asmuo vis dar nesvarbus: <H>אֲנַחְנוּ גָּרִים</H>, <H>אַתֶּם גָּרִים</H>, <H>הֵם גָּרִים</H>.
      </p>
      <h3>Žmonės</h3>
      <WordList words={PEOPLE} />
      <h3>Vietos</h3>
      <WordList words={PLACES} />
    </>
  );
}

export const daugiskaita: Theme = {
  id: 'daugiskaita',
  title: 'Mes, jūs, jie: daugiskaita',
  he: 'רַבִּים · רַבּוֹת',
  summary: 'Vienas draugas – daug draugų. Galūnės -im ir -ot, veiksmažodžiai daugiskaita, jūra, restoranas, biblioteka.',
  Theory,
  words: [...PRONOUNS, ...PEOPLE, ...PLACES],
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    {
      id: 'ivardziai',
      kind: 'fill',
      label: 'Kas jie?',
      intro: 'Kuris įvardis tinka? Žiūrėkite į galūnes.',
      items: fill('daug-ivardziai', [
        { prompt: 'נוֹעָה וּמַאיָה חֲבֵרוֹת?', text: 'כֵּן, ___ חֲבֵרוֹת טוֹבוֹת.', options: PRON, answer: 'הֵן', lt: '– Ar Noa ir Maja draugės? – Taip, jos geros draugės.' },
        { prompt: 'אֵיפֹה תּוֹם וְנוֹעָה?', text: '___ בְּחוֹף הַיָּם.', options: PRON, answer: 'הֵם', lt: '– Kur Tomas ir Noa? – Jie pajūryje.' },
        { prompt: 'מֵאַיִן אַתֶּם?', text: '___ מִלִּיטָא.', options: PRON, answer: 'אֲנַחְנוּ', lt: '– Iš kur jūs? – Mes iš Lietuvos.' },
        { prompt: 'אֵיפֹה ___ גָּרוֹת?', text: 'אֲנַחְנוּ גָּרוֹת בְּאֵילַת.', options: PRON, answer: 'אַתֶּן', lt: '– Kur jūs (moterys) gyvenate? – Mes gyvename Eilate.' },
        { prompt: '___ תַּיָּרִים?', text: 'לֹא, אֲנַחְנוּ עוֹלִים חֲדָשִׁים.', options: PRON, answer: 'אַתֶּם', lt: '– Ar jūs turistai? – Ne, mes nauji imigrantai.' },
        { prompt: 'מָה דָּן וְאָבִי לוֹמְדִים?', text: '___ לוֹמְדִים עִבְרִית.', options: PRON, answer: 'הֵם', lt: '– Ko mokosi Danas ir Avi? – Jie mokosi hebrajų kalbos.' },
      ]),
    },
    {
      id: 'veiksmazodziai',
      kind: 'fill',
      label: 'Kuri forma?',
      intro: 'Vienas, viena, daug? Parinkite formą.',
      items: fill('daug-formos', [
        { text: 'הַיְּלָדִים ___ בְּבֵית סֵפֶר.', options: LOMED, answer: 'לוֹמְדִים', lt: 'Vaikai mokosi mokykloje.' },
        { text: 'רוּת וְדָנָה ___ בַּסִּפְרִיָּה.', options: OVED, answer: 'עוֹבְדוֹת', lt: 'Rut ir Dana dirba bibliotekoje.' },
        { text: 'אֲנַחְנוּ ___ עַל־יַד הַיָּם.', options: [GAR[0], GAR[1], GAR[2]], answer: 'גָּרִים', lt: 'Mes gyvename prie jūros.' },
        { text: 'בְּשַׁבָּת דָּן וּמַאיָה ___ בִּירוּשָׁלַיִם.', options: METAJEL, answer: 'מְטַיְּילִים', lt: 'Šeštadienį Danas ir Maja vaikšto po Jeruzalę.' },
        { text: 'נוֹעָה ___ בַּמִּסְעָדָה בָּעֶרֶב.', options: OVED, answer: 'עוֹבֶדֶת', lt: 'Noa vakare dirba restorane.' },
        { text: 'אַתֶּן ___ בָּאוּנִיבֶרְסִיטָה?', options: LOMED, answer: 'לוֹמְדוֹת', lt: 'Ar jūs (moterys) studijuojate universitete?' },
        { text: 'תּוֹם ___ עַל־יַד הַסִּפְרִיָּה.', options: GAR, answer: 'גָּר', lt: 'Tomas gyvena šalia bibliotekos.' },
        { text: 'הַתַּיָּרוֹת ___ בְּחוֹף הַיָּם.', options: METAJEL, answer: 'מְטַיְּילוֹת', lt: 'Turistės vaikštinėja pajūriu.' },
        { text: 'הֵם חֲבֵרִים ___.', options: ['טוֹב', 'טוֹבָה', 'טוֹבִים', 'טוֹבוֹת'], answer: 'טוֹבִים', lt: 'Jie geri draugai.' },
        { text: 'הֵן מוֹרוֹת ___.', options: ['נֶחְמָד', 'נֶחְמָדָה', 'נֶחְמָדִים', 'נֶחְמָדוֹת'], answer: 'נֶחְמָדוֹת', lt: 'Jos malonios mokytojos.' },
      ]),
    },
    {
      id: 'sakiniai',
      kind: 'build',
      label: 'Sudėliok sakinį',
      items: build('daug-sakiniai', [
        { he: 'אֲנַחְנוּ גָּרִים עַל־יַד הַיָּם.', tr: 'anachnu garim al-jad ha-jam', lt: 'Mes gyvename prie jūros.', extra: ['גָּר'] },
        { he: 'הֵן חֲבֵרוֹת טוֹבוֹת מְאוֹד.', tr: 'hen chaverot tovot meod', lt: 'Jos labai geros draugės.', extra: ['טוֹבִים'] },
        { he: 'הֵם עוֹבְדִים רַק בָּעֶרֶב.', tr: 'hem ovdim rak ba-erev', lt: 'Jie dirba tik vakare.', extra: ['עוֹבֵד'] },
        { he: 'אֵיפֹה אַתֶּם לוֹמְדִים עִבְרִית?', tr: 'eifo atem lomdim ivrit?', lt: 'Kur jūs mokotės hebrajų kalbos?', extra: ['אֲנַחְנוּ'] },
        { he: 'אֲנַחְנוּ לֹא תַּיָּרִים, אֲנַחְנוּ סְטוּדֶנְטִים.', tr: 'anachnu lo tajarim, anachnu studentim', lt: 'Mes ne turistai, mes studentai.' },
        { he: 'הַיְּלָדִים מְטַיְּילִים בְּחוֹף הַיָּם.', tr: 'ha-jeladim metajlim be-chof ha-jam', lt: 'Vaikai vaikštinėja pajūriu.', extra: ['מְטַיֵּיל'] },
        { he: 'לָמָּה אַתֶּן לֹא עוֹבְדוֹת עַכְשָׁיו?', tr: 'lama aten lo ovdot achšav?', lt: 'Kodėl jūs (moterys) dabar nedirbate?', alt: ['לָמָּה אַתֶּן עַכְשָׁיו לֹא עוֹבְדוֹת', 'לָמָּה עַכְשָׁיו אַתֶּן לֹא עוֹבְדוֹת'] },
      ]),
    },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
