import { describe, expect, it } from 'vitest';
import { CARDS, cardsFor } from '../themes/abecele-cards';
import { grade, isLearned, pickNext, weightOf } from './practice';
import { sample, shuffle, stripNikud } from './hebrew';
import { findHebrewVoice, speechState } from './speech';
import { readStored } from './storage';
import { fromPrefix } from '../themes/is-kur';
import { THEMES } from '../themes';
import { diffWords } from '../components/Conversation';
import { makeTask } from '../components/Dictation';
import { digitsWords, numberWords } from './numbers';

function byId(id: string) {
  const card = CARDS.find((c) => c.id === id)!;
  // Compare marks in canonical order: the source writes dagesh/shin dot before the vowel.
  return { ...card, hebrew: card.hebrew.normalize('NFC') };
}

describe('cards', () => {
  it('has unique ids', () => {
    expect(new Set(CARDS.map((c) => c.id)).size).toBe(CARDS.length);
  });

  it('covers 22 letters plus dagesh, shin/sin and final variants', () => {
    expect(cardsFor(['raides'])).toHaveLength(31);
  });

  it('distinguishes letters by their dots', () => {
    expect(byId('r-bet')).toMatchObject({ hebrew: 'בּ'.normalize('NFC'), sound: 'b' });
    expect(byId('r-vet')).toMatchObject({ hebrew: 'ב'.normalize('NFC'), sound: 'v' });
    expect(byId('r-shin')).toMatchObject({ hebrew: 'שׁ'.normalize('NFC'), sound: 'š' });
    expect(byId('r-sin')).toMatchObject({ hebrew: 'שׂ'.normalize('NFC'), sound: 's' });
    expect(byId('r-tsadi').sound).toBe('c');
    expect(byId('r-alef').sound).toBe('');
  });

  it('builds syllables from a consonant and a vowel', () => {
    expect(byId('s-bet-qamats')).toMatchObject({ hebrew: 'בָּ'.normalize('NFC'), sound: 'ba', name: 'Bet + Kamac' });
    expect(byId('s-shin-hiriq')).toMatchObject({ hebrew: 'שִׁ'.normalize('NFC'), sound: 'ši' });
    expect(byId('s-lamed-holam-male')).toMatchObject({ hebrew: 'לוֹ'.normalize('NFC'), sound: 'lo' });
    expect(byId('s-mem-shuruq')).toMatchObject({ hebrew: 'מוּ'.normalize('NFC'), sound: 'mu' });
    // Silent letters read as their vowel alone.
    expect(byId('s-alef-patah').sound).toBe('a');
    expect(byId('s-ayin-tsere').sound).toBe('e');
  });

  it('gives final letters no syllables', () => {
    expect(CARDS.some((c) => c.id.startsWith('s-mem-sofit'))).toBe(false);
  });
});

describe('practice', () => {
  it('halves the weight of known cards and doubles unknown ones', () => {
    let w = grade({}, 'a', true);
    expect(weightOf(w, 'a')).toBe(0.5);
    w = grade(w, 'a', true);
    expect(isLearned(w, 'a')).toBe(true);
    w = grade(w, 'a', false);
    expect(weightOf(w, 'a')).toBe(2);
    expect(isLearned(w, 'a')).toBe(false);
  });

  it('picks by weight and never repeats the current card', () => {
    const ids = ['a', 'b', 'c'];
    const weights = { a: 1, b: 1, c: 8 };
    expect(pickNext(ids, weights, null, () => 0)).toBe('a');
    expect(pickNext(ids, weights, null, () => 0.5)).toBe('c');
    expect(pickNext(ids, weights, 'a', () => 0)).toBe('b');
    expect(pickNext(['a'], {}, 'a', () => 0.3)).toBe('a');
    expect(pickNext([], {}, null)).toBeNull();
  });
});

describe('hebrew', () => {
  it('strips nikud but keeps letters, maqaf and geresh', () => {
    expect(stripNikud('אֲנִי')).toBe('אני');
    expect(stripNikud('שַׁבָּת')).toBe('שבת');
    expect(stripNikud('תֵּל־אָבִיב')).toBe('תל־אביב');
    expect(stripNikud('ג׳וֹן')).toBe('ג׳ון');
  });

  it('writes a doubled yod where everyday spelling has one', () => {
    expect(stripNikud('הוּא תַּיָּר, הִיא תַּיֶּרֶת.')).toBe('הוא תייר, היא תיירת.');
    expect(stripNikud('בַּבֹּקֶר בַּפִּיצֵרִיָּה')).toBe('בבוקר בפיצרייה');
  });

  it('shuffles without losing items and samples without the excluded one', () => {
    expect(shuffle([1, 2, 3, 4], () => 0.5).sort()).toEqual([1, 2, 3, 4]);
    const s = sample([1, 2, 3, 4], 2, () => 0, 1);
    expect(s).toHaveLength(2);
    expect(s).not.toContain(1);
  });
});

describe('from-prefix', () => {
  it('uses מֵ before guttural letters and מִ otherwise', () => {
    expect(fromPrefix('אַנְגְלִיָּה')).toBe('מֵ');
    expect(fromPrefix('חֵיפָה')).toBe('מֵ');
    expect(fromPrefix('רוּסְיָה')).toBe('מֵ');
    expect(fromPrefix('עִירָאק')).toBe('מֵ');
    expect(fromPrefix('הוֹלַנְד')).toBe('מֵ');
    expect(fromPrefix('קָנָדָה')).toBe('מִ');
    expect(fromPrefix('יִשְׂרָאֵל')).toBe('מִ');
  });
});

