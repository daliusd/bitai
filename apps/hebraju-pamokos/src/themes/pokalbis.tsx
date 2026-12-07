import { H } from '../components/Hebrew';
import { line, type ConvoItem, type Gendered, type Theme } from './types';

/** [Hebrew, transcription, Lithuanian] for the man, then for the woman. When the woman's Lithuanian is the same, it may be left out. */
function g(m: [string, string, string], f: [string, string, string?]): Gendered {
  return { m: line(...m), f: line(f[0], f[1], f[2] ?? m[2]) };
}

export const QUESTIONS: ConvoItem[] = [
  {
    id: 'vardas',
    q: g(['מָה שִׁמְךָ?', 'ma šimcha?', 'Koks tavo vardas?'], ['מָה שְׁמֵךְ?', 'ma šmech?']),
    a: [g(['שְׁמִי דָּנִי.', 'šmi Dani', 'Mano vardas Dani.'], ['שְׁמִי רוּת.', 'šmi Rut', 'Mano vardas Rut.'])],
    note: 'Klausimas keičiasi (šimcha / šmech), o atsakymas visiems tas pats: שְׁמִי.',
  },
  {
    id: 'kas',
    q: g(['מִי אַתָּה?', 'mi ata?', 'Kas tu?'], ['מִי אַתְּ?', 'mi at?']),
    a: [
      g(['אֲנִי דָּנִי. אֲנִי עוֹלֶה חָדָשׁ.', 'ani Dani. ani ole chadaš', 'Aš Dani. Aš naujas imigrantas.'], ['אֲנִי רוּת. אֲנִי עוֹלָה חֲדָשָׁה.', 'ani Rut. ani ola chadaša', 'Aš Rut. Aš nauja imigrantė.']),
      g(['אֲנִי תַּיָּר מִלִּיטָא.', 'ani tajar mi-Lita', 'Aš turistas iš Lietuvos.'], ['אֲנִי תַּיֶּרֶת מִלִּיטָא.', 'ani tajeret mi-Lita', 'Aš turistė iš Lietuvos.']),
    ],
  },
  {
    id: 'is-kur',
    q: g(['מֵאַיִן אַתָּה?', 'meajin ata?', 'Iš kur tu?'], ['מֵאַיִן אַתְּ?', 'meajin at?']),
    a: [g(['אֲנִי מִלִּיטָא.', 'ani mi-Lita', 'Aš iš Lietuvos.'], ['אֲנִי מִלִּיטָא.', 'ani mi-Lita'])],
    note: 'Lietuva hebrajiškai – לִיטָא (Lita).',
  },
  {
    id: 'olim',
    q: g(['אַתָּה עוֹלֶה חָדָשׁ?', 'ata ole chadaš?', 'Ar tu naujas imigrantas?'], ['אַתְּ עוֹלָה חֲדָשָׁה?', 'at ola chadaša?', 'Ar tu nauja imigrantė?']),
    a: [
      g(['כֵּן, אֲנִי עוֹלֶה חָדָשׁ.', 'ken, ani ole chadaš', 'Taip, aš naujas imigrantas.'], ['כֵּן, אֲנִי עוֹלָה חֲדָשָׁה.', 'ken, ani ola chadaša', 'Taip, aš nauja imigrantė.']),
      g(['לֹא, אֲנִי תַּיָּר.', 'lo, ani tajar', 'Ne, aš turistas.'], ['לֹא, אֲנִי תַּיֶּרֶת.', 'lo, ani tajeret', 'Ne, aš turistė.']),
    ],
  },
  {
    id: 'tajar',
    q: g(['אַתָּה תַּיָּר?', 'ata tajar?', 'Ar tu turistas?'], ['אַתְּ תַּיֶּרֶת?', 'at tajeret?', 'Ar tu turistė?']),
    a: [
      g(['כֵּן, אֲנִי מְטַיֵּיל בְּיִשְׂרָאֵל.', 'ken, ani metajel be-Jisrael', 'Taip, aš keliauju po Izraelį.'], ['כֵּן, אֲנִי מְטַיֶּילֶת בְּיִשְׂרָאֵל.', 'ken, ani metajelet be-Jisrael']),
    ],
  },
  {
    id: 'gyvena',
    q: g(['אֵיפֹה אַתָּה גָּר?', 'eifo ata gar?', 'Kur tu gyveni?'], ['אֵיפֹה אַתְּ גָּרָה?', 'eifo at gara?']),
    a: [
      g(['אֲנִי גָּר בְּתֵל־אָבִיב.', 'ani gar be-Tel Aviv', 'Aš gyvenu Tel Avive.'], ['אֲנִי גָּרָה בְּתֵל־אָבִיב.', 'ani gara be-Tel Aviv']),
      g(['אֲנִי גָּר בִּרְחוֹב הֶרְצְל מִסְפָּר שֶׁבַע.', 'ani gar bi-rechov Hercl mispar ševa', 'Gyvenu Herclio gatvėje Nr. 7.'], ['אֲנִי גָּרָה בִּרְחוֹב הֶרְצְל מִסְפָּר שֶׁבַע.', 'ani gara bi-rechov Hercl mispar ševa']),
    ],
  },
  {
    id: 'gyvena-izraelyje',
    q: g(['אַתָּה גָּר בְּיִשְׂרָאֵל?', 'ata gar be-Jisrael?', 'Ar tu gyveni Izraelyje?'], ['אַתְּ גָּרָה בְּיִשְׂרָאֵל?', 'at gara be-Jisrael?']),
    a: [g(['לֹא, אֲנִי גָּר בְּלִיטָא.', 'lo, ani gar be-Lita', 'Ne, aš gyvenu Lietuvoje.'], ['לֹא, אֲנִי גָּרָה בְּלִיטָא.', 'lo, ani gara be-Lita'])],
  },
  {
    id: 'mokosi',
    q: g(['אַתָּה לוֹמֵד?', 'ata lomed?', 'Ar tu mokaisi?'], ['אַתְּ לוֹמֶדֶת?', 'at lomedet?']),
    a: [g(['כֵּן, אֲנִי לוֹמֵד עִבְרִית.', 'ken, ani lomed ivrit', 'Taip, mokausi hebrajų kalbos.'], ['כֵּן, אֲנִי לוֹמֶדֶת עִבְרִית.', 'ken, ani lomedet ivrit'])],
  },
  {
    id: 'kur-mokosi',
    q: g(['אֵיפֹה אַתָּה לוֹמֵד?', 'eifo ata lomed?', 'Kur tu mokaisi?'], ['אֵיפֹה אַתְּ לוֹמֶדֶת?', 'eifo at lomedet?']),
    a: [g(['אֲנִי לוֹמֵד בָּאוּלְפָּן.', 'ani lomed ba-ulpan', 'Mokausi ulpane.'], ['אֲנִי לוֹמֶדֶת בָּאוּלְפָּן.', 'ani lomedet ba-ulpan'])],
  },
  {
    id: 'ko-mokosi',
    q: g(['מָה אַתָּה לוֹמֵד?', 'ma ata lomed?', 'Ko tu mokaisi?'], ['מָה אַתְּ לוֹמֶדֶת?', 'ma at lomedet?']),
    a: [
      g(['אֲנִי לוֹמֵד עִבְרִית.', 'ani lomed ivrit', 'Mokausi hebrajų kalbos.'], ['אֲנִי לוֹמֶדֶת עִבְרִית.', 'ani lomedet ivrit']),
      g(['אֲנִי לוֹמֵד פִיזִיקָה.', 'ani lomed fizika', 'Studijuoju fiziką.'], ['אֲנִי לוֹמֶדֶת פִיזִיקָה.', 'ani lomedet fizika']),
    ],
  },
  {
    id: 'kada-mokosi',
    q: g(['מָתַי אַתָּה לוֹמֵד?', 'matai ata lomed?', 'Kada tu mokaisi?'], ['מָתַי אַתְּ לוֹמֶדֶת?', 'matai at lomedet?']),
    a: [g(['אֲנִי לוֹמֵד בַּבֹּקֶר.', 'ani lomed ba-boker', 'Mokausi ryte.'], ['אֲנִי לוֹמֶדֶת בַּבֹּקֶר.', 'ani lomedet ba-boker'])],
  },
  {
    id: 'studentas',
    q: g(['אַתָּה סְטוּדֶנְט?', 'ata student?', 'Ar tu studentas?'], ['אַתְּ סְטוּדֶנְטִית?', 'at studentit?', 'Ar tu studentė?']),
    a: [
      g(['כֵּן, אֲנִי סְטוּדֶנְט.', 'ken, ani student', 'Taip, aš studentas.'], ['כֵּן, אֲנִי סְטוּדֶנְטִית.', 'ken, ani studentit', 'Taip, aš studentė.']),
      g(['לֹא, אֲנִי עוֹבֵד.', 'lo, ani oved', 'Ne, aš dirbu.'], ['לֹא, אֲנִי עוֹבֶדֶת.', 'lo, ani ovedet']),
    ],
  },
  {
    id: 'mokytojas',
    q: g(['אַתָּה מוֹרֶה?', 'ata more?', 'Ar tu mokytojas?'], ['אַתְּ מוֹרָה?', 'at mora?', 'Ar tu mokytoja?']),
    a: [g(['לֹא, אֲנִי תַּלְמִיד.', 'lo, ani talmid', 'Ne, aš mokinys.'], ['לֹא, אֲנִי תַּלְמִידָה.', 'lo, ani talmida', 'Ne, aš mokinė.'])],
  },
  {
    id: 'dirba',
    q: g(['אַתָּה עוֹבֵד?', 'ata oved?', 'Ar tu dirbi?'], ['אַתְּ עוֹבֶדֶת?', 'at ovedet?']),
    a: [
      g(['כֵּן, אֲנִי עוֹבֵד.', 'ken, ani oved', 'Taip, dirbu.'], ['כֵּן, אֲנִי עוֹבֶדֶת.', 'ken, ani ovedet']),
      g(['לֹא, אֲנִי לֹא עוֹבֵד עַכְשָׁיו.', 'lo, ani lo oved achšav', 'Ne, dabar nedirbu.'], ['לֹא, אֲנִי לֹא עוֹבֶדֶת עַכְשָׁיו.', 'lo, ani lo ovedet achšav']),
    ],
    note: 'Neiginys – לֹא prieš veiksmažodį: אֲנִי לֹא עוֹבֵד – aš nedirbu.',
  },
  {
    id: 'kur-dirba',
    q: g(['אֵיפֹה אַתָּה עוֹבֵד?', 'eifo ata oved?', 'Kur tu dirbi?'], ['אֵיפֹה אַתְּ עוֹבֶדֶת?', 'eifo at ovedet?']),
    a: [
      g(['אֲנִי עוֹבֵד בַּבַּנְק.', 'ani oved ba-bank', 'Dirbu banke.'], ['אֲנִי עוֹבֶדֶת בַּבַּנְק.', 'ani ovedet ba-bank']),
      g(['אֲנִי עוֹבֵד בְּבֵית קָפֶה.', 'ani oved be-veit kafe', 'Dirbu kavinėje.'], ['אֲנִי עוֹבֶדֶת בְּבֵית קָפֶה.', 'ani ovedet be-veit kafe']),
    ],
  },
  {
    id: 'kada-dirba',
    q: g(['מָתַי אַתָּה עוֹבֵד?', 'matai ata oved?', 'Kada tu dirbi?'], ['מָתַי אַתְּ עוֹבֶדֶת?', 'matai at ovedet?']),
    a: [
      g(['אֲנִי עוֹבֵד בָּעֶרֶב.', 'ani oved ba-erev', 'Dirbu vakare.'], ['אֲנִי עוֹבֶדֶת בָּעֶרֶב.', 'ani ovedet ba-erev']),
      g(['אֲנִי עוֹבֵד רַק בַּבֹּקֶר.', 'ani oved rak ba-boker', 'Dirbu tik ryte.'], ['אֲנִי עוֹבֶדֶת רַק בַּבֹּקֶר.', 'ani ovedet rak ba-boker']),
    ],
  },
  {
    id: 'kodel-vakare',
    q: g(['לָמָּה אַתָּה עוֹבֵד רַק בָּעֶרֶב?', 'lama ata oved rak ba-erev?', 'Kodėl tu dirbi tik vakare?'], ['לָמָּה אַתְּ עוֹבֶדֶת רַק בָּעֶרֶב?', 'lama at ovedet rak ba-erev?']),
    a: [g(['כִּי בַּבֹּקֶר אֲנִי לוֹמֵד בָּאוּלְפָּן.', 'ki ba-boker ani lomed ba-ulpan', 'Nes ryte mokausi ulpane.'], ['כִּי בַּבֹּקֶר אֲנִי לוֹמֶדֶת בָּאוּלְפָּן.', 'ki ba-boker ani lomedet ba-ulpan'])],
  },
  {
    id: 'kodel-hebraju',
    q: g(['לָמָּה אַתָּה לוֹמֵד עִבְרִית?', 'lama ata lomed ivrit?', 'Kodėl tu mokaisi hebrajų kalbos?'], ['לָמָּה אַתְּ לוֹמֶדֶת עִבְרִית?', 'lama at lomedet ivrit?']),
    a: [
      g(['כִּי אֲנִי גָּר בְּיִשְׂרָאֵל.', 'ki ani gar be-Jisrael', 'Nes gyvenu Izraelyje.'], ['כִּי אֲנִי גָּרָה בְּיִשְׂרָאֵל.', 'ki ani gara be-Jisrael']),
      g(['כִּי אֲנִי מְטַיֵּיל בְּיִשְׂרָאֵל.', 'ki ani metajel be-Jisrael', 'Nes keliauju po Izraelį.'], ['כִּי אֲנִי מְטַיֶּילֶת בְּיִשְׂרָאֵל.', 'ki ani metajelet be-Jisrael']),
    ],
  },
  {
    id: 'dirba-ar-mokosi',
    q: g(['אַתָּה עוֹבֵד אוֹ לוֹמֵד?', 'ata oved o lomed?', 'Ar tu dirbi, ar mokaisi?'], ['אַתְּ עוֹבֶדֶת אוֹ לוֹמֶדֶת?', 'at ovedet o lomedet?']),
    a: [
      g(['אֲנִי לוֹמֵד וְעוֹבֵד.', 'ani lomed ve-oved', 'Ir mokausi, ir dirbu.'], ['אֲנִי לוֹמֶדֶת וְעוֹבֶדֶת.', 'ani lomedet ve-ovedet']),
      g(['אֲנִי רַק לוֹמֵד.', 'ani rak lomed', 'Tik mokausi.'], ['אֲנִי רַק לוֹמֶדֶת.', 'ani rak lomedet']),
    ],
  },
  {
    id: 'sunku',
    q: g(['אַתָּה לוֹמֵד וְעוֹבֵד? זֶה קָשֶׁה?', 'ata lomed ve-oved? ze kaše?', 'Tu mokaisi ir dirbi? Ar tai sunku?'], ['אַתְּ לוֹמֶדֶת וְעוֹבֶדֶת? זֶה קָשֶׁה?', 'at lomedet ve-ovedet? ze kaše?']),
    a: [
      g(['כֵּן, זֶה קְצָת קָשֶׁה.', 'ken, ze kcat kaše', 'Taip, truputį sunku.'], ['כֵּן, זֶה קְצָת קָשֶׁה.', 'ken, ze kcat kaše']),
      g(['לֹא, זֶה לֹא קָשֶׁה.', 'lo, ze lo kaše', 'Ne, nesunku.'], ['לֹא, זֶה לֹא קָשֶׁה.', 'lo, ze lo kaše']),
    ],
    note: 'זֶה קָשֶׁה – „tai sunku“: čia kalbama apie dalyką, ne apie žmogų, todėl forma nesikeičia.',
  },
];

