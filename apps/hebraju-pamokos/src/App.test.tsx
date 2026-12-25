import { afterEach, describe, expect, it } from 'vitest';
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App, { parseHash } from './App';
import { THEMES } from './themes';

function go(hash: string) {
  act(() => {
    window.location.hash = hash;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
}

afterEach(() => {
  window.location.hash = '';
});

describe('routing', () => {
  it('parses theme and exercise from the hash', () => {
    expect(parseHash('')).toEqual([undefined, undefined]);
    expect(parseHash('#/')).toEqual([undefined, undefined]);
    expect(parseHash('#/kur')).toEqual(['kur', undefined]);
    expect(parseHash('#/kur/sostines')).toEqual(['kur', 'sostines']);
  });

  it('lists the themes on the home page and opens one', async () => {
    render(<App random={() => 0} />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hebrajų kalbos pamokos');
    expect(screen.getByRole('note')).toHaveTextContent('sukūrė dirbtinis intelektas');
    expect(screen.getByRole('link', { name: /Abėcėlė/ })).toHaveAttribute('href', '#/abecele');
    expect(screen.getByRole('link', { name: /Savaitės dienos/ })).toBeInTheDocument();

    go('#/ivardziai');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Asmeniniai įvardžiai');
    expect(screen.getByText('Ką reikia žinoti')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Kortelės' })).toHaveAttribute('aria-current', 'page');

    go('#/nera');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hebrajų kalbos pamokos');
  });
});

describe('alphabet', () => {
  it('flips the card to show the transcription and moves on after grading', async () => {
    go('#/abecele');
    // random() = 0 always draws the first card of the pool: Alef, then Bet.
    render(<App random={() => 0} />);
    const card = screen.getByRole('button', { name: 'Apversti kortelę' });
    expect(card).toHaveTextContent('א');

    await userEvent.click(card);
    expect(screen.getByText('Alef')).toBeInTheDocument();
    expect(screen.getByText('tylioji')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Žinojau' }));
    expect(screen.queryByText('Alef')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Apversti kortelę' })).toHaveTextContent('בּ');
    expect(screen.getByText(/šįkart žinojote 1, nežinojote 0/)).toBeInTheDocument();
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByText(/šįkart žinojote 1, nežinojote 1/)).toBeInTheDocument();
  });

  it('switches decks and remembers the choice', async () => {
    go('#/abecele');
    render(<App random={() => 0} />);
    await userEvent.click(screen.getByLabelText(/Raidės/));
    expect(screen.getByText('Pasirinkite bent vieną rinkinį.')).toBeInTheDocument();

    await userEvent.click(screen.getByLabelText(/Skiemenys/));
    expect(screen.getByRole('button', { name: 'Apversti kortelę' })).toHaveTextContent('אַ');
    expect(screen.getByRole('region', { name: 'Pažanga' })).toHaveTextContent('Išmokta 0 iš 232');
    expect(JSON.parse(localStorage.getItem('hebraju-pamokos.abecele.decks')!)).toEqual(['skiemenys']);
  });

  it('keeps progress and style choice saved by the old alphabet page', () => {
    localStorage.setItem('hebraju-abecele.decks', JSON.stringify(['balses']));
    localStorage.setItem('hebraju-abecele.styles', JSON.stringify(['rasytinis']));
    go('#/abecele');
    render(<App random={() => 0} />);
    expect(screen.getByRole('checkbox', { name: /Balsės/ })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: /Rašytinis/ })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: /Knyginis/ })).not.toBeChecked();
  });
});

describe('theme exercises', () => {
  it('shows a word card in every chosen style and the meaning on the back', async () => {
    go('#/ivardziai/korteles');
    render(<App random={() => 0} />);
    const card = screen.getByRole('button', { name: 'Apversti kortelę' });
    const shown = () => [...card.querySelectorAll('.front .he')].map((el) => el.className);
    expect(shown()).toEqual(['he style-knyginis word']);
    expect(card).toHaveTextContent('אֲנִי');

    await userEvent.click(screen.getByRole('checkbox', { name: /Rašytinis/ }));
    expect(shown()).toEqual(['he style-knyginis word', 'he style-rasytinis word']);

    await userEvent.click(card);
    expect(card).toHaveTextContent('aš');
    expect(card).toHaveTextContent('ani');
  });

  it('hides nikud when switched off', async () => {
    go('#/ivardziai/korteles');
    render(<App random={() => 0} />);
    await userEvent.click(screen.getByRole('radio', { name: /Be nikudo/ }));
    expect(screen.getByRole('button', { name: 'Apversti kortelę' })).toHaveTextContent('אני');
    expect(JSON.parse(localStorage.getItem('hebraju-pamokos.nikud')!)).toBe(false);
  });

  it('fills the gap: a wrong choice is marked, the right one completes the sentence', async () => {
    go('#/is-kur/mi-me');
    // shuffle with random() = 0 moves the first item to the end, so the second one comes first: Liz from Canada.
    render(<App random={() => 0} />);
    expect(screen.getByText(/1 iš 20/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'מֵ' }));
    expect(screen.getByRole('button', { name: 'מֵ' })).toHaveClass('is-wrong');
    expect(screen.queryByRole('button', { name: 'Toliau' })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'מִ' }));
    expect(screen.getByText('Liz iš Kanados.')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Toliau' }));
    expect(screen.getByText(/2 iš 20/)).toBeInTheDocument();
  });

  it('keeps nikud on in a fill exercise whose choices differ only by nikud', async () => {
    localStorage.setItem('hebraju-pamokos.nikud', 'false');
    go('#/is-kur/mi-me');
    render(<App random={() => 0} />);
    expect(screen.getByRole('button', { name: 'מִ' })).toBeInTheDocument();
  });

  it('matches pairs', async () => {
    go('#/klausimai/poros');
    render(<App random={() => 0} />);
    const grid = document.querySelector('.match-grid') as HTMLElement;
    const [left, right] = [...grid.querySelectorAll('.match-col')] as HTMLElement[];
    const ma = within(left).getByText('מָה?');
    await userEvent.click(ma);
    await userEvent.click(within(right).getByText('kur?'));
    expect(within(right).getByText('kur?').closest('button')).toHaveClass('is-wrong');

    for (const [he, lt] of [
      ['מִי?', 'kas? (apie žmogų)'],
      ['מָה?', 'kas? ką? (apie daiktą)'],
      ['אֵיפֹה?', 'kur?'],
      ['מֵאַיִן?', 'iš kur?'],
    ]) {
      await userEvent.click(within(left).getByText(he));
      await userEvent.click(within(right).getByText(lt));
    }
    expect(screen.getByRole('status')).toHaveTextContent('Klaidų: 1');
  });

  it('asks multiple-choice questions and scores them', async () => {
    go('#/klausimai/testas');
    render(<App random={() => 0} />);
    expect(screen.getByText('Klausimas 1 iš 4')).toBeInTheDocument();
    const prompt = document.querySelector('.prompt-he')!.textContent!;
    const answers: Record<string, string> = {
      'מִי?': 'kas? (apie žmogų)',
      'מָה?': 'kas? ką? (apie daiktą)',
      'אֵיפֹה?': 'kur?',
      'מֵאַיִן?': 'iš kur?',
    };
    await userEvent.click(screen.getByRole('button', { name: answers[prompt] }));
    expect(screen.getByRole('button', { name: answers[prompt] })).toHaveClass('is-right');
    await userEvent.click(screen.getByRole('button', { name: 'Toliau' }));
    expect(screen.getByText('Klausimas 2 iš 4')).toBeInTheDocument();
  });

  it('puts the days of the week in order', async () => {
    go('#/dienos/tvarka');
    render(<App random={() => 0} />);
    const pile = () => document.querySelector('.order-pile') as HTMLElement;
    await userEvent.click(within(pile()).getByText('יוֹם שֵׁנִי'));
    expect(within(pile()).getByText('יוֹם שֵׁנִי').closest('button')).toHaveClass('is-wrong');
    for (const day of ['יוֹם רִאשׁוֹן', 'יוֹם שֵׁנִי', 'יוֹם שְׁלִישִׁי', 'יוֹם רְבִיעִי', 'יוֹם חֲמִישִׁי', 'יוֹם שִׁשִּׁי', 'שַׁבָּת']) {
      await userEvent.click(within(pile()).getByText(day));
    }
    expect(screen.getByRole('status')).toHaveTextContent('Klaidų: 1');
  });

  it('finds cities on the map', async () => {
    go('#/miestai/zemelapis');
    render(<App random={() => 0} />);
    const target = document.querySelector('.map-target')!.textContent!;
    const cities = screen.getAllByRole('button', { name: 'Miestas' });
    expect(cities).toHaveLength(11);
    await userEvent.click(screen.getByLabelText('Rodyti visus pavadinimus'));
    const label = [...document.querySelectorAll('.city-label')].find((el) => el.textContent === target)!;
    await userEvent.click(label.closest('g')!);
    expect(label.closest('g')).toHaveClass('is-found');
  });
});

