import assert from "node:assert/strict";
import { test } from "node:test";
import { HARD, MOST_HARD, flaw } from "../src/data/course.ts";
import { days } from "../src/data/days.ts";
import { lists } from "../src/data/lists/index.ts";
import { parse, question } from "../src/data/question.ts";
import { WAYS } from "../src/game/lands.ts";
import { fold } from "../src/game/match.ts";
import { read } from "../src/game/read.ts";
import { QUESTIONS, rank } from "../src/game/rules.ts";

const all = days.flatMap(({ east, west }) => [...east, ...west]);

test("no list has a name twice, and every list says where it came from", () => {
	for (const [id, list] of Object.entries(lists)) {
		assert.equal(list.id, id);
		assert.ok(list.source.length > 0 && list.source.every((url) => url.startsWith("https://")), id);
		assert.match(list.checked, /^\d{4}-\d\d-\d\d$/);
		const seen = new Set<string>();
		for (const { name } of list.entries.flatMap((entry) => entry.names)) {
			const key = fold(name).replace(/ /g, "");
			assert.ok(key && !seen.has(key), `${id} has "${name}" twice`);
			seen.add(key);
		}
	}
});

test("there are 14 days from at least 12 lists", () => {
	assert.ok(days.length >= 14);
	assert.ok(new Set(all.map((id) => parse(id).list)).size >= 12);
});

test("nothing is asked twice, and every question is worth asking", () => {
	assert.equal(new Set(all).size, all.length);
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
		for (const way of WAYS) {
			const [first, ...rest] = day[way].map(parse);
			const name = `day ${at + 1} ${way}`;
			assert.equal(day[way].length, QUESTIONS, name);
			assert.ok([first, ...rest].every((asked) => asked?.long === (way === "east")), `${name} asks for the wrong kind`);
			assert.equal(first?.twist, undefined, `${name} starts open`);
			assert.equal(rest.filter(({ twist = "" }) => /^[A-Z]$/.test(twist)).length, 1, `${name} has one letter`);
			assert.equal(rest.filter(({ twist = "" }) => twist.length > 1).length, 4, `${name} has four facts`);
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
