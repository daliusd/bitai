import { useEffect, useMemo, useState } from 'react';
import { shuffle, stripNikud } from '../lib/hebrew';
import { useSettings } from '../lib/settings';
import type { Word } from '../themes/types';
import { He, pickStyle, SpeakButton } from './Hebrew';
import { Result } from './Result';

type LonLat = [number, number];

// Equirectangular projection around Israel's latitude (cos 31.5° ≈ 0.85).
const SCALE = 110;
const project = ([lon, lat]: LonLat): [number, number] => [(lon - 34.15) * SCALE * 0.853, (33.45 - lat) * SCALE];
const path = (pts: LonLat[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${project(p).map((n) => n.toFixed(1)).join(' ')}`).join('') + 'Z';

// A rough outline, as on the textbook's map: enough to recognise the shape and place the cities.
const COAST: LonLat[] = [
  [35.1, 33.09], [35.07, 32.95], [35.07, 32.9], [34.96, 32.83], [34.94, 32.7], [34.89, 32.5], [34.84, 32.32],
  [34.75, 32.07], [34.64, 31.82], [34.55, 31.68], [34.48, 31.5], [34.27, 31.22],
];
const LAND: LonLat[] = [
  ...COAST,
  [34.4, 30.8], [34.55, 30.4], [34.73, 30.0], [34.9, 29.49], [34.98, 29.55], [35.05, 29.9], [35.2, 30.4],
  [35.4, 30.9], [35.5, 31.1], [35.58, 31.45], [35.55, 31.75], [35.52, 31.95], [35.55, 32.3], [35.57, 32.6],
  [35.65, 32.7], [35.66, 32.95], [35.65, 33.25], [35.57, 33.28], [35.5, 33.1],
];
const SEA: LonLat[] = [[34.0, 33.45], [35.22, 33.45], ...COAST, [34.0, 31.05]];
const DEAD_SEA: LonLat[] = [[35.48, 31.76], [35.56, 31.76], [35.57, 31.45], [35.52, 31.05], [35.41, 31.05], [35.4, 31.45]];
const RED_SEA: LonLat[] = [[34.9, 29.49], [34.98, 29.55], [35.02, 29.35], [34.86, 29.35]];
const [KX, KY] = project([35.59, 32.82]);

/** Coastal cities get their label over the sea, so it does not run into the inland city beside them. */
const LABEL_LEFT = new Set(['ako', 'cheifa', 'netanija', 'tel-aviv', 'asdod', 'beer-sheva']);

/** Find the city on the map of Israel. */
export function MapQuiz({ words }: { words: Word[] }) {
  const { styles, nikud, random } = useSettings();
  const cities = useMemo(() => words.filter((w) => w.geo), [words]);
  const [round, setRound] = useState(0);
  const order = useMemo(() => shuffle(cities, random), [cities, random, round]);
  const [index, setIndex] = useState(0);
  const [found, setFound] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState(false);
  const [showNames, setShowNames] = useState(false);

  useEffect(() => {
    if (!wrong) return;
    const t = setTimeout(() => setWrong(null), 900);
    return () => clearTimeout(t);
  }, [wrong]);

  const finished = index >= order.length;
  const target = order[index];

  function pick(w: Word) {
    if (finished || found.includes(w.id)) return;
    if (w.id === target.id) {
      if (!missed) setScore((s) => s + 1);
      setFound((f) => [...f, w.id]);
      setIndex((i) => i + 1);
      setMissed(false);
    } else {
      setMissed(true);
      setWrong(w.id);
    }
  }

  function restart() {
    setRound((r) => r + 1);
    setIndex(0);
    setFound([]);
    setScore(0);
    setMissed(false);
  }

  return (
    <div className="map-quiz">
      <label className="toggle">
        <input type="checkbox" checked={showNames} onChange={(e) => setShowNames(e.target.checked)} />
        Rodyti visus pavadinimus
      </label>
      {finished ? (
        <Result score={score} total={order.length} onRestart={restart} />
      ) : (
        <p className="map-prompt">
          Kur yra <He text={target.he} styleKey={target.id + round} className="map-target" />?
          <SpeakButton text={target.he} />
        </p>
      )}
      <svg className="map" viewBox="0 0 170 445" role="img" aria-label="Izraelio žemėlapis">
        <path d={path(SEA)} className="map-sea" />
        <path d={path(LAND)} className="map-land" />
        <path d={path(DEAD_SEA)} className="map-sea" />
        <path d={path(RED_SEA)} className="map-sea" />
        <ellipse cx={KX} cy={KY} rx={5.5} ry={10} className="map-sea" />
        <text x={6} y={97} className="map-water-label" lang="he" direction="ltr">
          {nikud ? 'הַיָּם הַתִּיכוֹן' : stripNikud('הַיָּם הַתִּיכוֹן')}
        </text>
        {cities.map((w) => {
          const [x, y] = project([w.geo!.lon, w.geo!.lat]);
          const isFound = found.includes(w.id);
          const isWrong = wrong === w.id;
          const label = showNames || isFound || isWrong;
          const left = LABEL_LEFT.has(w.id);
          return (
            <g
              key={w.id}
              className={`city${isFound ? ' is-found' : ''}${isWrong ? ' is-wrong' : ''}`}
              onClick={() => pick(w)}
              role="button"
              tabIndex={0}
              aria-label={isFound || showNames ? w.lt : 'Miestas'}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  pick(w);
                }
              }}
            >
              <circle cx={x} cy={y} r={10} className="city-hit" />
              <circle cx={x} cy={y} r={3.6} className="city-dot" />
              {label && (
                <text
                  x={left ? x - 6 : x + 6}
                  y={y + 3.5}
                  textAnchor={left ? 'end' : 'start'}
                  direction="ltr"
                  className={`city-label style-${pickStyle(styles, w.id + round)}`}
                  lang="he"
                >
                  {nikud ? w.he : stripNikud(w.he)}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
