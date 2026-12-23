import assert from "node:assert/strict";
import { test } from "node:test";
import { clock, dateOf, dayNumber, months, untilTomorrow } from "../src/game/calendar.ts";
import { NAMES, ORDER, SIXES, STARTS, type Way, bearing, courseOn, degreesOf, landOf, legOf } from "../src/game/lands.ts";
import type { Question } from "../src/game/question.ts";
import { type Play, type Round, answer, farOf, gradeOf, isFinished, ladder, pointsOf, rank, rate, standing } from "../src/game/rules.ts";
import { type Save, bestStreak, counts, emptySave, farthest, keep, movedOn, playOf, readSave, sailed, streak, takeIn } from "../src/game/save.ts";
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
	assert.deepEqual([100, 99, 90, 89, 70, 69, 50, 49, 1, 0].map((points) => rate(points).name), ["Rocket", "Speedboat", "Speedboat", "Sailboat", "Sailboat", "Canoe", "Canoe", "Driftwood", "Driftwood", "Driftwood"]);
});

test("the scene makes as much of an answer as its rating does", () => {
	assert.deepEqual([0, 49, 50, 69, 70, 89, 90, 99, 100].map(gradeOf), [0, 0, 1, 1, 2, 2, 3, 3, 4]);
});

test("the ladder has one answer to a rating, the best at the top and the player's own in its place", () => {
	const rows = ladder(ask(true), "Wolf");
	assert.deepEqual(rows.map(({ name, rating, mine }) => [rating.name, name, mine]), [["Rocket", "Crocodile", false], ["Speedboat", "Donkey", false], ["Sailboat", "Wolf", true], ["Driftwood", "Ape", false]]);
	assert.deepEqual(ladder(ask(true), null).filter(({ mine }) => mine), []);
	assert.deepEqual(ladder(ask(true), "Wolf"), rows);
	assert.equal(standing(ask(true), "Crocodile"), "9 letters. Nothing on our list has more.");
	assert.equal(standing(ask(true), "Donkey"), "6 letters. 1 of 10 has more.");
	assert.equal(standing(ask(false), "Donkey"), "6 letters. 7 of 10 have fewer.");
});

test("six answers end a voyage of the first days, and a seventh changes nothing", () => {
	let play: Play = { day: 1, way: "east", rounds: [] };
	for (const name of ["Crocodile", "Donkey", null, "Lion", "Ape", "Wolf"]) play = answer(play, ask(true), name);
	assert.ok(isFinished(play.rounds, 1));
	assert.equal(pointsOf(play.rounds), 350);
	assert.equal(answer(play, ask(true), "Crocodile"), play);
	const share = shareText(1, { east: play.rounds, west: [] }, "bruhs.io/longidude");
	assert.equal(share, "Longidude 1\n105° east, Persimmon Canyon\n🚀🚤⚓️⛵🪵⛵\nbruhs.io/longidude");
	assert.doesNotMatch(share, /croc|lion/i);
	assert.deepEqual(shareText(1, { east: play.rounds, west: six(0) }, "x").split("\n").slice(1, 5), ["105° east, Persimmon Canyon", "🚀🚤⚓️⛵🪵⛵", "0° west, Pandan Bay", "⚓️⚓️⚓️⚓️⚓️⚓️"]);
});

