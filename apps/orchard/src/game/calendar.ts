/** The date of day 1, on the player's own calendar. Must not change after launch. */
export const FIRST_DAY = "2026-12-28";

const DAY_MS = 86_400_000;

/** The day's number: 1 on `FIRST_DAY`, going up at the player's own midnight. Clock changes don't move it. */
export function dayNumber(now: Date, first = FIRST_DAY): number {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((today - Date.parse(`${first}T00:00:00Z`)) / DAY_MS) + 1;
}

/** A day's date at midnight UTC so it reads the same everywhere. Format with `timeZone: "UTC"`. */
export const dateOf = (day: number, first = FIRST_DAY): Date =>
  new Date(Date.parse(`${first}T00:00:00Z`) + (day - 1) * DAY_MS);

/** True on Saturday (6) or Sunday (0) in UTC for that puzzle day. */
export function isWeekend(day: number, first = FIRST_DAY): boolean {
  const dow = dateOf(day, first).getUTCDay();
  return dow === 0 || dow === 6;
}

/** Weekdays are 7×7 (the 7 fruit colors); weekends are 8×8 (adding Longan). */
export function boardSizeForDay(day: number, first = FIRST_DAY): 7 | 8 {
  return isWeekend(day, first) ? 8 : 7;
}

/** Short human date for a day number, e.g. "December 28". */
export function shortDate(day: number, first = FIRST_DAY): string {
  return dateOf(day, first).toLocaleDateString("en", { month: "long", day: "numeric", timeZone: "UTC" });
}

export interface Month {
  /** "December 2026" */
  name: string;
  days: number[];
}

/** Every day from `last` back to day 1, grouped by month, newest first. */
export function months(last: number, first = FIRST_DAY): Month[] {
  const list: Month[] = [];
  for (let day = last; day >= 1; day--) {
    const name = dateOf(day, first).toLocaleDateString("en", { month: "long", year: "numeric", timeZone: "UTC" });
    if (list.at(-1)?.name !== name) list.push({ name, days: [] });
    list.at(-1)?.days.push(day);
  }
  return list;
}

/** Milliseconds until the player's next local midnight. */
export function untilTomorrow(now: Date): number {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime();
}

/** "2:05", or "1:02:05" from an hour up. */
export function clock(ms: number): string {
  const all = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(all / 3600);
  const minutes = Math.floor(all / 60) % 60;
  const seconds = all % 60;
  const two = (n: number) => String(n).padStart(2, "0");
  return hours > 0 ? `${hours}:${two(minutes)}:${two(seconds)}` : `${minutes}:${two(seconds)}`;
}
