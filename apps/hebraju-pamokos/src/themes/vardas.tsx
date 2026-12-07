import { Example, Examples, H } from '../components/Hebrew';
import { fill, type Theme, type Word } from './types';

export const NAME_WORDS: Word[] = [
  { id: 'shem', he: 'שֵׁם', tr: 'šem', lt: 'vardas' },
  { id: 'shmi', he: 'שְׁמִי', tr: 'šmi', lt: 'mano vardas', note: 'Vienodai sako vyras ir moteris.' },
  { id: 'shimcha', he: 'שִׁמְךָ', tr: 'šimcha', lt: 'tavo vardas (vyrui)' },
  { id: 'shmech', he: 'שְׁמֵךְ', tr: 'šmech', lt: 'tavo vardas (moteriai)' },
  { id: 'shmo', he: 'שְׁמוֹ', tr: 'šmo', lt: 'jo vardas' },
  { id: 'shma', he: 'שְׁמָהּ', tr: 'šma', lt: 'jos vardas' },
];

const OPTIONS = ['שְׁמִי', 'שִׁמְךָ', 'שְׁמֵךְ', 'שְׁמוֹ', 'שְׁמָהּ'];

const TABLE: [string, string, string, string, string][] = [
  ['אֲנִי', 'aš', 'שְׁמִי', 'šmi', 'mano vardas'],
  ['אַתָּה', 'tu (vyras)', 'שִׁמְךָ', 'šimcha', 'tavo vardas'],
  ['אַתְּ', 'tu (moteris)', 'שְׁמֵךְ', 'šmech', 'tavo vardas'],
  ['הוּא', 'jis', 'שְׁמוֹ', 'šmo', 'jo vardas'],
  ['הִיא', 'ji', 'שְׁמָהּ', 'šma', 'jos vardas'],
];

