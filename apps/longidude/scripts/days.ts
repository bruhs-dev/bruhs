/** Writes more days that keep the rules, to paste into `src/data/days.ts`. Usage: node scripts/days.ts [how many] [seed] */
import { AGAIN, type Day, HARD, type Kind, MAKEUP, MOST_HARD, flaw, kindOf } from "../src/data/course.ts";
import { days } from "../src/data/days.ts";
import { lists } from "../src/data/lists/index.ts";
import { parse } from "../src/data/question.ts";
import { SPELLINGS, spelling } from "../src/data/spelling.ts";

const many = Number(process.argv[2] ?? 14);
/** A numbered start gives the same days each time, so a run can be repeated. */
let seed = Number(process.argv[3] ?? days.length + 1);
const random = () => {
	seed = (seed * 48271) % 2147483647;
	return seed / 2147483647;
};
const shuffle = <T>(all: readonly T[]): T[] => all.map((one) => [random(), one] as const).sort(([a], [b]) => a - b).map(([, one]) => one);

const used = new Set(days.flatMap(({ east, west }) => [...east, ...west]));
/** Which sort of spelling twist, with the rare letters as a sort of their own so they come up more. */
const sortOf = (twist = "") => (/^has-[JQXZ]$/.test(twist) ? "rare" : (spelling(twist)?.kind ?? ""));
/** A twist asked one way isn't asked the other way until this many days later. */
const REST = 5;
const all = Object.values(lists).flatMap((list) =>
	["", ...Object.keys(list.facts), ...SPELLINGS].flatMap((twist) => ["long", "short"].map((way) => `${way} ${list.id} ${twist}`.trim())),
);
const fine = all.map((id) => ({ id, ...parse(id) })).filter(({ id, twist }) => (!twist || !used.has(id)) && flaw(id, lists) === null);

const made: Day[] = [];
function voyage(way: "long" | "short", taken: Set<string>, other: readonly string[] = []): string[] | null {
	const so = [...days, ...made];
	const last = new Set((way === "long" ? so.at(-1)?.east : so.at(-1)?.west)?.map((id) => parse(id).list));
	const lately = new Set(so.slice(-REST).flatMap(({ east, west }) => [...east, ...west]).map((id) => id.replace(/^\w+ /, "")));
	const opened = new Set(so.slice(-(AGAIN - 1)).map((day) => (way === "long" ? day.east[0] : day.west[0])));
	const opener = other[0] && parse(other[0]).list;
	const asked = new Set(other.map((id) => parse(id).twist).filter((twist) => kindOf(twist) === "spelling").map((twist) => spelling(twist as string)?.kind));
	/** Shuffled, but going by the sort of spelling first, or the few with a double letter would hardly come up. */
	const turns = () => {
		const order = shuffle(["end", "end", "has", "has", "rare", "no", "double", "same"]);
		return shuffle(fine).sort((a, b) => order.indexOf(sortOf(a.twist)) - order.indexOf(sortOf(b.twist)));
	};
	const fits = (kind: Kind) =>
		(kind === "spelling" ? turns() : shuffle(fine)).find(({ id, list, twist }) => {
			// Both voyages of a day never open on a list fewer people know.
			if (kind === "open" && HARD.has(list) && opener && HARD.has(opener)) return false;
			// Nor do they have the same sort of spelling twist.
			if (kind === "spelling" && asked.has(spelling(twist as string)?.kind)) return false;
			return id.startsWith(way) && (kind === "open" ? !opened.has(id) : !used.has(id)) && kindOf(twist) === kind && !taken.has(list) && !last.has(list) && !(HARD.has(list) && hard >= MOST_HARD) && !lately.has(id.replace(/^\w+ /, ""));
		});
	const row: string[] = [];
	let hard = 0;
	for (const kind of MAKEUP) {
		const next = fits(kind);
		if (!next) return null;
		taken.add(next.list);
		if (HARD.has(next.list)) hard += 1;
		row.push(next.id);
	}
	// The open question comes first and the rest in any order.
	return [row[0] as string, ...shuffle(row.slice(1))];
}
for (let tries = 1; made.length < many && tries < 600; tries++) {
	const taken = new Set<string>();
	const east = voyage("long", taken);
	const west = east && voyage("short", taken, east);
	if (east && west) {
		made.push({ east, west });
		for (const id of [...east, ...west]) used.add(id);
	} else if (tries % 40 === 0) {
		// Painted into a corner. Take back a few days and go another way.
		for (const { east, west } of made.splice(-4)) for (const id of [...east, ...west]) used.delete(id);
	}
}
for (const { east, west } of made) console.log(`\t{\n\t\teast: ${JSON.stringify(east).replaceAll(",", ", ")},\n\t\twest: ${JSON.stringify(west).replaceAll(",", ", ")},\n\t},`);
console.error(`${made.length} days. ${fine.length} good questions were left to choose from.`);
