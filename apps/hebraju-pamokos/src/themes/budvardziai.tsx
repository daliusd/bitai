import { Example, Examples, H } from '../components/Hebrew';
import { build, fill, type Theme, type Word } from './types';

type Forms = [string, string][];

/** [id, Lithuanian, the four forms: he, she, they (m.), they (f.)] */
const ADJECTIVES: [string, string, Forms][] = [
  ['gadol', 'didelis', [['גָּדוֹל', 'gadol'], ['גְּדוֹלָה', 'gdola'], ['גְּדוֹלִים', 'gdolim'], ['גְּדוֹלוֹת', 'gdolot']]],
  ['katan', 'mažas', [['קָטָן', 'katan'], ['קְטַנָּה', 'ktana'], ['קְטַנִּים', 'ktanim'], ['קְטַנּוֹת', 'ktanot']]],
  ['chadash', 'naujas', [['חָדָשׁ', 'chadaš'], ['חֲדָשָׁה', 'chadaša'], ['חֲדָשִׁים', 'chadašim'], ['חֲדָשׁוֹת', 'chadašot']]],
  ['jashan', 'senas (daiktas)', [['יָשָׁן', 'jašan'], ['יְשָׁנָה', 'ješana'], ['יְשָׁנִים', 'ješanim'], ['יְשָׁנוֹת', 'ješanot']]],
  ['jakar', 'brangus', [['יָקָר', 'jakar'], ['יְקָרָה', 'jekara'], ['יְקָרִים', 'jekarim'], ['יְקָרוֹת', 'jekarot']]],
  ['zol', 'pigus', [['זוֹל', 'zol'], ['זוֹלָה', 'zola'], ['זוֹלִים', 'zolim'], ['זוֹלוֹת', 'zolot']]],
  ['kashe', 'sunkus, sudėtingas', [['קָשֶׁה', 'kaše'], ['קָשָׁה', 'kaša'], ['קָשִׁים', 'kašim'], ['קָשׁוֹת', 'kašot']]],
  ['kal', 'lengvas', [['קַל', 'kal'], ['קַלָּה', 'kala'], ['קַלִּים', 'kalim'], ['קַלּוֹת', 'kalot']]],
  ['aroch', 'ilgas', [['אָרוֹךְ', 'aroch'], ['אֲרוּכָּה', 'aruka'], ['אֲרוּכִּים', 'arukim'], ['אֲרוּכּוֹת', 'arukot']]],
  ['kacar', 'trumpas', [['קָצָר', 'kacar'], ['קְצָרָה', 'kcara'], ['קְצָרִים', 'kcarim'], ['קְצָרוֹת', 'kcarot']]],
  ['jafe', 'gražus', [['יָפֶה', 'jafe'], ['יָפָה', 'jafa'], ['יָפִים', 'jafim'], ['יָפוֹת', 'jafot']]],
  ['meanjen', 'įdomus', [['מְעַנְיֵין', 'meanjen'], ['מְעַנְיֶינֶת', 'meanjenet'], ['מְעַנְיְינִים', 'meanjenim'], ['מְעַנְיְינוֹת', 'meanjenot']]],
  ['chashuv', 'svarbus', [['חָשׁוּב', 'chašuv'], ['חֲשׁוּבָה', 'chašuva'], ['חֲשׁוּבִים', 'chašuvim'], ['חֲשׁוּבוֹת', 'chašuvot']]],
  ['mefursam', 'įžymus', [['מְפוּרְסָם', 'mefursam'], ['מְפוּרְסֶמֶת', 'mefursemet'], ['מְפוּרְסָמִים', 'mefursamim'], ['מְפוּרְסָמוֹת', 'mefursamot']]],
];

const WORDS: Word[] = ADJECTIVES.map(([id, lt, forms]) => ({
  id,
  he: forms[0][0],
  tr: forms[0][1],
  lt,
  note: `Moteriškoji forma: ${forms[1][0]} (${forms[1][1]}).`,
}));

/** The four forms of an adjective, as answer options. */
const f = (id: string) => ADJECTIVES.find((a) => a[0] === id)![2].map(([he]) => he);
/** The same form of several adjectives, as answer options. */
const each = (form: number, ...ids: string[]) => ids.map((id) => f(id)[form]);

