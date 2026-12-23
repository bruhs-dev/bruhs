import { type Rank, rank } from "../game/rules.ts";
import { type List, weakness } from "./list.ts";
import { parse, question } from "./question.ts";

/** A day's questions: six for the most letters going east, and six for the fewest going west. */
export interface Day {
	east: string[];
	west: string[];
}

/** The best answers people know have to be worth typing. */
const WORTH = 75;
const KNOWN = 8;
/** Lists fewer people know by heart. A voyage has at most two of these. */
export const HARD: ReadonlySet<string> = new Set(["cars", "cheeses", "dances", "dinosaurs", "elements", "gods", "languages", "pasta", "spices"]);
export const MOST_HARD = 2;
/** A list can open a voyage the same way again after this many days. Every other question is asked once. */
export const AGAIN = 30;

/** Why a question doesn't make a good round, or null when it does. */
export function flaw(id: string, lists: Record<string, List>): string | null {
	const { list, twist } = parse(id);
	const weak = weakness(lists[list] as List, twist);
	if (weak) return weak;
	const asked = question(id, lists);
	const known = asked.known.slice(1).map((name) => rank(asked, name));
	const top = known.reduce((most, { points }: Rank) => Math.max(most, points), 0);
	if (known.length < KNOWN) return `${known.length} well known`;
	if (top < WORTH) return `the best answer people know is worth ${top}`;
	return null;
}
