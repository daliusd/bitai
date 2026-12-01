import { useEffect, useRef, useState } from 'react';
import { BASELINE, BOX, TOP, WRITTEN, type WrittenLetter } from '../themes/rasymas';

/** Seconds each stroke takes to draw, and the pause between strokes. */
const STROKE_TIME = 0.9;
const STROKE_GAP = 0.25;

function startOf(d: string): [number, number] {
  const m = /M\s*([\d.]+)[\s,]+([\d.]+)/.exec(d);
  return m ? [Number(m[1]), Number(m[2])] : [0, 0];
}

/** Writing lines: the top of the letters, the baseline, and fainter lines for ascenders and descenders. */
function Lines() {
  return (
    <g className="w-lines" aria-hidden="true">
      <line className="w-line-faint" x1="0" x2={BOX} y1="45" y2="45" />
      <line x1="0" x2={BOX} y1={TOP} y2={TOP} />
      <line className="w-line-base" x1="0" x2={BOX} y1={BASELINE} y2={BASELINE} />
      <line className="w-line-faint" x1="0" x2={BOX} y1="265" y2="265" />
    </g>
  );
}

/** The letter drawn stroke by stroke, with numbered starting points. */
function StrokeDemo({ letter, play }: { letter: WrittenLetter; play: number }) {
  return (
    <svg
      className="w-demo"
      viewBox={`0 0 ${BOX} ${BOX}`}
      role="img"
      aria-label={`${letter.name}: ${letter.strokes.length === 1 ? 'vienas brūkšnys' : `${letter.strokes.length} brūkšniai`}`}
    >
      <Lines />
      <g className="w-guide">
        {letter.strokes.map((st, i) => (
          <path key={i} d={st.d} />
        ))}
      </g>
      <g key={play} className="w-ink">
        {letter.strokes.map((st, i) => (
          <path
            key={i}
            d={st.d}
            pathLength={1}
            style={{ animationDelay: `${i * (STROKE_TIME + STROKE_GAP)}s`, animationDuration: `${STROKE_TIME}s` }}
          />
        ))}
      </g>
      <g className="w-starts">
        {letter.strokes.map((st, i) => {
          const [x, y] = startOf(st.d);
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle r="13" />
              <text dy="0.36em">{i + 1}</text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/** A pad to trace the letter with a finger, pen or mouse. */
function Practice({ letter }: { letter: WrittenLetter }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [dirty, setDirty] = useState(false);
  const drawn = useRef(false);

  function context(): CanvasRenderingContext2D | null {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      return null;
    }
    return ctx;
  }

  function clear() {
    const canvas = canvasRef.current;
    const ctx = context();
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawn.current = false;
    setDirty(false);
  }

  // A new letter starts with a clean pad.
  useEffect(() => {
    if (drawn.current) clear();
  }, [letter.id]);

  function point(e: React.PointerEvent<HTMLCanvasElement>): [number, number] {
    const canvas = e.currentTarget;
    const rect = canvas.getBoundingClientRect();
    return [((e.clientX - rect.left) / rect.width) * canvas.width, ((e.clientY - rect.top) / rect.height) * canvas.height];
  }

  function down(e: React.PointerEvent<HTMLCanvasElement>) {
    const ctx = context();
    if (!ctx) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    drawing.current = true;
    const [x, y] = point(e);
    ctx.strokeStyle = getComputedStyle(e.currentTarget).color;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y);
    ctx.stroke();
    drawn.current = true;
    setDirty(true);
  }

  function move(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const ctx = context();
    if (!ctx) return;
    const [x, y] = point(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function up() {
    drawing.current = false;
  }

  return (
    <div className="w-practice">
      <div className="w-pad">
        <svg viewBox={`0 0 ${BOX} ${BOX}`} aria-hidden="true">
          <Lines />
          <g className="w-trace">
            {letter.strokes.map((st, i) => (
              <path key={i} d={st.d} />
            ))}
          </g>
        </svg>
        <canvas
          ref={canvasRef}
          width={600}
          height={600}
          aria-label={`Lenta raidei ${letter.name} apvedžioti`}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onPointerLeave={up}
        />
      </div>
      <button type="button" className="link-button" onClick={clear} disabled={!dirty}>
        Išvalyti
      </button>
    </div>
  );
}

/** How to write each handwritten letter: stroke order, direction, and a pad to practise on. */
export function Writing() {
  const [index, setIndex] = useState(0);
  const [play, setPlay] = useState(0);
  const letter = WRITTEN[index];

  function choose(i: number) {
    setIndex((i + WRITTEN.length) % WRITTEN.length);
    setPlay((p) => p + 1);
  }

  // Hebrew runs right to left, as in the letter picker: ← is the next letter, → the previous one.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const el = e.target as HTMLElement | null;
      if (el?.closest('input, textarea, select')) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIndex((i) => (i + 1) % WRITTEN.length);
        setPlay((p) => p + 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIndex((i) => (i - 1 + WRITTEN.length) % WRITTEN.length);
        setPlay((p) => p + 1);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="writing">
      <p className="w-intro">
        Izraelyje ranka rašoma <b>rašytinėmis</b> raidėmis – jos kitokios nei spausdintos. Raidės rašomos iš dešinės į
        kairę ir viena su kita nejungiamos. Skaičiai rodo, nuo kur pradėti kiekvieną brūkšnį. Rodyklės (ir klaviatūros ← →) eina abėcėlės kryptimi: ← kita raidė.
      </p>

      <div className="w-picker" role="group" aria-label="Raidės">
        {WRITTEN.map((l, i) => (
          <button
            key={l.id}
            type="button"
            className="w-pick style-rasytinis"
            aria-pressed={i === index}
            aria-label={l.name}
            onClick={() => choose(i)}
            lang="he"
          >
            {l.he}
          </button>
        ))}
      </div>

      <div className="w-main">
        <div className="w-panel">
          <StrokeDemo letter={letter} play={play} />
          <div className="w-controls">
            <button type="button" className="w-nav" onClick={() => choose(index + 1)} aria-label="Kita raidė">
              ←
            </button>
            <button type="button" className="btn w-replay" onClick={() => setPlay((p) => p + 1)}>
              Rodyti dar kartą
            </button>
            <button type="button" className="w-nav" onClick={() => choose(index - 1)} aria-label="Ankstesnė raidė">
              →
            </button>
          </div>
        </div>
        <div className="w-text">
          <h3>
            {letter.name}{' '}
            <span className="w-print" lang="he" dir="rtl" title="Spausdintinė raidė">
              {letter.he}
            </span>
          </h3>
          <p>{letter.how}</p>
          {letter.careful && <p className="w-careful">{letter.careful}</p>}
        </div>
      </div>

      <h3 className="w-practice-title">Pabandykite patys</h3>
      <p className="w-hint">Apveskite pilką raidę pirštu, pieštuku ar pele, laikydamiesi brūkšnių tvarkos.</p>
      <Practice letter={letter} />

      <p className="aside">
        Brūkšnių tvarka – rekomendacija: ne visi rašo vienodai, svarbiausia, kad raidė būtų aiški ir neprimintų kitos.
      </p>
    </div>
  );
}
