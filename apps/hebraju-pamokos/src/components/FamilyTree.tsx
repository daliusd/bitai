import { useMemo, useState } from 'react';
import { shuffle } from '../lib/hebrew';
import { useSettings } from '../lib/settings';
import { He, SpeakButton } from './Hebrew';
import { Result } from './Result';

interface Person {
  id: string;
  he: string;
  tr: string;
  /** Lithuanian name in the genitive: "whose". */
  gen: string;
  emoji: string;
  sex: 'm' | 'f';
  spouse?: string;
  parents?: string[];
}

/** Three generations; the array order is the order on the screen. */
export const PEOPLE: Person[] = [
  { id: 'josef', he: 'יוֹסֵף', tr: 'Josef', gen: 'Josefo', emoji: '👴', sex: 'm', spouse: 'rivka' },
  { id: 'rivka', he: 'רִבְקָה', tr: 'Rivka', gen: 'Rivkos', emoji: '👵', sex: 'f', spouse: 'josef' },
  { id: 'maja', he: 'מַאיָה', tr: 'Maja', gen: 'Majos', emoji: '👩‍🦰', sex: 'f', spouse: 'dan' },
  { id: 'dan', he: 'דָּן', tr: 'Dan', gen: 'Dano', emoji: '👨', sex: 'm', spouse: 'maja', parents: ['josef', 'rivka'] },
  { id: 'rut', he: 'רוּת', tr: 'Rut', gen: 'Rut', emoji: '👩', sex: 'f', spouse: 'avi', parents: ['josef', 'rivka'] },
  { id: 'avi', he: 'אָבִי', tr: 'Avi', gen: 'Avi', emoji: '🧔', sex: 'm', spouse: 'rut' },
  { id: 'tom', he: 'תּוֹם', tr: 'Tom', gen: 'Tomo', emoji: '👦', sex: 'm', parents: ['dan', 'maja'] },
  { id: 'noa', he: 'נוֹעָה', tr: 'Noa', gen: 'Noos', emoji: '👧', sex: 'f', parents: ['dan', 'maja'] },
];

const ROWS = [PEOPLE.slice(0, 2), PEOPLE.slice(2, 6), PEOPLE.slice(6)];
const person = (id: string) => PEOPLE.find((p) => p.id === id)!;

type Kin = 'parent' | 'child' | 'sibling' | 'spouse' | 'grandparent' | 'grandchild' | 'uncle';

/** Each relation for a man and for a woman: with the article, transcription, Lithuanian. */
const WORDS: Record<Kin, Record<'m' | 'f', [string, string, string]>> = {
  parent: { m: ['הָאַבָּא', 'ha-aba', 'tėtis'], f: ['הָאִימָּא', 'ha-ima', 'mama'] },
  child: { m: ['הַבֵּן', 'ha-ben', 'sūnus'], f: ['הַבַּת', 'ha-bat', 'dukra'] },
  sibling: { m: ['הָאָח', 'ha-ach', 'brolis'], f: ['הָאָחוֹת', 'ha-achot', 'sesuo'] },
  spouse: { m: ['הַבַּעַל', 'ha-baal', 'vyras'], f: ['הָאִישָּׁה', 'ha-iša', 'žmona'] },
  grandparent: { m: ['הַסַּבָּא', 'ha-saba', 'senelis'], f: ['הַסָּבְתָא', 'ha-savta', 'močiutė'] },
  grandchild: { m: ['הַנֶּכֶד', 'ha-neched', 'anūkas'], f: ['הַנֶּכְדָּה', 'ha-nechda', 'anūkė'] },
  uncle: { m: ['הַדּוֹד', 'ha-dod', 'dėdė'], f: ['הַדּוֹדָה', 'ha-doda', 'teta'] },
};

