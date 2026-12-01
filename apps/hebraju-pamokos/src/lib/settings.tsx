// Settings shared by every theme: letter styles, nikud, and the random source (fixed in tests).

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { usePersistentState } from './storage';
import { ALL_STYLES, isStyleList, type StyleId } from './styles';
import { useHebrewVoice } from './speech';

export interface Settings {
  styles: StyleId[];
  toggleStyle: (id: StyleId) => void;
  nikud: boolean;
  setNikud: (on: boolean) => void;
  voice: SpeechSynthesisVoice | null;
  random: () => number;
}

const SettingsContext = createContext<Settings | null>(null);

export function SettingsProvider({ children, random = Math.random }: { children: ReactNode; random?: () => number }) {
  const [storedStyles, setStyles] = usePersistentState<StyleId[]>('styles', ['knyginis'], 'styles');
  const styles: StyleId[] = isStyleList(storedStyles) ? storedStyles : ['knyginis'];
  const [nikud, setNikud] = usePersistentState<boolean>('nikud', true);
  const voice = useHebrewVoice();

  const value = useMemo<Settings>(
    () => ({
      styles,
      toggleStyle(id) {
        if (styles.includes(id)) {
          if (styles.length > 1) setStyles(styles.filter((s) => s !== id));
        } else {
          setStyles(ALL_STYLES.filter((s) => s === id || styles.includes(s)));
        }
      },
      nikud,
      setNikud,
      voice,
      random,
    }),
    [styles.join(','), nikud, voice, random],
  );
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): Settings {
  const s = useContext(SettingsContext);
  if (!s) throw new Error('useSettings outside SettingsProvider');
  return s;
}
