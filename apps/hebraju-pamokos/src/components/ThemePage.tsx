import { useEffect } from 'react';
import type { Exercise, Theme } from '../themes/types';
import { Alphabet } from './Alphabet';
import { Build } from './Build';
import { Conversation } from './Conversation';
import { Detective } from './Detective';
import { DialogView } from './DialogView';
import { Dictation } from './Dictation';
import { FamilyTree } from './FamilyTree';
import { Fill } from './Fill';
import { Flashcards } from './Flashcards';
import { MapQuiz } from './MapQuiz';
import { Market } from './Market';
import { Match } from './Match';
import { Memory } from './Memory';
import { Order } from './Order';
import { Quiz } from './Quiz';
import { SceneGame } from './SceneGame';
import { SettingsPanel } from './SettingsPanel';
import { Writing } from './Writing';

function ExerciseView({ theme, exercise }: { theme: Theme; exercise: Exercise }) {
  switch (exercise.kind) {
    case 'alphabet':
      return <Alphabet />;
    case 'writing':
      return <Writing />;
    case 'cards':
      return <Flashcards themeId={theme.id} words={theme.words} />;
    case 'quiz':
      return <Quiz words={theme.words} />;
    case 'match':
      return <Match words={theme.words} mode={exercise.mode} />;
    case 'fill':
      return <Fill items={exercise.items} intro={exercise.intro} />;
    case 'order':
      return <Order words={theme.words} intro={exercise.intro} />;
    case 'map':
      return <MapQuiz words={theme.words} />;
    case 'conversation':
      return <Conversation themeId={theme.id} items={exercise.items} />;
    case 'dialog':
      return <DialogView id={`${theme.id}-${exercise.id}`} dialog={exercise.dialog} />;
    case 'dictation':
      return <Dictation />;
    case 'build':
      return <Build items={exercise.items} />;
    case 'memory':
      return <Memory words={theme.words} />;
    case 'scene':
      return <SceneGame />;
    case 'family':
      return <FamilyTree />;
    case 'market':
      return <Market words={theme.words} />;
    case 'detective':
      return <Detective cases={exercise.cases} />;
  }
}

export function ThemePage({ theme, exerciseId }: { theme: Theme; exerciseId?: string }) {
  const exercise = theme.exercises.find((e) => e.id === exerciseId) ?? theme.exercises[0];
  const { Theory } = theme;

  useEffect(() => {
    document.title = `${theme.title} – hebrajų kalbos pamokos`;
  }, [theme]);

  return (
    <>
      <header className="masthead">
        <p className="crumbs">
          <a href="/">bitai</a> / <a href="#/">hebrajų pamokos</a> / {theme.title.toLowerCase()}
        </p>
        <h1>{theme.title}</h1>
        <p className="theme-he" lang="he" dir="rtl">
          {theme.he}
        </p>
      </header>

      <main>
        {Theory && (
          <details className="theory" open={!exerciseId}>
            <summary>Ką reikia žinoti</summary>
            <div className="theory-body">
              <Theory />
            </div>
          </details>
        )}

        <section className="exercises" aria-labelledby="exercises-title">
          <h2 id="exercises-title">Užduotys</h2>
          {theme.exercises.length > 1 && (
            <nav className="tabs" aria-label="Užduotys">
              {theme.exercises.map((e) => (
                <a key={e.id} href={`#/${theme.id}/${e.id}`} aria-current={e.id === exercise.id ? 'page' : undefined}>
                  {e.label}
                </a>
              ))}
            </nav>
          )}
          {exercise.kind !== 'writing' && <SettingsPanel showNikud={exercise.kind !== 'alphabet'} />}
          <ExerciseView key={`${theme.id}/${exercise.id}`} theme={theme} exercise={exercise} />
        </section>
      </main>
    </>
  );
}
