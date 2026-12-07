import { fill, line, type Dialog, type Line, type Theme } from './types';

function say(who: string, he: string, tr: string, lt: string): Line & { who: string } {
  return { who, ...line(he, tr, lt) };
}

const BANK: Dialog = {
  scene: 'Banke. Marija atėjo atsidaryti sąskaitos.',
  speakers: {
    p: { he: 'פָּקִיד', lt: 'tarnautojas' },
    m: { he: 'מַרְיָה', lt: 'Marija' },
  },
  lines: [
    say('p', 'שָׁלוֹם, מָה שְׁמֵךְ?', 'šalom, ma šmech?', 'Laba diena, koks jūsų vardas?'),
    say('m', 'שָׁלוֹם, שְׁמִי מַרְיָה.', 'šalom, šmi Marija', 'Laba diena, mano vardas Marija.'),
    say('p', 'מֵאַיִן אַתְּ?', 'meajin at?', 'Iš kur jūs?'),
    say('m', 'אֲנִי מִלִּיטָא. אֲנִי עוֹלָה חֲדָשָׁה.', 'ani mi-Lita. ani ola chadaša', 'Aš iš Lietuvos. Aš nauja imigrantė.'),
    say('p', 'אֵיפֹה אַתְּ גָּרָה?', 'eifo at gara?', 'Kur jūs gyvenate?'),
    say('m', 'אֲנִי גָּרָה בְּחֵיפָה, בִּרְחוֹב הַכַּרְמֶל מִסְפָּר שֶׁבַע.', 'ani gara be-Cheifa, bi-rechov ha-Karmel mispar ševa', 'Gyvenu Haifoje, Karmelio gatvėje Nr. 7.'),
    say('p', 'אַתְּ עוֹבֶדֶת?', 'at ovedet?', 'Ar jūs dirbate?'),
    say('m', 'כֵּן, אֲנִי עוֹבֶדֶת בַּבֹּקֶר בְּבֵית קָפֶה.', 'ken, ani ovedet ba-boker be-veit kafe', 'Taip, ryte dirbu kavinėje.'),
    say('p', 'וּבָעֶרֶב?', 'u-va-erev?', 'O vakare?'),
    say('m', 'בָּעֶרֶב אֲנִי לוֹמֶדֶת עִבְרִית בָּאוּלְפָּן.', 'ba-erev ani lomedet ivrit ba-ulpan', 'Vakare mokausi hebrajų kalbos ulpane.'),
    say('p', 'כָּל הַכָּבוֹד! תְּעוּדַת זֶהוּת, בְּבַקָּשָׁה.', 'kol ha-kavod! teudat zehut, bevakaša', 'Šaunuolė! Tapatybės kortelę, prašau.'),
    say('m', 'הִנֵּה, בְּבַקָּשָׁה.', 'hine, bevakaša', 'Štai, prašom.'),
    say('p', 'תּוֹדָה. וְהִנֵּה כַּרְטִיס אַשְׁרַאי.', 'toda. ve-hine kartis ašrai', 'Ačiū. O štai kredito kortelė.'),
    say('m', 'תּוֹדָה רַבָּה! לְהִתְרָאוֹת.', 'toda raba! lehitraot', 'Labai ačiū! Iki pasimatymo.'),
  ],
};

const ULPAN: Dialog = {
  scene: 'Pirmoji diena ulpane. Mokytoja susipažįsta su mokiniais.',
  speakers: {
    r: { he: 'רוּת', lt: 'Rut, mokytoja' },
    p: { he: 'פַּבְּלוֹ', lt: 'Pablas' },
    i: { he: 'אִינָה', lt: 'Ina' },
  },
  lines: [
    say('r', 'שָׁלוֹם! שְׁמִי רוּת. אֲנִי מוֹרָה בָּאוּלְפָּן.', 'šalom! šmi Rut. ani mora ba-ulpan', 'Labas! Mano vardas Rut. Aš mokytoja ulpane.'),
    say('r', 'מָה שִׁמְךָ?', 'ma šimcha?', 'Koks tavo vardas?'),
    say('p', 'שְׁמִי פַּבְּלוֹ.', 'šmi Pablo', 'Mano vardas Pablas.'),
    say('r', 'נָעִים מְאוֹד, פַּבְּלוֹ. מֵאַיִן אַתָּה?', 'naim meod, Pablo. meajin ata?', 'Malonu susipažinti, Pablai. Iš kur tu?'),
    say('p', 'אֲנִי מֵאַרְגֶנְטִינָה.', 'ani me-Argentina', 'Aš iš Argentinos.'),
    say('r', 'אַתָּה תַּיָּר?', 'ata tajar?', 'Ar tu turistas?'),
    say('p', 'לֹא, אֲנִי עוֹלֶה חָדָשׁ. אֲנִי גָּר בְּמֶרְכַּז קְלִיטָה.', 'lo, ani ole chadaš. ani gar be-merkaz klita', 'Ne, aš naujas imigrantas. Gyvenu imigrantų priėmimo centre.'),
    say('r', 'וּמָה שְׁמֵךְ?', 'u-ma šmech?', 'O koks tavo vardas?'),
    say('i', 'שְׁמִי אִינָה. אֲנִי מִלִּיטָא.', 'šmi Ina. ani mi-Lita', 'Mano vardas Ina. Aš iš Lietuvos.'),
    say('r', 'אַתְּ סְטוּדֶנְטִית?', 'at studentit?', 'Ar tu studentė?'),
    say('i', 'כֵּן. אֲנִי לוֹמֶדֶת פִיזִיקָה וְגַם עִבְרִית.', 'ken. ani lomedet fizika ve-gam ivrit', 'Taip. Studijuoju fiziką ir dar hebrajų kalbą.'),
    say('r', 'זֶה קָשֶׁה?', 'ze kaše?', 'Ar sunku?'),
    say('i', 'פִיזִיקָה – לֹא. עִבְרִית – קְצָת קָשֶׁה!', 'fizika – lo. ivrit – kcat kaše!', 'Fizika – ne. Hebrajų kalba – truputį sunku!'),
  ],
};

