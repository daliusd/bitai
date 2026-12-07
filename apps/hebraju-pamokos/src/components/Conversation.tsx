import { useMemo, useState } from 'react';
import { stripNikud } from '../lib/hebrew';
import { grade, pickNext, type Weights } from '../lib/practice';
import { useSettings } from '../lib/settings';
import { speak } from '../lib/speech';
import { usePersistentState } from '../lib/storage';
import type { ConvoItem, Line } from '../themes/types';
import { He, SpeakButton, pickStyle } from './Hebrew';

type Gender = 'm' | 'f';
type Who = Gender | 'any';

const PUNCT = /[?.,!–]/g;

function norm(token: string): string {
  return token.normalize('NFC').replace(PUNCT, '');
}

/**
 * Which words of `text` differ from `other`: by position when both have as many words,
 * otherwise the words that the other sentence lacks.
 */
export function diffWords(text: string, other: string): boolean[] {
  const a = text.split(' ');
  const b = other.split(' ');
  if (a.length === b.length) return a.map((t, i) => norm(t) !== norm(b[i]));
  const rest = new Set(b.map(norm));
  return a.map((t) => !rest.has(norm(t)));
}

/** Hebrew sentence with the words that change between the man's and the woman's version marked. */
function Marked({ text, other, styleClass }: { text: string; other: string; styleClass: string }) {
  const { nikud } = useSettings();
  const marks = diffWords(text, other);
  return (
    <span className={`he ${styleClass}`} lang="he" dir="rtl">
      {text.split(' ').map((t, i) => {
        const shown = nikud ? t : stripNikud(t);
        return (
          <span key={i}>
            {i > 0 && ' '}
            {marks[i] ? <mark className="diff">{shown}</mark> : shown}
          </span>
        );
      })}
    </span>
  );
}

