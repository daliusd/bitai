import { useMemo, useState } from 'react';
import { sample, shuffle } from '../lib/hebrew';
import { useSettings } from '../lib/settings';
import type { Word } from '../themes/types';
import { He, SpeakButton } from './Hebrew';
import { Result } from './Result';

const ROUND = 10;
type Direction = 'he-lt' | 'lt-he';

interface Question {
  word: Word;
  options: Word[];
}

function makeRound(words: Word[], random: () => number): Question[] {
  const picked = shuffle(words, random).slice(0, Math.min(ROUND, words.length));
  return picked.map((word) => ({
    word,
    options: shuffle([word, ...sample(words, 3, random, word)], random),
  }));
}

/** Multiple choice: what does this word mean (or how is this said in Hebrew)? */
export function Quiz({ words }: { words: Word[] }) {
  const { random } = useSettings();
  const [direction, setDirection] = useState<Direction>('he-lt');
  const [round, setRound] = useState(0);
  const questions = useMemo(() => makeRound(words, random), [words, random, round]);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  function restart() {
    setRound((r) => r + 1);
    setIndex(0);
    setChosen(null);
    setScore(0);
  }

  if (index >= questions.length) {
    return <Result score={score} total={questions.length} onRestart={restart} />;
  }

  const q = questions[index];
  const answered = chosen !== null;

  function choose(id: string) {
    if (answered) return;
    setChosen(id);
    if (id === q.word.id) setScore((s) => s + 1);
  }

  return (
    <div className="quiz">
      <div className="segmented" role="group" aria-label="Klausimo kryptis">
        <button type="button" aria-pressed={direction === 'he-lt'} onClick={() => setDirection('he-lt')}>
          Ką reiškia?
        </button>
        <button type="button" aria-pressed={direction === 'lt-he'} onClick={() => setDirection('lt-he')}>
          Kaip pasakyti?
        </button>
      </div>
      <p className="counter">
        Klausimas {index + 1} iš {questions.length}
      </p>
      <div className="prompt-box">
        {direction === 'he-lt' ? (
          <He text={q.word.he} styleKey={q.word.id + round} className="prompt-he" />
        ) : (
          <span className="prompt-lt">{q.word.lt}</span>
        )}
        {answered && (
          <span className="card-tr">
            {q.word.tr}
            <SpeakButton text={q.word.he} />
          </span>
        )}
      </div>
      <div className={`options${direction === 'lt-he' ? ' options-he' : ''}`}>
        {q.options.map((o) => {
          const state = !answered ? '' : o.id === q.word.id ? ' is-right' : o.id === chosen ? ' is-wrong' : ' is-dim';
          return (
            <button key={o.id} type="button" className={`option${state}`} onClick={() => choose(o.id)} disabled={answered && state === ' is-dim'}>
              {direction === 'he-lt' ? o.lt : <He text={o.he} styleKey={o.id + round} />}
            </button>
          );
        })}
      </div>
      {answered && (
        <button type="button" className="btn btn-next" onClick={() => { setIndex((i) => i + 1); setChosen(null); }} autoFocus>
          Toliau
        </button>
      )}
    </div>
  );
}
