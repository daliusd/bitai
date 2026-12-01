import { useEffect, useMemo, useState } from 'react';
import { shuffle } from '../lib/hebrew';
import { useSettings } from '../lib/settings';
import type { Word } from '../themes/types';
import { He, SpeakButton } from './Hebrew';

const PER_ROUND = 5;

type Side = 'left' | 'right';

/**
 * Pair up two columns, like the textbook's "קִרְאוּ וְהַתְאִימוּ" (read and match) exercises.
 * `meaning`: Hebrew ↔ Lithuanian. `styles`: book print ↔ handwriting.
 */
export function Match({ words, mode }: { words: Word[]; mode: 'meaning' | 'styles' }) {
  const { random } = useSettings();
  const [round, setRound] = useState(0);
  const deck = useMemo(() => shuffle(words, random), [words, random]);
  const chunks = Math.ceil(deck.length / PER_ROUND);
  const start = (round % chunks) * PER_ROUND;
  // Top up a short last chunk from the start so every round has a full set.
  const pairs = useMemo(() => {
    const chunk = deck.slice(start, start + PER_ROUND);
    return chunk.length < Math.min(PER_ROUND, deck.length) ? [...chunk, ...deck.slice(0, PER_ROUND - chunk.length)] : chunk;
  }, [deck, start]);
  const left = useMemo(() => shuffle(pairs, random), [pairs, random]);
  const right = useMemo(() => shuffle(pairs, random), [pairs, random]);

  const [selected, setSelected] = useState<{ side: Side; id: string } | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);

  useEffect(() => {
    if (!wrong) return;
    const t = setTimeout(() => setWrong(null), 600);
    return () => clearTimeout(t);
  }, [wrong]);

  function pick(side: Side, id: string) {
    if (done.includes(id)) return;
    if (!selected || selected.side === side) {
      setSelected({ side, id });
      return;
    }
    if (selected.id === id) {
      setDone((d) => [...d, id]);
    } else {
      setMistakes((m) => m + 1);
      setWrong(`${side}:${id}`);
    }
    setSelected(null);
  }

  function nextRound() {
    setRound((r) => r + 1);
    setDone([]);
    setSelected(null);
    setMistakes(0);
  }

  const finished = done.length === pairs.length;

  function tile(side: Side, w: Word) {
    const isDone = done.includes(w.id);
    const isSel = selected?.side === side && selected.id === w.id;
    const isWrong = wrong === `${side}:${w.id}`;
    const hebrewLeft = side === 'left';
    let content;
    if (mode === 'styles') {
      content = <He text={w.he} style={hebrewLeft ? 'knyginis' : 'rasytinis'} />;
    } else if (hebrewLeft) {
      content = <He text={w.he} styleKey={w.id + round} />;
    } else {
      content = <span>{w.lt}</span>;
    }
    return (
      <button
        key={w.id}
        type="button"
        className={`tile${isDone ? ' is-done' : ''}${isSel ? ' is-selected' : ''}${isWrong ? ' is-wrong' : ''}`}
        aria-pressed={isSel}
        disabled={isDone}
        onClick={() => pick(side, w.id)}
      >
        {content}
      </button>
    );
  }

  return (
    <div className="match">
      <p className="counter">
        {mode === 'styles'
          ? 'Kairėje – knyginis šriftas, dešinėje – rašytinės raidės. Suraskite poras.'
          : 'Suraskite poras: spustelėkite žodį vienoje pusėje, tada jo vertimą kitoje.'}
      </p>
      <div className="match-grid">
        <div className="match-col">{left.map((w) => tile('left', w))}</div>
        <div className="match-col">{right.map((w) => tile('right', w))}</div>
      </div>
      {finished && (
        <div className="result" role="status">
          <p>{mistakes === 0 ? 'Visos poros be klaidų!' : `Visos poros surastos. Klaidų: ${mistakes}.`}</p>
          <ul className="match-review">
            {pairs.map((w) => (
              <li key={w.id}>
                <He text={w.he} style="knyginis" alwaysNikud /> <span className="example-tr">{w.tr}</span> – {w.lt}
                <SpeakButton text={w.he} />
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn-next" onClick={nextRound}>
            Kitos poros
          </button>
        </div>
      )}
    </div>
  );
}
