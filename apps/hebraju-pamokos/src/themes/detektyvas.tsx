import { H } from '../components/Hebrew';
import { line, type Case, type Theme } from './types';

const CASES: Case[] = [
  {
    id: 'falafelis',
    title: 'Kas suvalgė paskutinį falafelį?',
    story: 'Ulpano virtuvė, antradienio vakaras. Lėkštė tuščia, šeši įtariamieji tyli.',
    suspects: [
      { id: 'dan', emoji: '👨‍🍳', name: line('דָּן', 'Dan', 'Danas'), facts: ['טַבָּח', 'בֶּן 40', 'גָּר בְּתֵל־אָבִיב'] },
      { id: 'noa', emoji: '👩‍⚕️', name: line('נוֹעָה', 'Noa', 'Noa'), facts: ['רוֹפְאָה', 'בַּת 40', 'גָּרָה בְּחֵיפָה'] },
      { id: 'tom', emoji: '👨‍🎓', name: line('תּוֹם', 'Tom', 'Tomas'), facts: ['סְטוּדֶנְט', 'בֶּן 22', 'גָּר בְּחֵיפָה'] },
      { id: 'maja', emoji: '👩‍🎓', name: line('מַאיָה', 'Maja', 'Maja'), facts: ['סְטוּדֶנְטִית', 'בַּת 22', 'גָּרָה בְּתֵל־אָבִיב'] },
      { id: 'avi', emoji: '💂', name: line('אָבִי', 'Avi', 'Avi'), facts: ['שׁוֹמֵר', 'בֶּן 60', 'גָּר בְּחֵיפָה'] },
      { id: 'rivka', emoji: '👵', name: line('רִבְקָה', 'Rivka', 'Rivka'), facts: ['סוֹפֶרֶת', 'בַּת 90', 'גָּרָה בְּאֵילַת'] },
    ],
    clues: [
      { ...line('זֹאת לֹא הַסּוֹפֶרֶת.', 'zot lo ha-soferet', 'Tai ne rašytoja.'), fits: ['dan', 'noa', 'tom', 'maja', 'avi'] },
      { ...line('הוּא מְדַבֵּר עִבְרִית.', 'hu medaber ivrit', 'Jis kalba hebrajiškai. (Jis – vadinasi, vyras!)'), fits: ['dan', 'tom', 'avi'] },
      { ...line('הוּא לֹא גָּר בְּתֵל־אָבִיב.', 'hu lo gar be-Tel Aviv', 'Jis negyvena Tel Avive.'), fits: ['tom', 'avi'] },
      { ...line('הוּא לֹא בֶּן שִׁשִּׁים.', 'hu lo ben šišim', 'Jam ne šešiasdešimt.'), fits: ['tom'] },
    ],
    culprit: 'tom',
    ending: 'Tomas prisipažino: „Studentai visada alkani!“ Rytoj falafelius perka jis.',
  },
  {
    id: 'raktas',
    title: 'Kas paslėpė mokytojos raktą?',
    story: 'Mokytoja Rut negali atrakinti klasės. Kažkas labai nenorėjo diktanto…',
    suspects: [
      { id: 'ana', emoji: '👱‍♀️', name: line('אָנָה', 'Ana', 'Ana'), facts: ['תַּיֶּרֶת', 'רוּסִית, אַנְגְּלִית'] },
      { id: 'pablo', emoji: '🧔', name: line('פַּבְּלוֹ', 'Pablo', 'Pablas'), facts: ['עוֹלֶה חָדָשׁ', 'סְפָרַדִּית, עִבְרִית'] },
      { id: 'sofi', emoji: '👩‍🎨', name: line('סוֹפִי', 'Sofi', 'Sofi'), facts: ['תַּיֶּרֶת', 'צָרְפָתִית, אַנְגְּלִית'] },
      { id: 'marko', emoji: '🤵', name: line('מַרְקוֹ', 'Marko', 'Markas'), facts: ['תַּיָּר', 'אִיטַלְקִית, אַנְגְּלִית'] },
      { id: 'ina', emoji: '👩‍🦰', name: line('אִינָה', 'Ina', 'Ina'), facts: ['עוֹלָה חֲדָשָׁה', 'לִיטָאִית, עִבְרִית'] },
      { id: 'dana', emoji: '👩‍🍳', name: line('דָּנָה', 'Dana', 'Dana'), facts: ['טַבָּחִית', 'עִבְרִית, אַנְגְּלִית'] },
    ],
    clues: [
      { ...line('זֶה לֹא תַּיָּר מֵאִיטַלְיָה.', 'ze lo tajar me-Italija', 'Tai ne turistas iš Italijos.'), fits: ['ana', 'pablo', 'sofi', 'ina', 'dana'] },
      { ...line('הִיא יוֹדַעַת שְׁתֵּי שָׂפוֹת.', 'hi jodaat štei safot', 'Ji moka dvi kalbas. (Ji – vadinasi, moteris!)'), fits: ['ana', 'sofi', 'ina', 'dana'] },
      { ...line('הִיא לֹא מְבִינָה עִבְרִית.', 'hi lo mevina ivrit', 'Ji nesupranta hebrajiškai.'), fits: ['ana', 'sofi'] },
      { ...line('אֲנִי חוֹשֵׁב שֶׁהִיא מְדַבֶּרֶת רוּסִית.', 'ani chošev še-hi medaberet rusit', 'Manau, kad ji kalba rusiškai.'), fits: ['ana'] },
    ],
    culprit: 'ana',
    ending: 'Ana raktą įsidėjo per klaidą: ji nesuprato žodžio מַפְתֵּחַ. Dabar supras visą gyvenimą.',
  },
  {
    id: 'pienas',
    title: 'Kuris katinas išgėrė pieną?',
    story: 'Ant grindų – bala, ant sienos – pėdutės. Visi šeši apsimeta miegantys.',
    suspects: [
      { id: 'shoko', emoji: '🐈‍⬛', name: line('שׁוֹקוֹ', 'Šoko', 'Šoko'), facts: ['חָתוּל גָּדוֹל', 'עַל הַשּׁוּלְחָן'] },
      { id: 'leo', emoji: '🦁', name: line('לֵאוֹ', 'Leo', 'Leo'), facts: ['חָתוּל גָּדוֹל', 'תַּחַת הַשּׁוּלְחָן'] },
      { id: 'bingo', emoji: '🐱', name: line('בִּינְגוֹ', 'Bingo', 'Bingo'), facts: ['חָתוּל קָטָן', 'תַּחַת הַשּׁוּלְחָן'] },
      { id: 'mici', emoji: '😺', name: line('מִיצִי', 'Mici', 'Mici'), facts: ['חֲתוּלָה קְטַנָּה', 'תַּחַת הַכִּיסֵּא'] },
      { id: 'luna', emoji: '😼', name: line('לוּנָה', 'Luna', 'Luna'), facts: ['חֲתוּלָה גְּדוֹלָה', 'תַּחַת הַמִּיטָּה'] },
      { id: 'nala', emoji: '😸', name: line('נָלָה', 'Nala', 'Nala'), facts: ['חֲתוּלָה קְטַנָּה', 'בְּתוֹךְ הַקּוּפְסָה'] },
    ],
    clues: [
      { ...line('בַּקּוּפְסָה אֵין חָלָב.', 'ba-kufsa ein chalav', 'Dėžėje pieno nėra – dėžės gyventoja nekalta.'), fits: ['shoko', 'leo', 'bingo', 'mici', 'luna'] },
      { ...line('הוּא לֹא עַל הַשּׁוּלְחָן.', 'hu lo al ha-šulchan', 'Jis ne ant stalo. (Jis – katinas, ne katė!)'), fits: ['leo', 'bingo'] },
      { ...line('הוּא לֹא קָטָן.', 'hu lo katan', 'Jis nemažas.'), fits: ['leo'] },
    ],
    culprit: 'leo',
    ending: 'Leo įrodymus nusilaižė nuo ūsų. Byla baigta, pieno nebėra.',
  },
  {
    id: 'agurkai',
    title: 'Kas nupirko keturiasdešimt agurkų?',
    story: 'Šaldytuve netelpa niekas kitas. Visa šeima šiandien buvo turguje, bet niekas neprisipažįsta.',
    suspects: [
      { id: 'josef', emoji: '👴', name: line('יוֹסֵף', 'Josef', 'Josefas'), facts: ['סַבָּא', 'הוֹלֵךְ בַּבֹּקֶר', 'בָּרֶגֶל'] },
      { id: 'rivka', emoji: '👵', name: line('רִבְקָה', 'Rivka', 'Rivka'), facts: ['סָבְתָא', 'נוֹסַעַת בַּבֹּקֶר', 'בָּאוֹטוֹבּוּס'] },
      { id: 'dan', emoji: '👨', name: line('דָּן', 'Dan', 'Danas'), facts: ['אַבָּא', 'נוֹסֵעַ בָּעֶרֶב', 'בַּמְּכוֹנִית'] },
      { id: 'maja', emoji: '👩‍🦰', name: line('מַאיָה', 'Maja', 'Maja'), facts: ['אִימָּא', 'הוֹלֶכֶת בָּעֶרֶב', 'בָּרֶגֶל'] },
      { id: 'tom', emoji: '👦', name: line('תּוֹם', 'Tom', 'Tomas'), facts: ['בֵּן', 'נוֹסֵעַ בָּעֶרֶב', 'בָּאוֹטוֹבּוּס'] },
      { id: 'noa', emoji: '👧', name: line('נוֹעָה', 'Noa', 'Noa'), facts: ['בַּת', 'הוֹלֶכֶת בַּבֹּקֶר', 'בָּרֶגֶל'] },
    ],
    clues: [
      { ...line('בָּעֶרֶב אֵין מְלָפְפוֹנִים בַּשּׁוּק.', 'ba-erev ein melafefonim ba-šuk', 'Vakare turguje agurkų nebūna. (Vadinasi, pirko ryte.)'), fits: ['josef', 'rivka', 'noa'] },
      { ...line('הִיא תָּמִיד קוֹנָה יְרָקוֹת.', 'hi tamid kona jerakot', 'Ji visada perka daržoves. (Ji – moteris!)'), fits: ['rivka', 'maja', 'noa'] },
      { ...line('הִיא אַף פַּעַם לֹא נוֹסַעַת בָּאוֹטוֹבּוּס.', 'hi af paam lo nosaat ba-otobus', 'Ji niekada nevažiuoja autobusu.'), fits: ['josef', 'dan', 'maja', 'noa'] },
    ],
    culprit: 'noa',
    ending: 'Noa supainiojo skaičius: norėjo keturių (אַרְבַּע), o paprašė keturiasdešimties (אַרְבָּעִים). Visą savaitę – agurkų salotos!',
  },
];

function Theory() {
  return (
    <>
      <p>
        Pabaigoje – keturios bylos, kuriose prireiks visko, ko išmokote: amžiaus, miestų, profesijų, kalbų, šeimos ir „kur?“. Skaitykite
        įtariamųjų korteles, atverskite įkalčius po vieną ir raskite kaltininką su kuo mažiau įkalčių.
      </p>
      <p>
        Detektyvo patarimas: hebrajų kalba išduoda įtariamojo lytį. <H>הוּא</H> – vyras, <H>הִיא</H> – moteris, ir net
        veiksmažodis pasako tą patį: <H>גָּר</H> ar <H>גָּרָה</H>.
      </p>
    </>
  );
}

export const detektyvas: Theme = {
  id: 'detektyvas',
  title: 'Detektyvas: kas kaltas?',
  he: 'מִי זֶה?',
  summary: 'Keturios linksmos bylos: falafelis, raktas, išgertas pienas ir agurkų kalnas. Skaitykite įkalčius hebrajiškai ir raskite kaltininką.',
  Theory,
  words: [],
  exercises: [{ id: 'bylos', kind: 'detective', label: 'Bylos', cases: CASES }],
};
