import { size } from "../game/letters.ts";
import { type Spelling, spelling } from "./spelling.ts";

/**
 * A list of one kind of thing, and the facts that hold for each. Every question comes from one of these.
 *
 * `names` has one thing on each line:
 *
 *     *Hippopotamus = *Hippo, River horse | horns sea?
 *
 * A star marks a name most people would know. After `=` come other names for the same thing, and a `~` marks one that is
 * an abbreviation. After `|` come the facts that hold. A `?` marks a fact people could argue about: the name is then
 * accepted for that fact, but never offered as the better answer.
 */
export interface ListSource {
	id: string;
	/** One of them, as in "Name an animal", or "something you find in a bathroom" where things have no name of their own as a kind. */
	one: string;
	source: string[];
	/** The day the list was last checked against its sources. */
	checked: string;
	/** `ask` reads after "Name a" or "Name an", as in "animal that can fly", or after "Name" when it starts with "something". `miss` answers a real one that isn't, as in "That one can't fly."
	 * `named` is for a fact about the name and not the thing, such as having "fish" in it: only the names it matches answer.
	 */
	facts: Record<string, { ask: string; miss: string; named?: RegExp }>;
	names: string;
	/** Likely wrong answers for the whole list, and why. */
	wrong?: { say: string[]; why: string }[];
	/** Names that are neither answers nor mistakes to explain, and must never be read as a slip for something on the list. */
	apart?: string[];
	/** Words a player may add or leave off, such as "cheese" in "cheddar cheese". */
	filler?: string[];
}

export interface Name {
	name: string;
	known: boolean;
	short: boolean;
}
export interface Entry {
	names: [Name, ...Name[]];
	facts: Set<string>;
	maybe: Set<string>;
}
export interface List extends Omit<ListSource, "names"> {
	entries: Entry[];
}

function readName(text: string): Name {
	const [, marks = "", name = ""] = /^([*~]*)\s*(.*)$/.exec(text.trim()) ?? [];
	return { name: name.trim(), known: marks.includes("*"), short: marks.includes("~") };
}

export function list({ names, ...rest }: ListSource): List {
	const entries = names
		.split("\n")
		.map((line) => line.trim())
		.filter(Boolean)
		.map((line): Entry => {
			const [left = "", right = ""] = line.split("|");
			const [first = "", others = ""] = left.split("=");
			const facts = right.split(/\s+/).filter(Boolean);
			for (const fact of facts) {
				if (!Object.hasOwn(rest.facts, fact.replace(/\?$/, ""))) throw new Error(`${rest.id}: "${line}" has an unknown fact, ${fact}`);
			}
			return {
				names: [readName(first), ...others.split(",").filter((name) => name.trim()).map(readName)],
				facts: new Set(facts.filter((fact) => !fact.endsWith("?"))),
				maybe: new Set(facts.filter((fact) => fact.endsWith("?")).map((fact) => fact.slice(0, -1))),
			};
		});
	return { ...rest, entries };
}

/** "fly" is a fact, "C" is a spelling, and "fly+C" is both. */
export function split(twist = ""): { fact: string | undefined; spelled: Spelling | null } {
	const [first = "", second] = twist.split("+");
	const spelled = spelling(second ?? first);
	return { fact: second !== undefined || !spelled ? first || undefined : undefined, spelled };
}

/** The names that answer a question about this list. `twist` is a fact, a spelling, both, or nothing. */
export function fitting({ entries, facts }: List, twist?: string): Entry[] {
	const { fact, spelled } = split(twist);
	const only = (from: Entry[], fits: (name: string) => boolean) =>
		from.flatMap((entry) => {
			const [first, ...rest] = entry.names.filter(({ name }) => fits(name));
			return first ? [{ ...entry, names: [first, ...rest] as [Name, ...Name[]] }] : [];
		});
	const right = fact ? entries.filter((entry) => entry.facts.has(fact) || entry.maybe.has(fact)) : entries;
	const named = fact ? facts[fact]?.named : undefined;
	const meant = named ? only(right, (name) => named.test(name)) : right;
	return spelled ? only(meant, spelled.fits) : meant;
}

/** A spelling twist that this share of the names fit or more isn't much of a twist. */
const COMMON = 1 / 3;

/** Why a twist doesn't make a good question, or null when it does. */
export function weakness(source: List, twist?: string): string | null {
	const { fact, spelled } = split(twist);
	const sureOf = (entries: Entry[]) => entries.filter((entry) => !fact || !entry.maybe.has(fact));
	const from = fitting(source, fact);
	const unsure = spelled && from.flatMap(({ names }) => names).find(({ name }) => spelled.unsure(name));
	if (unsure) return `${unsure.name} could go either way`;
	const sure = sureOf(fitting(source, twist));
	const known = sure.filter((entry) => entry.names.some((name) => name.known));
	const lengths = new Set(sure.flatMap((entry) => entry.names.filter((name) => !name.short).map(({ name }) => size(name))));
	if (sure.length < 6) return `${sure.length} answers`;
	if (spelled && sure.length >= sureOf(from).length * COMMON) return "too many fit";
	if (known.length < 3) return `${known.length} well known`;
	if (lengths.size < 4) return `${lengths.size} lengths`;
	return null;
}
