import { type Rank, rank } from "../game/rules.ts";
import { type List, weakness } from "./list.ts";
import { parse, question } from "./question.ts";
import { spelling } from "./spelling.ts";

/** A day's questions: six for the most letters going east, and six for the fewest going west. */
export interface Day {
	east: string[];
	west: string[];
}

/** The best answers people know have to be worth typing. */
const WORTH = 75;
const KNOWN = 8;
/** Hunting for a rare letter is the fun of these, so fewer answers will do. */
const RARE = /^has-[JQXZ]$/;
const KNOWN_RARE = 6;
/** Lists fewer people know by heart. A voyage has at most two of these. */
export const HARD: ReadonlySet<string> = new Set(["cars", "cheeses", "dances", "dinosaurs", "elements", "gods", "languages", "pasta", "spices"]);
export const MOST_HARD = 2;
/** What a voyage asks: one whole list first, then these in any order. */
export type Kind = "open" | "letter" | "spelling" | "fact";
export const MAKEUP: readonly Kind[] = ["open", "letter", "spelling", "fact", "fact", "fact"];
export function kindOf(twist?: string): Kind {
	if (!twist) return "open";
	const spelled = spelling(twist);
	return !spelled ? "fact" : spelled.kind === "start" ? "letter" : "spelling";
}

/** A list can open a voyage the same way again after this many days. Every other question is asked once. */
export const AGAIN = 30;

/** Why a question doesn't make a good round, or null when it does. */
export function flaw(id: string, lists: Record<string, List>): string | null {
	const { list, twist } = parse(id);
	if (HARD.has(list) && kindOf(twist) === "spelling") return "a list this hard is enough on its own";
	const weak = weakness(lists[list] as List, twist);
	if (weak) return weak;
	const asked = question(id, lists);
	const known = asked.known.slice(1).map((name) => rank(asked, name));
	const top = known.reduce((most, { points }: Rank) => Math.max(most, points), 0);
	if (known.length < (RARE.test(twist ?? "") ? KNOWN_RARE : KNOWN)) return `${known.length} well known`;
	if (top < WORTH) return `the best answer people know is worth ${top}`;
	return null;
}
