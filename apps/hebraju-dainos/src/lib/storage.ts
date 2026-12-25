import { useEffect, useState } from 'react';

const PREFIX = 'hebraju-dainos.';

/** Reads a stored value, falling back to `initial` when missing, unreadable or of another type. */
export function readStored<T>(key: string, initial: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw === null) return initial;
    const stored: unknown = JSON.parse(raw);
    return typeof stored === typeof initial && Array.isArray(stored) === Array.isArray(initial) ? (stored as T) : initial;
  } catch {
    return initial;
  }
}

export function writeStored(key: string, value: unknown): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Storage may be unavailable (private mode, blocked site data); the page still works.
  }
}

/** Like useState, but the value survives page reloads via localStorage. */
export function usePersistentState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => readStored(key, initial));
  useEffect(() => writeStored(key, value), [key, value]);
  return [value, setValue] as const;
}
