import assert from "node:assert/strict";
import { test } from "node:test";
import { list } from "../src/data/list.ts";
import { question } from "../src/data/question.ts";
import { spelling } from "../src/data/spelling.ts";
import { size } from "../src/game/letters.ts";
import { read } from "../src/game/read.ts";

const animals = list({
	id: "animals",
	one: "animal",
	source: ["https://example.com"],
	checked: "2026-12-22",
	facts: { fly: { ask: "animal that can fly", miss: "That one can't fly." } },
	names: `
		*Hippopotamus = *Hippo
		*Crow | fly
		*Bee = *Bumblebee | fly
		*Butterfly | fly
		*Bat | fly
		*Chicken | fly?
		*Beagle
		*Bear
		*Eagle | fly
		Great white shark
		Orangutan = ~OU
		*Wolf
	`,
	wrong: [{ say: ["dragon"], why: "Dragons aren't real." }],
});
const ask = (id: string, typed: string) => read(question(id, { animals }), typed);
const laid = (id: string, typed: string) => {
	const reading = ask(id, typed);
	return reading.kind === "lay" ? reading.name : reading.kind === "say" ? reading.text : reading.kind;
};

test("a word is worth its letters, one way or the other", () => {
	assert.equal(size("Ring-tailed lemur"), 15);
	assert.equal(size("Côte d'Ivoire"), 11);
	assert.equal(size("the Gambia"), 6);
	assert.equal(size("The"), 3);
	assert.equal(size("Saint Vincent and the Grenadines"), 28);
});

test("you get the name you typed, or the one you nearly typed", () => {
	assert.equal(laid("long animals", "hippo"), "Hippo");
	assert.equal(laid("long animals", "Hippopotamus"), "Hippopotamus");
	assert.equal(laid("long animals", "hipopotamus"), "Hippopotamus");
	assert.equal(laid("long animals", "hipppo"), "Hippo");
	assert.deepEqual(ask("long animals", "hipopotamus"), { kind: "lay", name: "Hippopotamus", typo: true });
	assert.equal(laid("long animals", "great  WHITE shark"), "Great white shark");
});

test("a plural is read as one of them", () => {
	for (const [typed, name] of [["crows", "Crow"], ["butterflies", "Butterfly"], ["bees", "Bee"], ["wolves", "Wolf"]] as const) {
		assert.deepEqual(ask("long animals", typed), { kind: "lay", name, typo: false }, typed);
	}
});

test("a real one that misses the twist is told so", () => {
	assert.equal(laid("long animals fly", "hippo"), "That one can't fly.");
	assert.equal(laid("long animals fly", "bears"), "That one can't fly.");
	assert.equal(laid("short animals B", "crow"), "Crow doesn't start with B.");
	assert.equal(laid("short animals B", "eagles"), "Eagle doesn't start with B.");
	assert.equal(laid("short animals B", "beagle"), "Beagle");
	assert.equal(laid("short animals B", "bumblebee"), "Bumblebee");
});

test("a spelling twist goes by the name you typed", () => {
	assert.equal(question("long animals end-R", { animals }).title, "Name an animal ending in R");
	assert.equal(laid("long animals end-R", "bears"), "Bear");
	assert.equal(laid("long animals end-R", "hippos"), "Hippo doesn't end in R.");
	assert.equal(laid("long animals end-S", "hippo"), "Hippo doesn't end in S.");
	assert.equal(laid("long animals end-S", "hippopotamus"), "Hippopotamus");
	assert.equal(laid("long animals end-S", "crows"), "Crow doesn't end in S.");

	assert.equal(question("long animals has-F", { animals }).title, "Name an animal with an F in its name");
	assert.equal(question("long animals has-U", { animals }).title, "Name an animal with a U in its name");
	assert.equal(laid("long animals has-F", "wolves"), "Wolf");
	assert.equal(laid("long animals has-F", "bat"), "Bat has no F in it.");
	assert.equal(laid("long animals has-U", "bee"), "Bee has no U in it.");
	assert.equal(laid("long animals has-U", "bumblebee"), "Bumblebee");

	assert.equal(question("long animals no-E", { animals }).title, "Name an animal with no E in its name");
	assert.equal(laid("long animals no-E", "eagle"), "Eagle has an E in it.");
	assert.equal(laid("long animals no-E", "crow"), "Crow");

	assert.equal(laid("long animals double", "hippo"), "Hippo");
	assert.equal(laid("long animals double", "wolf"), "Wolf has no double letter.");
	assert.equal(laid("long animals same", "wolf"), "Wolf doesn't start and end with the same letter.");
	assert.throws(() => question("long animals end-r", { animals }), /no such twist/);
});

test("a name on the list is judged as typed, not with its extra word taken off", () => {
	const islands = list({
		id: "islands",
		one: "island",
		source: ["https://example.com"],
		checked: "2026-12-22",
		facts: {},
		names: "*Orkney = Orkney Islands\n*Skye\n*Shetland Islands = *Shetland",
		filler: ["island", "islands"],
	});
	const kind = (id: string, typed: string) => read(question(id, { islands }), typed);
	assert.deepEqual(kind("short islands no-A", "Orkney Islands"), { kind: "say", text: "Orkney Islands has an A in it.", sinks: true, missing: false });
	assert.deepEqual(kind("long islands same", "Shetland"), { kind: "say", text: "Shetland doesn't start and end with the same letter.", sinks: true, missing: false });
	assert.deepEqual(kind("short islands no-A", "Orkney"), { kind: "lay", name: "Orkney", typo: false });
	assert.deepEqual(kind("short islands no-A", "Skye island"), { kind: "lay", name: "Skye", typo: false });
});

