import { WAYS, type Way } from "./lands.ts";
import { BEST, type Play, QUESTIONS, type Round, isFinished, pointsOf } from "./rules.ts";

export type Voyages = Record<Way, Round[]>;
/** Everything kept in the browser. `v` goes up when the shape changes, so an old save can be carried over. */
export interface Save {
	v: 2;
	/** Both voyages of every day played, by the day's number, as far as each has got. */
	days: Record<string, Voyages>;
	sound: boolean;
}

/** Every bruhs game shares bruhs.io's storage, so the key says whose it is. */
export const KEY = "bruhs:longidude";

export const emptySave = (): Save => ({ v: 2, days: {}, sound: false });

/** A voyage as it stands: finished, part way or not begun. */
export const playOf = (save: Save, day: number, way: Way): Play => ({ day, way, rounds: save.days[day]?.[way] ?? [] });

/** Saves a voyage. It never takes rounds away, so an old tab can't undo one. */
export function keep(save: Save, { day, way, rounds }: Play): Save {
	const before = save.days[day] ?? { east: [], west: [] };
	return rounds.length <= before[way].length ? save : { ...save, days: { ...save.days, [day]: { ...before, [way]: rounds } } };
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const isPoints = (value: unknown): value is number => typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= BEST;

/** A voyage's rounds, or none if any of them is damaged. */
function readRounds(value: unknown): Round[] {
	if (!Array.isArray(value) || value.length > QUESTIONS) return [];
	const rounds: Round[] = [];
	for (const round of value) {
		if (!isObject(round) || !isPoints(round["points"])) return [];
		const { name } = round;
		if (name !== null && typeof name !== "string") return [];
		rounds.push({ name: name as string | null, points: round["points"] });
	}
	return rounds;
}

/** Reads a save, dropping any voyage that is damaged. It never throws. */
export function readSave(text: string | null): Save {
	if (!text) return emptySave();
	let value: unknown;
	try {
		value = JSON.parse(text);
	} catch {
		return emptySave();
	}
	if (!isObject(value) || value["v"] !== 2) return emptySave();
	const days: Save["days"] = {};
	if (isObject(value["days"])) {
		for (const [day, kept] of Object.entries(value["days"])) {
			if (!/^\d+$/.test(day) || !isObject(kept)) continue;
			const voyages: Voyages = { east: readRounds(kept["east"]), west: readRounds(kept["west"]) };
			if (voyages.east.length + voyages.west.length > 0) days[day] = voyages;
		}
	}
	return { v: 2, days, sound: value["sound"] === true };
}

/** A day counts for the streak once either voyage is finished. */
const counts = (voyages: Voyages | undefined): boolean => voyages !== undefined && WAYS.some((way) => isFinished(voyages[way]));

/** Days in a row up to today. Today not being finished yet doesn't break it. */
export function streak(days: Save["days"], today: number): number {
	let day = counts(days[today]) ? today : today - 1;
	let count = 0;
	while (counts(days[day])) {
		count += 1;
		day -= 1;
	}
	return count;
}
export const bestStreak = (days: Save["days"]): number => Math.max(0, ...Object.keys(days).map((day) => (counts(days[day]) ? streak(days, Number(day)) : 0)));

/** The farthest any voyage has got one way, leaving out the day `except`. */
export const farthest = (days: Save["days"], way: Way, except?: number): number =>
	Math.max(0, ...Object.entries(days).map(([day, voyages]) => (Number(day) === except ? 0 : pointsOf(voyages[way]))));

/** Every point ever sailed, both ways. */
export const sailed = (days: Save["days"]): number => Object.values(days).reduce((sum, { east, west }) => sum + pointsOf(east) + pointsOf(west), 0);
