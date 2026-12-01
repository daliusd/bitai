import { useEffect, useMemo, useState } from 'react';
import { shuffle } from '../lib/hebrew';
import { useSettings } from '../lib/settings';
import type { Word } from '../themes/types';
import { He, SpeakButton } from './Hebrew';

/** Put words in their natural order (days of the week) by tapping them one after another. */
export function Order({ words, intro }: { words: Word[]; intro: string }) {
  const { random } = useSettings();
  const [round, setRound] = useState(0);
  const pile = useMemo(() => shuffle(words, random), [words, random, round]);
  const [placed, setPlaced] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);

  useEffect(() => {
    if (!wrong) return;
    const t = setTimeout(() => setWrong(null), 600);
    return () => clearTimeout(t);
  }, [wrong]);

  const done = words.slice(0, placed).map((w) => w.id);

  function pick(w: Word) {
    if (w.id === words[placed].id) {
      setPlaced((p) => p + 1);
    } else {
      setMistakes((m) => m + 1);
      setWrong(w.id);
    }
  }

  return (
    <div className="order">
      <p className="counter">{intro}</p>
      <ol className="order-placed">
        {words.map((w, i) => (
          <li key={w.id} className={i < placed ? 'is-filled' : ''}>
            <span className="order-n">{i + 1}.</span>
            {i < placed ? (
              <>
                <He text={w.he} styleKey={w.id + round} />
                <span className="example-lt">{w.lt}</span>
                <SpeakButton text={w.he} />
              </>
            ) : (
              <span className="order-empty" />
            )}
          </li>
        ))}
      </ol>
      {placed < words.length ? (
        <div className="order-pile">
          {pile
            .filter((w) => !done.includes(w.id))
            .map((w) => (
              <button key={w.id} type="button" className={`tile${wrong === w.id ? ' is-wrong' : ''}`} onClick={() => pick(w)}>
                <He text={w.he} styleKey={w.id + round} />
              </button>
            ))}
        </div>
      ) : (
        <div className="result" role="status">
          <p>{mistakes === 0 ? 'Teisingai ir be klaidų!' : `Sudėliota. Klaidų: ${mistakes}.`}</p>
          <button
            type="button"
            className="btn btn-next"
            onClick={() => {
              setRound((r) => r + 1);
              setPlaced(0);
              setMistakes(0);
            }}
          >
            Dar kartą
          </button>
        </div>
      )}
    </div>
  );
}
