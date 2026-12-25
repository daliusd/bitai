import { normalizeWord, type Entry } from '../lib/hebrew';
import { SONGS } from './songs';

/** General dictionary for the reader, alphabetical: "word without nikud|transcription|lithuanian". */
const WORDS = `
אבא|aba|tėtis
אבל|aval|bet
אגדה|agada|pasaka, legenda
אגם|agam|ežeras
אדם|adam|žmogus
אדמה|adama|žemė, dirva
אהבה|ahava|meilė
אהבות|ahavot|meilės
אהבתי|ahavti / ahavati|mylėjau; mano meilė
אהובה|ahuva|mylimoji
אהובי|ahuvi|mano mylimasis
אהובתי|ahuvati|mano mylimoji
או|o|arba
אוהב|ohev|myli (vyr.)
אוהבים|ohavim|myli (dgs.)
אוהבת|ohevet|myli (mot.)
אוויר|avir|oras
אולי|ulaj|galbūt
אומר|omer|sako
אומרים|omrim|sako (dgs.)
אומרת|omeret|sako (mot.)
אור|or|šviesa
אורות|orot|šviesos
אותה|ota|ją
אותו|oto|jį
אותי|oti|mane
אותך|otcha / otach|tave
אותנו|otanu|mus
אז|az|tada, tai
אח|ach|brolis
אחד|echad|vienas
אחורה|achora|atgal
אחותי|achoti|mano sesuo
אחזור|achzor|grįšiu
אחר|acher|kitas
אחרונה|achrona|paskutinė
אחרי|acharej|po (ko)
אחרת|acheret|kita; kitaip
אחת|achat|viena
איזה|ejze|koks
איזו|ejzo|kokia
איילה|ajala|stirna, elnė
איך|ejch|kaip
אילה|ajala|stirna, elnė
אימא|ima|mama
אין|ejn|nėra, neturi
אינה|ejna|ji ne-
אינו|ejno|jis ne-
אינן|ejnan|jos ne-
איפה|ejfo|kur
איש|iš|vyras, žmogus; niekas
איתו|ito|su juo
איתי|iti|su manimi
איתך|itcha / itach|su tavimi
אך|ach|bet, tačiau
אל|el / al|prie, į; ne- (draudimas); Dievas
אלה|ele|šie
אלהים|elohim|Dievas
אלוהיי|elohaj|mano Dieve
אלוהים|elohim|Dievas
אלי|elaj / eli|pas mane; mano Dieve
אליי|elaj|pas mane, prie manęs
אליך|elecha / elajich|pas tave
אלך|elech|eisiu
אלף|elef|tūkstantis
אם|im|jei
אמא|ima|mama
אמיתי|amiti|tikras
אמצא|emca|rasiu
אמרו|amru|sakė (dgs.)
אמרת|amarta / amart|sakei
אמרתי|amarti|sakiau
אמת|emet|tiesa
אנ'לא|anlo|aš ne- (šnek. ani lo)
אנחנו|anachnu|mes
אני|ani|aš
אנלא|anlo|aš ne- (šnek. ani lo)
אנשים|anašim|žmonės
אסור|asur|draudžiama
אפור|afor|pilkas
אפילו|afilu|net
אפשר|efšar|galima
אקח|ekach|paimsiu
ארמון|armon|pilis, rūmai
ארץ|erec|žemė, šalis
אש|eš|ugnis
אשוב|ašuv|grįšiu
אשכרה|aškara|tikrai (sleng.)
אשלח|ešlach|pasiųsiu
אשם|ašem|kaltas; kaltė
אשמה|ašma|kaltė
אשמע|ešma|išgirsiu
אשר|ašer|kuris
את|et / at|(ką); arba „tu“ moteriai
אתה|ata|tu (vyr.)
אתמול|etmol|vakar
בא|ba|ateina
באה|baa|ateina (mot.)
באים|baim|ateina (dgs.)
באת|bata / bat|atėjai
באתי|bati|atėjau
בגדים|bgadim|drabužiai
בדיוק|bidjuk|kaip tik, tiksliai
בה|ba|joje
בו|bo|jame
בוא|bo|ateik; nagi (vyr.)
בואי|boi|ateik; nagi (mot.)
בוכה|boche / bocha|verkia
בוקר|boker|rytas
בחוץ|bachuc|lauke
בחורה|bachura|mergina
בחיים|bachajim|gyvenime
בטח|betach|turbūt, tikrai
בטן|beten|pilvas
בי|bi|manyje
ביחד|bejachad|kartu
בין|bejn|tarp
ביני|bejni|tarp manęs
בינך|bejncha|tarp tavęs
בינתיים|bejntajim|kol kas
בירות|birot / bejrut|alus (dgs.)
בית|bajit|namai
בך|becha / bach|tavyje
בכי|bchi / bechi|verksmas
בכלל|bichlal|apskritai, visai
בלי|bli|be
בנשמתך|benišmatcha|tavo sieloje
בסדר|beseder|gerai, tvarkoj
בעיניים|baejnajim|akyse, akimis
בפנים|bifnim|viduje
ברבור|barbur|gulbė
ברור|barur|aiškus
ברירה|brira|pasirinkimas
ברכה|bracha|palaima
בתוך|betoch|viduje
בתוכו|betocho|jo viduje
בתוכי|betochi|manyje, mano viduje
גבוה|gavoha|aukštas
גבוהים|gvohim|aukšti
גבול|gvul|siena, riba
גבולות|gvulot|sienos, ribos
גבר|gever|vyras
גברים|gvarim|vyrai
גדול|gadol|didelis
גדולה|gdola|didelė
גדולות|gdolot|didelės
גדל|gadel|auga
גדר|gader|tvora
גורל|goral|likimas
גחלים|gechalim|žarijos
גיטרות|gitarot|gitaros
גל|gal|banga
גלים|galim|bangos
גם|gam|taip pat
געגוע|gaagua|ilgesys
גשם|gešem|lietus
גשמים|gšamim|lietūs
דבר|davar|dalykas, daiktas
דברים|dvarim|dalykai
דבש|dvaš|medus
דגל|degel|vėliava
דוב|dov|meška
דור|dor|karta
דלת|delet|durys
דם|dam|kraujas
דמעה|dima|ašara
דמעות|dmaot|ašaros
דקות|dakot|minutės
דרך|derech|kelias
דרכים|drachim|keliai
דשא|deše|veja, žolė
האם|haim|ar
הארץ|haarec|žemė, šalis (Izraelis)
הביתה|habajta|namo
הבנה|havana|supratimas
ההם|hahem|anie, tie
הוא|hu|jis
הולך|holech|eina
הולכים|holchim|eina (dgs.)
הולכת|holechet|eina (mot.)
היא|hi|ji
היה|haja|buvo
היו|haju|buvo (dgs.)
היום|hajom|šiandien
היית|hajita / hajit|buvai
הייתה|hajta|buvo (mot.)
הייתי|hajiti|buvau
היתה|hajta|buvo (mot.)
הכול|hakol|viskas
הכי|hachi|labiausiai (gražiausias ir pan.)
הכל|hakol|viskas
הלוואי|halevaj|o kad
הם|hem|jie
הר|har|kalnas
הרבה|harbe|daug
הרים|harim|kalnai
התחלה|hatchala|pradžia
התחלנו|hitchalnu|pradėjome
ודאי|vadaj|tikrai, turbūt
וואו|vau|oho
זאבים|zeevim|vilkai
זאת|zot|tai, ši
זה|ze|tai, šis
זהב|zahav|auksas
זו|zo|ši
זוהרת|zoheret|švyti (mot.)
זוכר|zocher|prisimena (vyr.)
זוכרת|zocheret|prisimena (mot.)
זיכרון|zikaron|atmintis
זכרונות|zichronot|prisiminimai
זמן|zman|laikas
חבל|chaval / chevel|gaila; virvė
חבר|chaver|draugas
חברים|chaverim|draugai
חדר|cheder|kambarys
חדש|chadaš|naujas
חדשה|chadaša|nauja
חולם|cholem|sapnuoja, svajoja
חולמים|cholmim|sapnuoja (dgs.)
חולמת|cholemet|sapnuoja (mot.)
חומות|chomot|mūrai
חוף|chof|krantas, paplūdimys
חושך|chošech|tamsa
חזה|chaze|krūtinė
חזק|chazak|stiprus
חזקה|chazaka|stipri
חזרה|chazara|atgal
חי|chaj|gyvas, gyvena
חידה|chida|mįslė
חיוך|chijuch|šypsena
חיי|chajaj|mano gyvenimas
חיילת|chajelet|karė (mot.)
חיים|chajim|gyvenimas
חכה|chake|palauk
חלב|chalav|pienas
חלום|chalom|sapnas, svajonė
חלומות|chalomot|sapnai
חלון|chalon|langas
חלל|chalal|kosmosas; tuštuma
חללית|chalalit|erdvėlaivis
חלמתי|chalamti|sapnavau
חסד|chesed|malonė
חשבתי|chašavti|galvojau
טבע|teva|gamta
טוב|tov|geras, gerai
טובה|tova|gera
טובים|tovim|geri
יאללה|jala|nagi, varom (sleng.)
יבוא|javo|ateis
יגמר|jigamer|baigsis
יד|jad|ranka
ידוע|jadua|žinomas
ידיים|jadajim|rankos
יהיה|jihje|bus
יהיו|jihju|bus (dgs.)
יודע|jodea|žino (vyr.)
יודעת|jodaat|žino (mot.)
יום|jom|diena
יופי|jofi|grožis; puiku
יורד|jored|leidžiasi, krinta
יורדת|joredet|leidžiasi (mot.)
יושב|jošev|sėdi
יושבים|jošvim|sėdi (dgs.)
יותר|joter|daugiau
יחד|jachad|kartu
יחזרו|jachzeru|grįš (dgs.)
ייגמר|jigamer|baigsis
יכאב|jichav|skaudės
יכול|jachol|gali (vyr.)
יכולה|jechola|gali (mot.)
יכולנו|jacholnu|galėjome
ילד|jeled|vaikas, berniukas
ילדה|jalda|mergaitė
ילדות|jeladot / jaldut|mergaitės; vaikystė
ילדים|jeladim|vaikai
ים|jam|jūra
ימים|jamim|dienos
יער|jaar|miškas
יפה|jafe / jafa|gražus, graži
יפות|jafot|gražios
יפים|jafim|gražūs
יצא|jaca|išėjo
יצאתי|jacati|išėjau
ירדו|jardu|nusileido
ירח|jareach|mėnulis
יש|ješ|yra, turi
ישמרו|jišmeru|saugos (dgs.)
יתוש|jatuš|uodas
כאב|keev|skausmas
כאילו|keilu|tarsi, lyg
כאן|kan|čia
כאשר|kaašer|kai
כבד|kaved|sunkus
כביש|kviš|plentas
כבר|kvar|jau
כואב|koev|skauda
כוח|koach|jėga
כוכב|kochav|žvaigždė
כוכבים|kochavim|žvaigždės
כולי|kuli|aš visas
כולם|kulam|visi
כולנו|kulanu|mes visi
כוס|kos|stiklinė, taurė
כותב|kotev|rašo
כח|koach|jėga
כחול|kachol|mėlynas
כי|ki|nes, kad
כישוף|kišuf|kerai
כך|kach|taip, šitaip
ככה|kacha|taip, šitaip
כל|kol|visas, kiekvienas
כמה|kama|kiek
כמו|kmo|kaip
כמעט|kimat|beveik
כן|ken|taip
כסף|kesef|pinigai; sidabras
כש|kše|kai
כתובת|ktovet|adresas
כתפיים|ktefajim|pečiai
לא|lo|ne
לאט|leat|lėtai
לאן|lean|į kur
לב|lev|širdis
לבד|levad|vienas, vienumoje
לבי|libi|mano širdis
לבכות|livkot|verkti
לבן|lavan|baltas
לבנים|levanim|balti
לברוח|livroach|pabėgti
לגמרי|legamrej|visiškai
לגעת|lagaat|liesti
לדאוג|lidog|rūpintis, nerimauti
לדבר|ledaber|kalbėti
לדעת|ladaat|žinoti
לה|la|jai
להאמין|lehaamin|tikėti
להביט|lehabit|žiūrėti
להבין|lehavin|suprasti
להגיד|lehagid|pasakyti
להיות|lihjot|būti
להישבר|lehišaver|sudužti
להפסיק|lehafsik|nustoti
להרגיש|lehargiš|jausti
להתחיל|lehatchil|pradėti
להתעורר|lehitorer|pabusti
לו|lo / lu|jam; jei (būtų)
לוחש|locheš|šnabžda
לוחשת|lochešet|šnabžda (mot.)
לומר|lomar|pasakyti
לזכור|lizkor|prisiminti
לחבק|lechabek|apkabinti
לחזור|lachazor|grįžti
לחכות|lechakot|laukti
לחלום|lachalom|sapnuoti, svajoti
לחם|lechem|duona
לחפש|lechapes|ieškoti
לחשוב|lachšov|galvoti
לטעות|lit'ot|klysti
לי|li|man
ליבי|libi|mano širdis
ליד|lejad|šalia
לידה|lejada|šalia jos; gimimas
לידי|lejadi|šalia manęs
לילה|laila|naktis
לילות|lejlot|naktys
ליפול|lipol|kristi
לישון|lišon|miegoti
לך|lecha / lach|tau
לכם|lachem|jums
לכתוב|lichtov|rašyti
ללבוש|lilboš|vilkėti
ללכת|lalechet|eiti
למה|lama|kodėl
למות|lamut|mirti
למעלה|lemala|aukštyn, viršuje
למצוא|limco|rasti
לנו|lanu|mums
לנסוע|linsoa|važiuoti
לנסות|lenasot|bandyti
לנצח|lanecach|amžinai
לנשום|linšom|kvėpuoti
לעבר|leever|link
לעולם|leolam|amžinai; niekada
לעזוב|laazov|palikti
לעזור|laazor|padėti
לעשות|laasot|daryti
לפני|lifnej|prieš
לצאת|lacet|išeiti
לקום|lakum|keltis
לקחת|lakachat|paimti
לראות|lirot|matyti
לרקוד|lirkod|šokti
לשבור|lišbor|laužyti
לשיר|lašir|dainuoti
לשכוח|liškoach|pamiršti
לשמוח|lismoach|džiaugtis
לשמוע|lišmoa|girdėti
לשנות|lešanot|keisti
לשתות|lištot|gerti
לתת|latet|duoti
מאה|mea|šimtas; amžius
מאוד|meod|labai
מאוהב|meohav|įsimylėjęs
מבט|mabat|žvilgsnis
מביט|mabit|žiūri
מבין|mevin|supranta
מבינה|mevina|supranta (mot.)
מבלי|mibli|be, ne-
מדבר|medaber / midbar|kalba; dykuma
מדברים|medabrim|kalba (dgs.)
מדי|midaj|per (daug)
מדינה|medina|valstybė
מה|ma|kas, ką
מהר|maher|greitai
מוזר|muzar|keistas
מוח|moach|smegenys
מוכן|muchan|pasiruošęs
מוכרח|muchrach|privalo
מול|mul|priešais
מוצאת|mocet|randa (mot.)
מותר|mutar|leidžiama
מזגן|mazgan|kondicionierius
מזל|mazal|sėkmė
מחייכת|mechajechet|šypsosi (mot.)
מחיר|mechir|kaina
מחכה|mechake / mechaka|laukia
מחפש|mechapes|ieško
מחר|machar|rytoj
מחשבות|machšavot|mintys
מי|mi|kas (žmogus)
מיד|mijad|iš karto
מידי|midaj|per (daug)
מיטה|mita|lova
מילה|mila|žodis
מילים|milim|žodžiai
מים|majim|vanduo
מכאב|mikeev|iš skausmo
מכיר|makir|pažįsta
מכירה|makira|pažįsta (mot.)
מכשפה|mechašefa|ragana
מלחמה|milchama|karas
מלחמות|milchamot|karai
מליון|miljon|milijonas
מלך|melech|karalius
מלכה|malka|karalienė
מלמעלה|milemala|iš viršaus
ממש|mamaš|tikrai, visai
מנגן|menagen|groja
מנגנים|menagnim|groja (dgs.)
מסע|masa|kelionė
מסעות|masaot|kelionės
מספיק|maspik|pakankamai
מעבר|meever / maavar|anapus; perėjimas
מעיין|maajan|šaltinis
מעל|meal|virš
מפחד|mefached|bijo
מצאתי|macati|radau
מצטערת|mictaeret|atsiprašo, gailisi (mot.)
מקום|makom|vieta
מקרוב|mikarov|iš arti
מראה|mara / mare|veidrodis; vaizdas
מרגיש|margiš|jaučia
מרגישה|margiša|jaučia (mot.)
מרחוק|merachok|iš toli
משהו|mašehu|kažkas
משונה|mešune|keistas
משחק|mischak|žaidimas
משמרת|mišmeret|pamaina
משנה|mešane|keičia
מתה|meta|mirusi; miršta (labai nori)
מתוך|mitoch|iš (vidaus)
מתוק|matok|saldus
מתחיל|matchil|pradeda
מתי|mataj|kada
נאהב|nohav|mylėsime
נגדי|negdi|priešingas, atsakomasis
נגמר|nigmar|baigiasi, baigėsi
נהר|nahar|upė
נוף|nof|peizažas
נופים|nofim|peizažai
נופל|nofel|krinta
נחבק|nechabek|apkabinsime
נחמה|nechama|paguoda
נחפש|nechapes|ieškosime
ניסיתי|nisiti|bandžiau
ניצן|nican|pumpuras
נכנס|nichnas|įeina
נסיכה|nesicha|princesė
נסעתי|nasati|važiavau
נעליים|naalajim|batai
נעלם|neelam|dingsta
נפילה|nefila|kritimas
נפשי|nafši|mano siela
נפשנו|nafšenu|mūsų siela
נרגיש|nargiš|pajuskime; pajusime
נרדם|nirdam|užmiega
נרצה|nirce|norėsime
נשארת|nišeret|lieka (mot.)
נשבר|nišbar|lūžta, sudužo
נשימה|nešima|įkvėpimas
נשיקה|nešika|bučinys
נשמה|nešama|siela
נתתי|natati|daviau
סביב|saviv|aplink
סבתא|savta|močiutė
סגורה|sgura|uždaryta
סוד|sod|paslaptis
סודות|sodot|paslaptys
סוף|sof|pabaiga
סופה|sufa|audra, viesulas
סיבה|siba|priežastis
סיבוב|sibuv|ratas, posūkis
סיבות|sibot|priežastys
סיפור|sipur|istorija
סיפורי|sipuraj|mano istorijos
סיפורים|sipurim|istorijos
סלעים|slaim|uolos
סערה|seara|audra
ספינה|sfina|laivas
ספר|sefer|knyga
סתם|stam|šiaip sau
עבודה|avoda|darbas
עבר|avar|praėjo; praeitis
עברו|avru|praėjo (dgs.)
עדיין|adajin|vis dar
עובר|over|praeina
עוברים|ovrim|praeina (dgs.)
עוד|od|dar
עודנה|odena|vis dar (ji)
עוזב|ozev|palieka
עולה|ole|kyla, lipa
עולם|olam|pasaulis
עולמות|olamot|pasauliai
עומד|omed|stovi
עור|or|oda
עורב|orev|varnas
עושה|ose / osa|daro
עזבו|azvu|paliko (dgs.)
עזבתי|azavti|palikau, išėjau
עזור|azor|padėk
עטוף|atuf|apgaubtas
עינייך|ejnajich|tavo akys (mot.)
עיניים|ejnajim|akys
עיר|ir|miestas
עכשיו|achšav|dabar
על|al|ant, apie
עלי|alaj|ant manęs, apie mane
עליי|alaj|ant manęs, apie mane
עלייך|alajich|dėl tavęs, ant tavęs (mot.)
עליך|alecha / alajich|ant tavęs, apie tave
עלינו|alejnu|ant mūsų
עם|im|su
עמוק|amok|gilus
ענן|anan|debesis
עץ|ec|medis
ערב|erev|vakaras
עשבים|asavim|žolės
עתיד|atid|ateitis
פה|po / pe|čia; burna
פורחת|porachat|žydi (mot.)
פחד|pachad|baimė
פחות|pachot|mažiau
פנייך|panajich|tavo veidas (mot.)
פניך|panecha / panajich|tavo veidas
פנים|panim / pnim|veidas; vidus
פנימה|pnima|vidun
פסנתר|psanter|fortepijonas
פעימה|peima|dūžis
פעימת|peimat|dūžis (ko)
פעם|paam|kartą, kadaise
פרח|perach|gėlė
פרחים|prachim|gėlės
פרידה|preda|išsiskyrimas
פשוט|pašut|paprastas; tiesiog
פשוטים|pšutim|paprasti
פתאום|pitom|staiga
פתוח|patuach|atviras
פתחי|pitchi|atidaryk (mot.)
פתחת|patachta|atidarei
צוחקת|cocheket|juokiasi (mot.)
צומח|comeach|auga, želia
צועקים|coakim|šaukia (dgs.)
צוק|cuk|uola, skardis
צורח|coreach|rėkia
ציפור|cipor|paukštis
צל|cel|šešėlis
צריך|carich|reikia
צריכה|cricha|reikia (mot.)
קול|kol|balsas
קח|kach|paimk
קטן|katan|mažas
קטנה|ktana|maža
קטנים|ktanim|maži
קיץ|kajic|vasara
קיר|kir|siena
קירות|kirot|sienos
קל|kal|lengvas
קם|kam|keliasi
קפה|kafe|kava
קצה|kace|kraštas
קצת|kcat|truputį
קרה|kara|nutiko
קרוב|karov|arti
קרובה|krova|arti, artima
קרח|kerach|ledas
קשה|kaše / kaša|sunkus, kietas
קשים|kašim|sunkūs
קשת|kešet|vaivorykštė; lankas
ראית|raita / rait|matei
ראיתי|raiti|mačiau
ראש|roš|galva
ראשונה|rišona|pirma
רגוע|ragua|ramus
רגל|regel|koja
רגע|rega|akimirka
רואה|roe / roa|mato
רוח|ruach|vėjas; dvasia
רופא|rofe|gydytojas
רוצה|roce / roca|nori
רוצים|rocim|nori (dgs.)
רוקד|roked|šoka (vyr.)
רחוק|rachok|toli
רחוקה|rechoka|tolima
רחמים|rachamim|gailestingumas
ריקוד|rikud|šokis
רכבות|rakavot|traukiniai
רכבת|rakevet|traukinys
רע|ra|blogas
רצית|racita / racit|norėjai
רציתי|raciti|norėjau
רק|rak|tik
רקיע|rakia|dangaus skliautas
שבוע|šavua|savaitė
שבור|šavur|sudužęs
שביל|švil|takas
שבילים|švilim|takai
שוב|šuv|vėl
שוכבת|šochevet|guli (mot.)
שוכחים|šochechim|pamiršta (dgs.)
שוכחת|šochachat|pamiršta (mot.)
שולחן|šulchan|stalas
שומע|šomea|girdi
שומעת|šomaat|girdi (mot.)
שומר|šomer|saugo
שורשים|šorašim|šaknys
שותים|šotim|geria (dgs.)
שחור|šachor|juodas
שחר|šachar|aušra
שטויות|štujot|niekai
שיחה|sicha|pokalbis
שים|sim|padėk, uždėk
שיר|šir|daina
שירדו|šejardu|kad nusileido
שירי|širej / širi|dainos (ko); dainuok (mot.)
שירים|širim|dainos
שכונה|šchuna|kvartalas
שכחת|šachachta|pamiršai
של|šel|(kieno? priklausymas)
שלה|šela|jos
שלו|šelo|jo
שלום|šalom|taika; labas, sudie
שלושה|šloša|trys
שלי|šeli|mano
שליטה|šlita|kontrolė
שלך|šelcha / šelach|tavo
שלנו|šelanu|mūsų
שם|šam / šem|ten; vardas
שמיים|šamajim|dangus
שמים|šamajim / samim|dangus; deda (dgs.)
שמעתי|šamati|girdėjau
שמש|šemeš|saulė
שנה|šana|metai
שני|šnej / šeni|du; antras
שניים|šnajim|du
שנים|šanim|metai (dgs.)
שנינו|šnejnu|mudu
שעה|šaa|valanda
שעות|šaot|valandos
שער|šaar|vartai
שפתיים|sfatajim|lūpos
שקט|šeket|tyla
שקר|šeker|melas
שר|šar|dainuoja; ministras
שתינו|štejnu|mudvi
שתיקה|štika|tylėjimas
תגיד|tagid|pasakyk (vyr.)
תגידי|tagidi|pasakyk (mot.)
תדאגי|tidagi|nerimauk; rūpinsiesi (mot.)
תהיה|tihje|būsi; bus
תהיי|tihji|būsi (mot.)
תודה|toda|ačiū
תוך|toch|vidus
תחשוב|tachšov|galvok; galvosi
תחת|tachat|po (kuo)
תיכף|tejchef|tuoj
תמהר|temaher|skubėk; skubėsi
תמיד|tamid|visada
תן|ten|duok (vyr.)
תני|tni|duok (mot.)
תעבור|taavor|praeis
תעשה|taase|darysi; daryk
תפילה|tfila|malda
תפסיק|tafsik|nustok; nustosi
תצא|tece|išeisi
תקווה|tikva|viltis
תקופה|tkufa|laikotarpis
תרגיש|targiš|pajusi
תרצי|tirci|norėsi (mot.)
תשמור|tišmor|saugok; saugosi
`;

function buildDictionary(): Map<string, Entry> {
  const dict = new Map<string, Entry>();
  for (const line of WORDS.trim().split('\n')) {
    const [he, tr, lt] = line.split('|');
    dict.set(he, { tr, lt });
  }
  // Words taught with the songs; the general entries win, as they list several meanings.
  for (const song of SONGS) {
    for (const { he, tr, lt } of song.words) {
      const key = normalizeWord(he);
      if (!he.includes(' ') && !dict.has(key)) dict.set(key, { tr, lt });
    }
  }
  return dict;
}

export const DICTIONARY: ReadonlyMap<string, Entry> = buildDictionary();
