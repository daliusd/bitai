import { useCallback, useEffect, useMemo, useState } from 'react';
import { grade, isLearned, pickNext, type Weights } from '../lib/practice';
import { useSettings } from '../lib/settings';
import { usePersistentState } from '../lib/storage';
import { STYLES } from '../lib/styles';
import type { Word } from '../themes/types';
import { He, SpeakButton } from './Hebrew';

type Direction = 'he-lt' | 'lt-he';

/** Flashcards for a theme's words: Hebrew on the front, meaning on the back (or the other way round). */
export function Flashcards({ themeId, words }: { themeId: string; words: Word[] }) {
  const { styles, random } = useSettings();
  const [weights, setWeights] = usePersistentState<Weights>(`weights.${themeId}`, {});
  const [direction, setDirection] = usePersistentState<Direction>('direction', 'he-lt');
  const ids = useMemo(() => words.map((w) => w.id), [words]);
  const [currentId, setCurrentId] = useState<string | null>(() => pickNext(ids, weights, null, random));
  const [flipped, setFlipped] = useState(false);
  const [turn, setTurn] = useState(0);
  const [session, setSession] = useState({ known: 0, unknown: 0 });
  const current = words.find((w) => w.id === currentId) ?? words[0];

  const answer = useCallback(
    (known: boolean) => {
      const next = grade(weights, current.id, known);
      setWeights(next);
      setSession((s) => (known ? { ...s, known: s.known + 1 } : { ...s, unknown: s.unknown + 1 }));
      setCurrentId(pickNext(ids, next, current.id, random));
      setFlipped(false);
      setTurn((t) => t + 1);
    },
    [current, weights, ids, random, setWeights],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const el = e.target as HTMLElement | null;
      if (el?.closest('input, select, textarea')) return;
      const onButton = el?.closest('button, a');
      if ((e.key === ' ' || e.key === 'Enter') && !onButton) {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowLeft') {
        answer(false);
      } else if (e.key === 'ArrowRight') {
        answer(true);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [answer]);

  const hebrewSide = (
    <span className={`word-variants count-${styles.length}`}>
      {STYLES.filter((st) => styles.includes(st.id)).map((st) => (
        <span key={st.id} className="word-variant">
          <He text={current.he} style={st.id} className="word" />
          {styles.length > 1 && <span className="variant-label">{st.label}</span>}
        </span>
      ))}
    </span>
  );
  const meaningSide = <span className="meaning">{current.lt}</span>;
  const learned = words.filter((w) => isLearned(weights, w.id)).length;

  return (
    <div className="flashcards">
      <div className="segmented" role="group" aria-label="Kortelės kryptis">
        <button type="button" aria-pressed={direction === 'he-lt'} onClick={() => setDirection('he-lt')}>
          Iš hebrajų
        </button>
        <button type="button" aria-pressed={direction === 'lt-he'} onClick={() => setDirection('lt-he')}>
          Į hebrajų
        </button>
      </div>

      <div className="stage">
        <div
          key={turn}
          role="button"
          tabIndex={0}
          className={`card word-card${flipped ? ' is-flipped' : ''}`}
          onClick={() => setFlipped((f) => !f)}
          aria-label={flipped ? 'Kortelė atversta, spustelėkite, kad apverstumėte atgal' : 'Apversti kortelę'}
          aria-pressed={flipped}
        >
          <span className="card-inner">
            <span className="face front">{direction === 'he-lt' ? hebrewSide : meaningSide}</span>
            <span className="face back" aria-live="polite">
              {flipped && (
                <>
                  {direction === 'he-lt' ? meaningSide : hebrewSide}
                  <span className="card-tr">
                    {direction === 'he-lt' && <He text={current.he} style="knyginis" alwaysNikud className="card-small-he" />}
                    <span>{current.tr}</span>
                    <SpeakButton text={current.he} />
                  </span>
                  {current.note && <span className="hint">{current.note}</span>}
                </>
              )}
            </span>
          </span>
        </div>
      </div>

      <div className="answers">
        <button type="button" className="btn btn-miss" onClick={() => answer(false)}>
          Nežinojau
        </button>
        <button type="button" className="btn btn-hit" onClick={() => answer(true)}>
          Žinojau
        </button>
      </div>
      <p className="keys">Spustelėkite kortelę, kad ją apverstumėte (tarpo klavišas). Klaviatūra: ← nežinojau, → žinojau.</p>

      <section className="progress" aria-label="Pažanga">
        <div className="meter" aria-hidden="true">
          <span style={{ width: `${(learned / words.length) * 100}%` }} />
        </div>
        <p>
          Išmokta <strong>{learned}</strong> iš {words.length}
          {session.known + session.unknown > 0 && (
            <>
              {' '}
              · šįkart žinojote {session.known}, nežinojote {session.unknown}
            </>
          )}
        </p>
        {Object.keys(weights).length > 0 && (
          <button
            type="button"
            className="link-button"
            onClick={() => {
              setWeights({});
              setSession({ known: 0, unknown: 0 });
            }}
          >
            Pradėti iš naujo
          </button>
        )}
      </section>
    </div>
  );
}
