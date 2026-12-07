import { useEffect, useState } from 'react';
import { useSettings } from '../lib/settings';
import { speakSequence, stopSpeaking } from '../lib/speech';
import { usePersistentState } from '../lib/storage';
import type { Dialog } from '../themes/types';
import { He, SpeakButton } from './Hebrew';

/** A dialogue to read line by line, with the translation on request and a button that reads it all aloud. */
export function DialogView({ id, dialog }: { id: string; dialog: Dialog }) {
  const { speech } = useSettings();
  const [translate, setTranslate] = usePersistentState<boolean>('dialog.translate', false);
  const [stepwise, setStepwise] = usePersistentState<boolean>('dialog.stepwise', false);
  const [shown, setShown] = useState(1);
  const [playing, setPlaying] = useState(-1);
  const [reading, setReading] = useState(false);

  useEffect(() => () => stopSpeaking(), []);

  const visible = stepwise ? dialog.lines.slice(0, shown) : dialog.lines;

  function playAll() {
    if (reading) {
      stopSpeaking();
      setReading(false);
      setPlaying(-1);
      return;
    }
    setReading(true);
    setShown(dialog.lines.length);
    speakSequence(
      dialog.lines.map((l) => l.he),
      speech.voice,
      (i) => {
        setPlaying(i);
        if (i < 0) setReading(false);
      },
    );
  }

  return (
    <div className="dialog">
      <p className="counter">{dialog.scene}</p>
      <div className="dialog-controls">
        {speech.canSpeak && (
          <button type="button" className="btn dialog-play" onClick={playAll}>
            {reading ? 'Sustabdyti' : 'Klausyti viso dialogo'}
          </button>
        )}
        <label className="toggle">
          <input type="checkbox" checked={translate} onChange={(e) => setTranslate(e.target.checked)} />
          Rodyti tarimą ir vertimą
        </label>
        <label className="toggle">
          <input
            type="checkbox"
            checked={stepwise}
            onChange={(e) => {
              setStepwise(e.target.checked);
              setShown(1);
            }}
          />
          Po vieną eilutę
        </label>
      </div>
      <ol className="dialog-lines">
        {visible.map((l, i) => {
          const sp = dialog.speakers[l.who];
          return (
            <li key={`${id}-${i}`} className={`dialog-line${playing === i ? ' is-playing' : ''}`}>
              <span className="dialog-who">
                <span lang="he" dir="rtl">
                  {sp.he}
                </span>
                <span className="dialog-who-lt">{sp.lt}</span>
              </span>
              <span className="dialog-text">
                <span className="dialog-he">
                  <He text={l.he} styleKey={`${id}-${i}`} />
                  <SpeakButton text={l.he} />
                </span>
                {translate && (
                  <>
                    <span className="example-tr">{l.tr}</span>
                    <span className="dialog-lt">{l.lt}</span>
                  </>
                )}
              </span>
            </li>
          );
        })}
      </ol>
      {stepwise && shown < dialog.lines.length && (
        <button type="button" className="btn btn-next" onClick={() => setShown((n) => n + 1)}>
          Kita eilutė ({shown} iš {dialog.lines.length})
        </button>
      )}
    </div>
  );
}
