/** The date of day 1, on the player's own calendar. The game went live on it, so it must not change. */
export const FIRST_DAY = "2026-12-22";

const DAY_MS = 86_400_000;

/** The day's number: 1 on `FIRST_DAY`, going up at the player's own midnight. Clock changes don't move it. */
export function dayNumber(now: Date, first = FIRST_DAY): number {
	const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
	return Math.round((today - Date.parse(`${first}T00:00:00Z`)) / DAY_MS) + 1;
}

/** A day's date, at midnight UTC so that it reads the same everywhere. Format it with `timeZone: "UTC"`. */
export const dateOf = (day: number, first = FIRST_DAY): Date => new Date(Date.parse(`${first}T00:00:00Z`) + (day - 1) * DAY_MS);

/** The same day on the player's own calendar, at noon. */
export function dateHere(day: number, first = FIRST_DAY): Date {
	const date = dateOf(day, first);
	return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), 12);
}

export interface Month {
	/** "December 2026" */
	name: string;
	days: number[];
}

/** Every day from `last` back to the first, by month, newest first. */
export function months(last: number, first = FIRST_DAY): Month[] {
	const list: Month[] = [];
	for (let day = last; day >= 1; day--) {
		const name = dateOf(day, first).toLocaleDateString("en", { month: "long", year: "numeric", timeZone: "UTC" });
		if (list.at(-1)?.name !== name) list.push({ name, days: [] });
		list.at(-1)?.days.push(day);
	}
	return list;
}

/** Milliseconds until the player's next midnight. */
export function untilTomorrow(now: Date): number {
	return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime();
}

/** "2:05", or "1:02:05" from an hour up. */
export function clock(ms: number): string {
	const all = Math.max(0, Math.floor(ms / 1000));
	const [hours, minutes, seconds] = [Math.floor(all / 3600), Math.floor(all / 60) % 60, all % 60];
	const two = (n: number) => String(n).padStart(2, "0");
	return hours > 0 ? `${hours}:${two(minutes)}:${two(seconds)}` : `${minutes}:${two(seconds)}`;
}
