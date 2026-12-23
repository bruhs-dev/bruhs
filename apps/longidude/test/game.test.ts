import assert from "node:assert/strict";
import { test } from "node:test";
import { clock, dayNumber, untilTomorrow } from "../src/game/calendar.ts";
import { COURSE, NAMES, ORDER, STARTS, bearing, landOf, legOf } from "../src/game/lands.ts";
import type { Question } from "../src/game/question.ts";
import { type Play, type Round, answer, isFinished, ladder, pointsOf, rank, rate, standing } from "../src/game/rules.ts";
import { type Save, bestStreak, emptySave, farthest, keep, playOf, readSave, sailed, streak } from "../src/game/save.ts";
import { shareText } from "../src/game/share.ts";

/** Ten things: two of three letters, five of four, two of six and one of nine. */
const COUNTS = [0, 0, 0, 2, 5, 0, 2, 0, 0, 1];
const ask = (long: boolean, known = ["Crocodile", "Donkey", "Lion", "Wolf", "Ape"]) => ({ id: `${long ? "long" : "short"} things`, long, counts: COUNTS, known }) as Question;
const six = (points: number): Round[] => Array.from({ length: 6 }, (_, at) => ({ name: null, points: at === 0 ? points : 0 }));
const done = (...list: number[]): Save["days"] => Object.fromEntries(list.map((day) => [day, { east: six(20), west: [] }]));

test("the day changes at the player's own midnight, across a clock change too", () => {
	assert.equal(dayNumber(new Date(2026, 11, 22, 23, 59, 59), "2026-12-22"), 1);
	assert.equal(dayNumber(new Date(2026, 11, 23, 0, 0, 0), "2026-12-22"), 2);
	assert.equal(dayNumber(new Date(2027, 6, 1, 0, 30), "2026-12-22"), 192);
	assert.equal(dayNumber(new Date(2026, 11, 21), "2026-12-22"), 0);
	assert.equal(untilTomorrow(new Date(2026, 11, 22, 23, 59, 0)), 60_000);
	assert.equal(clock(3_725_000), "1:02:05");
});

test("points are the share of the list an answer beats or matches, and only the best gets 100", () => {
	assert.deepEqual(rank(ask(true), "Crocodile"), { name: "Crocodile", letters: 9, beaten: 0, of: 10, points: 100 });
	assert.equal(rank(ask(true), "Donkey").points, 90);
	assert.equal(rank(ask(true), "Lion").points, 70);
	assert.equal(rank(ask(true), "Ape").points, 20);
	assert.equal(rank(ask(false), "Ape").points, 100);
	assert.equal(rank(ask(false), "Lion").points, 80);
	assert.equal(rank(ask(false), "Crocodile").points, 10);
	// A name longer than any the list counts still can't pass 100, and the last of a long list still gets a point.
	assert.equal(rank(ask(true), "Hippopotamus").points, 100);
	const many = { long: true, counts: [0, 1, 999] };
	assert.equal(rank(many, "A").points, 1);
	assert.equal(rank({ long: true, counts: [0, 0, 999, 1] }, "Ox").points, 99);
});

test("the ratings meet with no gaps", () => {
	assert.deepEqual([100, 99, 80, 79, 60, 59, 40, 39, 1, 0].map((points) => rate(points).name), ["Perfect", "Excellent", "Excellent", "Great", "Great", "OK", "OK", "Weak", "Weak", "Weak"]);
});

test("the ladder has one answer to a rating, the best at the top and the player's own in its place", () => {
	const rows = ladder(ask(true), "Wolf");
	assert.deepEqual(rows.map(({ name, rating, mine }) => [rating.name, name, mine]), [["Perfect", "Crocodile", false], ["Excellent", "Donkey", false], ["Great", "Wolf", true], ["Weak", "Ape", false]]);
	assert.deepEqual(ladder(ask(true), null).filter(({ mine }) => mine), []);
	assert.deepEqual(ladder(ask(true), "Wolf"), rows);
	assert.equal(standing(ask(true), "Crocodile"), "9 letters. Nothing on our list has more.");
	assert.equal(standing(ask(true), "Donkey"), "6 letters. 1 of 10 has more.");
	assert.equal(standing(ask(false), "Donkey"), "6 letters. 7 of 10 have fewer.");
});