function Theory() {
  return (
    <>
      <p>
        Hebrajų kalboje klausimas priklauso nuo to, su kuo kalbate: vyrui sakoma <H>אַתָּה</H> ir vyriškoji
        veiksmažodžio forma, moteriai – <H>אַתְּ</H> ir moteriškoji. Atsakydami vėl rinkitės formą pagal save: vyras sako{' '}
        <H>אֲנִי גָּר</H>, moteris – <H>אֲנִי גָּרָה</H>.
      </p>
      <table className="gender convo-table">
        <thead>
          <tr>
            <th>Vyrui</th>
            <th>Moteriai</th>
            <th>Lietuviškai</th>
          </tr>
        </thead>
        <tbody>
          {QUESTIONS.map((it) => (
            <tr key={it.id}>
              <td>
                <H>{it.q.m.he}</H>
              </td>
              <td>
                <H>{it.q.f.he}</H>
              </td>
              <td>{it.q.m.lt}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Kaip mokytis</h3>
      <p>
        Užduotyje „Klausimai“ rodomas atsitiktinis klausimas vyrui arba moteriai. Paklausykite jo, atsakykite garsiai
        apie save, tada paspauskite „Parodyti atsakymą“ ir palyginkite. Pažymėti žodžiai parodo, kas keičiasi tarp
        vyriškos ir moteriškos formos. Jei norite lavinti klausą, įjunkite „Tik klausyti“ – tada klausimo tekstas
        paslepiamas.
      </p>
    </>
  );
}

export const pokalbis: Theme = {
  id: 'pokalbis',
  title: 'Pokalbis: klausimai apie tave',
  he: 'אֵיפֹה אַתָּה גָּר? אֵיפֹה אַתְּ גָּרָה?',
  summary: 'Iš kur tu? Kur gyveni? Ar dirbi? Klausimai ir atsakymai vyrui ir moteriai – klausykite ir atsakykite garsiai.',
  Theory,
  words: [],
  exercises: [{ id: 'klausimai', kind: 'conversation', label: 'Klausimai', items: QUESTIONS }],
};
