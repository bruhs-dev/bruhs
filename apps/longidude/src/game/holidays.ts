/** The days of the year the game dresses up for, on the player's own calendar. Everything that goes by a holiday goes by this. */
export type Holiday = "christmas" | "newyear" | "halloween";

/** A holiday's first and last day, as [month, day]. */
const DAYS: readonly (readonly [Holiday, readonly [number, number], readonly [number, number]])[] = [
	["newyear", [1, 1], [1, 1]],
	["halloween", [10, 29], [10, 31]],
	["christmas", [12, 20], [12, 26]],
	["newyear", [12, 31], [12, 31]],
];

export function holidayOn(date: Date): Holiday | null {
	const now = (date.getMonth() + 1) * 100 + date.getDate();
	return DAYS.find(([, [m, d], [n, e]]) => now >= m * 100 + d && now <= n * 100 + e)?.[0] ?? null;
}
