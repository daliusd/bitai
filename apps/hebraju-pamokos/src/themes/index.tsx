import { H } from '../components/Hebrew';
import { darbas } from './darbas';
import { dialogai } from './dialogai';
import { dienos } from './dienos';
import { isKur } from './is-kur';
import { kada } from './kada';
import { ivardziai } from './ivardziai';
import { klausimai } from './klausimai';
import { kur } from './kur';
import { miestai } from './miestai';
import { pokalbis } from './pokalbis';
import { sakiniai } from './sakiniai';
import { skaiciai } from './skaiciai';
import { vardas } from './vardas';
import { amzius } from './amzius';
import { budvardziai } from './budvardziai';
import { daiktai } from './daiktai';
import { daugiskaita } from './daugiskaita';
import { detektyvas } from './detektyvas';
import { gatveje } from './gatveje';
import { kalbos } from './kalbos';
import { kate } from './kate';
import { profesijos } from './profesijos';
import { kurEini } from './kur-eini';
import { mano } from './mano';
import { seima } from './seima';
import { turgus } from './turgus';
import type { Theme } from './types';

function AlphabetTheory() {
  return (
    <>
      <p>
        Hebrajų abėcėlėje – 22 raidės, visos priebalsės. Rašoma ir skaitoma <b>iš dešinės į kairę</b>. Didžiųjų raidžių
        nėra, bet penkios raidės žodžio gale rašomos kitaip: <H say={false}>כ → ך</H>, <H say={false}>מ → ם</H>,{' '}
        <H say={false}>נ → ן</H>, <H say={false}>פ → ף</H>, <H say={false}>צ → ץ</H>.
      </p>
      <p>
        Balsės žymimos taškeliais ir brūkšneliais po raide arba virš jos – tai <i>nikudas</i>. Jis rašomas vaikų
        knygose ir vadovėliuose, o laikraščiuose, gatvėse ir internete jo dažniausiai nėra. Todėl temų užduotyse nikudą
        galima išjungti.
      </p>
      <p>
        Taškas raidės viduje (<i>dagešas</i>) keičia trijų raidžių tarimą: <H say={false}>בּ</H> b / <H say={false}>ב</H>{' '}
        v, <H say={false}>כּ</H> k / <H say={false}>כ</H> ch, <H say={false}>פּ</H> p / <H say={false}>פ</H> f.
      </p>
    </>
  );
}

export const abecele: Theme = {
  id: 'abecele',
  title: 'Abėcėlė',
  he: 'הָאָלֶף־בֵּית',
  summary: 'Raidės, balsės (nikudas) ir skiemenys su lietuviška transkripcija. Kaip raides rašyti ranka.',
  Theory: AlphabetTheory,
  words: [],
  exercises: [
    { id: 'korteles', kind: 'alphabet', label: 'Kortelės' },
    { id: 'rasymas', kind: 'writing', label: 'Kaip rašyti ranka' },
  ],
};

export const THEMES: Theme[] = [
  abecele,
  ivardziai,
  klausimai,
  sakiniai,
  kur,
  isKur,
  dienos,
  miestai,
  darbas,
  kada,
  vardas,
  pokalbis,
  dialogai,
  skaiciai,
  daugiskaita,
  gatveje,
  amzius,
  daiktai,
  budvardziai,
  kalbos,
  profesijos,
  kate,
  kurEini,
  mano,
  seima,
  turgus,
  detektyvas,
];

export function findTheme(id: string): Theme | undefined {
  return THEMES.find((t) => t.id === id);
}
