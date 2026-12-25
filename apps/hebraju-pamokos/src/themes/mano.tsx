import { Example, Examples, H, WordList } from '../components/Hebrew';
import { build, fill, line, type Dialog, type Theme, type Word } from './types';

const SHEL: Word[] = [
  { id: 'sheli', he: 'שֶׁלִּי', tr: 'šeli', lt: 'mano' },
  { id: 'shelcha', he: 'שֶׁלְּךָ', tr: 'šelcha', lt: 'tavo (vyro)' },
  { id: 'shelach', he: 'שֶׁלָּךְ', tr: 'šelach', lt: 'tavo (moters)' },
  { id: 'shelo', he: 'שֶׁלּוֹ', tr: 'šelo', lt: 'jo' },
  { id: 'shela', he: 'שֶׁלָּהּ', tr: 'šela', lt: 'jos' },
  { id: 'shelanu', he: 'שֶׁלָּנוּ', tr: 'šelanu', lt: 'mūsų' },
  { id: 'shelachem', he: 'שֶׁלָּכֶם', tr: 'šelachem', lt: 'jūsų (vyrų, grupės)' },
  { id: 'shelachen', he: 'שֶׁלָּכֶן', tr: 'šelachen', lt: 'jūsų (moterų)' },
  { id: 'shelahem', he: 'שֶׁלָּהֶם', tr: 'šelahem', lt: 'jų (vyrų, grupės)' },
  { id: 'shelahen', he: 'שֶׁלָּהֶן', tr: 'šelahen', lt: 'jų (moterų)' },
];

const REST: Word[] = [
  { id: 'codek', he: 'צוֹדֵק', tr: 'codek', lt: 'teisus' },
  { id: 'codeket', he: 'צוֹדֶקֶת', tr: 'codeket', lt: 'teisi' },
  { id: 'chacham', he: 'חָכָם', tr: 'chacham', lt: 'protingas' },
  { id: 'chachama', he: 'חֲכָמָה', tr: 'chachama', lt: 'protinga' },
  { id: 'cheder', he: 'חֶדֶר', tr: 'cheder', lt: 'kambarys' },
  { id: 'kesef', he: 'כֶּסֶף', tr: 'kesef', lt: 'pinigai; sidabras', note: 'Hebrajiškai – vienaskaita.' },
  { id: 'mipnei', he: 'מִפְּנֵי שֶׁ־', tr: 'mipnei še-', lt: 'todėl kad', note: 'Tas pats kaip כִּי, tik kiek knygiškiau.' },
];

const F = Object.fromEntries(SHEL.map((w) => [w.id, w.he]));
const opts = (...ids: string[]) => ids.map((id) => F[id]);

function Theory() {
  return (
    <>
      <p>
        <H>שֶׁל רוּת</H> – Rut. O kaip „mano“ ar „jos“? Prie <H say={false}>שֶׁל</H> prilimpa asmens galūnė.
      </p>
      <WordList words={SHEL} />
      <p>
        Žodis eina <b>po</b> daikto, o daiktas gauna artikelį: <H>הַסֵּפֶר שֶׁלִּי</H> – pažodžiui „ta knyga mano“.
        Daikto giminė nesvarbi, svarbu, kas savininkas.
      </p>
      <Examples>
        <Example he="הַסֵּפֶר שֶׁל תּוֹם – הַסֵּפֶר שֶׁלּוֹ" tr="ha-sefer šel Tom – ha-sefer šelo" lt="Tomo knyga – jo knyga" />
        <Example he="הַדִּירָה שֶׁל רוּת – הַדִּירָה שֶׁלָּהּ" tr="ha-dira šel Rut – ha-dira šela" lt="Rut butas – jos butas" />
        <Example he="הַחֲתוּלִים שֶׁלָּנוּ חֲכָמִים." tr="ha-chatulim šelanu chachamim" lt="Mūsų katinai protingi." />
      </Examples>
      <p className="aside">
        Be nikudo <H say={false}>שלך</H> gali būti ir <i>šelcha</i>, ir <i>šelach</i>: kaip skaityti, pasako tik tai, su kuo
        kalbate.
      </p>
      <h3>Kiti žodžiai</h3>
      <WordList words={REST} />
    </>
  );
}

