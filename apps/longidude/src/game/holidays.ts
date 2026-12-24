/** The days of the year the game dresses up for, on the player's own calendar. Everything that goes by a holiday goes by this. */
export type Holiday = "christmas" | "newyear" | "lunar" | "valentine" | "halloween";
/** Only Pandan Bay has seasons. They're the north's. */
export type Season = "spring" | "autumn";
export type Occasion = Holiday | Season;

type Days<Of> = readonly (readonly [Of, first: readonly [month: number, day: number], last: readonly [month: number, day: number]])[];
const HOLIDAYS: Days<Holiday> = [
	["newyear", [1, 1], [1, 1]],
	["valentine", [2, 14], [2, 14]],
	["halloween", [10, 29], [10, 31]],
	["christmas", [12, 20], [12, 26]],
	["newyear", [12, 31], [12, 31]],
];
const SEASONS: Days<Season> = [
	["spring", [3, 1], [5, 31]],
	["autumn", [9, 1], [11, 30]],
];
/** The first day of each lunar year, which goes by the moon. A browser's own Chinese calendar is a day out in some years, so these are the published ones. Add more before they run out. */
const LUNAR: Record<number, readonly [month: number, day: number]> = { 2027: [2, 6], 2028: [1, 26], 2029: [2, 13], 2030: [2, 3], 2031: [1, 23], 2032: [2, 11] };

function during<Of>(days: Days<Of>, date: Date): Of | null {
	const now = (date.getMonth() + 1) * 100 + date.getDate();
	return days.find(([, [m, d], [n, e]]) => now >= m * 100 + d && now <= n * 100 + e)?.[0] ?? null;
}
/** Lunar New Year is kept from its eve to its third day. */
function lunar(date: Date): boolean {
	const first = LUNAR[date.getFullYear()];
	if (!first) return false;
	const days = (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(date.getFullYear(), first[0] - 1, first[1])) / 864e5;
	return days >= -1 && days <= 2;
}
export const holidayOn = (date: Date): Holiday | null => (lunar(date) ? "lunar" : during(HOLIDAYS, date));
/** What the scene is dressed for: the day's holiday, or the season if there isn't one. */
export const occasionOn = (date: Date): Occasion | null => holidayOn(date) ?? during(SEASONS, date);
