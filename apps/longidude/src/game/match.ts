import { INSIDE } from "./letters.ts";
import { type Off, type Spelled, off } from "./slip.ts";

/** One right answer. `also` holds every other name a fair player might type for it. */
export interface Answer {
	name: string;
	also?: string[];
}

/** What a typed answer is checked against. */
export interface Checked {
	answers: Answer[];
	/** Names that fit more than one answer, and what to ask back. */
	unclear?: { say: string[]; ask: string }[];
	/** Likely wrong answers. They are refused outright, with the reason. */
	wrong?: { say: string[]; why: string }[];
	/** Real things of the same kind that aren't answers. They are never read as a typo. */
	others?: string[];
	/** Words a player may add or leave off, such as "cheese" in "cheddar cheese". */
	filler?: string[];
	/** Names most people would know. Between two answers as near to what was typed, theirs is the one that was meant. */
	known?: string[];
}

export type Verdict =
	/** `name` is whichever of the answer's names was typed, or nearly typed. */
	| { kind: "right"; answer: Answer; name: string; typo: boolean }
	/** The start of a longer name. */
	| { kind: "part" }
	| { kind: "unclear"; ask: string }
	| { kind: "close" }
	/** `real` when it is a real thing of the same kind that isn't an answer, spelled right. */
	| { kind: "wrong"; why: string | null; real?: boolean }
	| { kind: "empty" };

const folded = new Map<string, string>();

/** Folds case, accents, punctuation and spacing, so "Côte d'Ivoire" is "cote divoire". A list is folded once and remembered. */
export function fold(text: string): string {
	const before = folded.get(text);
	if (before !== undefined) return before;
	const after = text
		.normalize("NFKD")
		.replace(/\p{M}/gu, "")
		.toLowerCase()
		.replace(/ß/g, "ss")
		.replace(/ø/g, "o")
		.replace(/æ/g, "ae")
		.replace(/&/g, " and ")
		.replace(INSIDE, "")
		.replace(/[^\p{L}\p{N}]+/gu, " ")
		.trim();
	folded.set(text, after);
	return after;
}

function words(folded: string, filler: Set<string>): string[] {
	const all = folded.split(" ").filter(Boolean);
	const kept = all.filter((word) => !filler.has(word) && !/^(19|20)\d\d$/.test(word));
	return kept.length > 0 ? kept : all;
}

/** How much nearer an answer has to be than the next one, or it could be either. */
const CLEAR = 0.3;
/** What being well known is worth. It has to be at least `CLEAR`, to settle a tie. */
const KNOWN = 0.31;

const ALWAYS_FILLER = ["the", "a", "an", "and", "of", "um", "obviously", "maybe", "probably"];

interface Name extends Spelled {
	answer: Answer;
	name: string;
	known: boolean;
}
interface Prepared {
	split: (text: string) => string[];
	names: Name[];
	/** By every way of typing it in full: as written, then without filler. */
	exact: Map<string, Name>;
	/** Right names of other kinds and known wrong answers: never read as a typo of an answer. */
	decoys: Spelled[];
	others: Set<string>;
}
/** A name folded and run together, with every word kept. */
export const whole = (text: string) => fold(text).replace(/ /g, "");
const ready = new WeakMap<Checked, Prepared>();

/** Works a question's names out once. There can be a couple of thousand. */
function prepare(question: Checked): Prepared {
	const before = ready.get(question);
	if (before) return before;
	const filler = new Set([...ALWAYS_FILLER, ...(question.filler ?? [])]);
	const split = (text: string) => words(fold(text), filler);
	const spelled = (text: string): Spelled => ({ words: split(text), key: split(text).join("") });
	const known = new Set(question.known);
	const names = question.answers.flatMap((answer) => {
		const all = [answer.name, ...(answer.also ?? [])];
		const isKnown = all.some((name) => known.has(name));
		return all.map((name): Name => ({ answer, name, known: isKnown, ...spelled(name) }));
	});
	const exact = new Map(names.map((name) => [whole(name.name), name]));
	for (const name of names) if (!exact.has(name.key)) exact.set(name.key, name);
	const apart = (texts: string[]) => texts.map(spelled).filter(({ key }) => !exact.has(key));
	const real = apart(question.others ?? []);
	const others = new Set(real.map(({ key }) => key));
	const decoys = [...real, ...apart([...(question.wrong ?? []), ...(question.unclear ?? [])].flatMap(({ say }) => say))];
	const made = { split, names, exact, decoys, others };
	ready.set(question, made);
	return made;
}

/** The answer whose name was typed in full, give or take case, accents, spacing and filler. */
export function exactly(question: Checked, typed: string): string | null {
	const { split, exact } = prepare(question);
	return (exact.get(whole(typed)) ?? exact.get(split(typed).join("")))?.name ?? null;
}

export function check(question: Checked, typed: string): Verdict {
	const { split, names, exact, decoys, others } = prepare(question);
	const spoken = split(typed);
	const said = spoken.join("");
	if (said === "") return { kind: "empty" };

	const full = exact.get(whole(typed)) ?? exact.get(said);
	if (full) return { kind: "right", answer: full.answer, name: full.name, typo: false };

	const isSaid = (say: string) => split(say).join("") === said;
	const unclear = question.unclear?.find((entry) => entry.say.some(isSaid));
	if (unclear) return { kind: "unclear", ask: unclear.ask };
	const wrong = question.wrong?.find((entry) => entry.say.some(isSaid));
	if (wrong) return { kind: "wrong", why: wrong.why };
	if (others.has(said)) return { kind: "wrong", why: null, real: true };

	// The start of a long name. It isn't worth the whole of it.
	const start = `${spoken.join(" ")} `;
	if (spoken.length >= 2 && names.some((name) => name.words.length > spoken.length && `${name.words.join(" ")} `.startsWith(start))) return { kind: "part" };

	const typing = { key: said, words: spoken };
	const near = names.flatMap((name): (Name & Off)[] => {
		const far = off(typing, name);
		return far ? [{ ...name, ...far }] : [];
	});
	if (near.length === 0) return { kind: "wrong", why: null };
	// Only a word that means nothing else here can be a slip.
	const decoy = Math.min(...decoys.map((other) => off(typing, other)?.cost ?? Infinity));
	const worth = ({ cost, known }: Name & Off) => cost - (known ? KNOWN : 0);
	const [best, ...rest] = near.filter(({ past }) => past <= 0).sort((a, b) => worth(a) - worth(b));
	if (best) {
		if (decoy <= best.cost) return { kind: "wrong", why: null };
		const rival = rest.find(({ answer }) => answer !== best.answer);
		return !rival || worth(rival) - worth(best) >= CLEAR ? { kind: "right", answer: best.answer, name: best.name, typo: true } : { kind: "close" };
	}
	// One slip past forgiving. A short name has to start the same, or "toaster" is told it's nearly "oyster".
	const { cost, key } = near.reduce((a, b) => (b.cost < a.cost ? b : a));
	if (decoy > cost && (key.length >= 8 || (key.length >= 5 && key[0] === said[0]))) return { kind: "close" };
	return { kind: "wrong", why: null };
}