/** What `a` is to `b`, or null when the lesson has no word for it. */
export function kinship(a: string, b: string): Kin | null {
  const [pa, pb] = [person(a), person(b)];
  const parents = (id: string) => person(id).parents ?? [];
  const siblings = (x: string, y: string) => x !== y && parents(x).some((p) => parents(y).includes(p));
  if (pa.spouse === b) return 'spouse';
  if (pb.parents?.includes(a)) return 'parent';
  if (pa.parents?.includes(b)) return 'child';
  if (siblings(a, b)) return 'sibling';
  if (parents(b).some((p) => parents(p).includes(a))) return 'grandparent';
  if (parents(a).some((p) => parents(p).includes(b))) return 'grandchild';
  // An uncle or aunt, by blood or by marriage.
  if (parents(b).some((p) => siblings(a, p) || (pa.spouse && siblings(pa.spouse, p)))) return 'uncle';
  return null;
}

export interface KinQuestion {
  who: string;
  of: string;
  word: [string, string, string];
}

export const KIN_QUESTIONS: KinQuestion[] = PEOPLE.flatMap((b) =>
  PEOPLE.flatMap((a) => {
    const kin = a === b ? null : kinship(a.id, b.id);
    return kin ? [{ who: a.id, of: b.id, word: WORDS[kin][a.sex] }] : [];
  }),
);

const ROUND = 10;

/** Read "the brother of Noa" and find that person in the family tree. */
export function FamilyTree() {
  const { random } = useSettings();
  const [round, setRound] = useState(0);
  const questions = useMemo(() => shuffle(KIN_QUESTIONS, random).slice(0, ROUND), [random, round]);
  const [index, setIndex] = useState(0);
  const [tried, setTried] = useState<string[]>([]);
  const [score, setScore] = useState(0);

  if (index >= questions.length) {
    return (
      <Result
        score={score}
        total={questions.length}
        onRestart={() => {
          setRound((r) => r + 1);
          setIndex(0);
          setTried([]);
          setScore(0);
        }}
      />
    );
  }

  const q = questions[index];
  const of = person(q.of);
  const solved = tried.includes(q.who);
  // Every other question is asked by the person: "my brother" instead of "the brother of Noa".
  const own = index % 2 === 1;
  const he = own ? `מִי ${q.word[0]} שֶׁלִּי?` : `מִי ${q.word[0]} שֶׁל ${of.he}?`;
  const tr = own ? `mi ${q.word[1]} šeli?` : `mi ${q.word[1]} šel ${of.tr}?`;

  function choose(id: string) {
    if (solved || tried.includes(id)) return;
    setTried((t) => [...t, id]);
    if (id === q.who && tried.length === 0) setScore((s) => s + 1);
  }

  return (
    <div className="family">
      <p className="counter">
        Spustelėkite šeimos narį · {index + 1} iš {questions.length}
      </p>
      <div className="prompt-box">
        {own && (
          <span className="family-asker">
            <span aria-hidden="true">{of.emoji}</span> klausia <He text={of.he} style="knyginis" />
          </span>
        )}
        <span className="convo-a-he">
          <He text={he} styleKey={q.who + q.of + round} className="scene-he" />
          <SpeakButton text={he} />
        </span>
        <p className="build-status" role="status">
          {solved
            ? `${tr} – ${of.gen} ${q.word[2]}: ${person(q.who).tr}.`
            : tried.length > 0
              ? 'Ne, čia kitas giminaitis. Bandykite dar.'
              : ''}
        </p>
      </div>
      <div className="family-tree">
        {ROWS.map((row, i) => (
          <div key={i} className="family-row">
            {row.map((p) => {
              const state = tried.includes(p.id) ? (p.id === q.who ? ' is-right' : ' is-wrong') : '';
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`family-person${state}${p.id === q.of ? ' is-asker' : ''}${p.parents ? ' has-parents' : ''}`}
                  aria-label={p.tr}
                  onClick={() => choose(p.id)}
                >
                  <span className="suspect-face" aria-hidden="true">
                    {p.emoji}
                  </span>
                  <He text={p.he} styleKey={p.id} />
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <p className="keys">
        Josefas ir Rivka – Dano ir Rut tėvai. Danas vedęs Mają, Rut ištekėjusi už Avi. Tomas ir Noa – Majos ir Dano vaikai.
      </p>
      {solved && (
        <button
          type="button"
          className="btn btn-next"
          autoFocus
          onClick={() => {
            setIndex((i) => i + 1);
            setTried([]);
          }}
        >
          Toliau
        </button>
      )}
    </div>
  );
}
