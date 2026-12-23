import assert from "node:assert/strict";
import { test } from "node:test";
import { type Count, MOST, Tally, countsOf, playerOf } from "../src/game/counts.ts";
import type { Round } from "../src/game/rules.ts";

const round = (points: number): Round => ({ name: "yak", points });
const start: Count = { kind: "start", day: 9, way: "east", late: false };
const said = (init: RequestInit | undefined) => JSON.parse((init?.body as URLSearchParams).get("counts") ?? "") as Count[];

test("a player is counted with the first answer of a day, as new, back or again", () => {
	const played = { east: [round(50)], west: [] };
	assert.equal(playerOf({}, 5, false), "new");
	assert.equal(playerOf({ 4: played }, 5, false), "back");
	assert.equal(playerOf({ 2: played }, 5, false), "again");
	// The other way was begun, so this is the same player's second voyage.
	assert.equal(playerOf({ 5: played }, 5, false), null);
	assert.equal(playerOf({}, 5, true), null);
});
test("an answer is counted by its points and never by what it said", () => {
	const [count, ...more] = countsOf({ day: 9, way: "west", rounds: [round(80), round(35)] }, "short animals fly", { late: false, ranOut: true, player: null });
	assert.deepEqual(count, { kind: "answer", day: 9, way: "west", late: false, question: "short animals fly", at: 1, points: 35, ranOut: false, player: null });
	assert.deepEqual(more, []);
});
test("skipping and running out of time are told apart", () => {
	const none = { day: 9, way: "east" as const, rounds: [{ name: null, points: 0 }] };
	const of = (ranOut: boolean) => countsOf(none, "long animals", { late: false, ranOut, player: "new" })[0];
	assert.deepEqual([of(true), of(false)].map((each) => each?.kind === "answer" && [each.points, each.ranOut]), [[null, true], [null, false]]);
});
test("the last answer finishes the voyage, with its share of a perfect one", () => {
	const ending = (day: number, rounds: Round[]) => countsOf({ day, way: "east", rounds }, "long animals", { late: false, ranOut: false, player: null }).at(-1);
	assert.deepEqual(ending(9, Array.from({ length: 7 }, () => round(100))), { kind: "finish", day: 9, way: "east", late: false, percent: 100 });
	assert.equal(ending(9, Array.from({ length: 6 }, () => round(100)))?.kind, "answer");
	// The first days have six questions. All but perfect isn't rounded up to perfect.
	const near = ending(2, [...Array.from({ length: 5 }, () => round(100)), round(99)]);
	assert.equal(near?.kind === "finish" && near.percent, 99);
});
test("counts go together, once, with nothing about the player", async () => {
	const sent: RequestInit[] = [];
	const tally = new Tally("https://api.test/", async (_, init) => { sent.push(init ?? {}); return new Response(); });
	tally.add(start, start);
	tally.add({ ...start, kind: "share" });
	await tally.flush();
	await tally.flush();
	assert.equal(sent.length, 1);
	assert.deepEqual(said(sent[0]), [start, { ...start, kind: "share" }]);
	assert.equal(sent[0]?.credentials, "omit");
	assert.equal(sent[0]?.keepalive, true);
});
test("what couldn't be sent goes with the next ones, up to what the API takes", async () => {
	let online = false;
	const sent: Count[][] = [];
	const tally = new Tally("https://api.test/", async (_, init) => { if (!online) throw new TypeError("offline"); sent.push(said(init)); return new Response(); });
	tally.add(start);
	await tally.flush();
	online = true;
	for (let day = 10; day < 80; day++) tally.add({ ...start, day });
	await tally.flush();
	assert.equal(sent[0]?.length, MOST);
	assert.deepEqual(sent[0]?.[0], start);
});
test("without an address nothing is sent", async () => {
	const tally = new Tally(null, async () => assert.fail());
	tally.add(start);
	await tally.flush();
});
