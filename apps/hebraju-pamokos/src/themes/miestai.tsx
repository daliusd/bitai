import { H, WordList } from '../components/Hebrew';
import type { Theme, Word } from './types';

export const CITIES: Word[] = [
  { id: 'jerusalajim', he: 'יְרוּשָׁלַיִם', tr: 'Jerušalajim', lt: 'Jeruzalė', note: 'Sostinė.', geo: { lon: 35.21, lat: 31.77 } },
  { id: 'tel-aviv', he: 'תֵּל־אָבִיב', tr: 'Tel Aviv', lt: 'Tel Avivas', geo: { lon: 34.78, lat: 32.08 } },
  { id: 'cheifa', he: 'חֵיפָה', tr: 'Cheifa', lt: 'Haifa', geo: { lon: 34.99, lat: 32.79 } },
  { id: 'beer-sheva', he: 'בְּאֵר שֶׁבַע', tr: 'Beer Ševa', lt: 'Beer Ševa', note: 'Didžiausias Negevo dykumos miestas.', geo: { lon: 34.79, lat: 31.25 } },
  { id: 'netanija', he: 'נְתַנְיָה', tr: 'Netanija', lt: 'Netanija', geo: { lon: 34.86, lat: 32.32 } },
  { id: 'tverija', he: 'טְבֶרְיָה', tr: 'Tverja', lt: 'Tiberiada', note: 'Prie Kinereto ežero.', geo: { lon: 35.53, lat: 32.79 } },
  { id: 'cfat', he: 'צְפַת', tr: 'Cfat', lt: 'Safedas', geo: { lon: 35.5, lat: 32.96 } },
  { id: 'asdod', he: 'אַשְׁדּוֹד', tr: 'Ašdod', lt: 'Ašdodas', geo: { lon: 34.65, lat: 31.8 } },
  { id: 'ako', he: 'עַכּוֹ', tr: 'Ako', lt: 'Aka (Akra)', geo: { lon: 35.08, lat: 32.93 } },
  { id: 'eilat', he: 'אֵילַת', tr: 'Eilat', lt: 'Eilatas', note: 'Piečiausias miestas, prie Raudonosios jūros.', geo: { lon: 34.95, lat: 29.56 } },
  { id: 'arad', he: 'עֲרָד', tr: 'Arad', lt: 'Aradas', geo: { lon: 35.21, lat: 31.26 } },
];

export const GEOGRAPHY: Word[] = [
  { id: 'jam-tichon', he: 'הַיָּם הַתִּיכוֹן', tr: 'ha-jam ha-tichon', lt: 'Viduržemio jūra', note: 'Pažodžiui „vidurinė jūra“.' },
  { id: 'jam-hamelach', he: 'יָם הַמֶּלַח', tr: 'jam ha-melach', lt: 'Negyvoji jūra', note: 'Pažodžiui „druskos jūra“.' },
  { id: 'kineret', he: 'כִּנֶּרֶת', tr: 'Kineret', lt: 'Kinereto (Galilėjos) ežeras' },
  {
    id: 'jam-haadom',
    he: 'הַיָּם הָאָדוֹם',
    tr: 'ha-jam ha-adom',
    lt: 'Raudonoji jūra',
    note: 'Dar vadinama יַם סוּף (jam suf, „nendrių jūra“) – tai biblinis pavadinimas, jis parašytas ir vadovėlio žemėlapyje.',
  },
  { id: 'jarden', he: 'יַרְדֵּן', tr: 'Jarden', lt: 'Jordanas (upė ir šalis)' },
  { id: 'levanon', he: 'לְבָנוֹן', tr: 'Levanon', lt: 'Libanas' },
  { id: 'surija', he: 'סוּרְיָה', tr: 'Surija', lt: 'Sirija' },
  { id: 'micrajim', he: 'מִצְרַיִם', tr: 'Micrajim', lt: 'Egiptas' },
];

function Theory() {
  return (
    <>
      <p>
        Vadovėlio žemėlapyje (24 psl.) – didieji Izraelio miestai. Juos verta mokėti perskaityti: tai pirmieji žodžiai,
        kuriuos pamatysite ant kelio ženklų ir autobusų.
      </p>
      <WordList words={CITIES} />
      <h3>Ką galima pastebėti</h3>
      <ul>
        <li>
          <H say={false}>יְרוּשָׁלַיִם</H> baigiasi galine <H say={false}>ם</H> – taip mem rašoma žodžio gale.
        </li>
        <li>
          <H say={false}>תֵּל־אָבִיב</H>: brūkšnelis viršuje (<i>makaf</i>) jungia du žodžius.
        </li>
        <li>
          <H say={false}>חֵיפָה</H> prasideda <H say={false}>ח</H> (<i>ch</i>), o <H say={false}>עַכּוֹ</H> –
          tyliąja <H say={false}>ע</H>, todėl skaitoma <i>Ako</i>.
        </li>
        <li>
          <H say={false}>בְּאֵר שֶׁבַע</H> – du žodžiai: „septynių šulinys“ arba „priesaikos šulinys“ (žodis{' '}
          <H say={false}>שֶׁבַע</H> reiškia „septyni“ ir primena žodį „prisiekti“).
        </li>
      </ul>
      <h3>Jūros, upės ir kaimynai</h3>
      <WordList words={GEOGRAPHY} />
      <p className="aside">
        Raudonoji jūra šiuolaikinėje hebrajų kalboje dažniausiai vadinama <H>הַיָּם הָאָדוֹם</H> (<i>ha-jam ha-adom</i>),
        o vadovėlio žemėlapyje parašytas senasis, biblinis pavadinimas <H>יַם סוּף</H> (<i>jam suf</i>, „nendrių
        jūra“). Abu suprantami.
      </p>
    </>
  );
}

export const miestai: Theme = {
  id: 'miestai',
  title: 'Izraelio miestai',
  he: 'עָרִים בְּיִשְׂרָאֵל',
  summary: 'Jeruzalė, Tel Avivas, Haifa ir kiti: raskite juos žemėlapyje.',
  Theory,
  words: [...CITIES, ...GEOGRAPHY],
  exercises: [
    { id: 'zemelapis', kind: 'map', label: 'Žemėlapis' },
    { id: 'rasysena', kind: 'match', label: 'Spausdintinis ↔ rašytinis', mode: 'styles' },
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
