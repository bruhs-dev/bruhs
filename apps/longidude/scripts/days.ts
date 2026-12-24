/**
 * Fills `src/data/days.ts` up to a number of days. Days that are out, or about to be, are kept as they are, and every one
 * after them is made again from the lists as they stand. The days go round again after the last one, so the last ones are
 * made to lead back into the first. Usage: node scripts/days.ts [days in all] [seed] [days to keep, if more]
 */
import { readFileSync, writeFileSync } from "node:fs";
import { AGAIN, type Day, HARD, type Kind, MAKEUP, MOST_HARD, REST, areKin, festive, flaw, givenAway, kindOf, overTurn } from "../src/data/course.ts";
import { days } from "../src/data/days.ts";
import { lists } from "../src/data/lists/index.ts";
import { split } from "../src/data/list.ts";
import { parse } from "../src/data/question.ts";
import { SPELLINGS } from "../src/data/spelling.ts";
import { dayNumber } from "../src/game/calendar.ts";
import { fileOf } from "../src/game/round.ts";

const total = Number(process.argv[2] ?? 365);
/** A numbered start gives the same days each time, so a run can be repeated. */
let seed = Number(process.argv[3] ?? 7);
const random = () => {
	seed = (seed * 48271) % 2147483647;
	return seed / 2147483647;
};
/** One of them, by weight. */
function draw<T>(all: readonly T[], weigh: (one: T) => number): T | undefined {
	const weights = all.map(weigh);
	let left = random() * weights.reduce((sum, weight) => sum + weight, 0);
	return all.find((_, at) => (left -= weights[at] as number) < 0) ?? all.at(-1);
}
const shuffle = <T>(all: readonly T[]): T[] => all.map((one) => [random(), one] as const).sort(([a], [b]) => a - b).map(([, one]) => one);

/** Somewhere it's already tomorrow, and a push takes a while to go out. */
const out = Math.max(0, dayNumber(new Date()) + 3);
/** The days as they've been asked. Once they've gone round again, more of them can only come after the rounds that are out. */
const asked = Array.from({ length: Math.max(days.length, out) }, (_, at) => days[fileOf(at + 1, days.length, festive(days)) - 1] as Day);
const kept = asked.slice(0, Math.max(out, Number(process.argv[4] ?? 0)));

type Way = "long" | "short";
interface Choice {
	id: string;
	way: Way;
	list: string;
	twist: string;
	kind: Kind;
	/** The sort of spelling, with the rare letters as one of their own so that they come up more. */
	sort: string;
}
const choices: Choice[] = Object.values(lists).flatMap((list) => {
	const facts = Object.keys(list.facts);
	const twists = ["", ...facts, ...SPELLINGS, ...facts.flatMap((fact) => SPELLINGS.map((spelled) => `${fact}+${spelled}`))];
	return twists.flatMap((twist) =>
		(["long", "short"] as const).flatMap((way): Choice[] => {
			const id = `${way} ${list.id} ${twist}`.trim();
			if (flaw(id, lists)) return [];
			const kind = kindOf(twist);
			return [{ id, way, list: list.id, twist, kind, sort: kind === "spelling" && /^has-[JQXZ]$/.test(twist) ? "rare" : (split(twist).spelled?.kind ?? "") }];
		}),
	);
});
/** How often each sort of spelling is tried first. */
const SORTS: Partial<Record<Kind, Record<string, number>>> = {
	spelling: { end: 2, has: 2, rare: 2, no: 1, double: 1, same: 1 },
	both: { start: 2, end: 1, has: 1 },
};

/** The day each question, each list with its twist, and each list was first and last asked. */
const first = new Map<string, number>();
const last = new Map<string, number>();
const since = (key: string, day: number) => day - (last.get(key) ?? -400);
/** Days until it's asked again, once the days have gone round. */
const until = (key: string, day: number) => total + (first.get(key) ?? 400) - day;
const rests = (key: string, day: number, least: number) => since(key, day) >= least && until(key, day) >= overTurn(least);
const note = (day: number, id: string) => {
	const { list, twist = "" } = parse(id);
	for (const key of [id, `twist ${list} ${twist}`, `list ${list}`]) {
		if (!first.has(key)) first.set(key, day);
		last.set(key, day);
	}
};
for (const [day, { east, west }] of kept.entries()) for (const id of [...east, ...west]) note(day, id);

function voyage(day: number, way: Way, other: readonly Choice[]): Choice[] | null {
	const row: Choice[] = [];
	for (const kind of MAKEUP) {
		const fine = choices.filter(
			(one) =>
				one.way === way &&
				one.kind === kind &&
				!givenAway(one.list, day + 1) &&
				rests(one.id, day, AGAIN[kind]) &&
				(kind === "open" || rests(`twist ${one.list} ${one.twist}`, day, REST)) &&
				// No list two days running.
				rests(`list ${one.list}`, day, 2) &&
				!other.some(({ list }) => list === one.list) &&
				!row.some(({ list }) => areKin(list, one.list)) &&
				// A day's two voyages have different sorts of spelling twist.
				!(kind === "spelling" && other.some((theirs) => theirs.kind === kind && split(theirs.twist).spelled?.kind === split(one.twist).spelled?.kind)) &&
				!(HARD.has(one.list) && row.filter(({ list }) => HARD.has(list)).length >= MOST_HARD),
		);
		const sorts = [...new Set(fine.map(({ sort }) => sort))];
		const sort = draw(sorts, (name) => SORTS[kind]?.[name] ?? 1);
		const from = fine.filter((one) => one.sort === sort);
		// The longer a list has rested the likelier it is, and then whichever of its questions has waited longest.
		const rested = (id: string) => (kind === "open" ? since(`${way} ${id}`, day) : since(`list ${id}`, day));
		const list = draw([...new Set(from.map((one) => one.list))], (id) => Math.min(rested(id), 60) ** 3);
		const next = shuffle(from.filter((one) => one.list === list)).sort((a, b) => since(b.id, day) - since(a.id, day))[0];
		if (!next) return null;
		row.push(next);
	}
	// The open question comes first and the rest in any order.
	return [row[0] as Choice, ...shuffle(row.slice(1))];
}

const made = [...kept];
while (made.length < total) {
	const day = made.length;
	let done = false;
	for (let tries = 0; tries < 200 && !done; tries++) {
		const east = voyage(day, "long", []);
		const west = east && voyage(day, "short", east);
		if (!east || !west) continue;
		made.push({ east: east.map(({ id }) => id), west: west.map(({ id }) => id) });
		for (const { id } of [...east, ...west]) note(day, id);
		done = true;
	}
	if (!done) {
		console.error(`Nothing fits day ${day + 1}. Try another seed, or fewer days.`);
		process.exit(1);
	}
}

const file = new URL("../src/data/days.ts", import.meta.url);
const top = readFileSync(file, "utf8").split("export const days")[0];
const row = (ids: string[]) => `[${ids.map((id) => JSON.stringify(id)).join(", ")}]`;
writeFileSync(file, `${top}export const days: Day[] = [\n${made.map(({ east, west }) => `\t{\n\t\teast: ${row(east)},\n\t\twest: ${row(west)},\n\t},\n`).join("")}];\n`);

const count = (kind: Kind) => choices.filter((one) => one.kind === kind).length;
console.log(`Kept ${kept.length} days and made ${made.length - kept.length}, from ${MAKEUP.filter((kind, at) => MAKEUP.indexOf(kind) === at).map((kind) => `${count(kind)} ${kind}`).join(", ")}.`);
