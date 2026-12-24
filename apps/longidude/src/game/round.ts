import { dateHere } from "./calendar.ts";
import { holidayOn } from "./holidays.ts";

/** How far round to look for another day's questions. Far enough that neither the ones before nor the ones after are near. */
const STEP = 97;

/**
 * Which day's questions a day asks. There are `total` days of them, and after the last they go round again from the first,
 * so the game never runs out. `festive` are the ones that ask what a holiday's decorations would answer. When one of those
 * comes round on a holiday, others take its place.
 */
export function fileOf(day: number, total: number, festive: readonly number[]): number {
	if (day <= total) return day;
	const from = (day - 1) % total;
	const holiday = holidayOn(dateHere(day)) !== null;
	for (let tries = 0; tries < total; tries++) {
		const file = ((from + tries * STEP) % total) + 1;
		if (!holiday || !festive.includes(file)) return file;
	}
	return from + 1;
}
