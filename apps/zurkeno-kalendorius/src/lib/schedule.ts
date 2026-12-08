export type Icon = 'water' | 'food' | 'broom' | 'heart' | 'pencil' | 'hamster' | 'sleeping';

export interface Task {
  icon: Icon;
  title: string;
  text: string;
  /** n: days since the 1st of the month, weekday: 0 = Monday. */
  due: (n: number, weekday: number) => boolean;
}

// Water+food and play alternate: water+food on the 1st, play the day after, and so on.
const waterDay = (n: number) => n % 2 === 0;
const playDay = (n: number) => n % 2 === 1;

export const TASKS: Task[] = [
  { icon: 'water', title: 'Šviežias vanduo', text: 'Išpilk seną vandenį, išskalauk gertuvę ir įpilk šviežio.', due: waterDay },
  { icon: 'food', title: 'Maistas', text: 'Patikrink dubenėlį – ar yra maisto? Jei mažai, įberk.', due: waterDay },
  {
    icon: 'broom',
    title: 'Narvo ir tualeto valymas',
    text: 'Šeštadienį su suaugusiuoju: tualeto kampelis, kraikas, dubenėliai.',
    due: (_n, weekday) => weekday === 5,
  },
  { icon: 'heart', title: 'Paglostyk ir pažaisk', text: 'Vakare pakalbink, paglostyk ir leisk pabėgioti.', due: playDay },
];

export interface Day {
  day: number;
  /** 0 = Monday. */
  weekday: number;
  /** One flag per task: does this day get a checkbox? */
  due: boolean[];
}

export function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

/** month is 1-12. */
export function buildDays(year: number, month: number): Day[] {
  return Array.from({ length: daysInMonth(year, month) }, (_, i) => {
    const day = i + 1;
    const weekday = (new Date(year, month - 1, day).getDay() + 6) % 7;
    return { day, weekday, due: TASKS.map((t) => t.due(day - 1, weekday)) };
  });
}