describe('conversation', () => {
  it('asks a question to a man or a woman and reveals the answer with the gender differences', async () => {
    go('#/pokalbis');
    render(<App random={() => 0} />);
    await userEvent.click(screen.getByRole('button', { name: 'Vyrui' }));
    expect(screen.getByText(/Klausia vyro/)).toBeInTheDocument();
    // random() = 0 picks the first question: the name.
    expect(document.querySelector('.convo-box')).toHaveTextContent('מָה שִׁמְךָ?');
    expect(screen.queryByRole('region', { name: 'Atsakymas' })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Parodyti atsakymą' }));
    const answer = screen.getByRole('region', { name: 'Atsakymas' });
    expect(answer).toHaveTextContent('Vyras galėtų atsakyti');
    expect(answer).toHaveTextContent('Mano vardas Dani.');
    // The woman's question is shown for comparison, with the changed word marked.
    const marked = [...answer.querySelectorAll('mark.diff')].map((m) => m.textContent);
    expect(marked).toContain('שְׁמֵךְ?');

    await userEvent.click(screen.getByRole('button', { name: 'Atsakiau panašiai' }));
    expect(screen.getByText(/Šįkart atsakėte panašiai 1/)).toBeInTheDocument();
    expect(screen.getByText(/Klausia vyro/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Parodyti atsakymą' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Moteriai' }));
    expect(screen.getByText(/Klausia moters/)).toBeInTheDocument();
  });
});

