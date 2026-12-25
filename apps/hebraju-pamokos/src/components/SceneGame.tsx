import { useMemo, useState, type ReactNode } from 'react';
import { sample, shuffle } from '../lib/hebrew';
import { useSettings } from '../lib/settings';
import type { Line } from '../themes/types';
import { He, SpeakButton } from './Hebrew';
import { Result } from './Result';

type Thing = 'table' | 'chair' | 'box' | 'tree' | 'car';
type Place = 'on' | 'under' | 'beside' | 'in' | 'between';

export interface Scene extends Line {
  id: string;
  place: Place;
  things: [Thing] | [Thing, Thing];
}

/** Things with the article: Hebrew, transcription, and the Lithuanian forms each preposition needs. */
const THINGS: Record<Thing, { he: string; tr: string; gen: string; ins: string }> = {
  table: { he: 'הַשּׁוּלְחָן', tr: 'ha-šulchan', gen: 'stalo', ins: 'stalu' },
  chair: { he: 'הַכִּיסֵּא', tr: 'ha-kise', gen: 'kėdės', ins: 'kėde' },
  box: { he: 'הַקּוּפְסָה', tr: 'ha-kufsa', gen: 'dėžės', ins: 'dėže' },
  tree: { he: 'הָעֵץ', tr: 'ha-ec', gen: 'medžio', ins: 'medžiu' },
  car: { he: 'הַמְּכוֹנִית', tr: 'ha-mechonit', gen: 'automobilio', ins: 'automobiliu' },
};

const PLACES: Record<Exclude<Place, 'between'>, { he: string; tr: string; lt: (t: { gen: string; ins: string }) => string }> = {
  on: { he: 'עַל', tr: 'al', lt: (t) => `ant ${t.gen}` },
  under: { he: 'תַּחַת', tr: 'tachat', lt: (t) => `po ${t.ins}` },
  beside: { he: 'עַל־יַד', tr: 'al-jad', lt: (t) => `prie ${t.gen}` },
  in: { he: 'בְּתוֹךְ', tr: 'betoch', lt: (t) => `${t.gen} viduje` },
};

function single(place: Exclude<Place, 'between'>, thing: Thing): Scene {
  const p = PLACES[place];
  const t = THINGS[thing];
  return {
    id: `${place}-${thing}`,
    place,
    things: [thing],
    he: `הֶחָתוּל ${p.he} ${t.he}.`,
    tr: `he-chatul ${p.tr} ${t.tr}`,
    lt: `Katinas ${p.lt(t)}.`,
  };
}

function between(a: Thing, b: Thing): Scene {
  const [x, y] = [THINGS[a], THINGS[b]];
  return {
    id: `between-${a}-${b}`,
    place: 'between',
    things: [a, b],
    he: `הֶחָתוּל בֵּין ${x.he} וּבֵין ${y.he}.`,
    tr: `he-chatul bein ${x.tr} u-vein ${y.tr}`,
    lt: `Katinas tarp ${x.gen} ir ${y.gen}.`,
  };
}

export const SCENES: Scene[] = [
  single('on', 'table'), single('under', 'table'), single('beside', 'table'),
  single('on', 'chair'), single('under', 'chair'), single('beside', 'chair'),
  single('on', 'box'), single('beside', 'box'), single('in', 'box'),
  single('on', 'tree'), single('beside', 'tree'),
  single('on', 'car'), single('under', 'car'), single('beside', 'car'),
  between('table', 'chair'), between('tree', 'car'), between('box', 'tree'),
];

/** A cat between two things is also beside each of them: such a pair cannot be in one question. */
export function overlaps(a: Scene, b: Scene): boolean {
  const [x, y] = a.place === 'between' ? [a, b] : [b, a];
  return x.place === 'between' && y.place === 'beside' && x.things.some((t) => t === y.things[0]);
}

/** Each thing is drawn around x = 0, standing on the ground at y = 0. `top` is where the cat sits on it. */
const DRAWINGS: Record<Thing, { top: number; half: number; draw: ReactNode }> = {
  table: {
    top: -46,
    half: 38,
    draw: <path d="M-38-46h76v7h-76zM-33-39h6V0h-6zM27-39h6V0h-6z" className="scene-wood" />,
  },
  chair: {
    top: -34,
    half: 24,
    draw: <path d="M-24-74h6V0h-6zM-18-34h40v6h-40zM16-28h6V0h-6zM-18-72h5v38h-5z" className="scene-wood" />,
  },
  box: {
    top: -36,
    half: 27,
    draw: <path d="M-27-36h54V0h-54zM-27-26h54" className="scene-box" />,
  },
  tree: {
    top: -92,
    half: 30,
    draw: (
      <>
        <path d="M-5-44h10V0H-5z" className="scene-wood" />
        <ellipse cx="0" cy="-64" rx="30" ry="29" className="scene-leaf" />
      </>
    ),
  },
  car: {
    top: -54,
    half: 46,
    draw: (
      <>
        <path d="M-46-18v-16h16l10-20h34l14 20h18v16z" className="scene-car" />
        <path d="M-18-36l7-13h9v13zM3-36v-13h9l9 13z" className="scene-glass" />
        <circle cx="-26" cy="-10" r="10" className="scene-wheel" />
        <circle cx="26" cy="-10" r="10" className="scene-wheel" />
      </>
    ),
  },
};