describe('themes', () => {
  it('have unique ids, and every fill answer is among its options', () => {
    expect(new Set(THEMES.map((t) => t.id)).size).toBe(THEMES.length);
    for (const t of THEMES) {
      expect(new Set(t.words.map((w) => w.id)).size).toBe(t.words.length);
      expect(new Set(t.exercises.map((e) => e.id)).size).toBe(t.exercises.length);
      for (const e of t.exercises) {
        if (e.kind !== 'fill') continue;
        for (const item of e.items) {
          expect(item.options).toContain(item.answer);
          expect(`${item.prompt ?? ''}${item.text}`.split('___')).toHaveLength(2);
        }
      }
      // Quizzes and pairs need enough words for distractors.
      if (t.exercises.some((e) => e.kind === 'quiz' || e.kind === 'match')) expect(t.words.length).toBeGreaterThanOrEqual(4);
    }
  });
});

describe('conversation', () => {
  it('marks the words that differ between the man\'s and the woman\'s version', () => {
    expect(diffWords('אֵיפֹה אַתָּה גָּר?', 'אֵיפֹה אַתְּ גָּרָה?')).toEqual([false, true, true]);
    expect(diffWords('מָה שִׁמְךָ?', 'מָה שְׁמֵךְ?')).toEqual([false, true]);
    expect(diffWords('שְׁמִי דָּנִי.', 'שְׁמִי דָּנִי.')).toEqual([false, false]);
    // Different length: words the other sentence lacks.
    expect(diffWords('אֲנִי עוֹלֶה חָדָשׁ.', 'אֲנִי עוֹלָה חֲדָשָׁה רַק.')).toEqual([false, true, true]);
  });

  it('every question has a man\'s and a woman\'s version that differ', () => {
    for (const t of THEMES) {
      for (const e of t.exercises) {
        if (e.kind !== 'conversation') continue;
        expect(new Set(e.items.map((i) => i.id)).size).toBe(e.items.length);
        for (const item of e.items) {
          expect(item.q.m.he).not.toBe(item.q.f.he);
          expect(item.a.length).toBeGreaterThan(0);
        }
      }
    }
  });
});

describe('numbers', () => {
  it('says 0–100 in the feminine counting form', () => {
    expect(numberWords(0).he).toBe('אֶפֶס');
    expect(numberWords(7)).toEqual({ he: 'שֶׁבַע', tr: 'ševa' });
    expect(numberWords(12).tr).toBe('štem-esre');
    expect(numberWords(20).tr).toBe('esrim');
    expect(numberWords(21).tr).toBe('esrim ve-achat');
    expect(numberWords(22).tr).toBe('esrim u-štaim');
    expect(numberWords(58).tr).toBe('chamišim u-šmone');
    expect(numberWords(90).tr).toBe('tišim');
    expect(numberWords(100).tr).toBe('mea');
    expect(() => numberWords(101)).toThrow();
  });

  it('reads a phone number digit by digit', () => {
    expect(digitsWords('050-1').tr).toBe('efes, chameš, efes, achat');
  });

  it('makes dictation tasks in the chosen range', () => {
    expect(makeTask('iki20', () => 0.999).answer).toBe('20');
    expect(makeTask('iki100', () => 0).answer).toBe('21');
    const phone = makeTask('telefonas', () => 0.5);
    expect(phone.answer).toMatch(/^05\d{8}$/);
    expect(phone.shown).toBe('055-5555555');
    expect(makeTask('adresas', () => 0).spoken).toBe('רְחוֹב הֶרְצְל מִסְפָּר אַחַת');
  });
});

describe('speech', () => {
  it('prefers an on-device Hebrew voice and accepts the legacy "iw" code', () => {
    const v = (lang: string, localService: boolean) => ({ lang, localService }) as SpeechSynthesisVoice;
    expect(findHebrewVoice([v('en-US', true), v('he-IL', false), v('he-IL', true)])).toEqual(v('he-IL', true));
    expect(findHebrewVoice([v('iw_IL', false)])).toEqual(v('iw_IL', false));
    expect(findHebrewVoice([v('en-US', true)])).toBeNull();
  });

  it('offers speech while the voice list is still empty (iOS loads it late)', () => {
    const v = (lang: string) => ({ lang, localService: true }) as SpeechSynthesisVoice;
    expect(speechState(null)).toEqual({ canSpeak: false, voice: null });
    expect(speechState([])).toEqual({ canSpeak: true, voice: null });
    expect(speechState([v('en-US')])).toEqual({ canSpeak: false, voice: null });
    expect(speechState([v('en-US'), v('he-IL')])).toEqual({ canSpeak: true, voice: v('he-IL') });
  });
});

describe('storage', () => {
  it('reads progress saved by the old alphabet page', () => {
    localStorage.setItem('hebraju-abecele.weights', JSON.stringify({ 'r-alef': 0.25 }));
    expect(readStored('weights.abecele', {}, 'weights')).toEqual({ 'r-alef': 0.25 });
    localStorage.setItem('hebraju-pamokos.weights.abecele', JSON.stringify({ 'r-bet': 2 }));
    expect(readStored('weights.abecele', {}, 'weights')).toEqual({ 'r-bet': 2 });
  });
});
