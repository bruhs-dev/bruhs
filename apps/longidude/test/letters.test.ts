import assert from "node:assert/strict";
import { test } from "node:test";
import { lists } from "../src/data/lists/index.ts";
import { letters, size, spread } from "../src/game/letters.ts";
import { FONT, shapeOf } from "../src/world/glyphs.ts";

/** The raft as it's laid out, with a bare float as "_". */
const raft = (name: string) => {
	const row: string[] = [];
	for (const { mark, at } of spread(name)) row[at] = mark;
	return Array.from(row, (mark) => mark ?? "_").join("");
};

test("there's a bare float between words, and it's worth nothing", () => {
	assert.equal(raft("Great white shark"), "GREAT_WHITE_SHARK");
	assert.equal(size("Great white shark"), 15);
	assert.equal(raft("7 Up"), "7_UP");
	assert.equal(raft("Lion"), "LION");
});

test("a space at either end lays nothing, however many there are", () => {
	assert.equal(raft("great "), "GREAT");
	assert.equal(raft("  great   white"), "GREAT_WHITE");
	assert.equal(raft("the Gambia"), "GAMBIA");
	assert.equal(raft(" - "), "");
	assert.equal(raft(""), "");
});

test("apostrophes and full stops close up, and any other marks are one bare float", () => {
	assert.equal(raft("Cooper's hawk"), "COOPERS_HAWK");
	assert.equal(raft("Washington D.C."), "WASHINGTON_DC");
	assert.equal(raft("Bat-eared fox"), "BAT_EARED_FOX");
	assert.equal(raft("M&M's"), "M_MS");
	assert.equal(raft("Good & Plenty"), "GOOD_PLENTY");
	assert.equal(raft("Monsters, Inc."), "MONSTERS_INC");
	assert.equal(raft("Rock 'n' roll"), "ROCK_N_ROLL");
});

test("an accent is part of its letter, even one that can't be written as one", () => {
	assert.equal(raft("Cafe\u0301 noir"), "CAFÉ_NOIR");
	assert.equal(raft("ax\u0302a"), "AXA");
});

test("the marks that look like apostrophes aren't letters", () => {
	assert.equal(size("Qʼuqʼumatz"), 8);
	assert.equal(size("Ōteʻa"), 4);
	assert.equal(raft("Qʼuqʼumatz"), "QUQUMATZ");
});

test("every letter on the lists has a picture of its own", () => {
	const marks = new Set(Object.values(lists).flatMap(({ entries }) => entries.flatMap(({ names }) => names.flatMap(({ name }) => letters(name)))));
	assert.deepEqual([...marks].filter((mark) => /\p{L}/u.test(mark) && shapeOf(mark) === null), []);
	assert.deepEqual(letters("Łódź").map(shapeOf), [FONT["L"], FONT["O"], FONT["D"], FONT["Z"]]);
	assert.deepEqual(["Đ", "Æ", "Ŋ"].map(shapeOf), [FONT["D"], FONT["A"], FONT["N"]]);
});