test("a spelling twist reads accents and spaces the way people do", () => {
	const fits = (twist: string, name: string) => spelling(twist)?.fits(name);
	assert.equal(fits("end-E", "Café"), true);
	assert.equal(fits("double", "Black kite"), false);
	assert.equal(fits("double", "Grass snake"), true);
	assert.equal(fits("same", "Aye-aye"), false);
	assert.equal(fits("same", "St. Kitts"), true);
	assert.equal(fits("B", "the Bahamas"), true);
	// Whether "the" and "and" belong to the name would settle these, so they can't be asked of a list that has them.
	assert.equal(spelling("has-H")?.unsure("The Aristocats"), true);
	assert.equal(spelling("no-E")?.unsure("The Bahamas"), true);
	assert.equal(spelling("has-D")?.unsure("Snakes & Ladders"), false);
	assert.equal(spelling("has-N")?.unsure("Salt & Pepper"), true);
	assert.equal(spelling("T")?.unsure("The Bahamas"), true);
	assert.equal(spelling("B")?.unsure("The Bahamas"), false);
});

test("a fact people could argue about is accepted, and never offered", () => {
	assert.equal(laid("long animals fly", "chicken"), "Chicken");
	const asked = question("long animals fly", { animals });
	assert.deepEqual(asked.known, ["Bumblebee", "Crow", "Butterfly", "Bat", "Eagle"]);
	assert.equal(asked.counts.reduce((sum, many) => sum + many, 0), 5);
	assert.equal(question("short animals fly", { animals }).known[0], "Bee");
});

test("an abbreviation counts going east, but not going west", () => {
	assert.equal(laid("long animals", "OU"), "OU");
	assert.equal(laid("short animals", "ou"), "Write it out.");
	assert.equal(question("short animals", { animals }).counts.findIndex((many) => many > 0), 3);
});

test("a wrong answer sinks, says why when it can, and may be one we missed", () => {
	assert.deepEqual(ask("long animals", "dragon"), { kind: "say", text: "Dragons aren't real.", sinks: true, missing: false });
	assert.deepEqual(ask("long animals", "toaster"), { kind: "say", text: "Not on our list.", sinks: true, missing: true });
	assert.equal(laid("long animals", "great white"), "Say the whole name.");
	assert.equal(laid("long animals fly", "bearr"), "Not on our list. If you mean Bear, that doesn't fit.");
});

test("junk is never an answer and never a crash", () => {
	for (const typed of ["", "   ", "!!!", "🦛"]) assert.equal(ask("long animals", typed).kind, "empty", typed);
	for (const typed of ["a", "s", "es", "1", "x".repeat(5000), "ies", "<b>bee</b>x", "\u0000\n\t."]) assert.notEqual(ask("long animals", typed).kind, "lay", typed.slice(0, 20));
});

test("titles read as a question", () => {
	assert.equal(question("long animals", { animals }).title, "Name an animal");
	assert.equal(question("long animals fly", { animals }).title, "Name an animal that can fly");
	assert.equal(question("short animals B", { animals }).title, "Name an animal starting with B");
	assert.throws(() => question("long animals swim", { animals }));
	assert.throws(() => question("tall animals", { animals }));
});

test("filler never changes which name is scored, and part of a name never scores the whole", () => {
	const lists = {
		things: list({
			id: "things",
			one: "thing",
			source: [],
			checked: "2026-12-22",
			facts: {},
			filler: ["cheese", "language"],
			names: `
				*Munster = Munster-Géromé
				*Manx = Manx Gaelic
				*Democratic Republic of the Congo = DR Congo
				*Buffalo mozzarella = Mozzarella di bufala
			`,
		}),
	};
	const name = (typed: string) => {
		const reading = read(question("long things", lists), typed);
		return reading.kind === "lay" ? reading.name : reading.kind === "say" ? reading.text : "";
	};
	assert.equal(name("munster cheese"), "Munster");
	assert.equal(name("the Manx language"), "Manx");
	assert.equal(name("Democratic Republic of"), "Say the whole name.");
	assert.equal(name("the mozzarella di"), "Say the whole name.");
	assert.equal(name("dr congo"), "DR Congo");
	assert.equal(name("democratic republic of congo"), "Democratic Republic of the Congo");
});

test("a word that only resembles a short name isn't called a misspelling", () => {
	const some = list({ id: "some", one: "animal", source: ["https://example.com"], checked: "2026-12-22", facts: {}, names: "\n*Oyster\n*Giraffe\n*Chimpanzee\n" });
	const says = (typed: string) => {
		const reading = read(question("long animals", { animals: some }), typed);
		return reading.kind === "say" ? reading.text : reading.kind;
	};
	assert.equal(says("toaster"), "Not on our list.");
	assert.equal(says("gurafe"), "lay");
	assert.equal(says("gurfe"), "So close. Check the spelling.");
	assert.equal(says("chimpansey"), "lay");
});