const [GADOL, , CHADASH, , JAKAR, , KASHE, , AROCH, , JAFE, MEANJEN, , MEFURSAM] = ADJECTIVES.map((a) => f(a[0]));

function Theory() {
  return (
    <>
      <p>
        Hebrajų būdvardis – kaip šešėlis: eina <b>po</b> daiktavardžio ir kartoja jo giminę bei skaičių.
      </p>
      <Examples>
        <Example he="כֶּלֶב גָּדוֹל" tr="kelev gadol" lt="didelis šuo (pažodžiui „šuo didelis“)" />
        <Example he="עוּגָה גְּדוֹלָה" tr="uga gdola" lt="didelis tortas" />
        <Example he="כְּלָבִים גְּדוֹלִים" tr="klavim gdolim" lt="dideli šunys" />
        <Example he="עוּגוֹת גְּדוֹלוֹת" tr="ugot gdolot" lt="dideli tortai" />
      </Examples>
      <div className="table-scroll">
        <table className="gender">
          <thead>
            <tr>
              <th></th>
              <th>Vyr. g.</th>
              <th>Mot. g.</th>
              <th>Vyr. g. dgs.</th>
              <th>Mot. g. dgs.</th>
            </tr>
          </thead>
          <tbody>
            {ADJECTIVES.map(([id, lt, forms]) => (
              <tr key={id}>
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
      <h3>Kai daiktas žinomas</h3>
      <p>
        Artikelis <H say={false}>הַ</H> (<i>ha-</i>) kartojamas prieš abu žodžius. Praleiskite antrąjį ir gausite visą
        sakinį:
      </p>
      <Examples>
        <Example he="הַכֶּלֶב הַגָּדוֹל" tr="ha-kelev ha-gadol" lt="tas didelis šuo" />
        <Example he="הַכֶּלֶב גָּדוֹל." tr="ha-kelev gadol" lt="Šuo yra didelis." />
      </Examples>
      <p className="aside">
        Žmogui „senas“ sakoma kitaip – <H>זָקֵן</H> (<i>zaken</i>). <H say={false}>יָשָׁן</H> tinka tik daiktams: močiutė
        įsižeistų.
      </p>
    </>
  );
}

export const budvardziai: Theme = {
  id: 'budvardziai',
  title: 'Didelis ar mažas? Būdvardžiai',
  he: 'גָּדוֹל אוֹ קָטָן?',
  summary: 'Brangus ir pigus, ilgas ir trumpas, lengvas ir sunkus. Priešingybės ir kaip būdvardis seka paskui daiktavardį.',
  Theory,
  words: WORDS,
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    {
      id: 'priesingai',
      kind: 'fill',
      label: 'Priešingybės',
      intro: 'Pašnekovas su viskuo nesutinka. Ką jis sako?',
      items: fill('budv-priesingai', [
        { prompt: 'הַכֶּלֶב גָּדוֹל!', text: 'לֹא, הוּא ___!', options: each(0, 'katan', 'jashan', 'zol', 'kacar'), answer: f('katan')[0], lt: '– Šuo didelis! – Ne, jis mažas!' },
        { prompt: 'הַמַּחְשֵׁב חָדָשׁ!', text: 'לֹא, הוּא ___!', options: each(0, 'katan', 'jashan', 'kal', 'jafe'), answer: f('jashan')[0], lt: '– Kompiuteris naujas! – Ne, jis senas!' },
        { prompt: 'הַדִּירָה יְקָרָה!', text: 'לֹא, הִיא ___!', options: each(1, 'zol', 'kacar', 'kal', 'chadash'), answer: f('zol')[1], lt: '– Butas brangus! – Ne, jis pigus!' },
        { prompt: 'הַשְּׁאֵלָה קָשָׁה!', text: 'לֹא, הִיא ___!', options: each(1, 'zol', 'gadol', 'kal', 'chashuv'), answer: f('kal')[1], lt: '– Klausimas sunkus! – Ne, jis lengvas!' },
        { prompt: 'הַמִּכְתָּבִים אֲרוּכִּים!', text: 'לֹא, הֵם ___!', options: each(2, 'kacar', 'katan', 'zol', 'jashan'), answer: f('kacar')[2], lt: '– Laiškai ilgi! – Ne, jie trumpi!' },
        { prompt: 'הָעוּגוֹת קְטַנּוֹת!', text: 'לֹא, הֵן ___!', options: each(3, 'jakar', 'gadol', 'aroch', 'kashe'), answer: f('gadol')[3], lt: '– Tortai maži! – Ne, jie dideli!' },
        { prompt: 'עִבְרִית קַלָּה!', text: 'לֹא, הִיא ___!', options: each(1, 'jakar', 'aroch', 'kashe', 'jafe'), answer: f('kashe')[1], lt: '– Hebrajų kalba lengva! – Ne, ji sunki!' },
        { prompt: 'הַתִּיק זוֹל!', text: 'לֹא, הוּא ___!', options: each(0, 'jakar', 'aroch', 'kashe', 'gadol'), answer: f('jakar')[0], lt: '– Krepšys pigus! – Ne, jis brangus!' },
      ]),
    },
    {
      id: 'derinimas',
      kind: 'fill',
      label: 'Suderink',
      intro: 'Parinkite būdvardžio formą. Tarp daiktų yra ir apsimetėlių!',
      items: fill('budv-derinimas', [
        { text: 'סָבְתָא כּוֹתֶבֶת מִכְתָּבִים ___.', options: AROCH, answer: AROCH[2], lt: 'Močiutė rašo ilgus laiškus.' },
        { text: 'זֹאת מְכוֹנִית ___ מְאוֹד.', options: JAKAR, answer: JAKAR[1], lt: 'Tai labai brangus automobilis.' },
        { text: 'בַּמִּסְעָדָה יֵשׁ שׁוּלְחָנוֹת ___.', options: GADOL, answer: GADOL[2], lt: 'Restorane yra dideli stalai. (Stalas – vyr. g., nors ir -ot!)' },
        { text: 'אֵלֶּה תְּמוּנוֹת ___!', options: JAFE, answer: JAFE[3], lt: 'Tai gražūs paveikslai!' },
        { text: 'הֶחָתוּל שֶׁל רוּת ___ בָּאִינְטֶרְנֶט.', options: MEFURSAM, answer: MEFURSAM[0], lt: 'Rut katinas įžymus internete.' },
        { text: 'יֵשׁ לִי שְׁאֵלָה ___.', options: KASHE, answer: KASHE[1], lt: 'Turiu sunkų klausimą.' },
        { text: 'הֵם קוֹרְאִים סְפָרִים ___.', options: MEANJEN, answer: MEANJEN[2], lt: 'Jie skaito įdomias knygas.' },
        { text: 'בַּכִּיתָּה יֵשׁ כִּיסְאוֹת ___.', options: CHADASH, answer: CHADASH[2], lt: 'Klasėje yra naujos kėdės. (Kėdė – vyr. g., nors ir -ot!)' },
      ]),
    },
    {
      id: 'sakiniai',
      kind: 'build',
      label: 'Sudėliok sakinį',
      items: build('budv-sakiniai', [
        { he: 'זֶה סֵפֶר אָרוֹךְ אֲבָל מְעַנְיֵין.', tr: 'ze sefer aroch aval meanjen', lt: 'Tai ilga, bet įdomi knyga.', extra: ['זֹאת'] },
        { he: 'הַדִּירָה קְטַנָּה אֲבָל יְקָרָה מְאוֹד.', tr: 'ha-dira ktana aval jekara meod', lt: 'Butas mažas, bet labai brangus.', extra: ['קָטָן'] },
        { he: 'הַכֶּלֶב הַקָּטָן גָּר בַּדִּירָה.', tr: 'ha-kelev ha-katan gar ba-dira', lt: 'Tas mažas šuo gyvena bute.', extra: ['קָטָן'] },
        { he: 'הִיא סוֹפֶרֶת מְפוּרְסֶמֶת וְנֶחְמָדָה.', tr: 'hi soferet mefursemet ve-nechmada', lt: 'Ji įžymi ir maloni rašytoja.', extra: ['מְפוּרְסָם'] },
        { he: 'אֵלֶּה שְׁאֵלוֹת קָשׁוֹת וַחֲשׁוּבוֹת.', tr: 'ele šeelot kašot va-chašuvot', lt: 'Tai sunkūs ir svarbūs klausimai.', extra: ['קָשִׁים'] },
      ]),
    },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
