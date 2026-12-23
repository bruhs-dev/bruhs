import { type Days, join } from "bruhs-accounts/longidude";
import { BEST, WAYS, type Way, questionsOn } from "./lands.ts";
import { type Play, type Round, farOf, isFinished } from "./rules.ts";

/** `late` is any voyage that was played as a past day. It moves the map but not the streak. */
export type Voyages = Record<Way, Round[]> & { late?: Way[] };
/** Everything kept in the browser. `v` goes up when the shape changes, so an old save can be carried over. */
export interface Save {
	v: 2;
	/** Both voyages of every day played, by the day's number, as far as each has got. */
	days: Record<string, Voyages>;
	/** Whether the player turned the sound off. Older saves have a `sound` that was false unless it was turned on, so it says nothing about what they'd choose. */
	muted: boolean;
}

/** Every bruhs game shares bruhs.io's storage, so the key says whose it is. */
export const KEY = "bruhs:longidude";

export const emptySave = (): Save => ({ v: 2, days: {}, muted: false });

/** A voyage as it stands: finished, part way or not begun. */
export const playOf = (save: Save, day: number, way: Way): Play => ({ day, way, rounds: save.days[day]?.[way] ?? [] });

/** Saves a voyage, `late` if it's from a past day. It never takes rounds away, so an old tab can't undo one. */
export function keep(save: Save, { day, way, rounds }: Play, late = false): Save {
	const before = save.days[day] ?? { east: [], west: [] };
	if (rounds.length <= before[way].length) return save;
	const after: Voyages = { ...before, [way]: rounds };
	if (late) after.late = WAYS.filter((each) => each === way || before.late?.includes(each));
	return { ...save, days: { ...save.days, [day]: after } };
}

/** Whether there are more rounds of a voyage than there were. */
export const movedOn = (before: Save, after: Save, day: number, way: Way): boolean => playOf(after, day, way).rounds.length > playOf(before, day, way).rounds.length;

/** The save with an account's voyages joined to it, or the very same save if they add nothing. */
export function takeIn(save: Save, days: Days): Save {
	const joined = join(days, save.days);
	return JSON.stringify(joined) === JSON.stringify(save.days) ? save : { ...save, days: joined };
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const isPoints = (value: unknown): value is number => typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= BEST;

/** A voyage's rounds, or none if any of them is damaged. */
function readRounds(value: unknown, day: number): Round[] {
	if (!Array.isArray(value) || value.length > questionsOn(day)) return [];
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
			const voyages: Voyages = { east: readRounds(kept["east"], Number(day)), west: readRounds(kept["west"], Number(day)) };
			const { late } = kept;
			if (Array.isArray(late) && late.length > 0) voyages.late = WAYS.filter((way) => late.includes(way));
			if (voyages.east.length + voyages.west.length > 0) days[day] = voyages;
		}
	}
	return { v: 2, days, muted: value["muted"] === true };
}

/** A day counts for the streak once either voyage is finished, if it was played on the day. */
export const counts = (days: Save["days"], day: number): boolean => {
	const voyages = days[day];
	return voyages !== undefined && WAYS.some((way) => isFinished(voyages[way], day) && !voyages.late?.includes(way));
};

/** Days in a row up to today. Today not being finished yet doesn't break it. */
export function streak(days: Save["days"], today: number): number {
	let day = counts(days, today) ? today : today - 1;
	let count = 0;
	while (counts(days, day)) {
		count += 1;
		day -= 1;
	}
	return count;
}
export const bestStreak = (days: Save["days"]): number => Math.max(0, ...Object.keys(days).map(Number).map((day) => (counts(days, day) ? streak(days, day) : 0)));

/** The farthest any voyage has got one way, in degrees, leaving out the day `except`. */
export const farthest = (days: Save["days"], way: Way, except?: number): number =>
	Math.max(0, ...Object.entries(days).map(([day, voyages]) => (Number(day) === except ? 0 : farOf(voyages[way], Number(day)))));

/** Every degree ever sailed, both ways. */
export const sailed = (days: Save["days"]): number => Object.entries(days).reduce((sum, [day, { east, west }]) => sum + farOf(east, Number(day)) + farOf(west, Number(day)), 0);