const MEETING: Dialog = {
  scene: 'Susitikimas pas draugus Tel Avive.',
  speakers: {
    m: { he: 'מַרְקוּס', lt: 'Markusas' },
    l: { he: 'לֵאָה', lt: 'Lėja' },
  },
  lines: [
    say('m', 'שָׁלוֹם, שְׁמִי מַרְקוּס. מָה שְׁמֵךְ?', 'šalom, šmi Markus. ma šmech?', 'Labas, mano vardas Markusas. Koks tavo vardas?'),
    say('l', 'שְׁמִי לֵאָה. נָעִים מְאוֹד.', 'šmi Lea. naim meod', 'Mano vardas Lėja. Malonu susipažinti.'),
    say('m', 'נָעִים מְאוֹד. אַתְּ גָּרָה בְּתֵל־אָבִיב?', 'naim meod. at gara be-Tel Aviv?', 'Malonu. Ar tu gyveni Tel Avive?'),
    say('l', 'כֵּן, אֲנִי גָּרָה בִּרְחוֹב בֶּן יְהוּדָה. וְאַתָּה?', 'ken, ani gara bi-rechov Ben Jehuda. ve-ata?', 'Taip, gyvenu Ben Jehudos gatvėje. O tu?'),
    say('m', 'אֲנִי לֹא גָּר בְּיִשְׂרָאֵל. אֲנִי תַּיָּר מִגֶּרְמַנְיָה.', 'ani lo gar be-Jisrael. ani tajar mi-Germanija', 'Aš negyvenu Izraelyje. Aš turistas iš Vokietijos.'),
    say('l', 'וְאַתָּה מְטַיֵּיל בְּיִשְׂרָאֵל?', 've-ata metajel be-Jisrael?', 'Ir keliauji po Izraelį?'),
    say('m', 'כֵּן, אֲנִי מְטַיֵּיל בְּאֵילַת וּבִירוּשָׁלַיִם. אַתְּ עוֹבֶדֶת?', 'ken, ani metajel be-Eilat u-vi-Jerušalajim. at ovedet?', 'Taip, keliauju po Eilatą ir Jeruzalę. Ar tu dirbi?'),
    say('l', 'כֵּן, אֲנִי מוֹרָה. אֲנִי עוֹבֶדֶת בַּבֹּקֶר וּבָעֶרֶב.', 'ken, ani mora. ani ovedet ba-boker u-va-erev', 'Taip, aš mokytoja. Dirbu ryte ir vakare.'),
    say('m', 'בַּבֹּקֶר וּבָעֶרֶב? זֶה קָשֶׁה!', 'ba-boker u-va-erev? ze kaše!', 'Ir ryte, ir vakare? Tai sunku!'),
    say('l', 'לֹא, זֶה לֹא קָשֶׁה. אֲנִי מוֹרָה טוֹבָה!', 'lo, ze lo kaše. ani mora tova!', 'Ne, nesunku. Aš gera mokytoja!'),
    say('m', 'כָּל הַכָּבוֹד! לְהִתְרָאוֹת, לֵאָה.', 'kol ha-kavod! lehitraot, Lea', 'Šaunuolė! Iki pasimatymo, Lėja.'),
    say('l', 'לְהִתְרָאוֹת!', 'lehitraot!', 'Iki!'),
  ],
};

const YES_NO = ['כֵּן', 'לֹא'];

