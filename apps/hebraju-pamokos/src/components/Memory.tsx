import { useEffect, useMemo, useState } from 'react';
import { shuffle } from '../lib/hebrew';
import { useSettings } from '../lib/settings';
import { speak } from '../lib/speech';
import type { Word } from '../themes/types';
import { He, SpeakButton } from './Hebrew';

const PAIRS = 6;

interface Card {
  key: string;
  word: Word;
  side: 'he' | 'emoji';
}

/** Memory: find the Hebrew word and its picture among cards lying face down. */
export function Memory({ words }: { words: Word[] }) {
  const { random, speech } = useSettings();
  const [round, setRound] = useState(0);
  const pairs = useMemo(() => shuffle(words.filter((w) => w.emoji), random).slice(0, PAIRS), [words, random, round]);
  const cards = useMemo(
    () => shuffle(pairs.flatMap((word): Card[] => [{ key: `${word.id}:he`, word, side: 'he' }, { key: `${word.id}:emoji`, word, side: 'emoji' }]), random),
    [pairs, random],
  );
  const [open, setOpen] = useState<Card[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  const mismatch = open.length === 2;
  useEffect(() => {
    if (!mismatch) return;
    const t = setTimeout(() => setOpen([]), 1300);
    return () => clearTimeout(t);
  }, [mismatch, open]);

  function flip(card: Card) {
    if (found.includes(card.word.id) || (open.length === 1 && open[0].key === card.key)) return;
    if (card.side === 'he' && speech.canSpeak) speak(card.word.he, speech.voice);
    // A third card closes a pair that did not match without waiting.
    if (open.length !== 1) {
      setOpen([card]);
      return;
    }
    setMoves((m) => m + 1);
    if (open[0].word.id === card.word.id) {
      setFound((f) => [...f, card.word.id]);
      setOpen([]);
    } else {
      setOpen([open[0], card]);
    }
  }

  return (
    <div className="memory">
      <p className="counter">
        Atverskite po dvi korteles ir suraskite žodį bei jo paveikslėlį · Ėjimų: {moves}
      </p>
      <div className="memory-grid">
        {cards.map((c, i) => {
          const isFound = found.includes(c.word.id);
          const isOpen = isFound || open.some((o) => o.key === c.key);
          return (
            <button
              key={c.key}
              type="button"
              className={`memory-card${isOpen ? ' is-open' : ''}${isFound ? ' is-found' : ''}`}
              aria-label={isOpen ? undefined : `Uždengta kortelė ${i + 1}`}
              onClick={() => flip(c)}
            >
              {!isOpen ? (
                <span aria-hidden="true">?</span>
              ) : c.side === 'he' ? (
                <He text={c.word.he} styleKey={c.word.id + round} />
              ) : (
                <span className="memory-emoji" role="img" aria-label={c.word.lt}>
                  {c.word.emoji}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {found.length === pairs.length && (
        <div className="result" role="status">
          <p>{moves <= PAIRS + 3 ? `Fenomenali atmintis! Ėjimų: ${moves}.` : `Visos poros surastos. Ėjimų: ${moves}.`}</p>
          <ul className="match-review">
            {pairs.map((w) => (
              <li key={w.id}>
                <span aria-hidden="true">{w.emoji}</span> <He text={w.he} style="knyginis" alwaysNikud />{' '}
                <span className="example-tr">{w.tr}</span> – {w.lt}
                <SpeakButton text={w.he} />
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="btn btn-next"
            onClick={() => {
              setRound((r) => r + 1);
              setOpen([]);
              setFound([]);
              setMoves(0);
            }}
          >
            Dar kartą
          </button>
        </div>
      )}
    </div>
  );
}