function Theory() {
  return (
    <>
      <p>
        „Mano“, „tavo“, „jo“ hebrajiškai dažnai yra ne atskiras žodis, o galūnė, pridedama prie daiktavardžio. Žodis{' '}
        <H>שֵׁם</H> (<i>šem</i>, vardas) su galūnėmis:
      </p>
      <table className="gender">
        <thead>
          <tr>
            <th>Kas?</th>
            <th>Kieno vardas?</th>
          </tr>
        </thead>
        <tbody>
          {TABLE.map(([p, pLt, n, nTr, nLt]) => (
            <tr key={n}>
              <td>
                <H say={false}>{p}</H> {pLt}
              </td>
              <td>
                <H>{n}</H> <i>{nTr}</i> – {nLt}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Examples>
        <Example he="מָה שִׁמְךָ? שְׁמִי דָּוִד." tr="ma šimcha? šmi David" lt="Koks tavo vardas (vyrui)? Mano vardas Dovydas." />
        <Example he="מָה שְׁמֵךְ? שְׁמִי מִרְיָם." tr="ma šmech? šmi Mirjam" lt="Koks tavo vardas (moteriai)? Mano vardas Mirjam." />
        <Example he="מָה שְׁמוֹ? שְׁמוֹ עָמִית." tr="ma šmo? šmo Amit" lt="Koks jo vardas? Jo vardas Amitas." />
        <Example he="מָה שְׁמָהּ? שְׁמָהּ דָּנָה." tr="ma šma? šma Dana" lt="Koks jos vardas? Jos vardas Dana." />
      </Examples>
      <h3>Be nikudo – atidžiai</h3>
      <p>
        Be nikudo <H say={false}>שִׁמְךָ</H> ir <H say={false}>שְׁמֵךְ</H> rašomi vienodai – <H say={false}>שמך</H>.
        Kuris tai, suprasite tik iš konteksto: ar kalbama su vyru, ar su moterimi. Taip pat <H say={false}>שְׁמָהּ</H>{' '}
        be nikudo – <H say={false}>שמה</H>.
      </p>
      <p className="aside">
        Klausiama <H say={false}>מָה שִׁמְךָ?</H> – pažodžiui „kas tavo vardas?“. Žodis „yra“ praleidžiamas, kaip ir
        visur esamajame laike.
      </p>
    </>
  );
}

export const vardas: Theme = {
  id: 'vardas',
  title: 'Koks tavo vardas?',
  he: 'מָה שִׁמְךָ? מָה שְׁמֵךְ?',
  summary: 'Mano, tavo, jo, jos vardas: שְׁמִי, שִׁמְךָ, שְׁמֵךְ, שְׁמוֹ, שְׁמָהּ.',
  Theory,
  words: NAME_WORDS,
  exercises: [
    {
      id: 'pildyk',
      kind: 'fill',
      label: 'Kieno vardas?',
      intro: 'Įrašykite tinkamą žodį.',
      items: fill('vardas', [
        { prompt: 'מָה ___?', text: 'שְׁמִי אָבִי.', options: OPTIONS, answer: 'שִׁמְךָ', lt: '– Koks tavo vardas? – Mano vardas Avi.' },
        { prompt: 'מָה ___?', text: 'שְׁמִי נוֹעָה.', options: OPTIONS, answer: 'שְׁמֵךְ', lt: '– Koks tavo vardas? – Mano vardas Noa.' },
        { prompt: 'מָה שִׁמְךָ?', text: '___ יוֹסִי.', options: OPTIONS, answer: 'שְׁמִי', lt: '– Koks tavo vardas? – Mano vardas Josi.' },
        { prompt: 'מָה שְׁמוֹ?', text: '___ מִיכָאֵל.', options: OPTIONS, answer: 'שְׁמוֹ', lt: '– Koks jo vardas? – Jo vardas Michaelis.' },
        { prompt: 'מָה שְׁמָהּ?', text: '___ לֵאָה.', options: OPTIONS, answer: 'שְׁמָהּ', lt: '– Koks jos vardas? – Jos vardas Lėja.' },
        { prompt: '___ דָּוִד?', text: 'כֵּן, שְׁמוֹ דָּוִד.', options: OPTIONS, answer: 'שְׁמוֹ', lt: '– Ar jo vardas Dovydas? – Taip, jo vardas Dovydas.' },
        { prompt: '___ מִרְיָם?', text: 'לֹא, שְׁמָהּ רוּת.', options: OPTIONS, answer: 'שְׁמָהּ', lt: '– Ar jos vardas Mirjam? – Ne, jos vardas Rut.' },
        { prompt: 'שְׁמֵךְ אִינָה?', text: 'כֵּן, ___ אִינָה.', options: OPTIONS, answer: 'שְׁמִי', lt: '– Ar tavo vardas Ina? – Taip, mano vardas Ina.' },
        { prompt: '___ פַּבְּלוֹ?', text: 'כֵּן, שְׁמִי פַּבְּלוֹ.', options: OPTIONS, answer: 'שִׁמְךָ', lt: '– Ar tavo vardas Pablas? – Taip, mano vardas Pablas.' },
        { prompt: '___ אָנָה?', text: 'לֹא, שְׁמִי מַרְיָה.', options: OPTIONS, answer: 'שְׁמֵךְ', lt: '– Ar tavo vardas Ana? – Ne, mano vardas Marija.' },
        { prompt: 'מִי הוּא?', text: '___ עָמִית. הוּא מוֹרֶה.', options: OPTIONS, answer: 'שְׁמוֹ', lt: '– Kas jis? – Jo vardas Amitas. Jis mokytojas.' },
        { prompt: 'מִי הִיא?', text: '___ דָּנָה. הִיא סְטוּדֶנְטִית.', options: OPTIONS, answer: 'שְׁמָהּ', lt: '– Kas ji? – Jos vardas Dana. Ji studentė.' },
      ]),
    },
    { id: 'korteles', kind: 'cards', label: 'Kortelės' },
    { id: 'poros', kind: 'match', label: 'Poros', mode: 'meaning' },
    { id: 'testas', kind: 'quiz', label: 'Testas' },
  ],
};
