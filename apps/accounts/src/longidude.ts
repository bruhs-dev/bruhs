/**
 * What the game and this backend have to agree on about Longidude: how two copies of a player's voyages are joined, and
 * what a day can hold. It imports nothing, so both can use it.
 */

export type Way = 'east' | 'west';
export interface Round {
  name: string | null;
  points: number;
}
/** One day's voyages. `late` is any that was played as a past day. It is the shape of the game's own save. */
export interface Voyages {
  east: Round[];
  west: Round[];
  late?: Way[];
}
/** Voyages by the day's number. */
export type Days = Record<string, Voyages>;

const WAYS: readonly Way[] = ['east', 'west'];

/** The date of day 1. The game's tests hold it to the game's own. */
export const FIRST_DAY = '2026-12-22';
/** The most characters in an answer's name. */
export const LONGEST = 100;
/** The most points an answer gets. */
export const BEST = 100;
/** How many questions a voyage has. The game's tests hold it to the game's own. */
export const QUESTIONS = 7;
/**
 * Goes up when days that are out are made again. Voyages from an earlier edition answered other questions, so the
 * browser's save and the account both leave them behind. 3 made every day again on 2026-12-24.
 */
export const EDITION = 3;

const none: Voyages = { east: [], west: [] };
const isLate = ({ late }: Voyages, way: Way): boolean => late?.includes(way) ?? false;

/** Whether the browser's copy of a voyage is the one to keep. With nothing to tell them apart it's the account's. */
function wins(browser: Voyages, account: Voyages, way: Way): boolean {
  const further = browser[way].length - account[way].length;
  // As long as each other, the one played on its day keeps the streak.
  return further > 0 || (further === 0 && isLate(account, way) && !isLate(browser, way));
}

function joinDay(account: Voyages, browser: Voyages): Voyages {
  const kept = { east: account, west: account };
  for (const way of WAYS) if (wins(browser, account, way)) kept[way] = browser;
  const joined: Voyages = { east: kept.east.east, west: kept.west.west };
  const late = WAYS.filter((way) => joined[way].length > 0 && isLate(kept[way], way));
  return late.length > 0 ? { ...joined, late } : joined;
}

/** Both copies as one. Joining the result with either of them again changes nothing. */
export function join(account: Days, browser: Days): Days {
  const joined: Days = {};
  for (const day of new Set([...Object.keys(account), ...Object.keys(browser)])) {
    joined[day] = joinDay(account[day] ?? none, browser[day] ?? none);
  }
  return joined;
}

/** The browser's days that would change the account. */
export function unsaved(account: Days, browser: Days): Days {
  return Object.fromEntries(
    Object.entries(browser).filter(([day, voyages]) =>
      WAYS.some((way) => wins(voyages, account[day] ?? none, way)),
    ),
  );
}
