import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { readTexts, saveTexts } from './components/Texts';
import { options } from './components/Quiz';
import { DICTIONARY } from './data/dictionary';
import { lyricsUrl, SKIPPED, SONGS } from './data/songs';
import { lookup, normalizeWord, parseLyrics } from './lib/hebrew';

function open(hash: string) {
  window.location.hash = hash;
  render(<App random={() => 0.4} />);
}

describe('data', () => {
  it('covers the whole playlist of 50 songs', () => {
    expect(SONGS.length + SKIPPED.length).toBe(50);
    expect(new Set(SONGS.map((s) => s.n)).size).toBe(SONGS.length);
  });

  it('has unique, well-formed links and complete words', () => {
    expect(new Set(SONGS.map((s) => s.spotify)).size).toBe(SONGS.length);
    expect(new Set(SONGS.map((s) => s.youtube)).size).toBe(SONGS.length);
    for (const s of SONGS) {
      expect(s.spotify).toMatch(/^[\w]{22}$/);
      expect(s.youtube).toMatch(/^[\w-]{11}$/);
      expect(s.words.length).toBeGreaterThanOrEqual(8);
      for (const w of s.words) {
        expect(w.he, s.tr).toMatch(/^[\u0590-\u05FF ]+$/);
        // Transcriptions use Lithuanian letters only.
        expect(w.tr, s.tr).toMatch(/^[a-pr-vyzčšž ]+$/);
        expect(w.lt, s.tr).toBeTruthy();
      }
    }
  });

  it('has dictionary keys in lookup form', () => {
    for (const [key, entry] of DICTIONARY) {
      expect(normalizeWord(key)).toBe(key);
      expect(entry.tr && entry.lt, key).toBeTruthy();
    }
  });

  it('links to the published words', () => {
    expect(lyricsUrl(SONGS.find((s) => s.n === 46)!)).toContain('prfid=1861&wrkid=64922');
    expect(lyricsUrl(SONGS.find((s) => s.n === 41)!)).toBeUndefined();
  });
});

describe('lookup', () => {
  it('ignores nikud and punctuation', () => {
    expect(lookup(DICTIONARY, 'שָׁלוֹם,')?.tr).toBe('šalom');
  });
  it('takes off glued prefixes', () => {
    expect(lookup(DICTIONARY, 'ובבית')).toMatchObject({ tr: 've-be-bajit' });
    expect(lookup(DICTIONARY, 'והשולחן')?.lt).toBe('ir stalas');
  });
  it('prefers the whole word to a prefix', () => {
    expect(lookup(DICTIONARY, 'שלום')?.tr).toBe('šalom');
  });
  it('gives up on unknown words', () => {
    expect(lookup(DICTIONARY, 'קרקפתן')).toBeUndefined();
  });
  it('splits text into lines and single gaps', () => {
    expect(parseLyrics('\nשלום לך\n\n\nתודה\n')).toEqual([['שלום', 'לך'], [], ['תודה']]);
  });
});

it('offers four different answers for every word', () => {
  for (const s of SONGS) for (const w of s.words) {
    const o = options(s, w, Math.random);
    expect(o).toContain(w);
    expect(new Set(o.map((x) => x.lt)).size).toBe(4);
  }
});

it('filters songs by level', async () => {
  open('');
  expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(SONGS.length);
  await userEvent.click(screen.getByRole('button', { name: 'Lengva' }));
  expect(screen.getByText('Bet tu')).toBeInTheDocument();
  expect(screen.queryByText('Balta širdis')).not.toBeInTheDocument();
});

it('reads a pasted text with pronunciation that can be switched off', async () => {
  open('#/36');
  await userEvent.click(screen.getByLabelText('Dainos žodžiai hebrajiškai'));
  await userEvent.paste('שלום לך\nתודה');
  await userEvent.click(screen.getByRole('button', { name: 'Skaityti su vertimu' }));
  const word = screen.getByRole('button', { name: /תודה/ });
  expect(word).toHaveTextContent('ačiū');
  expect(word.querySelector('.token-tr')).toHaveTextContent('toda');
  await userEvent.click(screen.getAllByLabelText('Tarimas')[1]);
  expect(word.querySelector('.token-tr')).toBeNull();
  expect(localStorage.getItem('hebraju-dainos.text.36')).toContain('תודה');
});

it('scores the quiz', async () => {
  open('#/20');
  const song = SONGS.find((s) => s.n === 20)!;
  for (let i = 0; i < song.words.length; i++) {
    const prompt = document.querySelector('.quiz-prompt .he')!.textContent;
    const word = song.words.find((w) => w.he === prompt)!;
    await userEvent.click([...document.querySelectorAll<HTMLElement>('.option')].find((o) => o.textContent === word.lt)!);
    await userEvent.click(screen.getByRole('button', { name: 'Toliau' }));
  }
  expect(screen.getByText('11 iš 11')).toBeInTheDocument();
});

it('carries pasted texts to another browser', () => {
  expect(saveTexts('{"36":"שלום","20":"תודה"}')).toBe(2);
  expect(readTexts()).toEqual({ '36': 'שלום', '20': 'תודה' });
  // Unknown songs and non-texts are left out; other texts stay.
  expect(saveTexts('{"999":"שלום","20":5,"36":"ים"}')).toBe(1);
  expect(readTexts()).toEqual({ '36': 'ים', '20': 'תודה' });
  expect(() => saveTexts('not json')).toThrow();
});
