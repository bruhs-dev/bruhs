import assert from "node:assert/strict";
import { test } from "node:test";
import { AGAIN, HARD, MAKEUP, MOST_HARD, REST, areKin, flaw, givenAway, kindOf, overTurn } from "../src/data/course.ts";
import { creditFor } from "../src/data/credits.ts";
import { days } from "../src/data/days.ts";
import { lists } from "../src/data/lists/index.ts";
import { split } from "../src/data/list.ts";
import { parse, question } from "../src/data/question.ts";
import { SPELLINGS, spelling } from "../src/data/spelling.ts";
import { QUESTIONS, WAYS } from "../src/game/lands.ts";
import { fold } from "../src/game/match.ts";
import { read } from "../src/game/read.ts";
import { rank } from "../src/game/rules.ts";

const all = [...new Set(days.flatMap(({ east, west }) => [...east, ...west]))];

test("no list has a name twice, and every list says where it came from", () => {
	for (const [id, list] of Object.entries(lists)) {
		assert.equal(list.id, id);
		assert.ok(list.source.length > 0, id);
		for (const url of list.source) assert.ok(creditFor(url), `${id} cites ${url}, which has no entry in credits.ts`);
		assert.match(list.checked, /^\d{4}-\d\d-\d\d$/);
		const seen = new Set<string>();
		for (const { name } of list.entries.flatMap((entry) => entry.names)) {
			const key = fold(name).replace(/ /g, "");
			assert.ok(key && !seen.has(key), `${id} has "${name}" twice`);
			seen.add(key);
		}
	}
});

/** Lists with no question that enough people could answer. Marking more facts or well-known names would bring them back. */
const RESTING = ["cheeses", "dinosaurs", "elements"];

test("no day asks for what its own decorations show", () => {
	// Day 3 was out before the lands were decorated.
	const wrong = days.flatMap(({ east, west }, at) => (at + 1 === 3 ? [] : [...east, ...west].filter((id) => givenAway(parse(id).list, at + 1)).map((id) => `day ${at + 1}: ${id}`)));
	assert.deepEqual(wrong, []);
});
test("there are days for months to come, and they use every list but the ones that are resting", () => {
	assert.ok(days.length >= 200);
	assert.deepEqual([...new Set(all.map((id) => parse(id).list))].sort(), Object.keys(lists).filter((id) => !RESTING.includes(id)).sort());
});

test("a question comes back only after a long while, and every one is worth asking", () => {
	const last = new Map<string, number>();
	days.forEach(({ east, west }, at) => {
		for (const id of [...east, ...west]) {
			const before = last.get(id);
			if (before !== undefined) assert.ok(at - before >= AGAIN[kindOf(parse(id).twist)], `${id} is on day ${before + 1} and day ${at + 1}`);
			last.set(id, at);
		}
	});
	for (const id of all) assert.equal(flaw(id, lists), null, id);
});

test("a twist asked one way rests before it's asked the other way", () => {
	const last = new Map<string, number>();
	days.forEach(({ east, west }, at) => {
		for (const { list, twist } of [...east, ...west].map(parse)) {
			if (!twist) continue;
			const key = `${list} ${twist}`;
			assert.ok(at - (last.get(key) ?? -REST) >= REST, `${key} is on day ${at + 1} too soon`);
			last.set(key, at);
		}
	});
});

test("the last days lead back into the first, so nothing comes back too soon when they go round again", () => {
	const last = new Map<string, number>();
	const twice = [...days, ...days];
	twice.forEach(({ east, west }, at) => {
		for (const id of [...east, ...west]) {
			const { list, twist } = parse(id);
			const rests: [string, number][] = [[id, AGAIN[kindOf(twist)]], [`list ${list}`, 2]];
			if (twist) rests.push([`twist ${list} ${twist}`, REST]);
			for (const [key, rest] of rests) {
				if (at >= days.length) assert.ok(at - (last.get(key) ?? -400) >= overTurn(rest), `${key} is on day ${at + 1} too soon`);
				last.set(key, at);
			}
		}
	});
});

test("no question can be taken to mean size", () => {
	// "Longest animal" is fairly answered with a snake. The goal is told apart from the question, in letters.
	for (const { title } of all.map((id) => question(id, lists))) assert.doesNotMatch(title, /^(?!Name (an?|something) )|\b(long|short|big|small)est\b(?! city)/i, title);
	for (const [id, title] of [["long states", "Name a US state"], ["long clothes", "Name an item of clothing"], ["long bathroom", "Name something you find in a bathroom"]] as const) assert.equal(question(id, lists).title, title);
});

