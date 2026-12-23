import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";
import { ORDER } from "../src/game/lands.ts";
import { type Ctx, dress } from "../src/world/ink.ts";
import { AT_HOME, clear, DIVE, GRAVITY, HABITS, type Jumper, jumper, launchOf, surfacing, TALL, WIDE } from "../src/world/jumpers.ts";
import { hung, mark, marking, touched } from "../src/world/marks.ts";
import { type Noise, notes } from "../src/world/notes.ts";
import { guestOf, hatOn } from "../src/world/secrets.ts";

const { colors } = createRequire(import.meta.url)("@bruhs/theme/tokens.json") as { colors: Record<string, { hex: string }> };
const cast = Object.keys(HABITS) as Jumper[];

test("what jumps keeps clear of the raft", () => {
	for (const w of [260, 390, 720]) for (const [from, to] of [[78, 109], [90, 200], [20, 250]] as const) for (const who of cast) for (let pick = 0; pick <= 1; pick += 0.05) {
		const { span } = HABITS[who];
		const x = clear(w, from, to, span, pick);
		if (x === null) continue;
		const [left, right] = [x - WIDE / 2, x + span + WIDE / 2];
		assert.ok(right <= from || left >= to, `${who} at ${x} on ${w} hits ${from} to ${to}`);
		assert.ok(left >= 0 && right <= w);
	}
	assert.equal(clear(260, 4, 256, 40, 0.5), null);
});
test("a jump is as high and as long as it says", () => {
	for (const who of cast) {
		const { vy, vx } = launchOf(HABITS[who]);
		assert.ok(Math.abs(vy ** 2 / (2 * GRAVITY) - HABITS[who].high) < 0.01);
		assert.ok(Math.abs((vx * 2 * vy) / GRAVITY - HABITS[who].span) < 0.01);
	}
});
test("every land has a jumper of its own", () => {
	const lands = [...new Set([...ORDER.east, ...ORDER.west])];
	assert.equal(new Set(lands.map((land) => AT_HOME[land])).size, lands.length);
});
test("every jumper is drawn in the theme's colors, with room round it", () => {
	const real = new Set(Object.values(colors).map(({ hex }) => hex));
	dress(Object.fromEntries(Object.entries(colors).map(([name, { hex }]) => [name, hex])));
	let drawn: { x: number; y: number; ink: string }[] = [];
	const g = { fillStyle: "", fillRect(x: number, y: number) { drawn.push({ x, y, ink: this.fillStyle }); } };
	Object.assign(globalThis, { document: { createElement: () => ({ getContext: () => g }) } });
	for (const who of cast) {
		drawn = [];
		jumper(who);
		assert.ok(drawn.length > 150, `${who} is hardly there`);
		for (const { x, y, ink } of drawn) {
			assert.ok(x >= 0 && y >= 0 && x < WIDE && y < TALL, `${who} is cut off`);
			assert.match(ink, /^#[0-9a-f]{6}$/i);
		}
		assert.ok(drawn.filter(({ ink }) => real.has(ink)).length > drawn.length / 2);
	}
});
test("the whale begins and ends under the water", () => {
	for (const t of [0, DIVE]) assert.deepEqual([surfacing(t).back, surfacing(t).tail], [0, 0]);
	assert.equal(surfacing(3).back, 1);
	assert.ok(surfacing(5.6).tail > 0.9);
});
test("animals come when they're typed, however they're typed", () => {
	assert.equal(guestOf("  Sea-Turtle "), "turtle");
	assert.equal(guestOf("WHALE"), "whale");
	assert.equal(guestOf("seagull"), "birds");
	for (const text of ["", "wha", "carpet", "constructor"]) assert.equal(guestOf(text), null);
});
test("the hats come out on their days", () => {
	const on = (month: number, day: number) => hatOn(new Date(2026, month - 1, day));
	assert.deepEqual([on(12, 19), on(12, 20), on(12, 26), on(12, 27)], [null, "santa", "santa", null]);
	assert.deepEqual([on(12, 30), on(12, 31), on(1, 1), on(1, 2)], [null, "party", "party", null]);
	assert.deepEqual([on(10, 28), on(10, 29), on(10, 31), on(11, 1)], [null, "witch", "witch", null]);
});
test("a picked fruit is left out, and the rest keep their numbers", () => {
	const g = {} as Ctx;
	const paint = () => { for (const x of [10, 40, 70]) hung(g, "durian", x, 20); mark(g, { kind: "lamp", x: 100, y: 20, r: 10 }); };
	const numbers = (marks: ReturnType<typeof marking>) => marks.map((each) => (each.kind === "fruit" ? each.n : each.kind));
	assert.deepEqual(numbers(marking(g, paint)), [0, 1, 2, "lamp"]);
	assert.deepEqual(numbers(marking(g, paint, new Set([1]))), [0, 2, "lamp"]);
	// Fruit drawn anywhere but a place can't be picked, and is always there.
	assert.equal(hung(g, "durian", 0, 0), true);
});
test("a finger gets the nearest thing, if anything is near", () => {
	const marks = marking({} as Ctx, () => {});
	const lamp = (x: number) => ({ kind: "lamp", x, y: 0, r: 6 }) as const;
	assert.equal(touched(marks, 0, 0), null);
	assert.equal(touched([lamp(0), lamp(12)], 7, 0)?.x, 12);
	assert.equal(touched([lamp(0), lamp(12)], 30, 0), null);
});
test("everything that answers makes a sound", () => {
	const noises: Noise[] = [{ kind: "stone" }, { kind: "latch" }, { kind: "chirp" }, { kind: "spout" }, { kind: "whale" }, { kind: "bell", step: 0 }, { kind: "bell", step: 14 }];
	for (const noise of noises) for (const { pitch, long, loud } of notes(noise)) assert.ok(pitch > 30 && pitch < 12000 && long > 0 && loud > 0 && loud < 1);
});
