import { useEffect, useState } from 'react';

const PREFIX = 'hebraju-pamokos.';
/** The alphabet flashcards used to be a separate page; its progress is read from there once. */
const LEGACY_PREFIX = 'hebraju-abecele.';

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function rawItem(key: string, legacyKey?: string): string | null {
  const raw = localStorage.getItem(PREFIX + key);
  if (raw !== null || !legacyKey) return raw;
  return localStorage.getItem(LEGACY_PREFIX + legacyKey);
}

/** Reads a stored value, falling back to `initial` when missing, unreadable or of another shape. */
export function readStored<T>(key: string, initial: T, legacyKey?: string): T {
  try {
    const raw = rawItem(key, legacyKey);
    if (raw === null) return initial;
    const stored: unknown = JSON.parse(raw);
    if (isPlainObject(initial)) {
      // Merge so that fields added in newer versions keep their defaults.
      return isPlainObject(stored) ? ({ ...initial, ...stored } as T) : initial;
    }
    if (Array.isArray(initial)) return (Array.isArray(stored) ? stored : initial) as T;
    return typeof stored === typeof initial ? (stored as T) : initial;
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
export function usePersistentState<T>(key: string, initial: T, legacyKey?: string) {
  const [value, setValue] = useState<T>(() => readStored(key, initial, legacyKey));
  useEffect(() => writeStored(key, value), [key, value]);
  return [value, setValue] as const;
}