test("every voyage has seven questions, each on its own list", () => {
	days.forEach((day, at) => {
		assert.equal(new Set([...day.east, ...day.west].map((id) => parse(id).list)).size, QUESTIONS * 2, `day ${at + 1} has a list twice`);
		for (const way of WAYS) {
			assert.equal(day[way].length, QUESTIONS, `day ${at + 1} ${way}`);
			const asked = day[way].map(parse);
			assert.ok(asked.every(({ long }) => long === (way === "east")), `day ${at + 1} ${way} asks for the wrong kind`);
			assert.equal(asked[0]?.twist, undefined, `day ${at + 1} ${way} starts open`);
		}
	});
});

test("every voyage keeps the rules", () => {
	assert.equal(MAKEUP.length, QUESTIONS);
	days.forEach((day, at) => {
		const sorts = [...day.east, ...day.west].map((id) => parse(id).twist).filter((twist) => kindOf(twist) === "spelling").map((twist) => split(twist).spelled?.kind);
		assert.equal(new Set(sorts).size, sorts.length, `day ${at + 1} has the same sort of spelling twist twice`);
		const { east = [], west = [] } = days[at - 1] ?? {};
		const before = new Set([...east, ...west].map((id) => parse(id).list));
		for (const way of WAYS) {
			const name = `day ${at + 1} ${way}`;
			const asked = day[way].map(parse);
			assert.deepEqual(asked.map(({ twist }) => kindOf(twist)).sort(), [...MAKEUP].sort(), `${name} has the wrong mix`);
			assert.ok(asked.filter(({ list }) => HARD.has(list)).length <= MOST_HARD, `${name} is too hard`);
			asked.forEach(({ list }, one) => assert.ok(!asked.slice(0, one).some((other) => areKin(other.list, list)), `${name} has two lists like ${list}`));
			for (const { list } of asked) assert.ok(!before.has(list), `${list} is on ${name}, and was the day before`);
		}
	});
});

test("a question with a fact and a spelling says which one an answer misses", () => {
	const asked = question("long animals fly+C", lists);
	assert.equal(asked.title, "Name an animal that can fly, starting with C");
	const said = (typed: string) => {
		const heard = read(asked, typed);
		return heard.kind === "say" ? heard.text : heard.kind;
	};
	assert.equal(said("Crow"), "lay");
	assert.equal(said("Eagle"), "Eagle doesn't start with C.");
	assert.equal(said("Cow"), "That one can't fly.");
	assert.equal(said("Pig"), "That one can't fly.");
	assert.equal(question("long drinks alcohol+W", lists).title, "Name a drink with alcohol in it, starting with W");
	assert.equal(question("long drinks alcohol+has-W", lists).title, "Name a drink with alcohol in it and a W in its name");
	for (const id of ["long animals fly+", "long animals fly+fly", "long animals C+fly", "long animals nope"]) assert.throws(() => question(id, lists), id);
});

test("what the card shows is on the list, and its first name is the best there is", () => {
	for (const id of all) {
		const asked = question(id, lists);
		const names = new Set(asked.answers.flatMap((answer) => [answer.name, ...(answer.also ?? [])]));
		assert.ok(asked.known.every((name) => names.has(name) && (asked.long || !asked.short.includes(name))), id);
		assert.equal(rank(asked, asked.known[0] as string).points, 100, id);
	}
});

test("a name set apart is never read as a slip for one on the list", () => {
	for (const [id, { apart = [] }] of Object.entries(lists)) {
		const asked = question(`short ${id}`, lists);
		for (const name of apart) assert.equal(read(asked, name).kind, "say", `${id}: ${name}`);
	}
});

test("no fact is written like a spelling twist", () => {
	for (const list of Object.values(lists)) for (const fact of Object.keys(list.facts)) assert.equal(spelling(fact), null, `${list.id} ${fact}`);
	for (const twist of SPELLINGS) assert.ok(spelling(twist), twist);
});

test("a fact about a name holds for the name that's typed", () => {
	const kind = (id: string, typed: string) => read(question(id, lists), typed).kind;
	assert.equal(kind("short fish word", "Siamese fighting fish"), "lay");
	assert.equal(kind("short fish word", "Betta"), "say");
	assert.equal(kind("long trees color", "California redwood"), "lay");
	assert.equal(kind("long trees color", "Giant sequoia"), "say");
	for (const list of Object.values(lists)) {
		for (const [fact, { named }] of Object.entries(list.facts)) {
			if (named) for (const { names, facts } of list.entries) assert.ok(!facts.has(fact) || names.some(({ name }) => named.test(name)), `${list.id} ${fact}: ${names[0].name}`);
		}
	}
});
