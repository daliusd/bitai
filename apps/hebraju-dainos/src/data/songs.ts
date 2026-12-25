// The Hebrew songs of Spotify's playlist „האלטרנטיב של ישראל“.
// Summaries are written in our own words. The lyrics are copyrighted, so they are not
// stored here: the page links to where they are published.

export interface Word {
  he: string;
  tr: string;
  lt: string;
}

export interface Song {
  /** Place in the playlist, also the id in the URL. */
  n: number;
  he: string;
  tr: string;
  lt: string;
  artist: string;
  spotify: string;
  youtube: string;
  /** Where the words are published: the video's description, or a Shironet page "artist/work". */
  lyrics?: 'youtube' | `${number}/${number}`;
  /** 1 – easy, 3 – hard. */
  level: 1 | 2 | 3;
  about: string;
  tip: string;
  words: Word[];
}

/** "hebrew|transcription|lithuanian" per line. */
function w(text: string): Word[] {
  return text
    .trim()
    .split('\n')
    .map((line) => {
      const [he, tr, lt] = line.trim().split('|');
      return { he, tr, lt };
    });
}

export const SONGS: Song[] = [
  {
    n: 1, he: 'פְּעִימַת לֵב', tr: 'peimat lev', lt: 'Širdies dūžis', artist: 'Eviatar Banai',
    spotify: '2ZYf5fCpr551PoVNAS5KAf', youtube: 'lOJ8lAwUG0A', lyrics: 'youtube', level: 3,
    about: 'Žmogus nori visko iš karto, bet nerimas ir skausmas jį atjungia nuo savęs. Atsakymo jis ieško ne išorėje, o viduje: širdis čia – gyvybės šaltinis, kuriame galima rasti ir Dievą. Patarimas sau paprastas: sustok, išsivirk kavos, palik tarpą. Dainoje skamba ir chasidiška melodija.',
    tip: 'Du daiktavardžiai greta sudaro junginį „ko?“: פְּעִימָה (dūžis) virsta פְּעִימַת, ir gauname פְּעִימַת לֵב – „širdies dūžis“.',
    words: w(`לֵב|lev|širdis
כְּאֵב|keev|skausmas
הַכֹּל|hakol|viskas
קָפֶה|kafe|kava
חוֹמָה|choma|siena, mūras
מַעְיָן|maajan|šaltinis
מַבָּט|mabat|žvilgsnis
אוֹר|or|šviesa
יַעַר|jaar|miškas
רֶוַח|revach|tarpas`),
  },
  {
    n: 3, he: 'יָדַיִם לְמַעְלָה', tr: 'jadajim lemala', lt: 'Rankas aukštyn', artist: 'Patrick Sebag, Berry Sakharof',
    spotify: '3fXWSrbyEX5wT50VGTpgPx', youtube: 'W2h7uFXvcE0', lyrics: 'youtube', level: 1,
    about: 'Daina apie pasitikėjimą tėkme: aiškaus tako nėra, visi esame kelyje, o tai, kas atrodė tikra, nusineša vėjas. Lieka iškelti rankas, žiūrėti į dangų ir gyventi šia diena.',
    tip: 'Poriniai kūno dalių žodžiai turi dviskaitos galūnę -ajim: יָד → יָדַיִם (rankos), עַיִן → עֵינַיִם (akys).',
    words: w(`יָד|jad|ranka
לְמַעְלָה|lemala|aukštyn, viršuje
יוֹם|jom|diena
לַיְלָה|laila|naktis
רוּחַ|ruach|vėjas; dvasia
דֶּרֶךְ|derech|kelias
שְׁבִיל|švil|takas
חֲלוֹם|chalom|sapnas, svajonė
מַיִם|majim|vanduo
נֶפֶשׁ|nefeš|siela
פָּתוּחַ|patuach|atviras`),
  },
  {
    n: 4, he: 'רוֹקֵד', tr: 'roked', lt: 'Šoku', artist: 'Berry Sakharof',
    spotify: '7nyaP7pj6q4aCIlpwUpyEM', youtube: '9cFLxlldvE8', lyrics: 'youtube', level: 2,
    about: 'Į klausimą „kaip laikaisi?“ atsakoma „iš esmės gerai“ – nors ateitis miglota, sunku ir užmigti, ir atsikelti. Šokis čia yra būdas išbūti su savo demonais: šokama taip, lyg niekas nežiūrėtų, net ant žarijų. Albumo viršelyje – 2023 m. spalio 7 d. žuvusio kario nuotrauka.',
    tip: 'Esamasis laikas neturi asmenų: אֲנִי רוֹקֵד – aš šoku, הוּא רוֹקֵד – jis šoka. Keičiasi tik giminė: moteris sako אֲנִי רוֹקֶדֶת.',
    words: w(`רוֹקֵד|roked|šoku, šoka (vyr.)
בְּסֵדֶר|beseder|gerai, tvarkoj
עָתִיד|atid|ateitis
אֵשׁ|eš|ugnis
סִבָּה|siba|priežastis
קָשֶׁה|kaše|sunku; kietas
עַכְשָׁיו|achšav|dabar
תְּהוֹם|tehom|bedugnė
טִפָּה|tipa|lašas
כְּאִלּוּ|keilu|tarsi, lyg
לְבַד|levad|vienas, vienumoje`),
  },
  {
    n: 6, he: 'תְּפִלָּה', tr: 'tfila', lt: 'Malda', artist: 'Karolina, Uri Brauner Kinrot',
    spotify: '4jQ5ypwCpPiu5oqPHwy2SY', youtube: 'WPC1X8yVO2g', lyrics: '5262/66329', level: 1,
    about: 'Asmeniška malda, sudaryta iš trumpų prašymų: padėk matyti ir girdėti, klysti ir verkti, pamiršti ir prisiminti. Dainininkė prašo ne stebuklo, o akimirkos, kai audroje ji jaustųsi mažiau pasimetusi ir stipresnė.',
    tip: 'Puiki daina bendračiai mokytis: עֲזֹר לִי (padėk man) + veiksmažodis su לְ־: לִרְאוֹת – matyti, לִזְכֹּר – prisiminti, לִנְשֹׁם – kvėpuoti.',
    words: w(`לַעֲזֹר|laazor|padėti
לִרְאוֹת|lirot|matyti
לִשְׁמֹעַ|lišmoa|girdėti
לִזְכֹּר|lizkor|prisiminti
לִשְׁכֹּחַ|liškoach|pamiršti
לִבְכּוֹת|livkot|verkti
לִנְשֹׁם|linšom|kvėpuoti
לְחַבֵּק|lechabek|apkabinti
לְהַאֲמִין|lehaamin|tikėti
סְעָרָה|seara|audra
רֶגַע|rega|akimirka`),
  },
  {
    n: 8, he: 'לֹא עַכְשָׁיו', tr: 'lo achšav', lt: 'Ne dabar', artist: 'Alma Zohar, Ollie Danon, PA’AM',
    spotify: '4I3nJKe10IWNeC9bTksYpM', youtube: 'HDti2_0j268', lyrics: 'youtube', level: 2,
    about: 'Du balsai: vienas laukia ir kviečia ateiti dabar, kitas atsako – ne šiame pasaulyje, ne šiame gyvenime. Pabaigoje vis dėlto lieka viltis: ten, kur viskas sudužę, dar gali atsirasti gyvybė.',
    tip: 'Pasakymui „šis“ reikia dviejų artikelių: הָעוֹלָם הַזֶּה – pažodžiui „tas pasaulis tas“, t. y. „šis pasaulis“.',
    words: w(`לֹא|lo|ne
עוֹלָם|olam|pasaulis
מָקוֹם|makom|vieta
גִּלְגּוּל|gilgul|įsikūnijimas, gyvenimas
סִפּוּר|sipur|istorija, pasakojimas
יָרֵחַ|jareach|mėnulis
זָהָב|zahav|auksas
סְפִינָה|sfina|laivas
חַיִּים|chajim|gyvenimas, gyvybė
גֶּבֶר|gever|vyras
מְאֹהָב|meohav|įsimylėjęs`),
  },
  {
    n: 9, he: 'שְׁנֵינוּ בְּיַחַד', tr: 'šnejnu bejachad', lt: 'Mudu kartu', artist: 'Maor Cohen, Peter Roth, Geva Alon',
    spotify: '0knOBiHbPCt85CjokOCvx3', youtube: 'pRZA0Cah5qI', lyrics: 'youtube', level: 1,
    about: 'Nauja Yigalo Bashano ir Itzhako Klepterio dainos versija. Du draugai įsimylėję tą pačią merginą: ji nuostabi, bet šiek tiek drovi ir atsargi, o jie klausia, kada gi ji supras. Tekste nuskamba ir garsioji Herzlio mintis „jei panorėsite, tai ne pasaka“.',
    tip: 'שְׁנֵינוּ = שְׁנַיִם (du) + galūnė -nu (mūsų): „mudu“. Taip pat: שְׁנֵיכֶם – judu, שְׁנֵיהֶם – juodu.',
    words: w(`בְּיַחַד|bejachad|kartu
אֲנִי|ani|aš
אַתָּה|ata|tu (vyr.)
הִיא|hi|ji
יַלְדָּה|jalda|mergaitė
חִיּוּךְ|chijuch|šypsena
מִשְׂחָק|mischak|žaidimas
אַגָּדָה|agada|pasaka, legenda
מָתַי|mataj|kada
אוּלַי|ulaj|galbūt
נֶהְדֶּרֶת|nehederet|nuostabi`),
  },
  {
    n: 10, he: 'שֶׁמֶשׁ שֶׁזּוֹרַחַת בְּסִינַי', tr: 'šemeš šezorachat besinaj', lt: 'Saulė, tekanti Sinajuje', artist: 'Aviv Peck',
    spotify: '3pslexQONUx4UMRZUFH5wf', youtube: 'iMK-o4Uo1Mw', level: 2,
    about: 'Paskelbto dainos teksto rasti nepavyko, todėl turinio nepasakojame. Pavadinimas mini Sinajų – Egipto pusiasalį prie Raudonosios jūros, mėgstamą izraeliečių paplūdimio atostogų vietą. Žodžiai žemėliau – iš pavadinimo ir jo temos.',
    tip: 'Raidelė שֶׁ־ (še) reiškia „kuris, kad“ ir prilimpa prie kito žodžio: שֶׁזּוֹרַחַת – „kuri teka“. Saulė hebrajiškai dažniausiai moteriškos giminės.',
    words: w(`שֶׁמֶשׁ|šemeš|saulė
זוֹרַחַת|zorachat|teka, šviečia (mot.)
סִינַי|sinaj|Sinajus
זְרִיחָה|zricha|saulėtekis
שְׁקִיעָה|škija|saulėlydis
חוֹף|chof|krantas, paplūdimys
מִדְבָּר|midbar|dykuma
חוֹל|chol|smėlis`),
  },
  {
    n: 11, he: 'הָיִיתִי צִפּוֹר', tr: 'hajiti cipor', lt: 'Buvau paukštis', artist: 'Uri Brauner Kinrot, Yaara Shaulian',
    spotify: '2zfRuN9IVyHWhpIMo1s3H5', youtube: 'wNXVmczvWcU', lyrics: 'youtube', level: 2,
    about: 'Moteris svajoja būti paukščiu: pakilti virš aukščiausio kalno, iš kur visi žmonės atrodo maži, ir nebegrįžti. Tuo metu žemėje jos mylimasis išėjo į karą, o ašaros krinta kaip lietus.',
    tip: 'לוּ הָיִיתִי – „jei būčiau“. Neįvykusi sąlyga hebrajiškai sakoma su הָיָה (būti) + esamojo laiko forma: הָיִיתִי עָפָה – „skrisčiau“.',
    words: w(`צִפּוֹר|cipor|paukštis
הַר|har|kalnas
עָנָן|anan|debesis
גֶּשֶׁם|gešem|lietus
אֲדָמָה|adama|žemė
מִלְחָמָה|milchama|karas
דִּמְעָה|dima|ašara
אָהוּב|ahuv|mylimasis
קָטָן|katan|mažas
גָּבוֹהַּ|gavoha|aukštas
לַחֲזֹר|lachazor|grįžti`),
  },
  {
    n: 12, he: 'עָטוּף בְּרַחֲמִים', tr: 'atuf berachamim', lt: 'Apgaubtas gailestingumo', artist: 'Ehud Banai',
    spotify: '02U99OwJxG2aNZHB1uZXm3', youtube: 'TqrcaL8BhvI', lyrics: 'youtube', level: 2,
    about: 'Tėvas kalbasi su dar negimusiu vaiku – daina gimė įkvėpta pirmosios dukters echoskopijos. Įsčiose ramu ir saugu, o laukia ryški šviesa, alkis ir skausmas. Tėvas prašo neskubėti ir žada laukti ištiestomis rankomis.',
    tip: 'רַחֲמִים (gailestingumas) giminiuojasi su רֶחֶם (įsčios) – dainoje apie nėštumą tas ryšys ypač gražus.',
    words: w(`עָטוּף|atuf|apgaubtas, suvyniotas
רַחֲמִים|rachamim|gailestingumas
כָּחֹל|kachol|mėlynas
סוֹד|sod|paslaptis
רָגוּעַ|ragua|ramus
אִמָּא|ima|mama
תָּמִיד|tamid|visada
רָעֵב|raev|alkanas
חָזָק|chazak|stiprus
אֱמֶת|emet|tiesa
לְמַהֵר|lemaher|skubėti`),
  },
  {
    n: 13, he: 'מַעְיָן', tr: 'maajan', lt: 'Šaltinis', artist: 'Hila Ruach, Korin Allal',
    spotify: '2sU36ECoIsfK3wEYlAJ8ar', youtube: '-weul13pdqc', lyrics: '862/5226', level: 2,
    about: 'Korin Allal klasika (žodžiai Chanos Goldberg), čia atliekama duetu. Vardijami tamsūs vaizdai – vienatvė, baimė, miško ragana, varnas ant lango, – kol iš paties žmogaus vidaus prasiveržia šaltinis ir jis pasijunta vis stipresnis.',
    tip: 'Sandūra כְּשֶׁ־ (kše) reiškia „kai“: כְּשֶׁהָרוּחַ – „kai vėjas“. Beveik kiekviena dainos mintis prasideda juo.',
    words: w(`רוּחַ|ruach|vėjas; dvasia
נְשָׁמָה|nešama|siela
חֹשֶׁךְ|chošech|tamsa
פַּחַד|pachad|baimė
מְכַשֵּׁפָה|mechašefa|ragana
עוֹרֵב|orev|varnas
חַלּוֹן|chalon|langas
חַד|chad|aštrus
אָסוֹן|ason|nelaimė
יוֹתֵר|joter|daugiau, labiau`),
  },
  {
    n: 15, he: 'אֶרֶץ אַחַת', tr: 'erec achat', lt: 'Viena žemė', artist: 'Karolina',
    spotify: '61XtpYkQFiUlyvNhzfqOqq', youtube: 'irc_BEkOtuU', lyrics: 'youtube', level: 3,
    about: 'Meilės daina mažai, saulės išdegintai šaliai, kurios gyventojai nusivylę žvelgia į tolimą viltį. Dainininkė prašo dangaus palaimos ir lietaus, o senolė paduoda jai vandens ir paprašo dainuoti šalies garbei.',
    tip: 'אֶרֶץ – moteriškos giminės, nors neturi galūnės -a, todėl אֶרֶץ אַחַת (viena), אֶרֶץ קְטַנָּה (maža).',
    words: w(`אֶרֶץ|erec|žemė, šalis
תִּקְוָה|tikva|viltis
שָׁמַיִם|šamajim|dangus
יָם|jam|jūra
נָהָר|nahar|upė
בְּרָכָה|bracha|palaima, palaiminimas
שַׁעַר|šaar|vartai
אַהֲבָה|ahava|meilė
סָבְתָא|savta|močiutė
שִׁיר|šir|daina, eilėraštis
צִמָּאוֹן|cimaon|troškulys`),
  },
  {
    n: 17, he: 'גּוֹרָל (שְׁלוֹשָׁה כּוֹכָבִים)', tr: 'goral (šloša kochavim)', lt: 'Likimas (trys žvaigždės)', artist: 'Ilai Ashdot',
    spotify: '6Gwf5xZ6MXr1Kc0y5LGCkC', youtube: 'iKLEcSE1Qis', level: 2,
    about: 'Paskelbto dainos teksto rasti nepavyko, todėl turinio nepasakojame. Įdomybė prie pavadinimo: pagal žydų tradiciją trys danguje pasirodžiusios žvaigždės reiškia, kad šabas baigėsi. Žodžiai žemiau – iš pavadinimo ir jo temos.',
    tip: 'כּוֹכָב – vyriškos giminės, tad skaitvardis yra שְׁלוֹשָׁה (su galūne -a!). Hebrajų skaitvardžiuose galūnės „apverstos“.',
    words: w(`גּוֹרָל|goral|likimas
שְׁלוֹשָׁה|šloša|trys (vyr.)
כּוֹכָב|kochav|žvaigždė
כּוֹכָבִים|kochavim|žvaigždės
שָׁמַיִם|šamajim|dangus
לַיְלָה|laila|naktis
מַזָּל|mazal|sėkmė; zodiako ženklas
שַׁבָּת|šabat|šabas, šeštadienis`),
  },
  {
    n: 18, he: 'שְׁלוֹשָׁה יָמִים וְחֶדֶר', tr: 'šloša jamim vecheder', lt: 'Trys dienos ir kambarys', artist: 'Rona Kenan',
    spotify: '77gLzL7HAimJ5rpdg683Vv', youtube: 'x52jk2aMxns', lyrics: '885/67635', level: 3,
    about: 'Dvi moterys tris dienas užsidariusios kambaryje po to, kai kažkas tarp jų sulūžo. Kaltė aprašoma tarsi teismas: renkami įrodymai, duodami parodymai, laukiama nuosprendžio. Dainininkė vis kartoja, kaip gailisi ir norėtų būti kitokia.',
    tip: 'אֲנִי מִצְטַעֶרֶת – „atsiprašau, gailiuosi“ sako moteris; vyras sakytų אֲנִי מִצְטַעֵר.',
    words: w(`חֶדֶר|cheder|kambarys
יָמִים|jamim|dienos
שֶׁקֶר|šeker|melas
אַשְׁמָה|ašma|kaltė
נֶחָמָה|nechama|paguoda
סֶלַע|sela|uola
קִיר|kir|siena
מִצְטַעֶרֶת|mictaeret|gailisi, atsiprašo (mot.)
הַלְוַאי|halevaj|o kad
אַחֶרֶת|acheret|kitokia; kitaip
שֶׁקֶט|šeket|tyla`),
  },
  {
    n: 19, he: 'הַבַּחוּרָה מֵהַפִּיצָה', tr: 'habachura mehapica', lt: 'Mergina iš picerijos', artist: 'קיקי מלינקי (Kiki Malinki)',
    spotify: '0cJpz66wMAfuGBH0alnZ3V', youtube: 'H_CF22eYu40', level: 1,
    about: 'Dainininkė pastebi merginą iš picerijos, perkančią maisto produktus. Pasakyti lyg ir nėra ko, bet norisi papasakoti viską, kas nutiko šiandien ir vakar, o kai ji priartėja – sunku kvėpuoti. Galbūt tai tik laiko klausimas. (Santrauka – pagal automatinius „YouTube“ subtitrus, tad gali būti netiksli.)',
    tip: 'Priešdėlis מֵ־ / מִ־ reiškia „iš“: מֵהַפִּיצָה – „iš picos (picerijos)“. Kasdien taip nusakomas žmogus pagal vietą.',
    words: w(`בַּחוּרָה|bachura|mergina
פִּיצָה|pica|pica; picerija
יְרָקוֹת|jerakot|daržovės
חַלָּה|chala|chala (šabo pyragas)
הַיּוֹם|hajom|šiandien
אֶתְמוֹל|etmol|vakar
לְסַפֵּר|lesaper|papasakoti
שְׂפָתַיִם|sfatajim|lūpos
זְמַן|zman|laikas
חֻלְצָה|chulca|marškinėliai`),
  },
  {
    n: 20, he: 'אִם נוֹתַרְנוּ נֹאהַב', tr: 'im notarnu nohav', lt: 'Jei likome – mylėsime', artist: 'Dana Berger',
    spotify: '5qTc8bd77U6gGOVnV8ztLG', youtube: 'qkcpT7tc5J0', lyrics: 'youtube', level: 1,
    about: 'Rašytojo Eshkolo Nevo eilės, sudėtos iš trumpų porų „jei…, tai…“: jei keisti, tai visą pasaulį, jei klysti, tai dabar. Išvada viena – jei jau likome gyvi, mylėkime.',
    tip: 'Visa daina laikosi ant אִם… אָז… („jei…, tai…“). Pabandykite sugalvoti savo: אִם קָפֶה, אָז עַכְשָׁיו!',
    words: w(`אִם|im|jei
אָז|az|tai, tada
לְשַׁנּוֹת|lešanot|keisti
לִרְקֹד|lirkod|šokti
לִנְסֹעַ|linsoa|važiuoti
לַחְלֹם|lachalom|svajoti, sapnuoti
גְּבוּל|gvul|siena, riba
שָׁלוֹם|šalom|taika; labas
נַעֲלַיִם|naalajim|batai
רָחוֹק|rachok|toli
גַּל|gal|banga`),
  },
  {
    n: 22, he: 'מַשֶּׁהוּ מָתוֹק', tr: 'mašehu matok', lt: 'Kažkas saldaus', artist: 'Koevary',
    spotify: '29W0TVOh6BzO622HanwClr', youtube: '8I-CBw0IQFY', level: 1,
    about: 'Paskelbto dainos teksto rasti nepavyko, todėl turinio nepasakojame. Užtat pavadinimas – praverčianti frazė: taip kavinėje galima paprašyti ko nors saldaus. Žodžiai žemiau – iš pavadinimo ir jo temos.',
    tip: 'Hebrajiškai būdvardis eina po daiktavardžio ar įvardžio: מַשֶּׁהוּ מָתוֹק – „kažkas saldus“, עוּגָה מְתוּקָה – „saldus pyragas“.',
    words: w(`מַשֶּׁהוּ|mašehu|kažkas (daiktas)
מָתוֹק|matok|saldus
מְתוּקָה|metuka|saldi
מִישֶׁהוּ|mišehu|kažkas (žmogus)
סֻכָּר|sukar|cukrus
דְּבַשׁ|dvaš|medus
עוּגָה|uga|pyragas, tortas
מַר|mar|kartus`),
  },
  {
    n: 23, he: 'בּוֹאִי נַרְגִּישׁ אֶת זֶה', tr: 'boi nargiš et ze', lt: 'Ateik, pajuskime tai', artist: 'Roy Rieck, ECHO, Guy Moses, Nitzan Eisenberg, Orel',
    spotify: '1nJ4abP7EBzDQGRHWeK1QX', youtube: 'G098dTFkzYw', lyrics: 'youtube', level: 2,
    about: 'Žaismingas flirto duetas iki aušros: nieko nereikia įrodinėti, nieko neplanuoti, svarbi tik ši naktis ir ši akimirka. Daug šnekamosios kalbos ir angliškų intarpų.',
    tip: 'בּוֹאִי (moteriai) ir בּוֹא (vyrui) – „ateik“, bet prieš būsimąjį laiką tai „nagi, eime“: בּוֹאִי נַרְגִּישׁ – „nagi pajuskime“.',
    words: w(`בּוֹאִי|boi|ateik; nagi (moteriai)
לְהַרְגִּישׁ|lehargiš|jausti
בֹּקֶר|boker|rytas
בְּלִי|bli|be
רַק|rak|tik
מַזְגָן|mazgan|kondicionierius
בְּגָדִים|bgadim|drabužiai
קַסְדָּה|kasda|šalmas
מוּכָן|muchan|pasiruošęs
הַתְחָלָה|hatchala|pradžia
אֵין|ejn|nėra`),
  },
  {
    n: 24, he: 'פַּלְמָחִים', tr: 'palmachim', lt: 'Palmachimas', artist: 'Mika Tal, קותי (Kutiman)',
    spotify: '2gCP6M3zEPGqecDPPASkCK', youtube: 'OwovKvaSsgw', lyrics: 'youtube', level: 2,
    about: 'Vasaros pabaiga Palmachimo paplūdimyje į pietus nuo Tel Avivo. Mergina laukia, prisimena, ko nespėjo pasakyti, ir prašo nuvežti ją prie bangų. Net jei tai pabaiga, kiekviename krante jis lieka su ja.',
    tip: 'קַח אוֹתִי – „paimk mane, nuvežk mane“. אוֹתִי yra kryptinis „mane“, o לִי – „man“.',
    words: w(`קַיִץ|kajic|vasara
סוֹף|sof|pabaiga
גַּלִּים|galim|bangos
חוֹף|chof|krantas, paplūdimys
דֶּגֶל|degel|vėliava
שָׁעוֹת|šaot|valandos
שְׁטֻיּוֹת|štujot|niekai, kvailystės
מִשְׁאָלָה|mišala|noras
נוֹף|nof|vaizdas, peizažas
עָמֹק|amok|gilus`),
  },
  {
    n: 25, he: 'עַד שֶׁיָּרְדוּ דְּמָעוֹת', tr: 'ad šejardu dmaot', lt: 'Kol ištryško ašaros', artist: 'Assaf Amdursky',
    spotify: '6L2JIHrrytMYeJIaSOcIdQ', youtube: 'qJ5F5TbcBuY', lyrics: '150/65492', level: 3,
    about: 'Aistringa meilės naktis mieste, pasakojama trumpais kaip kino kadrai vaizdais. Mylimoji – jausmų traukinys, o jis be šarvų ištirpsta jos žvilgsnyje, iki ašarų.',
    tip: 'Ašaros hebrajiškai „nusileidžia“: יָרְדוּ דְּמָעוֹת, kaip ir lietus – יוֹרֵד גֶּשֶׁם.',
    words: w(`עַד|ad|iki, kol
דְּמָעוֹת|dmaot|ašaros
רַכֶּבֶת|rakevet|traukinys
רֶגֶשׁ|regeš|jausmas
אֲוִיר|avir|oras
נְשִׁימָה|nešima|įkvėpimas, kvėpavimas
עִיר|ir|miestas
פֶּה|pe|burna
כִּשּׁוּף|kišuf|kerai
תַּפְקִיד|tafkid|vaidmuo
עוֹר|or|oda`),
  },
  {
    n: 26, he: 'מִי אֲנִי מָה אֲנִי מָה אֲנִי עוֹשֶׂה פֹּה', tr: 'mi ani, ma ani, ma ani ose po', lt: 'Kas aš, koks aš, ką aš čia veikiu', artist: 'אבנר טואג (Avner Tueg)',
    spotify: '7IvjKMzyMgfJIEO1cBn2ze', youtube: 'rquljHOU2_4', lyrics: '21043/66042', level: 2,
    about: 'Egzistencinis klausimas prie vairo: važiuoji valandų valandas ir staiga minčių „o jeigu būtų kitaip“ auka tampi tu pats. Stovima ant uolos krašto, žiūrima gilyn – bet kristi neplanuojama.',
    tip: 'Pavadinimas moko trijų klausimų: מִי – kas (žmogus), מָה – kas, ką (daiktas), פֹּה – čia.',
    words: w(`מִי|mi|kas (apie žmogų)
מָה|ma|kas, ką
עוֹשֶׂה|ose|daro, veikia (vyr.)
פֹּה|po|čia
דֹּב|dov|meška
קָרוֹב|karov|arti
מַחְשָׁבוֹת|machšavot|mintys
לֶחֶם|lechem|duona
חֶמְאָה|chema|sviestas
שֻׁלְחָן|šulchan|stalas
לִפֹּל|lipol|kristi`),
  },
  {
    n: 27, he: 'כּוֹתֵב שִׁירֵי פְּרֵדָה', tr: 'kotev širej preda', lt: 'Rašau išsiskyrimo dainas', artist: 'Rotem Shafran',
    spotify: '7AZHHG5GcjASyOWv11OBQ1', youtube: 'UMv_tTw3ZV8', lyrics: '23412/65847', level: 2,
    about: 'Ironiška išpažintis: mylimoji guli šalia, o jis jau slapta rašo dainą apie išsiskyrimą, nes kartą nudegė ir nebemoka nesibaiminti. Santykiai vos prasidėjo, o jo galvoje jau baigiasi.',
    tip: 'שִׁירִים (dainos) junginyje netenka -im: שִׁירֵי פְּרֵדָה – „išsiskyrimo dainos“. Taip pat: יְמֵי שִׁשִּׁי – penktadieniai.',
    words: w(`כּוֹתֵב|kotev|rašo, rašau (vyr.)
שִׁירִים|širim|dainos, eilėraščiai
פְּרֵדָה|preda|išsiskyrimas
פְּסַנְתֵּר|psanter|fortepijonas
דֶּלֶת|delet|durys
שַׁרְווּל|šarvul|rankovė
קְלָפִים|klafim|kortos
תָּמִים|tamim|naivus
בַּיִת|bajit|namai; dainos posmas
חֲרָדוֹת|charadot|nerimas (dgs.)
בְּקֹשִׁי|bekoši|vos, sunkiai`),
  },
  {
    n: 28, he: 'יֶשְׁנָם יָמִים', tr: 'ješnam jamim', lt: 'Būna dienų', artist: 'יושי (Yoshi)',
    spotify: '4XVhvCZ61rqSeg6cgArJNz', youtube: '8zHTP-L6dOc', lyrics: 'youtube', level: 3,
    about: 'Nauja Yoramo Taharlevo ir Chanano Yovelio klasikos versija. Neramią dieną žmogus nori liesti žolę ir žemę, eiti pažįstamu taku tarp krokų. Jis meldžia, kad saulė jam vėl parodytų kelią, ir svarsto, ar sugrįžusį jį dar atpažins žmonės ir gėlės.',
    tip: 'יֶשְׁנָם – iškilmingesnė יֵשׁ (yra) forma. Kasdien sakytume יֵשׁ יָמִים.',
    words: w(`תְּפִלָּה|tfila|malda
עֵשֶׂב|esev|žolė
פֶּרַח|perach|gėlė
כַּרְכֹּם|karkom|krokas; ciberžolė
אֲנָשִׁים|anašim|žmonės
יֹפִי|jofi|grožis; puiku!
מַסָּע|masa|kelionė
שׁוּב|šuv|vėl
מִשְׁעוֹל|mišol|takelis
רִאשׁוֹנָה|rišona|pirma, pirmoji
עֶרֶב|erev|vakaras; išvakarės`),
  },
  {
    n: 30, he: 'נִצָּן', tr: 'nican', lt: 'Pumpuras', artist: 'רעש לבן (Raash Lavan), Daniela Spector',
    spotify: '47OCPqYwCd6b4UNVsj64OJ', youtube: 'aU_u6d1SBLo', lyrics: 'youtube', level: 2,
    about: 'Trumpa daina-palyginimas: rytoj tapsi gražia gėle, tik šiandien dar nesi subrendęs – o neišsiskleidęs pumpuras negali būti nuvytęs. Žemė tyli ir savaime užgydo įtrūkimus, o skaidri ašara geriau už drumstą vandenį.',
    tip: 'Žodis יְפֵהפֶה („labai gražus“) sudarytas pakartojant: יָפֶה → יְפֵהפֶה. Taip hebrajų kalba kartais stiprina savybę.',
    words: w(`נִצָּן|nican|pumpuras
מָחָר|machar|rytoj
הַיּוֹם|hajom|šiandien
פֶּרַח|perach|gėlė
יְפֵהפֶה|jefefe|labai gražus
בָּשֵׁל|bašel|prinokęs, subrendęs
קָמֵל|kamel|vystantis, nuvytęs
שְׁתִיקָה|štika|tylėjimas
שָׁקוּף|šakuf|skaidrus
עָדִיף|adif|geriau, pranašesnis`),
  },
  {
    n: 32, he: 'כִּשּׁוּף נֶגְדִּי', tr: 'kišuf negdi', lt: 'Priešnuodis kerams', artist: 'Monica Sex',
    spotify: '09zklQ120q209D3xXGrKnZ', youtube: 'Vhuk0sKXqlI', lyrics: 'youtube', level: 3,
    about: 'Šimtas aukštų tamsos, o žmogus vis tiek mato ir girdi. Vaikas auga savo kvartale lyg negyvenamoje saloje, svajonės dūžta nuo pinigų kūjo, ir jis ieško kerų, kurie nuimtų užkeikimą ir jį pažadintų.',
    tip: 'נֶגֶד – „prieš“, נֶגְדִּי – „priešingas, atsakomasis“. Pažodžiui pavadinimas – „kontrakerai“.',
    words: w(`כִּשּׁוּף|kišuf|kerai, užkeikimas
נֶגֶד|neged|prieš
קוֹמָה|koma|aukštas (pastato)
מֵאָה|mea|šimtas; amžius
שְׁכוּנָה|šchuna|kvartalas, rajonas
יֶלֶד|jeled|vaikas, berniukas
כֶּסֶף|kesef|pinigai; sidabras
פַּטִּישׁ|patiš|plaktukas
אִי|i|sala
רֶגֶל|regel|koja
אֹפֶק|ofek|horizontas`),
  },
  {
    n: 33, he: 'אֶפְשָׁר לִנְשֹׁם', tr: 'efšar linšom', lt: 'Galima kvėpuoti', artist: 'יושי (Yoshi)',
    spotify: '7fGTtXyysdzxbtOSjlWWuj', youtube: 'u_O6hwFcAT8', lyrics: '22280/65836', level: 2,
    about: 'Vieną dieną viskas apsivertė, pasaulis pasidarė keistas, o sapnai nebeaplanko. Bet du žmonės kartu priima tai, kas ateis, ir po daugybės baltų, t. y. bemiegių, naktų pagaliau vėl galima įkvėpti.',
    tip: 'אֶפְשָׁר + bendratis – „galima, įmanoma“: אֶפְשָׁר לִנְשֹׁם. Klausiant praverčia visur: אֶפְשָׁר קָפֶה? – „Galima kavos?“',
    words: w(`אֶפְשָׁר|efšar|galima
לִנְשֹׁם|linšom|kvėpuoti
יוֹדֵעַ|jodea|žino, žinau (vyr.)
מְצִיאוּת|meciut|tikrovė
אָפֹר|afor|pilkas
מוּזָר|muzar|keistas
פֶּרֶק|perek|serija, skyrius
לָבָן|lavan|baltas
שֹׁרָשִׁים|šorašim|šaknys
זִכְרוֹנוֹת|zichronot|prisiminimai
סֻכָּה|suka|palapinė (Sukoto)`),
  },
  {
    n: 36, he: 'אֲבָל אַתְּ', tr: 'aval at', lt: 'Bet tu', artist: 'Meir Banai, Eviatar Banai',
    spotify: '5ogS9Gv62PA9a8h3nL2bEX', youtube: '7VJ4piwmauA', lyrics: '497/8337', level: 1,
    about: 'Yossi Banai žodžiai; archyvinis a. a. Meiro Banai įrašas sujungtas su brolio Eviataro balsu. Trijuose posmuose pasakotojas išgirsta beveik visas istorijas, išvaikšto beveik visas keliones, susapnuoja beveik visus sapnus – bet gražiausia iš visų yra ji.',
    tip: 'Aukščiausiasis laipsnis: הֲכִי + būdvardis: הֲכִי יָפֶה – „gražiausias“. Paprasta, pasikartojanti daina – gera pradžia.',
    words: w(`אֲבָל|aval|bet
אַתְּ|at|tu (mot.)
סִפּוּר|sipur|istorija, pasakojimas
מַסָּע|masa|kelionė
חֲלוֹם|chalom|sapnas, svajonė
יָפֶה|jafe|gražus
הֲכִי|hachi|labiausiai (aukšč. laipsnis)
כִּמְעַט|kimat|beveik
כְּבָר|kvar|jau
שָׁמַעְתִּי|šamati|girdėjau
רָאִיתִי|raiti|mačiau`),
  },
  {
    n: 37, he: 'אַשְׁכָּרָה מָה שֶׁקָּרָה', tr: 'aškara ma šekara', lt: 'Tikrai taip ir nutiko', artist: 'Gon Ben Ari, מקהלת זולת (Zulat Choir), פז דמארי (Paz Damari)',
    spotify: '1S8hoTrnprqQLWKKk7FXs1', youtube: 'Q2JJFbUEzIg', lyrics: 'youtube', level: 3,
    about: 'Ilgas pokalbis bare: jis gedi po skyrybų, ji – po brolio žūties. Juodas humoras, gėrimai ir staigūs prisiminimai. Abu bando suvokti, kad tai iš tikrųjų įvyko ir „rojaus sodo“ nebesugrąžinsi. Tekste minima savižudybė ir narkotikai.',
    tip: 'אַשְׁכָּרָה – slengo žodis iš arabų kalbos: „tikrai, rimtai“. Tekstas pilnas gatvės kalbos, tad tinka pažengusiems.',
    words: w(`אַשְׁכָּרָה|aškara|tikrai, rimtai (sleng.)
קָרָה|kara|nutiko
אָח|ach|brolis
אָחוֹת|achot|sesuo
גַּן עֵדֶן|gan eden|rojus, Edeno sodas
כּוֹס|kos|taurė, stiklinė
קֶרַח|kerach|ledas
מִשְׁמֶרֶת|mišmeret|pamaina
גְּבָרִים|gvarim|vyrai
לְהַשְׁווֹת|lehašvot|palyginti
יַאלְלָה|jala|nagi, varom (sleng.)`),
  },
  {
    n: 39, he: 'אֱלֹהַיי, תִּשְׁמֹר עָלֶיהָ', tr: 'elohaj, tišmor aleha', lt: 'Dieve mano, saugok ją', artist: 'Sun Tailor, OREL',
    spotify: '1EhbFzRdQzxJSWNPCI5t1I', youtube: '2Rxe5KkTrGE', lyrics: 'youtube', level: 1,
    about: 'Vyras palieka mylimąją be aiškios priežasties, su paslaptimi, kurią ji turbūt nujaučia. Pats nebegalėdamas ja rūpintis, jis prašo Dievo ją saugoti. Trumpas ir lėtas tekstas – tinka pradedantiesiems.',
    tip: 'לִשְׁמֹר עַל – „saugoti (ką)“. Prielinksnis עַל gauna galūnes: עָלַי – mane, עָלֶיהָ – ją, עָלָיו – jį.',
    words: w(`אֱלֹהִים|elohim|Dievas
לִשְׁמֹר|lišmor|saugoti
עָלֶיהָ|aleha|ją (saugoti); ant jos
סִבָּה|siba|priežastis
כְּבִישׁ|kviš|plentas, kelias
סוֹד|sod|paslaptis
צֵל|cel|šešėlis
אִישׁ|iš|vyras, žmogus
שָׁבוּר|šavur|sudužęs, palūžęs
פַּעַם|paam|kartą, kadaise
תְּחוּשָׁה|tchuša|pojūtis`),
  },
  {
    n: 40, he: 'הַנְּפִילָה', tr: 'hanefila', lt: 'Nuopuolis', artist: 'Alma Gov',
    spotify: '6tBVF2sMUZZqnFs4zvT1U1', youtube: 'e9hlj9C3u1w', lyrics: '23383/66937', level: 1,
    about: 'Akimirka prieš kritimą: kelias atgal užmirštas, žvaigždės apleido, nebėra kas valdo. Gal kai visa tai baigsis, du žmonės susitiks jau kitokie – vadinkime tai likimu arba sėkme.',
    tip: 'Būsimasis laikas poromis: תִּפְגֹּשׁ – tu sutiksi, אֶפְגֹּשׁ – aš sutiksiu. Priešdėlis parodo asmenį.',
    words: w(`נְפִילָה|nefila|kritimas, nuopuolis
זוֹכֶרֶת|zocheret|prisimena, atsimenu (mot.)
חֲזָרָה|chazara|atgal
הַתְחָלָה|hatchala|pradžia
שְׁלִיטָה|šlita|kontrolė, valdymas
בַּרְבּוּר|barbur|gulbė
בָּרוּר|barur|aišku
גּוֹרָל|goral|likimas
מַזָּל|mazal|sėkmė
אוּלַי|ulaj|galbūt
אַחֵר|acher|kitas, kitoks`),
  },
  {
    n: 41, he: 'דִּינָה', tr: 'dina', lt: 'Dina', artist: 'Anat Moshkovski',
    spotify: '5XmwcmebBMGaPrI7UPedDj', youtube: 'Xk9KhSldpyE', level: 2,
    about: 'Paskelbto dainos teksto rasti nepavyko. Pasak Izraelio radijo „Kan“, daina parašyta iš vyro, įstrigusio sudėtinguose ir priklausomybės kupinuose santykiuose, perspektyvos. Žodžiai žemiau – iš šios temos.',
    tip: 'Dina – biblinis vardas, Jokūbo ir Lėjos duktė. Siejamas su šaknimi ד־י־ן (teisti), iš kurios ir דִּין – teismas, įstatymas.',
    words: w(`דִּינָה|dina|Dina (vardas)
שֵׁם|šem|vardas
גֶּבֶר|gever|vyras
אִשָּׁה|iša|moteris; žmona
קֶשֶׁר|kešer|ryšys
מְסֻבָּךְ|mesubach|sudėtingas
אַהֲבָה|ahava|meilė
דַּקָּה|daka|minutė
שְׁנִיָּה|šnija|sekundė; antra`),
  },
  {
    n: 42, he: 'לֵב לָבָן', tr: 'lev lavan', lt: 'Balta širdis', artist: 'Shuli Rand',
    spotify: '6MG1IJFvf8OoZRRUTFMEAa', youtube: 'c_rx1efu52w', lyrics: '939/65399', level: 3,
    about: 'Padėka Dievui ir žmonai: vyras, jau praradęs viltį, tarsi grįžta iš dykumos širdies ir beldžiasi į mylimosios duris. Ji – atversta knyga ir kartu mįslė. Stilius artimas Giesmių giesmei, o autorius remiasi rabio Nachmano mokymu apie dėkingumą.',
    tip: 'לֵב לָבָן – žodžių žaismas: לֵב (širdis) slypi ir žodyje לָבָן (baltas), abu prasideda raidėmis ל־ב.',
    words: w(`אֲהוּבָה|ahuva|mylimoji
לָבָן|lavan|baltas
דֶּלֶת|delet|durys
מִדְבָּר|midbar|dykuma
שִׂמְלָה|simla|suknelė
סֵפֶר|sefer|knyga
חִידָה|chida|mįslė
נֵרוֹת|nerot|žvakės
חֵן|chen|žavesys, malonė
דְּבַשׁ|dvaš|medus
חָלָב|chalav|pienas`),
  },
  {
    n: 43, he: 'נִשְׁאֶרֶת בַּמָּקוֹם', tr: 'nišeret bamakom', lt: 'Lieku vietoje', artist: 'Daniel Rubin',
    spotify: '4wucsSEnug25nNbFKti9lm', youtube: 'iY19-o6PrwY', lyrics: '20315/64038', level: 1,
    about: 'Keren Ann dainos hebrajiška versija. Potvyniai ir atoslūgiai, draugai ateina ir išeina, o ji lieka vietoje: šnabžda, kai žmonės praeina pro šalį, nes nutolti lengviau nei ištiesti ranką.',
    tip: 'Pora, kurią verta įsiminti kartu: בָּאִים הוֹלְכִים – „ateina, išeina“. Hebrajiškai jungtuko „ir“ čia galima ir nesakyti.',
    words: w(`נִשְׁאֶרֶת|nišeret|lieka, lieku (mot.)
מָקוֹם|makom|vieta
חֲבֵרִים|chaverim|draugai
פִּתְאוֹם|pitom|staiga
אֲגַם|agam|ežeras
נָהָר|nahar|upė
סוֹדוֹת|sodot|paslaptys
לוֹחֶשֶׁת|lochešet|šnabžda (mot.)
קַל|kal|lengvas, lengva
גֵּאוּת|geut|potvynis (jūros)
חֲרָטָה|charata|gailestis, apgailestavimas`),
  },
  {
    n: 44, he: 'חָלַמְתִּי שֶׁאַתָּה פֹּה', tr: 'chalamti šeata po', lt: 'Sapnavau, kad tu čia', artist: 'Jane Bordeaux',
    spotify: '7zpZ8m6qH0NJOgI4NmbtA1', youtube: 'Sjv69ZyMlr8', lyrics: '16534/65950', level: 3,
    about: 'Karo metu parašyta daina, skirta žuvusiam Tomui Rotshteinui ir jo būriui. Apie gražią kartą, kuri buvo pažadas, o moka karo kainą, ir apie ilgesį, savaitė po savaitės. Viltis – kad visi vaikai grįš namo ir vėl bus rašomos dainos apie meilę.',
    tip: 'גַּעְגּוּעַ – „ilgesys“, kasdien dažniau daugiskaita: גַּעְגּוּעִים. „Ilgiuosi tavęs“ – אֲנִי מִתְגַּעְגֵּעַ אֵלַיִךְ.',
    words: w(`חָלַמְתִּי|chalamti|sapnavau, svajojau
דּוֹר|dor|karta
הַבְטָחָה|havtacha|pažadas
כְּתֵפַיִם|ktefajim|pečiai
שָׁבוּעַ|šavua|savaitė
תְּקוּפָה|tkufa|laikotarpis
גַּעְגּוּעַ|gaagua|ilgesys
מְחִיר|mechir|kaina
עֵץ|ec|medis
יְלָדִים|jeladim|vaikai
נְשִׁיקָה|nešika|bučinys`),
  },
  {
    n: 45, he: 'בְּסִבּוּב', tr: 'besibuv', lt: 'Ratu', artist: 'Alma Gov',
    spotify: '1u0I5pq5vchcTu2M4MlAWm', youtube: '7TacEhQIvmU', lyrics: '23383/65657', level: 2,
    about: 'Ji išeina ir nori naujos pradžios – kuo greičiau. Pakeitė ir veidą, ir adresą, viskas lyg ir baigta, bet jis vis dar pasirodo už kampo ir jo žvilgsnis persekioja net takuose, kuriais jie kartu nėjo.',
    tip: 'Šnekamojoje kalboje אֲנִי לֹא susitraukia į אַנְלֹא (anlo), o אֶת הַ־ – į תַ׳ (ta-). Abu rasite šioje dainoje.',
    words: w(`סִבּוּב|sibuv|ratas, posūkis
חֲדָשָׁה|chadaša|nauja
רוֹצָה|roca|nori, noriu (mot.)
נִגְמָר|nigmar|baigėsi, baigiasi
מַעֲבָר|maavar|perėjimas
קֶשֶׁת|kešet|vaivorykštė; lankas
כְּתֹבֶת|ktovet|adresas
פָּנִים|panim|veidas
מֶרְחָק|merchak|atstumas
אָסוּר|asur|draudžiama
מֻתָּר|mutar|leidžiama`),
  },
  {
    n: 46, he: 'אַיָּלָה אֶשְׁלַח אוֹתָךְ', tr: 'ajala ešlach otach', lt: 'Stirna, pasiųsiu tave', artist: 'Efrat Ben Zur',
    spotify: '3QETeHZMMN1yWEbtiFeWDB', youtube: 'P8gGdEE2O0M', lyrics: '1861/64922', level: 3,
    about: 'Pagal Amiro Gilboos, vieno svarbiausių XX a. hebrajų poetų, eilėraštį. Stirna siunčiama pas vilkus, kurių yra ne tik miške, bet ir mieste. Siuntėjas jau nebegali kariauti pats ir žiūri, kaip ji, sužeista, klajoja auštant. Aukos ir kaltės vaizdinys.',
    tip: 'Poezijoje žodžių tvarka laisva: įprastai sakytume אֶשְׁלַח אוֹתָךְ, אַיָּלָה. Kreipinys iškeltas į pradžią.',
    words: w(`אַיָּלָה|ajala|stirna, elnė
אֶשְׁלַח|ešlach|pasiųsiu
זְאֵבִים|zeevim|vilkai
יַעַר|jaar|miškas
עִיר|ir|miestas
מִדְרָכָה|midracha|šaligatvis
עֵינַיִם|ejnajim|akys
פּוֹרַחַת|porachat|žydi (mot.)
דָּם|dam|kraujas
שַׁחַר|šachar|aušra
פָּצוּעַ|pacua|sužeistas`),
  },
  {
    n: 47, he: 'אִמָּא מַלְכָּה', tr: 'ima malka', lt: 'Mama karalienė', artist: 'רוני בר הדס (Roni Bar Hadas)',
    spotify: '6vgDCsnMfOI4L0XZA0TbER', youtube: '2RfS9ha5G34', lyrics: 'youtube', level: 2,
    about: 'Yra tūkstantis priežasčių džiaugtis, o norisi pabėgti: kažkas spaudžia krūtinę, draugai neturi laiko. Padeda mamos balsas – tai tik viena akimirka iš daugelio, įkvėpk, iškvėpk, galiausiai viskas susitvarko. Ir savos meilės pakanka.',
    tip: 'מַלְכָּה – „karalienė“ (מֶלֶךְ – karalius). Slenge taip pagiriama moteris: אֵיזוֹ מַלְכָּה! – „kokia šaunuolė!“',
    words: w(`אִמָּא|ima|mama
מַלְכָּה|malka|karalienė
אֶלֶף|elef|tūkstantis
לִשְׂמֹחַ|lismoach|džiaugtis
לִבְרֹחַ|livroach|pabėgti
חָזֶה|chaze|krūtinė
שְׁאִיפָה|šeifa|įkvėpimas; siekis
נְשִׁיפָה|nešifa|iškvėpimas
מַרְאָה|mara|veidrodis
מִשְׁקָל|miškal|svoris
יְכוֹלָה|jechola|gali, galiu (mot.)`),
  },
  {
    n: 48, he: 'יוֹתֵר מִדַּי', tr: 'joter midaj', lt: 'Per daug', artist: 'Jimbo J',
    spotify: '2HYS3rLZrOD57DsxAgeTym', youtube: 'pTClPAKb0vc', lyrics: 'youtube', level: 3,
    about: 'Kavinės sienos aplipdytos žuvusių jaunuolių lipdukais, ir dukros klausia tėvo, kas tie žmonės. Reperis kalba apie šalį, kurioje dienos bėga, naktimis neužmiegi, o gero per daug irgi gali būti blogai. Laikas – ne tik gydytojas, bet ir duobkasys.',
    tip: 'יוֹתֵר – „daugiau“, יוֹתֵר מִדַּי – „per daug“. Oficialiai rašoma מדי, bet pavadinime palikta šnekamoji rašyba מידי.',
    words: w(`יוֹתֵר מִדַּי|joter midaj|per daug
טוֹב|tov|geras, gerai
רַע|ra|blogas
אַבָּא|aba|tėtis
נְסִיכָה|nesicha|princesė
חַיֶּלֶת|chajelet|karė (mot.)
קִירוֹת|kirot|sienos
גִּיטָרָה|gitara|gitara
רוֹפֵא|rofe|gydytojas
מְדִינָה|medina|valstybė
מִלָּה|mila|žodis`),
  },
  {
    n: 49, he: 'נ.ב.', tr: 'nun bet', lt: 'P. S.', artist: 'Eifo HaYeled',
    spotify: '6EJHRmCLrc3ufEVlwoiz32', youtube: 'e4dDn4CbtZo', lyrics: 'youtube', level: 1,
    about: 'Lyg laiškas žmonai: skiriamasi tik tada, kai nieko nėra, o mes juk turime. Ji slepiasi nuo vaikų savo kambaryje, o jis siūlo viską sutaisyti vienu žvilgsniu ir geru pokalbiu. Prierašas – kad jis dėl jos pametęs galvą.',
    tip: 'נ״ב sutrumpintas iš נִכְתַּב בַּצַּד – „parašyta šone“, t. y. lietuviškas „P. S.“',
    words: w(`אוֹהֵב|ohev|myli, myliu (vyr.)
אוֹהֶבֶת|ohevet|myli, myliu (mot.)
יֵשׁ|ješ|yra, turi
אֵין|ejn|nėra, neturi
דְּבָרִים|dvarim|dalykai, daiktai
פָּשׁוּט|pašut|paprastas; tiesiog
אֲמִתִּי|amiti|tikras
חֶדֶר|cheder|kambarys
שִׂיחָה|sicha|pokalbis
סְגוּרָה|sgura|uždaryta
מְטֹרָף|metoraf|pamišęs`),
  },
  {
    n: 50, he: 'טֶבַע', tr: 'teva', lt: 'Gamta', artist: 'Hila Ruach',
    spotify: '7HNLTGplfBTSEM4oxcvXPF', youtube: 'qQRwCH-_QQM', lyrics: 'youtube', level: 2,
    about: 'Išdidus ir šmaikštus atsisveikinimas su vyru, kuris ginčijasi net su trauka. Galėjome gaudyti bangas Naujojoje Zelandijoje, o dabar aš erdvėlaivyje, tu lieki su savo skausmu. Ir vietoj gamtos geriau galvok apie mane.',
    tip: 'חֲבָל – labai izraelietiškas žodis: „gaila“. חֲבָל עַל הַזְּמַן pažodžiui „gaila laiko“, bet slenge – „nerealu!“',
    words: w(`טֶבַע|teva|gamta
תּוֹדָה|toda|ačiū
נְקֻדָּה|nekuda|taškas
כֹּחַ|koach|jėga
חָלָל|chalal|kosmosas; tuštuma
חֲלָלִית|chalalit|erdvėlaivis
כַּדּוּרְסַל|kadursal|krepšinis
חֲבָל|chaval|gaila
כֵּיף|kejf|smagumas
עֲבוֹדָה|avoda|darbas
לַחְשֹׁב|lachšov|galvoti`),
  },
];

/** English songs of the same playlist, left out. */
export const SKIPPED: string[] = [
  'Noga Erez – People, I hope you know the world is ending.',
  'Noga Erez – Call Your Mommy',
  'Dennis Lloyd – A Place I’m Calling Home',
  'Ester Rada – Better Days',
  'Loren Peled, Daniella Pick – Sun & Lemonade',
  'Asaf Avidan – I Don’t Know When, I Don’t Know How, I Don’t Know Why',
  'Lia D’sau, Tom Meira Armony – Grow',
  'Asaf Avidan – Haunted',
  'Lia D’sau, Tom Meira Armony – The Siren',
  'Noga Erez – Stuck In Heaven (AATM) – Live',
  'Asaf Avidan – Unfurling Dream',
];

export function lyricsUrl(song: Song): string | undefined {
  if (!song.lyrics) return undefined;
  if (song.lyrics === 'youtube') return `https://www.youtube.com/watch?v=${song.youtube}`;
  const [artist, work] = song.lyrics.split('/');
  return `https://shironet.mako.co.il/artist?type=lyrics&lang=1&prfid=${artist}&wrkid=${work}`;
}
