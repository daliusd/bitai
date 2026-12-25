import { useMemo, useState } from 'react';
import { shuffle, stripNikud } from '../lib/hebrew';
import { useSettings } from '../lib/settings';
import type { BuildItem } from '../themes/types';
import { pickStyle, SpeakButton } from './Hebrew';
import { Result } from './Result';

const ROUND = 8;

/** The words of a sentence without punctuation: a full stop on a tile would give its place away. */
export function tokens(sentence: string): string[] {
  return sentence
    .split(' ')
    .map((t) => t.replace(/[.,?!…:]/g, ''))
    .filter((t) => t && t !== '–');
}

export function isCorrect(item: BuildItem, words: string[]): boolean {
  const said = words.join(' ');
  return [item.he, ...(item.alt ?? [])].some((s) => tokens(s).join(' ') === said);
}

/** Put a Hebrew sentence together from shuffled words, given its translation. */
export function Build({ items }: { items: BuildItem[] }) {
  const { styles, nikud, random } = useSettings();
  const [round, setRound] = useState(0);
  const order = useMemo(() => shuffle(items, random).slice(0, ROUND), [items, random, round]);
  const [index, setIndex] = useState(0);
  const [placed, setPlaced] = useState<number[]>([]);
  const [state, setState] = useState<'open' | 'wrong' | 'solved' | 'shown'>('open');
  const [failed, setFailed] = useState(false);
  const [score, setScore] = useState(0);
  const item = order[index] as BuildItem | undefined;
  const pile = useMemo(() => (item ? shuffle([...tokens(item.he), ...(item.extra ?? [])], random) : []), [item, random]);

  function reset() {
    setPlaced([]);
    setState('open');
    setFailed(false);
  }

  if (!item) {
    return (
      <Result
        score={score}
        total={order.length}
        onRestart={() => {
          setRound((r) => r + 1);
          setIndex(0);
          setScore(0);
          reset();
        }}
      />
    );
  }

  const done = state === 'solved' || state === 'shown';
  const styleClass = `style-${pickStyle(styles, item.id + round)}`;

  function place(next: number[]) {
    setPlaced(next);
    setState('open');
  }

  function check() {
    if (isCorrect(item!, placed.map((i) => pile[i]))) {
      setState('solved');
      if (!failed) setScore((s) => s + 1);
    } else {
      setState('wrong');
      setFailed(true);
    }
  }

  const tile = (i: number, onClick: () => void) => (
    <button key={i} type="button" className="tile" onClick={onClick}>
      <span className={`he ${styleClass}`} lang="he" dir="rtl">
        {nikud ? pile[i] : stripNikud(pile[i])}
      </span>
    </button>
  );

  return (
    <div className="build">
      <p className="counter">
        Sudėliokite sakinį iš dešinės į kairę · {index + 1} iš {order.length}
      </p>
      <div className="prompt-box">
        <span className="build-lt">{item.lt}</span>
        {done ? (
          <>
            <p className={`fill-line he ${styleClass}`} lang="he" dir="rtl">
              {nikud ? item.he : stripNikud(item.he)}
            </p>
            <span className="card-tr">
              {item.tr}
              <SpeakButton text={item.he} label="visą sakinį" />
            </span>
          </>
        ) : (
          <div className={`build-line${state === 'wrong' ? ' is-wrong' : ''}`} dir="rtl" role="group" aria-label="Jūsų sakinys">
            {placed.map((i) => tile(i, () => place(placed.filter((x) => x !== i))))}
          </div>
        )}
        <p className="build-status" role="status">
          {state === 'wrong' && 'Dar ne taip. Spustelėkite žodį sakinyje, kad jį grąžintumėte.'}
          {state === 'solved' && (failed ? 'Dabar teisingai!' : 'Teisingai!')}
          {state === 'shown' && 'Štai teisingas sakinys.'}
        </p>
      </div>
      {done ? (
        <button
          type="button"
          className="btn btn-next"
          autoFocus
          onClick={() => {
            setIndex((i) => i + 1);
            reset();
          }}
        >
          Toliau
        </button>
      ) : (
        <>
          <div className="order-pile" dir="rtl" role="group" aria-label="Žodžiai">
            {pile.map((_, i) => (placed.includes(i) ? null : tile(i, () => place([...placed, i]))))}
          </div>
          <button type="button" className="btn btn-next" disabled={placed.length === 0} onClick={check}>
            Tikrinti
          </button>
          {failed && (
            <button type="button" className="link-button build-show" onClick={() => setState('shown')}>
              Parodyti atsakymą
            </button>
          )}
        </>
      )}
    </div>
  );
}
