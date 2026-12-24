import { dateHere } from "../game/calendar.ts";
import { holidayOn } from "../game/holidays.ts";
import { type Rank, rank } from "../game/rules.ts";
import { type List, split, weakness } from "./list.ts";
import { parse, question } from "./question.ts";

/** A day's questions: some for the most letters going east, and as many for the fewest going west. */
export interface Day {
	east: string[];
	west: string[];
}

/** How many answers people know a question needs, besides the best one. Fewer than this and most of the clock goes on thinking of any at all. */
const KNOWN = 20;
/** The best of those has to be worth typing. */
const WORTH = 75;
/** A longer question takes too much of the clock to read, and too many lines on a small phone. */
const LONGEST = 56;

/** Lists fewer people know by heart. They never open a voyage, and a voyage has at most one. */
export const HARD: ReadonlySet<string> = new Set(["cars", "cheeses", "dances", "dinosaurs", "elements", "gods", "languages", "pasta", "spices"]);
export const MOST_HARD = 1;

/** Lists that share answers, or feel alike. A voyage never has two from one row. */
export const KIN: readonly (readonly string[])[] = [
	["animals", "birds", "fish", "dogs", "insects", "dinosaurs"],
	["trees", "flowers", "fruits", "vegetables", "spices"],
	["capitals", "cities", "uscities", "countries", "states", "islands", "rivers"],
	["breads", "desserts", "sauces", "cheeses", "pasta", "soups", "restaurants", "breakfast", "candy", "icecream"],
	["games", "sports", "toys", "hobbies"],
	["tools", "kitchen", "furniture", "bathroom"],
	["instruments", "music", "dances"],
	["cars", "vehicles"],
	["clothes", "packing", "beach"],
	["bathroom", "packing"],
	["classroom", "subjects"],
	["shops", "buildings", "restaurants"],
];
export const areKin = (a: string, b: string) => a === b || KIN.some((row) => row.includes(a) && row.includes(b));

/**
 * What a voyage asks: one whole list first, then the rest in any order. Counting letters is already a puzzle about
 * spelling, so only one question adds another. "spelling" and "both", a fact and a spelling at once, were asked until
 * 2026-12-24 and proved too much for 30 seconds.
 */
export type Kind = "open" | "letter" | "spelling" | "fact" | "both";
export const MAKEUP: readonly Kind[] = ["open", "open", "fact", "fact", "fact", "fact", "letter"];
export function kindOf(twist?: string): Kind {
	const { fact, spelled } = split(twist);
	if (fact) return spelled ? "both" : "fact";
	return !spelled ? "open" : spelled.kind === "start" ? "letter" : "spelling";
}

/** How many days until a question can come back. There are few whole lists, one for each list and way. */
export const AGAIN: Record<Kind, number> = { open: 21, letter: 90, spelling: 120, fact: 48, both: 120 };
/** A twist asked one way isn't asked the other way until this many days later. */
export const REST = 10;
/** The least of a rest that's kept when the days go round again, from the last ones to the first. There aren't questions enough for all of it both ways. */
export const overTurn = (rest: number): number => Math.max(2, Math.ceil(rest / 3));

/** Whether what's in the scene on a day would answer a list. The lands are decorated on a holiday, so nothing asks for one then. */
export const givenAway = (list: string, day: number): boolean => list === "holidays" && holidayOn(dateHere(day)) !== null;

/** The numbers of the days that ask a list a holiday would give away. `fileOf` keeps them off holidays once the days go round again. */
export const festive = (days: readonly Day[]): number[] => days.flatMap(({ east, west }, at) => ([...east, ...west].some((id) => parse(id).list === "holidays") ? [at + 1] : []));

/** Why a question doesn't make a good round, or null when it does. */
export function flaw(id: string, lists: Record<string, List>): string | null {
	const { list, twist } = parse(id);
	const source = lists[list] as List;
	const kind = kindOf(twist);
	const { fact, spelled } = split(twist);
	if (HARD.has(list) && kind !== "fact" && kind !== "letter") return "a list this hard is enough on its own";
	if (kind === "both") {
		if (source.facts[fact as string]?.named) return "two twists about the name";
		if (!["start", "end", "has"].includes(spelled?.kind as string)) return "too much to hold in your head";
	}
	const weak = weakness(source, twist);
	if (weak) return weak;
	const asked = question(id, lists);
	if (asked.title.length > LONGEST) return `${asked.title.length} characters to read`;
	const known = asked.known.slice(1).map((name) => rank(asked, name));
	const top = known.reduce((most, { points }: Rank) => Math.max(most, points), 0);
	if (known.length < KNOWN) return `${known.length} well known`;
	if (top < WORTH) return `the best answer people know is worth ${top}`;
	return null;
}
