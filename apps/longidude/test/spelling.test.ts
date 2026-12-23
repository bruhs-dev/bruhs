import assert from "node:assert/strict";
import { test } from "node:test";
import { type List, list } from "../src/data/list.ts";
import { lists } from "../src/data/lists/index.ts";
import { question } from "../src/data/question.ts";
import { read } from "../src/game/read.ts";

const reader = (id: string, from: Record<string, List> = lists as Record<string, List>) => {
	const asked = question(id, from);
	return (typed: string) => {
		const reading = read(asked, typed);
		return reading.kind === "lay" ? reading.name : reading.kind === "say" ? reading.text : reading.kind;
	};
};
const made = (names: string): Record<string, List> => ({
	things: list({ id: "things", one: "thing", source: [], checked: "2026-12-23", facts: { big: { ask: "big thing", miss: "That one isn't big." } }, names }),
});

const MISSPELLED: Record<string, Record<string, string>> = {
	animals: {
		leperd: "Leopard",
		lepord: "Leopard",
		cheata: "Cheetah",
		guerilla: "Gorilla",
		hienna: "Hyena",
		squirl: "Squirrel",
		rinocerous: "Rhinoceros",
		orangatang: "Orangutan",
		jiraffe: "Giraffe",
		donkies: "Donkey",
		penquins: "Penguin",
		crocadile: "Crocodile",
	},
	countries: {
		Mozambeek: "Mozambique",
		Danemark: "Denmark",
		"Chek Republic": "Czech Republic",
		Kirgizstan: "Kyrgyzstan",
		Zimbabway: "Zimbabwe",
		"New Zeland": "New Zealand",
	},
	dinosaurs: {
		parasorolofus: "Parasaurolophus",
		pakisefalosaurus: "Pachycephalosaurus",
		"tiranosaurus rex": "Tyrannosaurus rex",
	},
	vegetables: { leak: "Leek", zuchinni: "Zucchini", aspergus: "Asparagus", califlower: "Cauliflower" },
};
for (const [id, words] of Object.entries(MISSPELLED)) {
	test(`misspelled ${id} are read as what was meant`, () => {
		const says = reader(`long ${id}`);
		for (const [typed, meant] of Object.entries(words)) assert.equal(says(typed), meant, typed);
	});
}

test("a first letter that sounds the same is a small slip, and any other a big one", () => {
	const says = reader("long things", made("*Celery\n*Cauliflower\n*Kangaroo\n*Xylophone\n*Mojito\n*Buck"));
	assert.equal(says("sellery"), "Celery");
	assert.equal(says("kaliflower"), "Cauliflower");
	assert.equal(says("cangaroo"), "Kangaroo");
	assert.equal(says("zylophone"), "Xylophone");
	assert.equal(says("nojito"), "Not on our list.");
	assert.equal(says("duck"), "Not on our list.");
});

test("a real thing missing from the list is hardly ever read as another", () => {
	const animals = lists.animals as List;
	const read = [0, 1, 2].flatMap((part) => {
		const isGone = (at: number) => at % 10 === part;
		const says = reader("long animals", { animals: { ...animals, entries: animals.entries.filter((_, at) => !isGone(at)) } });
		return animals.entries.filter((_, at) => isGone(at)).map(({ names: [{ name }] }) => ({ name, as: says(name) }));
	});
	const taken = read.filter(({ name, as }) => as !== name && !/[.]$/.test(as));
	// It was 1 in 13 when any two or three letters could be wrong.
	assert.ok(taken.length <= read.length * 0.05, `${taken.length} of ${read.length}: ${taken.map(({ name, as }) => `${name} as ${as}`).join(", ")}`);
	for (const kept of ["Red squirrel", "African elephant", "Duck", "Tortoise"]) assert.ok(!taken.some(({ name }) => name === kept), kept);
});

test("a word as near to two well-known names is asked about again", () => {
	assert.equal(reader("long animals")("loin"), "So close. Check the spelling.");
});

test("a name set apart isn't read as a plural of something near it", () => {
	const lists = made("*Denver\n*Boston");
	const things = { ...lists.things, apart: ["Danvers"] } as List;
	assert.equal(reader("long things", { things })("danvers"), "Not on our list.");
	assert.equal(reader("long things", { things })("bostens"), "Boston");
});

test("a number is never a slip", () => {
	const says = reader("long things", made("*Toy Story 2\n*Rocky II\n*Frozen"));
	assert.equal(says("toy story 3"), "Not on our list.");
	assert.equal(says("toy storey 2"), "Toy Story 2");
	assert.equal(says("frozen 2"), "Not on our list.");
});

test("between two names as near, the well-known one is meant", () => {
	assert.equal(reader("long things", made("*Skunk\nSkink"))("skonk"), "Skunk");
	assert.equal(reader("long things", made("Skunk\n*Skink"))("skonk"), "Skink");
	assert.equal(reader("long things", made("*Skunk\n*Skink"))("skonk"), "So close. Check the spelling.");
});

test("each word has to be right, not only most of the letters", () => {
	const says = reader("long things", made("*Grey squirrel\n*Asian elephant"));
	assert.equal(says("gray squirl"), "Grey squirrel");
	assert.equal(says("asain elefant"), "Asian elephant");
	assert.equal(says("greysquirel"), "Grey squirrel");
	assert.equal(says("red squirrel"), "Not on our list.");
	assert.equal(says("african elephant"), "Not on our list.");
});

test("a misspelling of something that misses the twist isn't bent into an answer", () => {
	const says = reader("long things big", made("*Goat | big\n*Leopard\n*Stoat"));
	assert.equal(says("leperd"), "Not on our list. If you mean Leopard, that doesn't fit.");
	assert.equal(says("stoatt"), "Not on our list. If you mean Stoat, that doesn't fit.");
});
