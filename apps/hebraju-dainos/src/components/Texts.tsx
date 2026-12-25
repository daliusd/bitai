import { useState } from 'react';
import { SONGS } from '../data/songs';
import { readStored, writeStored } from '../lib/storage';

/** Every pasted text, by song number. */
export function readTexts(): Record<string, string> {
  return Object.fromEntries(SONGS.map((s) => [String(s.n), readStored(`text.${s.n}`, '')]).filter(([, text]) => text));
}

/** Stores the texts of an exported file and returns how many there were. Throws when it is not such a file. */
export function saveTexts(json: string): number {
  const data = JSON.parse(json) as Record<string, unknown> | null;
  let count = 0;
  for (const s of SONGS) {
    const text = data?.[s.n];
    if (typeof text !== 'string' || !text) continue;
    writeStored(`text.${s.n}`, text);
    count++;
  }
  return count;
}

function download() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(readTexts(), null, 1)], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'hebraju-dainos.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Moves the pasted texts between devices as one file. */
export function Texts() {
  const [message, setMessage] = useState('');
  const count = Object.keys(readTexts()).length;
  return (
    <section className="texts">
      <h2>Mano dainų tekstai</h2>
      <p className="aside">
        Įklijuota: {count} iš {SONGS.length}. Tekstai saugomi tik šioje naršyklėje; į kitą įrenginį juos perkelsite failu.
      </p>
      <div className="toggles">
        <button type="button" className="btn" disabled={count === 0} onClick={download}>Išsaugoti į failą</button>
        <label>
          Įkelti iš failo{' '}
          <input
            type="file"
            accept="application/json,.json"
            onChange={async (e) => {
              const input = e.currentTarget;
              const file = input.files?.[0];
              if (!file) return;
              try {
                setMessage(`Įkelta tekstų: ${saveTexts(await file.text())}.`);
              } catch {
                setMessage('Nepavyko perskaityti failo.');
              }
              input.value = '';
            }}
          />
        </label>
      </div>
      <p role="status">{message}</p>
    </section>
  );
}
