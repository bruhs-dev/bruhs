import assert from "node:assert/strict";
import { test } from "node:test";
import { Heap, Kind, Matter, type World } from "../src/world/matter.ts";
import { Ripples } from "../src/world/ripples.ts";
import { grown, pixel } from "../src/world/size.ts";
import { gone } from "../src/world/veil.ts";

/** A sea with one flat raft on it, from 0 to 20 across and 10 high. */
function sea(): { world: World; heap: Heap } {
	const heap = new Heap(20);
	heap.base.fill(10);
	return {
		heap,
		world: { wind: 0, from: -100, to: 100, wave: () => 0, ripple: () => {}, under: (x) => (x >= 0 && x < 20 ? { heap, i: Math.floor(x) } : null) },
	};
}
const run = (matter: Matter, world: World, seconds: number) => {
	for (let time = 0; time < seconds; time += 1 / 60) matter.step(1 / 60, time, world);
};

test("what falls on the raft rests on it, and what misses goes into the sea and is gone", () => {
	const { world, heap } = sea();
	const matter = new Matter();
	for (let i = 0; i < 12; i++) matter.add(Kind.grain, 4 + i, 60, 0, 0, 1, 20);
	for (let i = 0; i < 12; i++) matter.add(Kind.grain, -40 - i, 60, 0, 0, 1, 20);
	run(matter, world, 8);
	assert.equal(matter.n, 0);
	assert.ok(heap.tall.reduce((sum, tall) => sum + tall, 0) >= 9);
});

test("a heap slides until it's flat enough, and loses nothing that isn't told", () => {
	const heap = new Heap(20);
	for (let i = 0; i < 6; i++) assert.ok(heap.add(10, 7));
	assert.equal(heap.add(10, 7), false);
	let off = 0;
	for (let beat = 0; beat < 400; beat++) heap.settle(beat, () => (off += 1));
	assert.equal(heap.tall.reduce((sum, tall) => sum + tall, 0) + off, 6);
	for (let i = 1; i < 19; i++) assert.ok(Math.abs((heap.tall[i] ?? 0) - (heap.tall[i + 1] ?? 0)) < 2);
});

test("there is only so much loose stuff at once", () => {
	const matter = new Matter();
	for (let i = 0; i < 20_000; i++) matter.add(Kind.spark, 0, 50, 0, 0, 1, 1);
	assert.ok(matter.n < 10_000);
	run(matter, sea().world, 2);
	assert.equal(matter.n, 0);
});

test("a ripple spreads, stays within bounds however hard the water is hit, and dies away", () => {
	const ripples = new Ripples();
	ripples.fit(300, 100, 300);
	for (let i = 0; i < 200; i++) {
		ripples.push(150, 180, 5, 3);
		ripples.step();
	}
	assert.ok(ripples.height.every((height) => Number.isFinite(height) && Math.abs(height) <= 1));
	assert.notEqual(ripples.at(210, 180), 0);
	for (let i = 0; i < 1500; i++) ripples.step();
	assert.ok(ripples.height.every((height) => Math.abs(height) < 0.02));
});

test("the scene fills any window without the raft getting lost in it", () => {
	for (const [width, height, ratio, px] of [[390, 844, 3, 5 / 3], [320, 568, 2, 1.5], [768, 1024, 2, 2], [1280, 720, 1, 2], [1525, 1033, 2, 2.5], [1920, 1080, 1, 3], [2560, 1440, 1, 4], [3440, 1440, 1, 4]] as const) {
		assert.equal(pixel(width, height, ratio), px, `${width} by ${height}`);
		// Whole screen pixels, or the art comes out uneven.
		assert.ok(Math.abs(px * ratio - Math.round(px * ratio)) < 1e-9);
	}
	assert.deepEqual([1.5, 2, 2.5, 4].map(grown), [1, 1, 1.25, 2]);
});

test("the old picture is all there when setting out and all gone at the end, and a block that's gone stays gone", () => {
	for (const along of [0, 0.25, 0.5, 0.75, 1]) {
		for (let x = 0; x < 4; x++) {
			for (let y = 0; y < 4; y++) {
				const over = Array.from({ length: 21 }, (_, i) => gone(along, x, y, i / 20));
				assert.equal(over[0], false);
				assert.equal(over[20], true);
				assert.equal(over.indexOf(true), over.lastIndexOf(false) + 1);
			}
		}
	}
	// What's behind the raft goes first.
	assert.ok(gone(0, 1, 1, 0.4) && !gone(1, 1, 1, 0.4));
});
