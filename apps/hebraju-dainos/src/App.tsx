import { useEffect, useState } from 'react';
import { LEVELS, SongPage } from './components/SongPage';
import { Texts } from './components/Texts';
import { SpeechContext } from './components/Speak';
import { SKIPPED, SONGS } from './data/songs';
import { useSpeech } from './lib/speech';
import { readStored } from './lib/storage';

const PLAYLIST = 'https://open.spotify.com/playlist/37i9dQZF1DX41IYVoQd4Sa';

function useHash(): string {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

function Home() {
  const [level, setLevel] = useState(0);
  useEffect(() => {
    document.title = 'Hebrajiškos dainos';
  }, []);
  return (
    <>
      <header className="masthead">
        <p className="crumbs"><a href="/">bitai</a> / hebrajiškos dainos</p>
        <h1>Hebrajiškos dainos</h1>
        <p className="lede">
          {SONGS.length} dainos iš „Spotify“ grojaraščio <a href={PLAYLIST} target="_blank" rel="noreferrer">„Izraelio alternatyva“</a>.
          Prie kiekvienos – apie ką ji, svarbiausi žodžiai su tarimu, testas ir skaityklė: įklijavus dainos tekstą, ji
          parodo tarimą lietuviškomis raidėmis ir kiekvieno žodžio vertimą.
        </p>
      </header>
      <main>
        <div className="segmented" role="group" aria-label="Sudėtingumas">
          <button type="button" aria-pressed={level === 0} onClick={() => setLevel(0)}>Visos</button>
          {([1, 2, 3] as const).map((l) => (
            <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)}>{LEVELS[l]}</button>
          ))}
        </div>
        <ul className="songs">
          {SONGS.filter((s) => !level || s.level === level).map((s) => {
            const best = readStored(`best.${s.n}`, 0);
            return (
              <li key={s.n}>
                <a href={`#/${s.n}`}>
                  <span className="song-text">
                    <strong>{s.lt}</strong>
                    <span className="aside">{s.artist} · {LEVELS[s.level]}{best > 0 && ` · testas ${best}/${s.words.length}`}</span>
                  </span>
                  <span className="song-side">
                    <span className="he" lang="he" dir="rtl">{s.he}</span>
                    <em>{s.tr}</em>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <Texts />
        <details>
          <summary>Praleistos angliškos grojaraščio dainos ({SKIPPED.length})</summary>
          <ul>{SKIPPED.map((s) => <li key={s}>{s}</li>)}</ul>
        </details>
      </main>
    </>
  );
}

export default function App({ random }: { random?: () => number }) {
  const hash = useHash();
  const speech = useSpeech();
  const song = SONGS.find((s) => String(s.n) === hash.replace(/^#\/?/, ''));

  useEffect(() => {
    document.documentElement.scrollTop = 0;
  }, [song]);

  return (
    <SpeechContext.Provider value={speech}>
      <div className="page">
        <p className="ai-note" role="note">
          <strong>Dėmesio:</strong> santraukas, vertimus ir tarimą parengė dirbtinis intelektas, todėl gali būti klaidų.
        </p>
        {song ? <SongPage key={song.n} song={song} random={random} /> : <Home />}
        <footer className="colophon">
          <p>
            Dainų teisės priklauso jų autoriams; čia – tik nuorodos, santraukos savais žodžiais ir žodynėlis. Garsą taria
            jūsų naršyklės balsas. Įklijuoti tekstai ir testų rezultatai saugomi tik šioje naršyklėje. Nuo nulio pradėti
            padės <a href="/hebraju-pamokos/">Hebrajų kalbos pamokos</a>.
          </p>
        </footer>
      </div>
    </SpeechContext.Provider>
  );
}
