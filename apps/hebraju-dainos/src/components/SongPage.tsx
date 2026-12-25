import { useEffect, useState } from 'react';
import { lyricsUrl, SONGS, type Song } from '../data/songs';
import { stripNikud } from '../lib/hebrew';
import { usePersistentState } from '../lib/storage';
import { Quiz } from './Quiz';
import { Reader } from './Reader';
import { SpeakButton } from './Speak';

export const LEVELS = { 1: 'Lengva', 2: 'Vidutinė', 3: 'Sudėtinga' } as const;

/** Lithuanian text in which each Hebrew phrase keeps its own right-to-left order. */
function Prose({ text }: { text: string }) {
  return text.split(/([\u0590-\u05FF]+(?:[ ,…]+[\u0590-\u05FF]+)*…?)/).map((part, i) =>
    i % 2 ? <span key={i} className="he" lang="he" dir="rtl">{part}</span> : part,
  );
}

export function SongPage({ song, random }: { song: Song; random?: () => number }) {
  const [playing, setPlaying] = useState(false);
  const [showTr, setShowTr] = usePersistentState('words.tr', true);
  const [nikud, setNikud] = usePersistentState('words.nikud', true);
  const i = SONGS.indexOf(song);
  const prev = SONGS[i - 1];
  const next = SONGS[i + 1];
  const url = lyricsUrl(song);

  useEffect(() => {
    document.title = `${stripNikud(song.he)} – ${song.lt} | Hebrajiškos dainos`;
  }, [song]);

  return (
    <>
      <header className="masthead">
        <p className="crumbs"><a href="/">bitai</a> / <a href="#/">hebrajiškos dainos</a></p>
        <h1 lang="he" dir="rtl">{song.he}</h1>
        <p className="song-sub"><SpeakButton text={song.he} /> <em>{song.tr}</em> – {song.lt}</p>
        <p className="aside">{song.artist} · {LEVELS[song.level]}</p>
        <p className="links">
          <a href={`https://open.spotify.com/track/${song.spotify}`} target="_blank" rel="noreferrer">Spotify</a>
          <a href={`https://www.youtube.com/watch?v=${song.youtube}`} target="_blank" rel="noreferrer">YouTube</a>
          {url && song.lyrics !== 'youtube' && <a href={url} target="_blank" rel="noreferrer">Žodžiai („Shironet“)</a>}
        </p>
      </header>
      <main>
        {playing ? (
          <iframe
            className="player"
            src={`https://www.youtube-nocookie.com/embed/${song.youtube}?autoplay=1`}
            title={`${song.artist} – ${song.tr}`}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" className="btn" onClick={() => setPlaying(true)}>▶ Klausyti čia („YouTube“)</button>
        )}
        <div className="cols">
          <section>
            <h2>Apie ką daina</h2>
            <p><Prose text={song.about} /></p>
            <h2>Kalbos kampelis</h2>
            <p><Prose text={song.tip} /></p>
          </section>
          <section>
            <h2>Svarbiausi žodžiai</h2>
            <div className="toggles">
              <label><input type="checkbox" checked={showTr} onChange={(e) => setShowTr(e.target.checked)} /> Tarimas</label>
              <label><input type="checkbox" checked={nikud} onChange={(e) => setNikud(e.target.checked)} /> Nikudas</label>
            </div>
            <ul className="words">
              {song.words.map((w) => (
                <li key={w.he}>
                  <span>{w.lt}</span>
                  <em>{showTr && w.tr}</em>
                  <span className="he" lang="he" dir="rtl">{nikud ? w.he : stripNikud(w.he)}</span>
                  <SpeakButton text={w.he} />
                </li>
              ))}
            </ul>
          </section>
        </div>
        <section>
          <h2>Dainos žodžiai</h2>
          <Reader song={song} />
        </section>
        <Quiz song={song} random={random} />
        <nav className="pager" aria-label="Kitos dainos">
          {prev ? <a href={`#/${prev.n}`}>← {prev.lt}</a> : <span />}
          {next && <a href={`#/${next.n}`}>{next.lt} →</a>}
        </nav>
      </main>
    </>
  );
}
