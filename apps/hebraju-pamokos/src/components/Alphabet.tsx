import { useCallback, useEffect, useMemo, useState } from 'react';
import { CARDS, DECKS, cardsFor, type Card, type DeckId } from '../themes/abecele-cards';
import { grade, isLearned, pickNext, type Weights } from '../lib/practice';
import { useSettings } from '../lib/settings';
import { usePersistentState } from '../lib/storage';
import { STYLES } from '../lib/styles';
import { SpeakButton } from './Hebrew';

const ALL_DECKS: DeckId[] = DECKS.map((d) => d.id);

function isDeckList(v: unknown): v is DeckId[] {
  return Array.isArray(v) && v.every((d) => ALL_DECKS.includes(d));
}

/** The alphabet flashcards: letters, vowel points and syllables. */
export function Alphabet() {
  const { styles, random } = useSettings();
  const [storedDecks, setDecks] = usePersistentState<DeckId[]>('abecele.decks', ['raides'], 'decks');
  const decks: DeckId[] = isDeckList(storedDecks) ? storedDecks : ['raides'];
  const [weights, setWeights] = usePersistentState<Weights>('weights.abecele', {}, 'weights');
  const [session, setSession] = useState({ known: 0, unknown: 0 });

  const decksKey = decks.join(',');
  const pool = useMemo(() => cardsFor(decksKey.split(',') as DeckId[]), [decksKey]);
  const poolIds = useMemo(() => pool.map((c) => c.id), [pool]);

  const [currentId, setCurrentId] = useState<string | null>(() => pickNext(poolIds, weights, null, random));
  const [flipped, setFlipped] = useState(false);
  // Changes on every new card so the card remounts unflipped, without a flip-back animation.
  const [turn, setTurn] = useState(0);

  const current: Card | undefined = pool.find((c) => c.id === currentId);

  // A deck was switched off under the current card: draw a new one from the remaining decks.
  useEffect(() => {
    if (!current) {
      setCurrentId(pickNext(poolIds, weights, null, random));
      setFlipped(false);
      setTurn((t) => t + 1);
    }
  }, [current, poolIds, weights, random]);

  const answer = useCallback(
    (known: boolean) => {
      if (!current) return;
      const next = grade(weights, current.id, known);
      setWeights(next);
      setSession((s) => (known ? { ...s, known: s.known + 1 } : { ...s, unknown: s.unknown + 1 }));
      setCurrentId(pickNext(poolIds, next, current.id, random));
      setFlipped(false);
      setTurn((t) => t + 1);
    },
    [current, weights, poolIds, random, setWeights],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const el = e.target as HTMLElement | null;
      const interactive = el?.closest('button, input, a, select, textarea, [role="tab"]');
      if ((e.key === ' ' || e.key === 'Enter') && !interactive) {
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

  function toggleDeck(id: DeckId) {
    const next = decks.includes(id) ? decks.filter((d) => d !== id) : ALL_DECKS.filter((d) => d === id || decks.includes(d));
    setDecks(next);
  }

  function resetProgress() {
    setWeights({});
    setSession({ known: 0, unknown: 0 });
  }

  const learned = pool.filter((c) => isLearned(weights, c.id)).length;
  const anyProgress = CARDS.some((c) => weights[c.id] !== undefined);

  return (
    <div className="alphabet">
        <fieldset className="decks">
          <legend>Ką mokytis</legend>
          {DECKS.map((d) => (
            <label key={d.id} className="deck">
              <input type="checkbox" checked={decks.includes(d.id)} onChange={() => toggleDeck(d.id)} />
              <span className="deck-label">{d.label}</span>
              <span className="deck-desc">{d.description}</span>
            </label>
          ))}
        </fieldset>

        {current ? (
          <>
            <div className="stage">
              <div
                key={turn}
                role="button"
                tabIndex={0}
                className={`card${flipped ? ' is-flipped' : ''}`}
                onClick={() => setFlipped((f) => !f)}
                aria-label={flipped ? 'Kortelė atversta, spustelėkite, kad apverstumėte atgal' : 'Apversti kortelę'}
                aria-pressed={flipped}
              >
                <span className="card-inner">
                  <span className="face front">
                    <span className={`variants count-${styles.length}`}>
                      {STYLES.filter((st) => styles.includes(st.id)).map((st) => (
                        <span key={st.id} className="variant">
                          <span className={`hebrew style-${st.id}`} lang="he" dir="rtl">
                            {current.hebrew}
                          </span>
                          {styles.length > 1 && <span className="variant-label">{st.label}</span>}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="face back" aria-live="polite">
                    {flipped && (
                      <>
                        <span className="all-styles" aria-label="Visi stiliai">
                          {STYLES.map((st) => (
                            <span
                              key={st.id}
                              className={`style-${st.id}${styles.includes(st.id) ? ' is-current' : ''}`}
                              lang="he"
                              dir="rtl"
                              title={st.label}
                            >
                              {current.hebrew}
                            </span>
                          ))}
                        </span>
                        {current.sound ? (
                          <span className="sound">{current.sound}</span>
                        ) : (
                          <span className="sound silent">tylioji</span>
                        )}
                        {current.deck === 'skiemenys' && <SpeakButton text={current.hebrew} label={current.sound} />}
                        <span className="name">{current.name}</span>
                        {current.hint && <span className="hint">{current.hint}</span>}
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
            <p className="keys">
              Spustelėkite kortelę, kad ją apverstumėte (tarpo klavišas). Klaviatūra: ← nežinojau, → žinojau.
            </p>
          </>
        ) : (
          <p className="empty">Pasirinkite bent vieną rinkinį.</p>
        )}

        <section className="progress" aria-label="Pažanga">
          <div className="meter" aria-hidden="true">
            <span style={{ width: pool.length ? `${(learned / pool.length) * 100}%` : 0 }} />
          </div>
          <p>
            Išmokta <strong>{learned}</strong> iš {pool.length}
            {session.known + session.unknown > 0 && (
              <>
                {' '}
                · šįkart žinojote {session.known}, nežinojote {session.unknown}
              </>
            )}
          </p>
          {anyProgress && (
            <button type="button" className="link-button" onClick={resetProgress}>
              Pradėti iš naujo
            </button>
          )}
        </section>
      <p className="aside">
        Tarimas – šiuolaikinės hebrajų (Izraelio) kalbos. Kortelė laikoma išmokta, kai ją kelis kartus iš eilės žinote.
      </p>
    </div>
  );
}