test("every day after the first ones takes seven, and is worth as much of the way round", () => {
	const [old, now] = [SIXES, SIXES + 1];
	const all = (many: number, points: number): Round[] => Array.from({ length: many }, () => ({ name: "Ox", points }));
	assert.ok(isFinished(all(6, 50), old) && !isFinished(all(6, 50), now) && isFinished(all(7, 50), now));
	assert.deepEqual([courseOn(old), courseOn(now)], [600, 700]);
	assert.deepEqual([farOf(all(6, 100), old), farOf(all(7, 100), now)], [180, 180]);
	// The first land after the bay begins at the same degree on both, and no point early.
	for (const [day, points] of [[old, 60], [now, 70]] as const) assert.deepEqual([points - 1, points].map((sailed) => legOf(degreesOf(sailed, day))), [0, 1]);
	const save: Save = { ...emptySave(), days: { [old]: { east: all(6, 50), west: [] }, [now]: { east: all(7, 40), west: [] } } };
	assert.equal(streak(save.days, now), 2);
	assert.equal(farthest(save.days, "east"), 90);
	assert.equal(sailed(save.days), 162);
	assert.deepEqual(readSave(JSON.stringify(save)), save);
	assert.equal(shareText(now, { east: all(7, 40), west: [] }, "x"), `Longidude ${now}\n72° east, Blueberry Ice\n🪵🪵🪵🪵🪵🪵🪵\nx`);
	// Seven answers on a day that had six is a damaged save.
	assert.equal(readSave(JSON.stringify({ ...save, days: { [old]: { east: all(7, 50), west: [] } } })).days[old], undefined);
});

