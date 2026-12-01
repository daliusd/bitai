import { useMemo, useState, type ReactNode } from 'react';
import { stripNikud, shuffle } from '../lib/hebrew';
import { useSettings } from '../lib/settings';
import type { FillItem } from '../themes/types';
import { pickStyle, SpeakButton } from './Hebrew';
import { Result } from './Result';

const GAP = '___';

export function complete(text: string, answer: string): string {
  return text.replace(GAP, answer);
}

/** Hebrew line with the gap shown as a blank, or filled in once answered. */
function Line({ text, fillWith, styleClass, nikud }: { text: string; fillWith: string | null; styleClass: string; nikud: boolean }) {
  const show = (s: string) => (nikud ? s : stripNikud(s));
  const [before, after] = text.includes(GAP) ? text.split(GAP) : [text, null];
  let content: ReactNode = show(text);
  if (after !== null) {
    content = (
      <>
        {show(before)}
        {fillWith ? <mark className="gap is-filled">{show(fillWith)}</mark> : <span className="gap" aria-label="tarpas" />}
        {show(after)}
      </>
    );
  }
  return (
    <p className={`fill-line he ${styleClass}`} lang="he" dir="rtl">
      {content}
    </p>
  );
}

/** Choose the word (or prefix) that completes a sentence. */
export function Fill({ items, intro }: { items: FillItem[]; intro: string }) {
  const { styles, nikud: nikudSetting, random } = useSettings();
  const [round, setRound] = useState(0);
  const order = useMemo(() => shuffle(items, random), [items, random, round]);
  const [index, setIndex] = useState(0);
  const [tried, setTried] = useState<string[]>([]);
  const [score, setScore] = useState(0);

  if (index >= order.length) {
    return (
      <Result
        score={score}
        total={order.length}
        onRestart={() => {
          setRound((r) => r + 1);
          setIndex(0);
          setTried([]);
          setScore(0);
        }}
      />
    );
  }

  const item = order[index];
  // מִ and מֵ look the same without nikud: keep it whenever the choices would.
  const nikud = nikudSetting || new Set(item.options.map(stripNikud)).size < item.options.length;
  const solved = tried.includes(item.answer);
  const styleClass = `style-${pickStyle(styles, item.id + round)}`;
  const spoken = [item.prompt, item.text].filter(Boolean).map((t) => complete(t!, item.answer)).join(' ');

  function choose(option: string) {
    if (solved || tried.includes(option)) return;
    setTried((t) => [...t, option]);
    // Counts as right only when the first choice was right.
    if (option === item.answer && tried.length === 0) setScore((s) => s + 1);
  }

  return (
    <div className="fill">
      <p className="counter">
        {intro} · {index + 1} iš {order.length}
      </p>
      <div className="prompt-box fill-box">
        {item.prompt && <Line text={`– ${item.prompt}`} fillWith={solved ? item.answer : null} styleClass={styleClass} nikud={nikud} />}
        <Line text={item.prompt ? `– ${item.text}` : item.text} fillWith={solved ? item.answer : null} styleClass={styleClass} nikud={nikud} />
        {solved && (
          <p className="fill-lt">
            {item.lt}
            <SpeakButton text={spoken} label="visą sakinį" />
          </p>
        )}
      </div>
      <div className="options options-he">
        {item.options.map((o) => {
          const state = tried.includes(o) ? (o === item.answer ? ' is-right' : ' is-wrong') : solved ? ' is-dim' : '';
          return (
            <button key={o} type="button" className={`option${state}`} onClick={() => choose(o)} disabled={solved && o !== item.answer}>
              <span className={`he ${styleClass}`} lang="he" dir="rtl">
                {nikud ? o : stripNikud(o)}
              </span>
            </button>
          );
        })}
      </div>
      {solved && (
        <button
          type="button"
          className="btn btn-next"
          autoFocus
          onClick={() => {
            setIndex((i) => i + 1);
            setTried([]);
          }}
        >
          Toliau
        </button>
      )}
    </div>
  );
}
