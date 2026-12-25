import { useContext, useMemo, useState } from 'react';
import { DICTIONARY } from '../data/dictionary';
import { lyricsUrl, type Song } from '../data/songs';
import { isHebrew, lookup, normalizeWord, parseLyrics } from '../lib/hebrew';
import { speak } from '../lib/speech';
import { usePersistentState } from '../lib/storage';
import { SpeechContext } from './Speak';

const translateUrl = (text: string) => `https://translate.google.com/?sl=iw&tl=lt&op=translate&text=${encodeURIComponent(text)}`;

function Token({ word, showTr, hidden, onReveal }: { word: string; showTr: boolean; hidden: boolean; onReveal: () => void }) {
  const speech = useContext(SpeechContext);
  if (!isHebrew(word)) return <span className="token-plain">{word}</span>;
  const entry = lookup(DICTIONARY, word);
  if (hidden) {
    return (
      <button type="button" className="token is-hidden" onClick={onReveal} aria-label="Paslėptas žodis – parodyti">
        <span className="token-he">{'·'.repeat(Math.max(3, normalizeWord(word).length))}</span>
        {showTr && <span className="token-tr">?</span>}
      </button>
    );
  }
  return (
    <button
      type="button"
      className={entry ? 'token' : 'token is-unknown'}
      onClick={() => speech.canSpeak && speak(word, speech.voice)}
    >
      <span className="token-he" lang="he">{word}</span>
      {showTr && <span className="token-tr" dir="ltr">{entry?.tr ?? '–'}</span>}
      <span className="tip" role="tooltip" dir="ltr">
        {entry ? (
          <>
            <strong>{entry.lt}</strong>
            <em>{entry.tr}</em>
          </>
        ) : (
          'Žodynėlyje nėra – spauskite eilutės „Versti“'
        )}
      </span>
    </button>
  );
}

/**
 * The song's words, side by side: Hebrew on the right, word-by-word Lithuanian on the left.
 * The text is pasted by the reader and kept in their browser only.
 */
export function Reader({ song }: { song: Song }) {
  const [text, setText] = usePersistentState(`text.${song.n}`, '');
  const [showTr, setShowTr] = usePersistentState('reader.tr', true);
  const [showLt, setShowLt] = usePersistentState('reader.lt', true);
  const [gaps, setGaps] = useState(false);
  const [revealed, setRevealed] = useState<ReadonlySet<string>>(new Set());
  const [draft, setDraft] = useState('');
  const lines = useMemo(() => parseLyrics(text), [text]);
  const url = lyricsUrl(song);

  if (!text) {
    return (
      <div className="paste">
        <p>
          Dainų tekstai saugomi autorių teisių, todėl čia jų neskelbiame.{' '}
          {url ? (
            <>
              Atsidarykite{' '}
              <a href={url} target="_blank" rel="noreferrer">
                {song.lyrics === 'youtube' ? 'vaizdo įrašo aprašymą „YouTube“' : 'dainos tekstą svetainėje „Shironet“'}
              </a>
              , nukopijuokite žodžius ir įklijuokite juos žemiau.
            </>
          ) : (
            <>Šios dainos teksto internete neradome, bet jei turite, įklijuokite jį žemiau.</>
          )}{' '}
          Prie kiekvieno žodžio atsiras tarimas ir vertimas. Tekstas liks tik jūsų naršyklėje.
        </p>
        <textarea dir="rtl" lang="he" rows={6} value={draft} onChange={(e) => setDraft(e.target.value)} aria-label="Dainos žodžiai hebrajiškai" placeholder="…הדביקו כאן" />
        <button type="button" className="btn" disabled={!isHebrew(draft)} onClick={() => setText(draft.trim())}>
          Skaityti su vertimu
        </button>
      </div>
    );
  }

  return (
    <div className="reader">
      <div className="toggles">
        <label><input type="checkbox" checked={showTr} onChange={(e) => setShowTr(e.target.checked)} /> Tarimas</label>
        <label><input type="checkbox" checked={showLt} onChange={(e) => setShowLt(e.target.checked)} /> Vertimas pažodžiui</label>
        <label>
          <input type="checkbox" checked={gaps} onChange={(e) => { setGaps(e.target.checked); setRevealed(new Set()); }} /> Slėpti kas ketvirtą žodį
        </label>
        <button type="button" className="link-button" onClick={() => { setDraft(text); setText(''); }}>Keisti tekstą</button>
      </div>
      <p className="aside">
        Užveskite pelę (telefone – palieskite) ir pamatysite žodžio vertimą, paspaudę išgirsite. Pažodinis vertimas
        sudėliotas automatiškai iš žodynėlio, todėl vietomis kreivas; rišlų eilutės vertimą atvers „Versti“ („Google“ vertėjas).
      </p>
      <div className="lines">
        {lines.map((line, i) =>
          line.length === 0 ? (
            <div key={i} className="line-gap" />
          ) : (
            <div key={i} className="line">
              <div className="line-lt">
                {showLt && line.filter(isHebrew).map((word, j) => (
                  <span key={j}>{lookup(DICTIONARY, word)?.lt.split(';')[0] ?? '…'}</span>
                ))}
                <a href={translateUrl(line.join(' '))} target="_blank" rel="noreferrer">Versti</a>
              </div>
              <div className="line-he" dir="rtl">
                {line.map((word, j) => {
                  const key = `${i}.${j}`;
                  return (
                    <Token
                      key={j}
                      word={word}
                      showTr={showTr}
                      hidden={gaps && (i + j) % 4 === 3 && !revealed.has(key)}
                      onReveal={() => setRevealed(new Set(revealed).add(key))}
                    />
                  );
                })}
              </div>
            </div>
          ),
        )}
      </div>
    </div>
  );
}