test("six answers end a voyage, and a seventh changes nothing", () => {
	let play: Play = { day: 1, way: "east", rounds: [] };
	for (const name of ["Crocodile", "Donkey", null, "Lion", "Ape", "Wolf"]) play = answer(play, ask(true), name);
	assert.ok(isFinished(play.rounds));
	assert.equal(pointsOf(play.rounds), 350);
	assert.equal(answer(play, ask(true), "Crocodile"), play);
	const share = shareText(12, { east: play.rounds, west: [] }, "bruhs.io/longidude");
	assert.equal(share, "Longidude 12\n105° east\n🟨🟪⬛🟦🟫🟦\nbruhs.io/longidude");
	assert.doesNotMatch(share, /croc|lion/i);
	assert.equal(shareText(12, { east: play.rounds, west: six(0) }, "x").split("\n")[3], "0° west");
});

test("the lands come in order, and a perfect voyage ends half way round the world", () => {
	assert.equal(landOf("east", 0), "pandan");
	assert.equal(legOf(59), 0);
	assert.equal(landOf("east", 60), "durian");
	assert.equal(landOf("west", 60), "persimmon");
	assert.equal(landOf("west", COURSE), "mangosteen");
	assert.equal(bearing("west", COURSE), "180° west");
	assert.equal(bearing("east", 0), "0°");
	for (const order of Object.values(ORDER)) assert.deepEqual([...order].sort(), Object.keys(NAMES).sort());
	assert.equal(STARTS.length, 7);
});

test("one finished voyage counts a day for the streak, and half of one doesn't", () => {
	assert.equal(streak({}, 5), 0);
	assert.equal(streak(done(3, 4), 5), 2);
	assert.equal(streak(done(3, 4, 5), 5), 3);
	assert.equal(streak(done(1, 2, 3), 5), 0);
	assert.equal(streak({ ...done(3), 4: { east: [], west: six(9) } }, 5), 2);
	assert.equal(streak({ ...done(3), 4: { east: six(9).slice(0, 5), west: [{ name: null, points: 0 }] } }, 5), 0);
	assert.equal(bestStreak(done(1, 2, 3, 7, 8)), 3);
	assert.equal(bestStreak({}), 0);
});

test("missing a day never takes anything off the map", () => {
	const days: Save["days"] = { 1: { east: six(90), west: six(40) }, 2: { east: six(80), west: [] }, 9: { east: six(30).slice(0, 2), west: [] } };
	assert.equal(farthest(days, "east"), 90);
	assert.equal(farthest(days, "east", 1), 80);
	assert.equal(farthest(days, "west", 1), 0);
	assert.equal(sailed(days), 240);
});

test("a damaged save is dropped piece by piece, never thrown on", () => {
	for (const text of [null, "", "{", "[]", "null", '{"v":1,"days":{"1":[]}}']) assert.deepEqual(readSave(text), emptySave());
	const fine = { name: "Bee", points: 11 };
	const days = { 1: { east: [fine], west: [{ ...fine, points: 101 }] }, x: { east: [fine] }, 2: { east: [{ ...fine, name: 3 }] }, 3: [], 4: { west: Array(7).fill(fine) }, 5: { west: [fine] } };
	assert.deepEqual(readSave(JSON.stringify({ v: 2, days, sound: "yes" })), { v: 2, days: { 1: { east: [fine], west: [] }, 5: { east: [], west: [fine] } }, sound: false });
	const save = keep({ ...emptySave(), sound: true }, { day: 4, way: "west", rounds: [fine] });
	assert.deepEqual(readSave(JSON.stringify(save)), save);
});

test("a finished voyage stays finished, whatever an old tab does, and the two ways don't touch each other", () => {
	const save = { ...emptySave(), days: done(1, 2, 3) };
	assert.ok(isFinished(playOf(save, 2, "east").rounds));
	assert.equal(keep(save, { day: 2, way: "east", rounds: [{ name: null, points: 0 }] }), save);
	const both = keep(save, { day: 2, way: "west", rounds: [{ name: "Ox", points: 100 }] });
	assert.equal(playOf(both, 2, "west").rounds.length, 1);
	assert.equal(playOf(both, 2, "east").rounds.length, 6);
});
