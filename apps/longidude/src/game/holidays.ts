/** The days of the year the game dresses up for, on the player's own calendar. Everything that goes by a holiday goes by this. */
export type Holiday = "christmas" | "newyear" | "lunar" | "valentine" | "halloween";
/** Only Pandan Bay has seasons. They're the north's. */
export type Season = "spring" | "summer" | "autumn" | "winter";
export type Occasion = Holiday | Season;

type Days<Of> = readonly (readonly [Of, first: readonly [month: number, day: number], last: readonly [month: number, day: number]])[];
const HOLIDAYS: Days<Holiday> = [
	["newyear", [1, 1], [1, 1]],
	["valentine", [2, 14], [2, 14]],
	["halloween", [10, 29], [10, 31]],
	["christmas", [12, 20], [12, 26]],
	["newyear", [12, 31], [12, 31]],
];
/** January to December, including the winter that spans New Year. */
const SEASONS: readonly Season[] = [
	"winter", "winter", "spring", "spring", "spring", "summer",
	"summer", "summer", "autumn", "autumn", "autumn", "winter",
];
/** How many days after January 20 each lunar year begins, from 2027 to 2100. It goes by the moon over China, and a browser's own Chinese calendar is a day out in some years, so these are the Hong Kong Observatory's. */
const LUNAR = [
	17, 6, 24, 14, 3, 22, 11, 30, 19, 8, 26, 15, 4, 23, 12, 2, 21, 10, 28, 17, 6, 25, 13, 3, 22,
	12, 30, 19, 8, 26, 15, 4, 23, 13, 1, 20, 9, 28, 16, 6, 25, 14, 3, 22, 11, 30, 18, 7, 26, 16,
	4, 23, 13, 2, 20, 9, 28, 17, 6, 25, 14, 4, 21, 10, 29, 18, 7, 26, 16, 5, 23, 12, 1, 20,
];

function during<Of>(days: Days<Of>, date: Date): Of | null {
	const now = (date.getMonth() + 1) * 100 + date.getDate();
	return days.find(([, [m, d], [n, e]]) => now >= m * 100 + d && now <= n * 100 + e)?.[0] ?? null;
}
/** Lunar New Year is kept from its eve to its third day. */
function lunar(date: Date): boolean {
	const year = date.getFullYear();
	const first = LUNAR[year - 2027];
	if (!first) return false;
	const days = (Date.UTC(year, date.getMonth(), date.getDate()) - Date.UTC(year, 0, 20 + first)) / 864e5;
	return days >= -1 && days <= 2;
}
export const holidayOn = (date: Date): Holiday | null => (lunar(date) ? "lunar" : during(HOLIDAYS, date));
/** What the scene is dressed for: the day's holiday, or the season if there isn't one. */
export const occasionOn = (date: Date): Occasion => holidayOn(date) ?? SEASONS[date.getMonth()]!;