function Compare({ title, m, f, styleClass }: { title: string; m: Line; f: Line; styleClass: string }) {
  return (
    <div className="convo-compare-row">
      <p className="convo-compare-title">{title}</p>
      <div className="convo-compare-cols">
        {(
          [
            ['Vyrui / vyras', m, f],
            ['Moteriai / moteris', f, m],
          ] as const
        ).map(([label, l, other]) => (
          <div key={label} className="convo-compare-col">
            <span className="convo-compare-label">{label}</span>
            <span className="convo-compare-he">
              <Marked text={l.he} other={other.he} styleClass={styleClass} />
              <SpeakButton text={l.he} />
            </span>
            <span className="example-tr">{l.tr}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * A question addressed to a man or to a woman: listen, think of an answer aloud, then compare
 * it with an example and see which words change with the gender.
 */
export function Conversation({ themeId, items }: { themeId: string; items: ConvoItem[] }) {
  const { styles, random, speech } = useSettings();
  const [who, setWho] = usePersistentState<Who>('convo.who', 'any');
  const [listenOnly, setListenOnly] = usePersistentState<boolean>('convo.listen', false);
  const [weights, setWeights] = usePersistentState<Weights>(`weights.${themeId}`, {});
  const ids = useMemo(() => items.flatMap((it) => [`${it.id}:m`, `${it.id}:f`]), [items]);
  const pool = (w: Who) => (w === 'any' ? ids : ids.filter((id) => id.endsWith(`:${w}`)));
  const [currentId, setCurrentId] = useState<string>(() => pickNext(pool(who), weights, null, random)!);
  const [revealed, setRevealed] = useState(false);
  const [showText, setShowText] = useState(false);
  const [session, setSession] = useState({ ok: 0, again: 0 });

  const [itemId, gender] = currentId.split(':') as [string, Gender];
  const item = items.find((it) => it.id === itemId) ?? items[0];
  const q = item.q[gender];
  const answer = item.a[0][gender];
  const styleClass = `style-${pickStyle(styles, currentId)}`;
  const hideQuestion = listenOnly && speech.canSpeak && !showText && !revealed;

  function goTo(id: string) {
    setCurrentId(id);
    setRevealed(false);
    setShowText(false);
    if (listenOnly && speech.canSpeak) {
      const [nextItem, g] = id.split(':') as [string, Gender];
      const it = items.find((x) => x.id === nextItem);
      if (it) speak(it.q[g].he, speech.voice);
    }
  }

  function next(ok: boolean) {
    const w = grade(weights, currentId, ok);
    setWeights(w);
    setSession((s) => (ok ? { ...s, ok: s.ok + 1 } : { ...s, again: s.again + 1 }));
    goTo(pickNext(pool(who), w, currentId, random)!);
  }

  function changeWho(w: Who) {
    setWho(w);
    if (w !== 'any' && gender !== w) goTo(`${itemId}:${w}`);
  }

  return (
    <div className="convo">
      <div className="convo-controls">
        <div className="segmented" role="group" aria-label="Kam užduodamas klausimas">
          <button type="button" aria-pressed={who === 'm'} onClick={() => changeWho('m')}>
            Vyrui
          </button>
          <button type="button" aria-pressed={who === 'f'} onClick={() => changeWho('f')}>
            Moteriai
          </button>
          <button type="button" aria-pressed={who === 'any'} onClick={() => changeWho('any')}>
            Atsitiktinai
          </button>
        </div>
        {speech.canSpeak && (
          <label className="toggle">
            <input type="checkbox" checked={listenOnly} onChange={(e) => setListenOnly(e.target.checked)} />
            Tik klausyti (klausimo tekstas paslėptas)
          </label>
        )}
      </div>

      <div className="prompt-box convo-box">
        <p className={`convo-to convo-to-${gender}`}>
          {gender === 'm' ? 'Klausia vyro' : 'Klausia moters'} ·{' '}
          <span lang="he" dir="rtl">
            {gender === 'm' ? 'אַתָּה' : 'אַתְּ'}
          </span>
        </p>
        <div className="convo-question">
          {hideQuestion ? (
            <button type="button" className="link-button" onClick={() => setShowText(true)}>
              Rodyti klausimą
            </button>
          ) : (
            <He text={q.he} styleKey={currentId} className="convo-q-he" />
          )}
          <SpeakButton text={q.he} label="klausimą" />
        </div>
        {revealed && (
          <p className="convo-q-lt">
            <i>{q.tr}</i> – {q.lt}
          </p>
        )}
        {!revealed && <p className="convo-think">Atsakykite garsiai, tada pasitikrinkite.</p>}
      </div>

      {!revealed ? (
        <button type="button" className="btn btn-next" autoFocus onClick={() => setRevealed(true)}>
          Parodyti atsakymą
        </button>
      ) : (
        <>
          <section className="convo-answer" aria-label="Atsakymas">
            <p className="convo-compare-title">{gender === 'm' ? 'Vyras galėtų atsakyti' : 'Moteris galėtų atsakyti'}</p>
            <ul className="convo-answers">
              {item.a.map((a, i) => (
                <li key={i}>
                  <span className="convo-a-he">
                    <He text={a[gender].he} styleKey={currentId + i} />
                    <SpeakButton text={a[gender].he} />
                  </span>
                  <span className="example-tr">{a[gender].tr}</span>
                  <span>{a[gender].lt}</span>
                </li>
              ))}
            </ul>
            <div className="convo-compare">
              <Compare title="Klausimas" m={item.q.m} f={item.q.f} styleClass={styleClass} />
              <Compare title="Atsakymas" m={item.a[0].m} f={item.a[0].f} styleClass={styleClass} />
            </div>
            {item.note && <p className="aside">{item.note}</p>}
            <p className="aside">
              Pažymėti žodžiai keičiasi pagal tai, ar kalbama su vyru, ar su moterimi.
              {answer.he === item.a[0][gender === 'm' ? 'f' : 'm'].he && ' Šis atsakymas abiem vienodas.'}
            </p>
          </section>
          <div className="answers">
            <button type="button" className="btn btn-miss" onClick={() => next(false)}>
              Reikia pakartoti
            </button>
            <button type="button" className="btn btn-hit" onClick={() => next(true)}>
              Atsakiau panašiai
            </button>
          </div>
        </>
      )}
      {session.ok + session.again > 0 && (
        <p className="keys">
          Šįkart atsakėte panašiai {session.ok}, kartotina {session.again}.
        </p>
      )}
    </div>
  );
}