describe('dialogues', () => {
  it('shows a dialogue, its translation on request, and line by line', async () => {
    go('#/dialogai/bankas');
    render(<App random={() => 0} />);
    const lines = () => document.querySelectorAll('.dialog-line');
    expect(lines()).toHaveLength(14);
    expect(screen.queryByText('Laba diena, mano vardas Marija.')).not.toBeInTheDocument();

    await userEvent.click(screen.getByLabelText('Rodyti tarimą ir vertimą'));
    expect(screen.getByText('Laba diena, mano vardas Marija.')).toBeInTheDocument();

    await userEvent.click(screen.getByLabelText('Po vieną eilutę'));
    expect(lines()).toHaveLength(1);
    await userEvent.click(screen.getByRole('button', { name: /Kita eilutė/ }));
    expect(lines()).toHaveLength(2);
  });
});

describe('numbers', () => {
  it('checks a typed number in the dictation', async () => {
    go('#/skaiciai/diktantas');
    // random() = 0 gives 0 in the 0–20 range; without a Hebrew voice the number is shown in words.
    render(<App random={() => 0} />);
    expect(document.querySelector('.dictation-words')).toHaveTextContent('אֶפֶס');
    const input = screen.getByRole('textbox', { name: 'Skaičius' });
    await userEvent.type(input, '1{Enter}');
    expect(screen.getByRole('status')).toHaveTextContent('Neteisingai. 0');
    await userEvent.click(screen.getByRole('button', { name: 'Kitas skaičius' }));
    await userEvent.type(screen.getByRole('textbox', { name: 'Skaičius' }), '0{Enter}');
    expect(screen.getByRole('status')).toHaveTextContent('Teisingai!');
    expect(screen.getByText('Teisingai 1 iš 2.')).toBeInTheDocument();
  });
});