const CAKE: Dialog = {
  scene: 'Kambariokų virtuvė. Tomas atidaro torto dėžę.',
  speakers: { t: { he: 'תּוֹם', lt: 'Tomas' }, d: { he: 'דָּן', lt: 'Danas' } },
  lines: [
    { who: 't', ...line('דָּן, אֵיפֹה הָעוּגָה שֶׁלִּי?', 'Dan, eifo ha-uga šeli?', 'Danai, kur mano tortas?') },
    { who: 'd', ...line('הָעוּגָה שֶׁלְּךָ? אֲנִי חוֹשֵׁב שֶׁזֹּאת הָעוּגָה שֶׁלָּנוּ.', 'ha-uga šelcha? ani chošev še-zot ha-uga šelanu', 'Tavo tortas? Manau, kad tai mūsų tortas.') },
    { who: 't', ...line('שֶׁלָּנוּ?! הַשֵּׁם שֶׁלִּי עַל הַקּוּפְסָה!', 'šelanu?! ha-šem šeli al ha-kufsa!', 'Mūsų?! Ant dėžės – mano vardas!') },
    { who: 'd', ...line('אַתָּה צוֹדֵק. זֹאת קוּפְסָה יָפָה מְאוֹד.', 'ata codek. zot kufsa jafa meod', 'Tu teisus. Labai graži dėžė.') },
    { who: 't', ...line('וּמָה יֵשׁ בַּקּוּפְסָה עַכְשָׁיו?', 'u-ma ješ ba-kufsa achšav?', 'O kas dabar dėžėje?') },
    { who: 'd', ...line('הֶחָתוּל שֶׁלְּךָ.', 'he-chatul šelcha', 'Tavo katinas.') },
    { who: 't', ...line('וְאֵיפֹה הָעוּגָה?!', 've-eifo ha-uga?!', 'O kur tortas?!') },
    { who: 'd', ...line('גַּם בַּקּוּפְסָה… בְּתוֹךְ הֶחָתוּל.', 'gam ba-kufsa… betoch he-chatul', 'Irgi dėžėje… katino viduje.') },
  ],
};

