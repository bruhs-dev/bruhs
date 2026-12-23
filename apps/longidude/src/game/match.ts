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
}

export type Verdict =
	/** `name` is whichever of the answer's names was typed, or nearly typed. */
	| { kind: "right"; answer: Answer; name: string; typo: boolean }
	/** The start of a longer name. */
	| { kind: "part" }
	| { kind: "unclear"; ask: string }
	| { kind: "close" }
	| { kind: "wrong"; why: string | null }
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
		.replace(/['’‘`ʻʼ.]/g, "")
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

/** How a name sounds, roughly, so "Neptoon" and "Neptune" come out the same. */
export function sound(key: string): string {
	return key
		.replace(/ight/g, "ite")
		.replace(/ph/g, "f")
		.replace(/ck|q/g, "k")
		.replace(/c(?=[eiy])/g, "s")
		.replace(/c(?!h)/g, "k")
		.replace(/z/g, "s")
		.replace(/ey|ee|ea|ie/g, "i")
		.replace(/ai|ay/g, "a")
		.replace(/oo|ou|ew/g, "u")
		.replace(/y/g, "i")
		.replace(/(.)\1+/g, "$1")
		.replace(/(?<=..)e$/, "");
}

/** Edit distance where swapping two neighboring letters counts as one edit. */
export function distance(a: string, b: string): number {
	let before: number[] = [];
	let last = Array.from({ length: b.length + 1 }, (_, i) => i);
	for (let i = 1; i <= a.length; i++) {
		const row = [i];
		for (let j = 1; j <= b.length; j++) {
			const same = a[i - 1] === b[j - 1];
			let best = Math.min(last[j]! + 1, row[j - 1]! + 1, last[j - 1]! + (same ? 0 : 1));
			if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
				best = Math.min(best, before[j - 2]! + 1);
			}
			row.push(best);
		}
		before = last;
		last = row;
	}
	return last[b.length]!;
}

/** Edits forgiven in a name of this length. Short names are too easy to turn into each other. */
function allowed(length: number): number {
	if (length <= 3) return 0;
	if (length <= 7) return 1;
	if (length <= 12) return 2;
	return 3;
}

const ALWAYS_FILLER = ["the", "a", "an", "and", "of", "um", "obviously", "maybe", "probably"];

interface Name {
	answer: Answer;
	name: string;
	key: string;
	words: string[];
	sound: string;
}
interface Prepared {
	split: (text: string) => string[];
	names: Name[];
	/** By every way of typing it in full: as written, then without filler. */
	exact: Map<string, Name>;
	/** Right names of other kinds and known wrong answers: never read as a typo of an answer. */
	decoys: { key: string; sound: string }[];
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
	const key = (text: string) => split(text).join("");
	const names = question.answers.flatMap((answer) =>
		[answer.name, ...(answer.also ?? [])].map((name): Name => ({ answer, name, key: key(name), words: split(name), sound: sound(key(name)) })),
	);
	const exact = new Map(names.map((name) => [whole(name.name), name]));
	for (const name of names) if (!exact.has(name.key)) exact.set(name.key, name);
	const others = new Set((question.others ?? []).map(key).filter((other) => !exact.has(other)));
	const wrong = [...(question.wrong ?? []), ...(question.unclear ?? [])].flatMap((entry) => entry.say.map(key));
	const decoys = [...others, ...wrong.filter((decoy) => !exact.has(decoy))].map((decoy) => ({ key: decoy, sound: sound(decoy) }));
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
	if (others.has(said)) return { kind: "wrong", why: null };

	// The start of a long name. It isn't worth the whole of it.
	const start = `${spoken.join(" ")} `;
	if (spoken.length >= 2 && names.some((name) => name.words.length > spoken.length && `${name.words.join(" ")} `.startsWith(start))) return { kind: "part" };

	const near = (from: Name[]) => from.map((name) => ({ ...name, off: distance(said, name.key) })).sort((a, b) => a.off - b.off);
	const typo = ({ answer, name }: Name): Verdict => ({ kind: "right", answer, name, typo: true });

	// Only a word that means nothing else here can be a typo.
	const heard = sound(said);
	if (heard.length >= 3 && !decoys.some((decoy) => decoy.sound === heard)) {
		const alike = near(names.filter((name) => name.sound === heard));
		if (alike[0] && new Set(alike.map((name) => name.answer)).size === 1) return typo(alike[0]);
	}

	// Names too long or short to be a typo of this one aren't worth measuring.
	const reach = allowed(said.length) + 1;
	const isNear = ({ key }: { key: string }) => Math.abs(key.length - said.length) <= reach;
	const [best, ...rest] = near(names.filter(isNear));
	if (!best) return { kind: "wrong", why: null };
	const rival = rest.find((name) => name.answer !== best.answer);
	const decoy = Math.min(Number.POSITIVE_INFINITY, ...decoys.filter(isNear).map(({ key }) => distance(said, key)));
	if (decoy <= best.off) return { kind: "wrong", why: null };
	const limit = allowed(Math.min(said.length, best.key.length));
	if (best.off <= limit) return !rival || rival.off > best.off ? typo(best) : { kind: "close" };
	// One slip past forgiving. A short name has to start the same, or "toaster" is told it's nearly "oyster".
	const alike = best.key.length >= 8 || (best.key.length >= 5 && best.key[0] === said[0]);
	if (best.off <= limit + 1 && alike) return { kind: "close" };
	return { kind: "wrong", why: null };
}