export const dialogai: Theme = {
  id: 'dialogai',
  title: 'Dialogai',
  he: 'שִׂיחוֹת',
  summary: 'Trys trumpi pokalbiai – banke, ulpane ir susitikime su draugais. Skaitykite, klausykite ir atsakykite į klausimus.',
  words: [],
  exercises: [
    { id: 'bankas', kind: 'dialog', label: 'Banke', dialog: BANK },
    { id: 'ulpanas', kind: 'dialog', label: 'Ulpane', dialog: ULPAN },
    { id: 'susitikimas', kind: 'dialog', label: 'Susitikimas', dialog: MEETING },
    {
      id: 'klausimai',
      kind: 'fill',
      label: 'Klausimai',
      intro: 'Atsakykite pagal dialogus.',
      items: fill('dialogai', [
        { prompt: 'מֵאַיִן מַרְיָה?', text: 'הִיא ___לִיטָא.', options: ['בְּ', 'מִ'], answer: 'מִ', lt: '– Iš kur Marija? – Ji iš Lietuvos.' },
        { prompt: 'אֵיפֹה מַרְיָה גָּרָה?', text: 'הִיא גָּרָה ___.', options: ['בְּחֵיפָה', 'בְּתֵל־אָבִיב', 'בְּאֵילַת'], answer: 'בְּחֵיפָה', lt: '– Kur gyvena Marija? – Ji gyvena Haifoje.' },
        { prompt: 'מָתַי מַרְיָה עוֹבֶדֶת?', text: 'הִיא עוֹבֶדֶת ___.', options: ['בַּבֹּקֶר', 'בָּעֶרֶב'], answer: 'בַּבֹּקֶר', lt: '– Kada dirba Marija? – Ji dirba ryte.' },
        { prompt: 'מָתַי מַרְיָה לוֹמֶדֶת?', text: 'הִיא לוֹמֶדֶת ___.', options: ['בַּבֹּקֶר', 'בָּעֶרֶב'], answer: 'בָּעֶרֶב', lt: '– Kada mokosi Marija? – Ji mokosi vakare.' },
        { prompt: 'אֵיפֹה מַרְיָה עוֹבֶדֶת?', text: 'הִיא עוֹבֶדֶת ___.', options: ['בַּבַּנְק', 'בְּבֵית קָפֶה', 'בָּאוּלְפָּן'], answer: 'בְּבֵית קָפֶה', lt: '– Kur dirba Marija? – Ji dirba kavinėje.' },
        { prompt: 'מִי רוּת?', text: 'הִיא ___ בָּאוּלְפָּן.', options: ['מוֹרָה', 'תַּלְמִידָה', 'סְטוּדֶנְטִית'], answer: 'מוֹרָה', lt: '– Kas yra Rut? – Ji mokytoja ulpane.' },
        { prompt: 'פַּבְּלוֹ תַּיָּר?', text: '___, הוּא עוֹלֶה חָדָשׁ.', options: YES_NO, answer: 'לֹא', lt: '– Ar Pablas turistas? – Ne, jis naujas imigrantas.' },
        { prompt: 'אֵיפֹה פַּבְּלוֹ גָּר?', text: 'הוּא גָּר ___.', options: ['בְּמֶרְכַּז קְלִיטָה', 'בִּרְחוֹב בֶּן יְהוּדָה', 'בְּחֵיפָה'], answer: 'בְּמֶרְכַּז קְלִיטָה', lt: '– Kur gyvena Pablas? – Jis gyvena imigrantų priėmimo centre.' },
        { prompt: 'מָה אִינָה לוֹמֶדֶת?', text: 'הִיא לוֹמֶדֶת ___ וְגַם עִבְרִית.', options: ['פִיזִיקָה', 'עִבְרִית'], answer: 'פִיזִיקָה', lt: '– Ką studijuoja Ina? – Ji studijuoja fiziką ir dar hebrajų kalbą.' },
        { prompt: 'מַרְקוּס גָּר בְּיִשְׂרָאֵל?', text: '___, הוּא תַּיָּר מִגֶּרְמַנְיָה.', options: YES_NO, answer: 'לֹא', lt: '– Ar Markusas gyvena Izraelyje? – Ne, jis turistas iš Vokietijos.' },
        { prompt: 'אֵיפֹה לֵאָה גָּרָה?', text: 'הִיא גָּרָה ___.', options: ['בְּתֵל־אָבִיב', 'בְּאֵילַת', 'בִּירוּשָׁלַיִם'], answer: 'בְּתֵל־אָבִיב', lt: '– Kur gyvena Lėja? – Ji gyvena Tel Avive.' },
        { prompt: 'מָתַי לֵאָה עוֹבֶדֶת?', text: 'הִיא עוֹבֶדֶת ___.', options: ['רַק בַּבֹּקֶר', 'רַק בָּעֶרֶב', 'בַּבֹּקֶר וּבָעֶרֶב'], answer: 'בַּבֹּקֶר וּבָעֶרֶב', lt: '– Kada dirba Lėja? – Ji dirba ryte ir vakare.' },
        { prompt: 'לֵאָה מוֹרָה טוֹבָה?', text: '___, הִיא מוֹרָה טוֹבָה.', options: YES_NO, answer: 'כֵּן', lt: '– Ar Lėja gera mokytoja? – Taip, ji gera mokytoja.' },
      ]),
    },
  ],
};