export const mano: Theme = {
  id: 'mano',
  title: 'Mano, tavo, jų',
  he: 'שֶׁלִּי, שֶׁלְּךָ, שֶׁלָּהֶם',
  summary: 'Kieno tortas? Žodelio šel formos: mano, tavo, jo, jos, mūsų. Kas teisus ir kas protingas.',
  Theory,
  words: [...SHEL, ...REST],
  exercises: [
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    { id: 'dialogas', kind: 'dialog', label: 'Kieno tortas?', dialog: CAKE },
    {
      id: 'kieno',
      kind: 'fill',
      label: 'Kieno?',
      intro: 'Pakeiskite savininką vienu žodžiu.',
      items: fill('mano-kieno', [
        { prompt: 'זֶה הַתִּיק שֶׁל נוֹעָה?', text: 'כֵּן, זֶה הַתִּיק ___.', options: opts('shelo', 'shela', 'shelahen'), answer: F.shela, lt: '– Ar tai Noos krepšys? – Taip, tai jos krepšys.' },
        { prompt: 'שֶׁל מִי הַכֶּלֶב? שֶׁל דָּן?', text: 'כֵּן, הַכֶּלֶב ___.', options: opts('shelo', 'shela', 'sheli'), answer: F.shelo, lt: '– Kieno šuo? Dano? – Taip, šuo jo.' },
        { text: 'אֲנַחְנוּ גָּרִים עַל־יַד הַיָּם. הַבַּיִת ___ קָטָן.', options: opts('shelanu', 'shelahem', 'shelachem'), answer: F.shelanu, lt: 'Gyvename prie jūros. Mūsų namas mažas.' },
        { text: 'סַבָּא וְסָבְתָא נוֹסְעִים בַּמְּכוֹנִית ___.', options: opts('shelo', 'shelahem', 'shelanu'), answer: F.shelahem, lt: 'Senelis ir močiutė važiuoja savo (pažodžiui „jų“) automobiliu.' },
        { prompt: 'רוּת, זֶה הָעִיפָּרוֹן ___?', text: 'לֹא, הוּא לֹא שֶׁלִּי.', options: opts('shelcha', 'shelach', 'shela'), answer: F.shelach, lt: '– Rut, ar tai tavo pieštukas? – Ne, jis ne mano.' },
        { prompt: 'תּוֹם, אֵיפֹה הַכֶּסֶף ___?', text: 'הַכֶּסֶף שֶׁלִּי בַּבַּנְק.', options: opts('shelcha', 'shelach', 'sheli'), answer: F.shelcha, lt: '– Tomai, kur tavo pinigai? – Mano pinigai banke.' },
        { prompt: 'חֲבֵרִים, הַכֶּלֶב ___ אוֹכֵל אֶת הַפִּיצָה!', text: 'הוּא לֹא שֶׁלָּנוּ!', options: opts('shelanu', 'shelachem', 'shelahem'), answer: F.shelachem, lt: '– Draugai, jūsų šuo valgo picą! – Jis ne mūsų!' },
        { text: 'מַאיָה וְרוּת סְטוּדֶנְטִיּוֹת. הַחֶדֶר ___ גָּדוֹל.', options: opts('shelahen', 'shela', 'shelachem'), answer: F.shelahen, lt: 'Maja ir Rut studentės. Jų kambarys didelis.' },
      ]),
    },
    {
      id: 'teisus',
      kind: 'fill',
      label: 'Kas teisus?',
      intro: 'Teisus, protingas – suderinkite.',
      items: fill('mano-teisus', [
        { prompt: 'עִבְרִית לֹא קָשָׁה!', text: 'אַתְּ ___!', options: ['צוֹדֵק', 'צוֹדֶקֶת', 'צוֹדְקִים', 'צוֹדְקוֹת'], answer: 'צוֹדֶקֶת', lt: '– Hebrajų kalba nesunki! – Tu (moteris) teisi!' },
        { text: 'סַבָּא תָּמִיד ___.', options: ['צוֹדֵק', 'צוֹדֶקֶת', 'צוֹדְקִים', 'צוֹדְקוֹת'], answer: 'צוֹדֵק', lt: 'Senelis visada teisus.' },
        { text: 'סָבְתָא ___ מְאוֹד: הִיא לֹא מְדַבֶּרֶת עִם סַבָּא עַל זֶה.', options: ['חָכָם', 'חֲכָמָה', 'חֲכָמִים', 'חֲכָמוֹת'], answer: 'חֲכָמָה', lt: 'Močiutė labai protinga: apie tai su seneliu nekalba.' },
        { text: 'הַיְּלָדִים שֶׁלִּי ___ וְנֶחְמָדִים.', options: ['חָכָם', 'חֲכָמָה', 'חֲכָמִים', 'חֲכָמוֹת'], answer: 'חֲכָמִים', lt: 'Mano vaikai protingi ir malonūs.' },
      ]),
    },
    {
      id: 'sakiniai',
      kind: 'build',
      label: 'Sudėliok sakinį',
      items: build('mano-sakiniai', [
        { he: 'הֶחָתוּל שֶׁלִּי חָכָם מְאוֹד.', tr: 'he-chatul šeli chacham meod', lt: 'Mano katinas labai protingas.', extra: ['חֲכָמָה'] },
        { he: 'אֵיפֹה הַמַּפְתְּחוֹת שֶׁלָּנוּ?', tr: 'eifo ha-maftechot šelanu?', lt: 'Kur mūsų raktai?', extra: ['שֶׁלִּי'] },
        { he: 'הַחֶדֶר שֶׁלָּהּ יָפֶה אֲבָל קָטָן.', tr: 'ha-cheder šela jafe aval katan', lt: 'Jos kambarys gražus, bet mažas.', extra: ['שֶׁלּוֹ'] },
        { he: 'זֶה לֹא הַכֶּסֶף שֶׁלָּהֶם.', tr: 'ze lo ha-kesef šelahem', lt: 'Tai ne jų pinigai.', extra: ['זֹאת'] },
        { he: 'הַמּוֹרָה שֶׁלָּנוּ תָּמִיד צוֹדֶקֶת.', tr: 'ha-mora šelanu tamid codeket', lt: 'Mūsų mokytoja visada teisi.', extra: ['צוֹדֵק'] },
      ]),
    },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
