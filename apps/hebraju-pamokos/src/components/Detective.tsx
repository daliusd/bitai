import { useState } from 'react';
import type { Case } from '../themes/types';
import { He, SpeakButton } from './Hebrew';

/** Suspects that all of the first `count` clues allow. */
export function remaining(c: Case, count: number): string[] {
  return c.suspects.map((s) => s.id).filter((id) => c.clues.slice(0, count).every((clue) => clue.fits.includes(id)));
}

function CaseView({ c, onNext }: { c: Case; onNext: () => void }) {
  const [shown, setShown] = useState(1);
  const [cleared, setCleared] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [translate, setTranslate] = useState(false);
  const [lastWrong, setLastWrong] = useState<string | null>(null);

  function accuse(id: string) {
    if (id === c.culprit) {
      setSolved(true);
      setLastWrong(null);
      return;
    }
    setCleared((x) => [...x, id]);
    setLastWrong(id);
  }

  const wrongName = c.suspects.find((s) => s.id === lastWrong)?.name.lt;

  return (
    <>
      <div className="prompt-box detective-box">
        <p className="detective-title">{c.title}</p>
        <p className="detective-story">{c.story}</p>
        <ol className="detective-clues">
          {c.clues.slice(0, shown).map((clue, i) => (
            <li key={clue.he}>
              <span className="convo-a-he">
                <He text={clue.he} styleKey={c.id + i} />
                <SpeakButton text={clue.he} />
              </span>
              {(translate || solved) && (
                <span>
                  <span className="example-tr">{clue.tr}</span> – {clue.lt}
                </span>
              )}
            </li>
          ))}
        </ol>
        {!solved && (
          <label className="toggle">
            <input type="checkbox" checked={translate} onChange={(e) => setTranslate(e.target.checked)} />
            Versti įkalčius
          </label>
        )}
      </div>
      {!solved && shown < c.clues.length && (
        <button type="button" className="btn detective-more" onClick={() => setShown((n) => n + 1)}>
          Kitas įkaltis ({shown} iš {c.clues.length})
        </button>
      )}
      <p className="counter" role="status">
        {solved
          ? `Byla išspręsta! Įkalčių: ${shown}, klaidingų kaltinimų: ${cleared.length}.`
          : wrongName
            ? `${wrongName} – ne kaltininkas (-ė). Perskaitykite įkalčius dar kartą.`
            : 'Kas kaltas? Spustelėkite įtariamąjį, kai būsite tikri.'}
      </p>
      <div className="suspects">
        {c.suspects.map((s) => {
          const out = cleared.includes(s.id) || (solved && s.id !== c.culprit);
          return (
            <button
              key={s.id}
              type="button"
              className={`suspect${out ? ' is-out' : ''}${solved && s.id === c.culprit ? ' is-right' : ''}`}
              disabled={out || solved}
              onClick={() => accuse(s.id)}
            >
              <span className="suspect-face" aria-hidden="true">
                {s.emoji}
              </span>
              <span className="suspect-name">
                <He text={s.name.he} styleKey={c.id} /> <span className="example-tr">{s.name.tr}</span>
              </span>
              {s.facts.map((f) => (
                <He key={f} text={f} styleKey={c.id} className="suspect-fact" />
              ))}
            </button>
          );
        })}
      </div>
      {solved && (
        <div className="result">
          <p>{c.ending}</p>
          <button type="button" className="btn btn-next" autoFocus onClick={onNext}>
            Kita byla
          </button>
        </div>
      )}
    </>
  );
}

/** Read the clues in Hebrew one by one and find the culprit. */
export function Detective({ cases }: { cases: Case[] }) {
  const [played, setPlayed] = useState(0);
  const c = cases[played % cases.length];
  return (
    <div className="detective">
      <p className="counter">
        Byla {(played % cases.length) + 1} iš {cases.length}
      </p>
      <CaseView key={played} c={c} onNext={() => setPlayed((n) => n + 1)} />
    </div>
  );
}