function Cat({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="scene-cat">
      <path d="M9-3c14 2 14-12 8-16" className="scene-tail" />
      <path d="M-10 0c-2-12 2-18 10-18S12-12 10 0z" />
      <path d="M-10-32l3 6h14l3-6 1 13c0 6-5 9-11 9s-11-3-11-9z" />
      <circle cx="-4" cy="-20" r="1.5" className="scene-eye" />
      <circle cx="4" cy="-20" r="1.5" className="scene-eye" />
    </g>
  );
}

export function Picture({ scene }: { scene: Scene }) {
  const [a, b] = scene.things;
  const d = DRAWINGS[a];
  const two = scene.place === 'between' && b;
  // Beside: the thing moves left to leave room for the cat.
  const x = two ? 172 : scene.place === 'beside' ? 80 : 110;
  const cat =
    scene.place === 'on' ? <Cat x={a === 'chair' ? x + 4 : x} y={d.top + 1} scale={a === 'tree' ? 0.8 : 1} />
    : scene.place === 'under' ? <Cat x={x} y={0} scale={a === 'car' ? 0.62 : a === 'chair' ? 0.72 : 1} />
    : scene.place === 'beside' ? <Cat x={x + d.half + 26} y={0} />
    : scene.place === 'in' ? <Cat x={x} y={-20} />
    : <Cat x={112} y={0} scale={0.9} />;
  // Inside a box the cat is behind the front wall; under a car it sits in front of the shade.
  const behind = scene.place === 'in';
  return (
    <svg viewBox="0 0 220 140" className="scene" aria-hidden="true">
      <g transform="translate(0 126)">
        <path d="M6 0h208" className="scene-ground" />
        {behind && cat}
        <g transform={`translate(${x} ${scene.place === 'under' && a === 'car' ? -8 : 0})`}>{d.draw}</g>
        {two && <g transform="translate(49 0)">{DRAWINGS[b].draw}</g>}
        {!behind && cat}
      </g>
    </svg>
  );
}

const ROUND = 8;
type Mode = 'picture' | 'sentence';

/** Where is the cat? Choose the sentence for a picture, or the picture for a sentence. */
export function SceneGame() {
  const { random } = useSettings();
  const [mode, setMode] = useState<Mode>('picture');
  const [round, setRound] = useState(0);
  const questions = useMemo(
    () =>
      shuffle(SCENES, random)
        .slice(0, ROUND)
        .map((scene) => ({ scene, options: shuffle([scene, ...sample(SCENES.filter((s) => !overlaps(s, scene)), 3, random, scene)], random) })),
    [random, round],
  );
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  function restart() {
    setRound((r) => r + 1);
    setIndex(0);
    setChosen(null);
    setScore(0);
  }

  if (index >= questions.length) return <Result score={score} total={questions.length} onRestart={restart} />;

  const { scene, options } = questions[index];
  const answered = chosen !== null;

  function change(m: Mode) {
    if (m === mode) return;
    setMode(m);
    restart();
  }

  return (
    <div className="scene-game">
      <div className="segmented" role="group" aria-label="Užduoties kryptis">
        <button type="button" aria-pressed={mode === 'picture'} onClick={() => change('picture')}>
          Kur katinas?
        </button>
        <button type="button" aria-pressed={mode === 'sentence'} onClick={() => change('sentence')}>
          Rask paveikslėlį
        </button>
      </div>
      <p className="counter">
        {index + 1} iš {questions.length}
      </p>
      <div className="prompt-box">
        {mode === 'picture' ? <Picture scene={scene} /> : <He text={scene.he} styleKey={scene.id + round} className="scene-he" />}
        {(answered || mode === 'sentence') && (
          <span className="card-tr">
            {answered && scene.tr}
            <SpeakButton text={scene.he} />
          </span>
        )}
        {answered && <span role="status">{scene.lt}</span>}
      </div>
      <div className={`options${mode === 'picture' ? ' scene-sentences' : ''}`}>
        {options.map((o, i) => {
          const state = !answered ? '' : o.id === scene.id ? ' is-right' : o.id === chosen ? ' is-wrong' : ' is-dim';
          return (
            <button
              key={o.id}
              type="button"
              className={`option${state}`}
              aria-label={mode === 'sentence' ? `Paveikslėlis ${i + 1}` : undefined}
              onClick={() => {
                if (answered) return;
                setChosen(o.id);
                if (o.id === scene.id) setScore((s) => s + 1);
              }}
            >
              {mode === 'picture' ? <He text={o.he} styleKey={o.id + round} /> : <Picture scene={o} />}
            </button>
          );
        })}
      </div>
      {answered && (
        <button
          type="button"
          className="btn btn-next"
          autoFocus
          onClick={() => {
            setIndex((i) => i + 1);
            setChosen(null);
          }}
        >
          Toliau
        </button>
      )}
    </div>
  );
}