test("the lands come in order, and a perfect voyage ends half way round the world", () => {
	assert.equal(landOf("east", 0), "pandan");
	assert.equal(legOf(17.9), 0);
	assert.equal(landOf("east", 18), "durian");
	assert.equal(landOf("west", 18), "rambutan");
	assert.equal(landOf("west", 180), "mangosteen");
	assert.equal(bearing("west", 180), "180° west");
	assert.equal(bearing("east", 0), "0°");
	assert.deepEqual([...new Set(Object.values(ORDER).flat())].sort(), Object.keys(NAMES).sort());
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

test("the lantern is dark until a voyage is finished today, and the streak still stands", () => {
	assert.deepEqual([streak(done(3, 4), 5), counts(done(3, 4), 5)], [2, false]);
	assert.deepEqual([streak(done(3, 4, 5), 5), counts(done(3, 4, 5), 5)], [3, true]);
	assert.equal(counts({ 5: { east: six(20), west: [], late: ["east"] } }, 5), false);
});

test("missing a day never takes anything off the map", () => {
	const days: Save["days"] = { 1: { east: six(90), west: six(40) }, 2: { east: six(80), west: [] }, 9: { east: six(30).slice(0, 2), west: [] } };
	assert.equal(farthest(days, "east"), 27);
	assert.equal(farthest(days, "east", 1), 24);
	assert.equal(farthest(days, "west", 1), 0);
	assert.equal(Math.round(sailed(days)), 71);
});

test("a damaged save is dropped piece by piece, never thrown on", () => {
	for (const text of [null, "", "{", "[]", "null", '{"v":1,"days":{"1":[]}}']) assert.deepEqual(readSave(text), emptySave());
	const fine = { name: "Bee", points: 11 };
	const days = { 1: { east: [fine], west: [{ ...fine, points: 101 }] }, x: { east: [fine] }, 2: { east: [{ ...fine, name: 3 }] }, 3: [], 4: { west: Array(7).fill(fine) }, 5: { west: [fine] } };
	assert.deepEqual(readSave(JSON.stringify({ v: 2, days, sound: false, muted: "yes" })), { v: 2, days: { 1: { east: [fine], west: [] }, 5: { east: [], west: [fine] } }, muted: false });
	assert.equal(readSave(JSON.stringify({ v: 2, days, muted: true })).muted, true);
	const save = keep({ ...emptySave(), muted: true }, { day: 4, way: "west", rounds: [fine] });
	assert.deepEqual(readSave(JSON.stringify(save)), save);
});

test("a finished voyage stays finished, whatever an old tab does, and the two ways don't touch each other", () => {
	const save = { ...emptySave(), days: done(1, 2, 3) };
	assert.ok(isFinished(playOf(save, 2, "east").rounds, 2));
	assert.equal(keep(save, { day: 2, way: "east", rounds: [{ name: null, points: 0 }] }), save);
	const both = keep(save, { day: 2, way: "west", rounds: [{ name: "Ox", points: 100 }] });
	assert.equal(playOf(both, 2, "west").rounds.length, 1);
	assert.equal(playOf(both, 2, "east").rounds.length, 6);
});

test("a past day moves the map and never mends the streak", () => {
	const play = (day: number, way: "east" | "west"): Play => ({ day, way, rounds: six(80) });
	const missed: Save = { ...emptySave(), days: done(1, 3) };
	assert.equal(streak(missed.days, 3), 1);
	const filled = keep(missed, play(2, "west"), true);
	assert.deepEqual(filled.days[2]?.late, ["west"]);
	assert.equal(streak(filled.days, 3), 1);
	assert.equal(bestStreak(filled.days), 1);
	assert.equal(farthest(filled.days, "west"), 24);
	assert.equal(sailed(filled.days), sailed(missed.days) + 24);
	// The other voyage of a day that was played in time takes nothing away from it.
	const both = keep(filled, play(3, "west"), true);
	assert.equal(streak(both.days, 3), 1);
	// It lasts through a reload, whatever else has got into it.
	assert.deepEqual(readSave(JSON.stringify(filled)), filled);
	const odd = JSON.parse(JSON.stringify(filled));
	odd.days[2].late = ["west", "north", 4];
	assert.deepEqual(readSave(JSON.stringify(odd)).days[2]?.late, ["west"]);
	odd.days[2].late = "west";
	assert.equal(readSave(JSON.stringify(odd)).days[2]?.late, undefined);
});

test("the calendar has every month since the first day, with the newest first", () => {
	assert.equal(dateOf(1, "2026-12-22").toISOString().slice(0, 10), "2026-12-22");
	assert.equal(dateOf(11, "2026-12-22").toISOString().slice(0, 10), "2027-01-01");
	const list = months(45, "2026-12-22");
	const shape = list.map(({ name, days }) => [name, days[0], days.at(-1), days.length]);
	assert.deepEqual(shape, [
		["February 2027", 45, 42, 4],
		["January 2027", 41, 11, 31],
		["December 2026", 10, 1, 10],
	]);
	assert.deepEqual(months(1, "2027-03-01"), [{ name: "March 2027", days: [1] }]);
	assert.deepEqual(months(0, "2026-12-22"), []);
});

test("a voyage has moved on only if there are more rounds of that one", () => {
	const upTo = (rounds: number, day = 3, way: Way = "east"): Save => keep(emptySave(), { day, way, rounds: Array.from({ length: rounds }, () => ({ name: "kiwi", points: 9 })) });
	assert.equal(movedOn(upTo(1), upTo(2), 3, "east"), true);
	assert.equal(movedOn(upTo(0), upTo(1), 3, "east"), true);
	assert.equal(movedOn(upTo(1), upTo(2), 3, "west"), false);
	assert.equal(movedOn(upTo(1), upTo(2), 4, "east"), false);
	assert.equal(movedOn(upTo(2), upTo(2), 3, "east"), false);
	assert.equal(movedOn(upTo(2), upTo(1), 3, "east"), false);
});

test("voyages from outside join the save, and it's the same save if they add nothing", () => {
	const kiwi = { name: "kiwi", points: 9 };
	const save: Save = { v: 2, days: { 3: { east: [kiwi], west: [] } }, muted: true };
	assert.equal(takeIn(save, {}), save);
	assert.equal(takeIn(save, { 3: { east: [{ ...kiwi }], west: [] } }), save);
	assert.deepEqual(takeIn(save, { 3: { east: [], west: [kiwi] }, 4: { east: [kiwi], west: [], late: ["east"] } }), {
		v: 2,
		days: { 3: { east: [kiwi], west: [kiwi] }, 4: { east: [kiwi], west: [], late: ["east"] } },
		muted: true,
	});
});
