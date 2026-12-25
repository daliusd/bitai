import { useEffect, useState } from 'react';
import { ThemePage } from './components/ThemePage';
import { isLearned, type Weights } from './lib/practice';
import { SettingsProvider } from './lib/settings';
import { readStored } from './lib/storage';
import { THEMES, findTheme } from './themes';

const HOME_TITLE = 'Hebrajų kalbos pamokos';

/** `#/kur/sostines` → ['kur', 'sostines'] */
export function parseHash(hash: string): [string | undefined, string | undefined] {
  const [themeId, exerciseId] = hash.replace(/^#\/?/, '').split('/');
  return [themeId || undefined, exerciseId || undefined];
}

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
  useEffect(() => {
    document.title = HOME_TITLE;
  }, []);
  return (
    <>
      <header className="masthead">
        <p className="crumbs">
          <a href="/">bitai</a> / hebrajų pamokos
        </p>
        <h1>{HOME_TITLE}</h1>
        <p className="lede">
          Pagalba pradedantiesiems: abėcėlė ir pirmųjų pamokų temos. Kiekvienoje temoje – trumpas paaiškinimas lietuviškai
          ir užduotys: kortelės, poros, testai, sakinių dėliojimas, atminties žaidimai ir net detektyvai. Žodžius galima paklausyti.
        </p>
      </header>
      <main>
        <ol className="themes">
          {THEMES.map((t, i) => {
            const weights = t.words.length ? readStored<Weights>(`weights.${t.id}`, {}) : {};
            const learned = t.words.filter((w) => isLearned(weights, w.id)).length;
            return (
              <li key={t.id}>
                <a href={`#/${t.id}`} className="theme-card">
                  <span className="theme-n">{i + 1}</span>
                  <span className="theme-text">
                    <span className="theme-title">{t.title}</span>
                    <span className="theme-summary">{t.summary}</span>
                  </span>
                  <span className="theme-side">
                    <span className="theme-card-he" lang="he" dir="rtl">
                      {t.he}
                    </span>
                    {learned > 0 && (
                      <span className="theme-learned">
                        išmokta {learned} iš {t.words.length}
                      </span>
                    )}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </main>
    </>
  );
}

export default function App({ random }: { random?: () => number }) {
  const hash = useHash();
  const [themeId, exerciseId] = parseHash(hash);
  const theme = themeId ? findTheme(themeId) : undefined;

  useEffect(() => {
    document.documentElement.scrollTop = 0;
  }, [themeId]);

  return (
    <SettingsProvider random={random}>
      <div className="page">
        <p className="ai-note" role="note">
          <strong>Dėmesio:</strong> šį puslapį – paaiškinimus, vertimus ir užduotis – sukūrė dirbtinis intelektas, todėl
          jame gali būti klaidų. Abejodami pasitikrinkite vadovėlyje arba paklauskite mokytojo.
        </p>
        {theme ? <ThemePage theme={theme} exerciseId={exerciseId} /> : <Home />}
        <footer className="colophon">
          <p>
            Temos – pagal ulpano vadovėlio pirmąsias pamokas. Tarimas – šiuolaikinės hebrajų (Izraelio) kalbos; garsą
            įgarsina jūsų naršyklės balsas. Turinį sukūrė dirbtinis intelektas (Claude) – jame gali būti klaidų. Pažanga saugoma tik šioje naršyklėje.
          </p>
        </footer>
      </div>
    </SettingsProvider>
  );
}
