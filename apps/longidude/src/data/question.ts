import { size } from "../game/letters.ts";
import type { Answer } from "../game/match.ts";
import type { Question } from "../game/question.ts";
import { type Entry, type List, type Name, fitting, split } from "./list.ts";

const answer = ({ names: [first, ...rest] }: Entry): Answer => ({ name: first.name, also: rest.map(({ name }) => name) });

/** "long animals", "short countries africa", "long fruits end-N" or "short animals fly+C": which way, which list, and a fact, a spelling or both. */
export function parse(id: string): { long: boolean; list: string; twist: string | undefined } {
	const [way, list = "", twist] = id.split(" ");
	if (way !== "long" && way !== "short") throw new Error(`A question starts with long or short: ${id}`);
	return { long: way === "long", list, twist };
}

/** "an animal", but "a US state", and "something you find in a bathroom" as it is. */
const a = (thing: string) => /^something /.test(thing) ? thing : `${/^([aeio]|u(?!s\b))/i.test(thing) ? "an" : "a"} ${thing}`;

/** "drink with alcohol in it and a W in its name", or "animal that can fly, starting with C". */
const both = (thing: string, spelled: string | undefined, twisted: boolean) =>
	!spelled ? thing : !twisted ? `${thing} ${spelled}` : / with /.test(thing) && spelled.startsWith("with ") ? `${thing} and ${spelled.slice(5)}` : `${thing}, ${spelled}`;

export function question(id: string, lists: Record<string, List>): Question {
	const { long, list: listId, twist } = parse(id);
	const list = lists[listId];
	if (!list) throw new Error(`There's no list for "${id}"`);
	const { fact: factId, spelled } = split(twist);
	const fact = factId ? list.facts[factId] : undefined;
	if (twist && (factId ? !fact || (twist.includes("+") && !spelled) : !spelled)) throw new Error(`There's no such twist for "${id}"`);

	const entries = fitting(list, twist);
	// A name people could argue about is accepted, and never held up as an answer or counted among the ones to beat. An
	// abbreviation can't answer for the fewest letters.
	const usable = entries.filter((entry) => !factId || !entry.maybe.has(factId)).map(({ names }) => names.filter((name) => long || !name.short)).filter((names) => names.length > 0);
	const beats = (a: Name, b: Name) => (long ? size(a.name) - size(b.name) : size(b.name) - size(a.name)) || Number(a.known) - Number(b.known);
	const best = (names: readonly Name[]) => names.reduce((a, b) => (beats(b, a) > 0 ? b : a)).name;
	const counts: number[] = [];
	for (const length of usable.map((names) => size(best(names)))) {
		while (counts.length <= length) counts.push(0);
		counts[length] = (counts[length] ?? 0) + 1;
	}
	const known = usable.map((names) => names.filter((name) => name.known)).filter((names) => names.length > 0).map(best);
	const fits = new Set(entries.flatMap((entry) => entry.names.map(({ name }) => name)));
	const misses = list.entries.flatMap((entry): Answer[] => {
		const [first, ...rest] = entry.names.filter(({ name }) => !fits.has(name));
		return first ? [{ name: first.name, also: rest.map(({ name }) => name) }] : [];
	});
	// With a fact and a spelling, some miss only the spelling, and are told so.
	const near = new Set(fact && spelled ? fitting(list, factId).flatMap((entry) => entry.names.map(({ name }) => name)) : []);
	return {
		id,
		long,
		title: `Name ${a(both(fact?.ask ?? list.one, spelled?.ask, !!fact))}`,
		one: list.one,
		answers: entries.map(answer),
		short: entries.flatMap((entry) => entry.names.filter((name) => name.short).map(({ name }) => name)),
		misses,
		near: misses.flatMap(({ name, also = [] }) => [name, ...also]).filter((name) => near.has(name)),
		miss: fact?.miss ?? null,
		lacks: spelled?.miss ?? null,
		wrong: list.wrong ?? [],
		apart: list.apart ?? [],
		filler: list.filler ?? [],
		counts,
		known: [...new Set([best(usable.flat()), ...known])],
	};
}