describe('handwriting', () => {
  it('shows the stroke order of a letter and switches letters', async () => {
    go('#/abecele/rasymas');
    render(<App random={() => 0} />);
    expect(screen.getByRole('link', { name: 'Kaip rašyti ranka' })).toHaveAttribute('aria-current', 'page');
    expect(screen.queryByText('Raidžių stilius')).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Alef: 2 brūkšniai' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Reš' }));
    expect(screen.getByRole('button', { name: 'Reš' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('img', { name: 'Reš: vienas brūkšnys' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Kita raidė' }));
    expect(screen.getByRole('heading', { level: 3, name: /Šin/ })).toBeInTheDocument();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('heading', { level: 3, name: /Reš/ })).toBeInTheDocument();
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(screen.getByRole('heading', { level: 3, name: /Tav/ })).toBeInTheDocument();
  });
});

describe('games', () => {
  // With random() = 0.999 shuffle keeps the original order.
  const inOrder = () => 0.999;

  it('builds a sentence: a wrong order can be corrected', async () => {
    go('#/daugiskaita/sakiniai');
    render(<App random={inOrder} />);
    const pile = screen.getByRole('group', { name: 'Žodžiai' });
    const line = screen.getByRole('group', { name: 'Jūsų sakinys' });
    await userEvent.click(within(pile).getByRole('button', { name: 'גָּרִים' }));
    await userEvent.click(screen.getByRole('button', { name: 'Tikrinti' }));
    expect(screen.getByText(/Dar ne taip/)).toBeInTheDocument();
    await userEvent.click(within(line).getByRole('button', { name: 'גָּרִים' }));
    for (const w of ['אֲנַחְנוּ', 'גָּרִים', 'עַל־יַד', 'הַיָּם']) {
      await userEvent.click(within(pile).getByRole('button', { name: w }));
    }
    await userEvent.click(screen.getByRole('button', { name: 'Tikrinti' }));
    expect(screen.getByText('Dabar teisingai!')).toBeInTheDocument();
    expect(screen.getByText('anachnu garim al-jad ha-jam')).toBeInTheDocument();
  });

  it('memory: finds all pairs', async () => {
    go('#/daiktai/atmintis');
    render(<App random={inOrder} />);
    // Unshuffled, each word is followed by its picture.
    for (let i = 1; i <= 12; i++) {
      await userEvent.click(screen.getByRole('button', { name: `Uždengta kortelė ${i}` }));
    }
    expect(screen.getByText('Fenomenali atmintis! Ėjimų: 6.')).toBeInTheDocument();
  });

  it('cat scenes: both directions', async () => {
    go('#/kate/paveiksleliai');
    render(<App random={inOrder} />);
    await userEvent.click(screen.getByRole('button', { name: 'הֶחָתוּל עַל הַשּׁוּלְחָן.' }));
    expect(screen.getByText('Katinas ant stalo.')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Rask paveikslėlį' }));
    await userEvent.click(screen.getByRole('button', { name: 'Paveikslėlis 2' }));
    expect(screen.getByRole('button', { name: 'Paveikslėlis 1' })).toHaveClass('is-right');
    expect(screen.getByRole('button', { name: 'Paveikslėlis 2' })).toHaveClass('is-wrong');
  });

  it('detective: a wrong accusation clears the suspect, the right one solves the case', async () => {
    go('#/detektyvas');
    render(<App random={inOrder} />);
    await userEvent.click(screen.getByRole('button', { name: /Kitas įkaltis/ }));
    await userEvent.click(screen.getByRole('button', { name: /Noa/ }));
    expect(screen.getByText(/Noa – ne kaltininkas/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Noa/ })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: /Tom/ }));
    expect(screen.getByText(/Byla išspręsta! Įkalčių: 2, klaidingų kaltinimų: 1/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Kita byla' }));
    expect(screen.getByText('Kas paslėpė mokytojos raktą?')).toBeInTheDocument();
  });

  it('family tree: finds the relative', async () => {
    go('#/seima/medis');
    render(<App random={inOrder} />);
    // First question: Rivka is Josef's wife.
    expect(screen.getByText('מִי הָאִישָּׁה שֶׁל יוֹסֵף?')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Maja' }));
    expect(screen.getByText(/kitas giminaitis/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Rivka' }));
    expect(screen.getByText(/Josefo žmona: Rivka/)).toBeInTheDocument();
  });

  it('market: a full basket makes the list longer, a wrong one does not', async () => {
    go('#/turgus/pirkiniai');
    render(<App random={inOrder} />);
    const shop = async (...items: string[]) => {
      await userEvent.click(screen.getByRole('button', { name: 'Einu į turgų!' }));
      for (const i of items) await userEvent.click(screen.getByRole('button', { name: i }));
      await userEvent.click(screen.getByRole('button', { name: 'Mokėti' }));
    };
    await shop('duona', 'sūris');
    expect(screen.getByText('Močiutė nepatenkinta…')).toBeInTheDocument();
    expect(screen.getByText(/Šito neprašė:.*sūris/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Bandyti kitą sąrašą' }));
    await shop('duona', 'pienas');
    expect(screen.getByText('Viskas nupirkta!')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Ilgesnis sąrašas' }));
    expect(screen.getByText('Sąraše: 3 · Rekordas: 2')).toBeInTheDocument();
  });

  it('every exercise of every theme renders', () => {
    render(<App random={inOrder} />);
    for (const t of THEMES) {
      for (const e of t.exercises) {
        go(`#/${t.id}/${e.id}`);
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(t.title);
      }
    }
  });
});
