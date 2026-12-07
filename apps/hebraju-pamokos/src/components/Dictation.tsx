import { useState, type FormEvent } from 'react';
import { digitsWords, numberWords, type NumberWords } from '../lib/numbers';
import { useSettings } from '../lib/settings';
import { speak } from '../lib/speech';
import { usePersistentState } from '../lib/storage';
import { He, SpeakButton } from './Hebrew';

type Mode = 'iki20' | 'iki100' | 'adresas' | 'telefonas';

interface Task {
  /** What to type: digits only. */
  answer: string;
  /** How the answer is shown once checked. */
  shown: string;
  words: NumberWords;
  /** What is read aloud (may add words around the number). */
  spoken: string;
}

const MODES: [Mode, string][] = [
  ['iki20', '0–20'],
  ['iki100', '21–100'],
  ['adresas', 'Adresas'],
  ['telefonas', 'Telefonas'],
];

const STREETS: [string, string][] = [
  ['הֶרְצְל', 'Hercl'],
  ['בֶּן יְהוּדָה', 'Ben Jehuda'],
  ['הַכַּרְמֶל', 'ha-Karmel'],
  ['רוֹטְשִׁילְד', 'Rotšild'],
];

function int(random: () => number, min: number, max: number): number {
  return min + Math.floor(random() * (max - min + 1));
}

export function makeTask(mode: Mode, random: () => number): Task {
  if (mode === 'telefonas') {
    const digits = `05${int(random, 0, 9)}${Array.from({ length: 7 }, () => int(random, 0, 9)).join('')}`;
    const words = digitsWords(digits);
    return { answer: digits, shown: `${digits.slice(0, 3)}-${digits.slice(3)}`, words, spoken: words.he };
  }
  const n = mode === 'iki20' ? int(random, 0, 20) : mode === 'iki100' ? int(random, 21, 100) : int(random, 1, 99);
  const nw = numberWords(n);
  if (mode === 'adresas') {
    const [street, streetTr] = STREETS[int(random, 0, STREETS.length - 1)];
    const words = { he: `רְחוֹב ${street} מִסְפָּר ${nw.he}`, tr: `rechov ${streetTr} mispar ${nw.tr}` };
    return { answer: String(n), shown: `${streetTr} g. ${n}`, words, spoken: words.he };
  }
  return { answer: String(n), shown: String(n), words: nw, spoken: nw.he };
}

/** Listen to a number (or read it written out in words) and type its digits. */
export function Dictation() {
  const { random, speech } = useSettings();
  const [mode, setMode] = usePersistentState<Mode>('dictation.mode', 'iki20');
  const [task, setTask] = useState<Task>(() => makeTask(mode, random));
  const [typed, setTyped] = useState('');
  const [checked, setChecked] = useState(false);
  const [readInstead, setReadInstead] = useState(false);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const listening = speech.canSpeak && !readInstead;

  const digits = typed.replace(/\D/g, '');
  const right = digits === task.answer;

  function next(m: Mode = mode) {
    const t = makeTask(m, random);
    setTask(t);
    setTyped('');
    setChecked(false);
    if (listening) speak(t.spoken, speech.voice);
  }

  function check(e: FormEvent) {
    e.preventDefault();
    if (checked) {
      next();
      return;
    }
    if (!digits) return;
    setChecked(true);
    setScore((s) => ({ right: s.right + (right ? 1 : 0), total: s.total + 1 }));
  }

  return (
    <div className="dictation">
      <div className="convo-controls">
        <div className="segmented" role="group" aria-label="Kokie skaičiai">
          {MODES.map(([m, label]) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => {
                setMode(m);
                next(m);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        {speech.canSpeak && (
          <label className="toggle">
            <input type="checkbox" checked={readInstead} onChange={(e) => setReadInstead(e.target.checked)} />
            Skaityti, ne klausyti
          </label>
        )}
      </div>

      <form className="prompt-box dictation-box" onSubmit={check}>
        {listening && !checked ? (
          <div className="dictation-listen">
            <button type="button" className="btn dialog-play" onClick={() => speak(task.spoken, speech.voice)}>
              Paklausyti
            </button>
            <p className="convo-think">Paklausykite ir įrašykite skaičių{mode === 'telefonas' ? ' (telefono numerį)' : ''}.</p>
          </div>
        ) : (
          <p className="dictation-words">
            <He text={task.words.he} styleKey={task.spoken} />
            {listening && <SpeakButton text={task.spoken} />}
          </p>
        )}
        <div className="dictation-input">
          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={typed}
            readOnly={checked}
            onChange={(e) => setTyped(e.target.value)}
            placeholder={mode === 'telefonas' ? '05X-XXXXXXX' : 'skaičius'}
            aria-label="Skaičius"
            className={checked ? (right ? 'is-right' : 'is-wrong') : ''}
            autoFocus
          />
        </div>
        {checked && (
          <div className="dictation-result" role="status">
            <p>
              {right ? 'Teisingai!' : 'Neteisingai.'} <strong>{task.shown}</strong>
            </p>
            <p className="example-tr">{task.words.tr}</p>
          </div>
        )}
        <button type="submit" className="btn btn-next" disabled={!checked && !digits}>
          {checked ? 'Kitas skaičius' : 'Tikrinti'}
        </button>
      </form>
      {score.total > 0 && (
        <p className="keys">
          Teisingai {score.right} iš {score.total}.
        </p>
      )}
    </div>
  );
}
