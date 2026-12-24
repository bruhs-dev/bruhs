import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { standing } from "../src/world/dock.ts";
import { B, DECK, SEAT } from "../src/world/rigging.ts";
import { WAITING } from "../src/world/waiting.ts";

// It has numbers of its own so that the page doesn't load the raft's code to show it.
test("the loading screen's raft is laid out like the real one", () => {
	assert.equal(WAITING.first, SEAT);
	assert.equal(WAITING.apart, B);
	assert.equal(WAITING.line, WAITING.deck + DECK);
	const tallest = Math.max(...[...WAITING.word].map((_, i) => Math.round(standing(i, WAITING.word.length))));
	assert.equal(WAITING.sail.tall, tallest);
});

test("its picture is small enough to come with the page", () => {
	assert.ok(readFileSync(new URL("../src/world/waiting.png", import.meta.url)).length < 2048);
});

test("no letter comes twice in the word, since each sail goes by its letter", () => {
	assert.equal(new Set(WAITING.word).size, WAITING.word.length);
});
