import { useMemo, useState } from 'react';
import { shuffle } from '../lib/hebrew';
import { useSettings } from '../lib/settings';
import { speakSequence, stopSpeaking } from '../lib/speech';
import { usePersistentState } from '../lib/storage';
import type { Word } from '../themes/types';
import { He, SpeakButton } from './Hebrew';

const START = 2;
const MAX = 8;
const STALL = 12;

/** Remember a shopping list in Hebrew, then pick the things from a market stall. Every success makes the list longer. */
export function Market({ words }: { words: Word[] }) {
  const { random, speech } = useSettings();
  const [size, setSize] = useState(START);
  const [trip, setTrip] = useState(0);
  const [phase, setPhase] = useState<'list' | 'stall' | 'paid'>('list');
  const [basket, setBasket] = useState<string[]>([]);
  const [best, setBest] = usePersistentState<number>('market.best', 0);
  const { list, stall } = useMemo(() => {
    const goods = shuffle(words.filter((w) => w.emoji), random).slice(0, STALL);
    return { list: goods.slice(0, size), stall: shuffle(goods, random) };
    // A new trip draws new goods even when the size stays the same.
  }, [words, random, size, trip]);

  const wanted = list.map((w) => w.id);
  const right = basket.length === wanted.length && wanted.every((id) => basket.includes(id));

  function pay() {
    setPhase('paid');
    if (right && size > best) setBest(size);
  }

  function next() {
    setTrip((t) => t + 1);
    if (right) setSize((s) => Math.min(MAX, s + 1));
    setBasket([]);
    setPhase('list');
  }

  return (
    <div className="market">
      <p className="counter">
        Sąraše: {size}
        {best > 0 && ` · Rekordas: ${best}`}
      </p>
      {phase !== 'stall' && (
        <div className="prompt-box">
          <span className="build-lt">
            {phase === 'list' ? 'Įsiminkite, ką pirkti' : right ? 'Viskas nupirkta!' : 'Močiutė nepatenkinta…'}
          </span>
          <ul className="market-list">
            {list.map((w) => (
              <li key={w.id} className={phase === 'paid' && !basket.includes(w.id) ? 'is-missing' : ''}>
                <He text={w.he} styleKey={w.id} />
                <SpeakButton text={w.he} />
                {phase === 'paid' && (
                  <span>
                    <span className="example-tr">{w.tr}</span> – {w.lt} {w.emoji}
                    {!basket.includes(w.id) && ' (pamiršta)'}
                  </span>
                )}
              </li>
            ))}
          </ul>
          {phase === 'paid' && !right && basket.some((id) => !wanted.includes(id)) && (
            <p>
              Šito neprašė:{' '}
              {stall
                .filter((w) => basket.includes(w.id) && !wanted.includes(w.id))
                .map((w) => `${w.emoji} ${w.lt}`)
                .join(', ')}
            </p>
          )}
          {phase === 'list' && speech.canSpeak && (
            <button type="button" className="btn dialog-play" onClick={() => speakSequence(list.map((w) => w.he), speech.voice)}>
              Paklausyti sąrašo
            </button>
          )}
        </div>
      )}
      {phase === 'list' && (
        <button
          type="button"
          className="btn btn-next"
          onClick={() => {
            stopSpeaking();
            setPhase('stall');
          }}
        >
          Einu į turgų!
        </button>
      )}
      {phase === 'stall' && (
        <>
          <p className="counter">
            Sudėkite pirkinius į krepšį: {basket.length} iš {size}
          </p>
          <div className="memory-grid">
            {stall.map((w) => {
              const taken = basket.includes(w.id);
              return (
                <button
                  key={w.id}
                  type="button"
                  className={`memory-card is-open${taken ? ' is-taken' : ''}`}
                  aria-pressed={taken}
                  aria-label={w.lt}
                  onClick={() => setBasket((b) => (taken ? b.filter((id) => id !== w.id) : [...b, w.id]))}
                >
                  <span className="memory-emoji" aria-hidden="true">
                    {w.emoji}
                  </span>
                </button>
              );
            })}
          </div>
          <button type="button" className="btn btn-next" disabled={basket.length === 0} onClick={pay}>
            Mokėti
          </button>
        </>
      )}
      {phase === 'paid' && (
        <button type="button" className="btn btn-next" autoFocus onClick={next}>
          {right ? (size < MAX ? 'Ilgesnis sąrašas' : 'Dar kartą') : 'Bandyti kitą sąrašą'}
        </button>
      )}
    </div>
  );
}
