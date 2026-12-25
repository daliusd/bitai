import { useMemo, useState } from 'react';
import { SONGS, type Song, type Word } from '../data/songs';
import { shuffle, stripNikud } from '../lib/hebrew';
import { usePersistentState } from '../lib/storage';
import { SpeakButton } from './Speak';

/** Three wrong answers: the song's other words first, topped up from other songs. */
export function options(song: Song, word: Word, random: () => number): Word[] {
  const others = [...shuffle(song.words, random), ...shuffle(SONGS.flatMap((s) => s.words), random)];
  const picked: Word[] = [word];
  for (const o of others) {
    if (picked.length === 4) break;
    if (picked.every((p) => p.lt !== o.lt && stripNikud(p.he) !== stripNikud(o.he))) picked.push(o);
  }
  return shuffle(picked, random);
}

export function Quiz({ song, random = Math.random }: { song: Song; random?: () => number }) {
  const [toHebrew, setToHebrew] = useState(false);
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState<Word | null>(null);
  const [best, setBest] = usePersistentState(`best.${song.n}`, 0);
  const questions = useMemo(
    () => shuffle(song.words, random).map((word) => ({ word, options: options(song, word, random) })),
    [song, round, toHebrew, random],
  );

  const restart = (hebrew = toHebrew) => {
    setToHebrew(hebrew);
    setRound(round + 1);
    setIndex(0);
    setScore(0);
    setChosen(null);
  };

  const q = questions[index];
  return (
    <section>
      <h2>Pasitikrinkite</h2>
      <div className="segmented" role="group" aria-label="Kryptis">
        <button type="button" aria-pressed={!toHebrew} onClick={() => restart(false)}>Hebrajų → lietuvių</button>
        <button type="button" aria-pressed={toHebrew} onClick={() => restart(true)}>Lietuvių → hebrajų</button>
      </div>
      {q ? (
        <div className="quiz">
          <p className="aside">{index + 1} iš {questions.length}</p>
          <p className="quiz-prompt">
            {toHebrew ? q.word.lt : (<><span className="he" lang="he" dir="rtl">{q.word.he}</span> <SpeakButton text={q.word.he} /></>)}
          </p>
          <div className="options">
            {q.options.map((o) => (
              <button
                key={o.he}
                type="button"
                disabled={chosen !== null}
                className={chosen && o === q.word ? 'option is-right' : chosen === o ? 'option is-wrong' : 'option'}
                onClick={() => {
                  setChosen(o);
                  if (o === q.word) {
                    setScore(score + 1);
                    setBest(Math.max(best, score + 1));
                  }
                }}
              >
                {toHebrew ? <span className="he" lang="he" dir="rtl">{o.he}</span> : o.lt}
              </button>
            ))}
          </div>
          {chosen && (
            <div role="status">
              <p>
                {chosen === q.word ? 'Teisingai!' : 'Ne visai.'} <span className="he" lang="he" dir="rtl">{q.word.he}</span> ({q.word.tr}) – {q.word.lt}
              </p>
              <button type="button" className="btn" onClick={() => { setIndex(index + 1); setChosen(null); }}>Toliau</button>
            </div>
          )}
        </div>
      ) : (
        <div className="quiz" role="status">
          <p className="quiz-prompt">{score} iš {questions.length}</p>
          <button type="button" className="btn" onClick={() => restart()}>Dar kartą</button>
        </div>
      )}
    </section>
  );
}
