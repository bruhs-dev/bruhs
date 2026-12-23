import type { Way } from "./lands.ts";
import type { Answer } from "./match.ts";

/** One question as the page gets it. */
export interface Question {
	/** Where it came from, such as "long animals fly". */
	id: string;
	long: boolean;
	/** "Name an animal that can fly". It never says longest or shortest, which a snake would be a fair answer to. */
	title: string;
	/** "animal" */
	one: string;
	answers: Answer[];
	/** Names that are abbreviations. They don't count going west. */
	short: string[];
	/** Real ones that miss the twist, and what to say about them: "That one can't fly.", or after the name, "doesn't start with B". */
	misses: Answer[];
	miss: string | null;
	lacks: string | null;
	/** Which of the misses fit the fact and miss only the spelling, when a question asks for both. */
	near: string[];
	wrong: { say: string[]; why: string }[];
	filler: string[];
	/** Names that aren't on the list and must never be read as a slip for one that is. */
	apart: string[];
	/** How many things on the list have a best name this long: `counts[4]` is how many have four letters. */
	counts: number[];
	/** Names worth showing afterwards: the best of all, then the best name of each thing people know. */
	known: string[];
}

/** A day's questions, both ways. */
export type Questions = Record<Way, Question[]>;
