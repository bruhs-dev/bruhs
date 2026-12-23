/** The date of day 1, on the player's own calendar. Set it to the launch date before the game goes live. */
export const FIRST_DAY = "2026-12-22";

const DAY_MS = 86_400_000;

/** The day's number: 1 on `FIRST_DAY`, going up at the player's own midnight. Clock changes don't move it. */
export function dayNumber(now: Date, first = FIRST_DAY): number {
	const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
	return Math.round((today - Date.parse(`${first}T00:00:00Z`)) / DAY_MS) + 1;
}

/** A day's date, at midnight UTC so that it reads the same everywhere. Format it with `timeZone: "UTC"`. */
export const dateOf = (day: number, first = FIRST_DAY): Date => new Date(Date.parse(`${first}T00:00:00Z`) + (day - 1) * DAY_MS);

export interface Month {
	/** "December 2026" */
	name: string;
	/** Empty places before the first date shown, in a week that starts on Sunday. */
	lead: number;
	/** The dates to show, each with its day number. Some fall outside the game, before day 1 or after today. */
	dates: { date: number; day: number }[];
}

/** Every month from today's back to the first day's, without the weeks that are wholly before or after the game. */
export function months(today: number, first = FIRST_DAY): Month[] {
	const list: Month[] = [];
	const [start, end] = [dateOf(1, first), dateOf(Math.max(1, today), first)];
	for (let at = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 1)); ; at = new Date(Date.UTC(at.getUTCFullYear(), at.getUTCMonth() - 1, 1))) {
		const number = Math.round((at.getTime() - start.getTime()) / DAY_MS) + 1;
		const length = new Date(Date.UTC(at.getUTCFullYear(), at.getUTCMonth() + 1, 0)).getUTCDate();
		const lead = at.getUTCDay();
		const dates = Array.from({ length }, (_, n) => ({ date: n + 1, day: number + n })).filter(({ date, day }) => {
			const sunday = day - ((date - 1 + lead) % 7);
			return sunday + 6 >= 1 && sunday <= Math.max(1, today);
		});
		list.push({ name: at.toLocaleDateString("en", { month: "long", year: "numeric", timeZone: "UTC" }), lead: dates[0]?.date === 1 ? lead : 0, dates });
		if (at.getTime() <= start.getTime()) return list;
	}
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
