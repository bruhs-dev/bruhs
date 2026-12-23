import assert from "node:assert/strict";
import { test } from "node:test";
import { AGAIN, HARD, MAKEUP, MOST_HARD, flaw, kindOf } from "../src/data/course.ts";
import { creditFor } from "../src/data/credits.ts";
import { days } from "../src/data/days.ts";
import { lists } from "../src/data/lists/index.ts";
import { parse, question } from "../src/data/question.ts";
import { SPELLINGS, spelling } from "../src/data/spelling.ts";
import { WAYS } from "../src/game/lands.ts";
import { fold } from "../src/game/match.ts";
import { read } from "../src/game/read.ts";
import { QUESTIONS, rank } from "../src/game/rules.ts";

const all = days.flatMap(({ east, west }) => [...east, ...west]);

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

test("there are 30 days or more, and they use every list", () => {
	assert.ok(days.length >= 30);
	assert.deepEqual([...new Set(all.map((id) => parse(id).list))].sort(), Object.keys(lists).sort());
});

test("a list opens a voyage again only after a while, nothing else is asked twice, and every question is worth asking", () => {
	const last = new Map<string, number>();
	days.forEach(({ east, west }, at) => {
		for (const id of [...east, ...west]) {
			const before = last.get(id);
			if (before !== undefined) assert.ok(!parse(id).twist && at - before >= AGAIN, `${id} is on day ${before + 1} and day ${at + 1}`);
			last.set(id, at);
		}
	});
	for (const id of all) assert.equal(flaw(id, lists), null, id);
});

test("no question can be taken to mean size", () => {
	// "Longest animal" is fairly answered with a snake. The goal is told apart from the question, in letters.
	for (const { title } of all.map((id) => question(id, lists))) assert.doesNotMatch(title, /^(?!Name an? )|\b(long|short|big|small)est\b(?! city)/i, title);
	for (const [id, title] of [["long states", "Name a US state"], ["long clothes", "Name an item of clothing"]] as const) assert.equal(question(id, lists).title, title);
});

test("every voyage keeps the rules", () => {
	days.forEach((day, at) => {
		const today = [...day.east, ...day.west].map((id) => parse(id).list);
		assert.equal(new Set(today).size, 12, `day ${at + 1} has a list twice`);
		const sorts = [...day.east, ...day.west].map((id) => parse(id).twist).filter((twist) => kindOf(twist) === "spelling").map((twist) => spelling(twist as string)?.kind);
		assert.equal(new Set(sorts).size, 2, `day ${at + 1} has the same sort of spelling twist twice`);
		for (const way of WAYS) {
			const [first, ...rest] = day[way].map(parse);
			const name = `day ${at + 1} ${way}`;
			assert.equal(day[way].length, QUESTIONS, name);
			assert.ok([first, ...rest].every((asked) => asked?.long === (way === "east")), `${name} asks for the wrong kind`);
			assert.equal(first?.twist, undefined, `${name} starts open`);
			assert.deepEqual(rest.map(({ twist }) => kindOf(twist)).sort(), MAKEUP.slice(1).sort(), `${name} has the wrong mix`);
			assert.ok(day[way].filter((id) => HARD.has(parse(id).list)).length <= MOST_HARD, `${name} is too hard`);
			const before = new Set(days[at - 1]?.[way].map((id) => parse(id).list));
			for (const id of day[way]) assert.ok(!before.has(parse(id).list), `${id} is on ${name}, and its list was the day before`);
		}
	});
});

test("what the card shows is on the list, and its first name is the best there is", () => {
	for (const id of all) {
		const asked = question(id, lists);
		const names = new Set(asked.answers.flatMap((answer) => [answer.name, ...(answer.also ?? [])]));
		assert.ok(asked.known.every((name) => names.has(name) && (asked.long || !asked.short.includes(name))), id);
		assert.equal(rank(asked, asked.known[0] as string).points, 100, id);
	}
});

test("every name on the days' lists is read back as itself, and misses are refused", () => {
	for (const id of all) {
		const asked = question(id, lists);
		const short = new Set(asked.short);
		for (const name of asked.answers.flatMap((answer) => [answer.name, ...(answer.also ?? [])])) {
			const reading = read(asked, name);
			if (!asked.long && short.has(name)) assert.equal(reading.kind, "say", `${id}: ${name}`);
			else assert.ok(reading.kind === "lay" && reading.name === name, `${id}: ${name} read as ${JSON.stringify(reading)}`);
		}
	}
});

test("a name set apart is never read as a slip for one on the list", () => {
	for (const [id, { apart = [] }] of Object.entries(lists)) {
		for (const name of apart) assert.equal(read(question(`short ${id}`, lists), name).kind, "say", `${id}: ${name}`);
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
