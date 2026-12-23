import assert from "node:assert/strict";
import { test } from "node:test";
import { R } from "../src/world/bruh.ts";
import { berth, leap, over } from "../src/world/dock.ts";
import { B, SEAT } from "../src/world/rigging.ts";
import { pixel } from "../src/world/size.ts";

test("the rafts are moored either side of the jetty, the same distance off, and fit the narrowest phone", () => {
	for (const w of [214, 260, 640]) {
		const [west, east] = [berth("west", w), berth("east", w)];
		assert.equal(east.to - east.from, SEAT + 4 * B);
		assert.equal(w - west.from, east.to);
		assert.equal(w - west.to, east.from);
		assert.ok(west.from >= 2 && east.to <= w - 2);
		// The Bruh has room to stand between them.
		assert.ok(east.from - west.to >= 2 * R + 8);
		assert.equal(east.seat, east.from);
		assert.equal(west.seat, west.to - SEAT);
	}
});

test("the Bruh crouches, leaves the jetty, and lands on the seat", () => {
	assert.deepEqual(leap(0, 100, 140), { x: 100, up: 0, squash: 0 });
	const crouched = leap(0.25, 100, 140);
	assert.ok(crouched.x === 100 && crouched.up === 0 && crouched.squash > 0.1);
	const flying = leap(0.65, 100, 140);
	assert.ok(flying.up > 12 && flying.x > 110 && flying.x < 130 && flying.squash < 0);
	const down = leap(1, 100, 140);
	assert.ok(down.x === 140 && down.up === 0);
	assert.equal(leap(1.4, 100, 140).x, 140);
});

test("both rafts fit across any window, however big its pixels are", () => {
	for (const width of [320, 360, 390, 480, 561, 768]) for (const ratio of [1, 1.25, 1.5, 2, 3]) {
		const w = Math.ceil(width / pixel(width, 700, ratio));
		assert.ok(berth("west", w).from >= 0, `${width} at ${ratio}`);
	}
});

test("a place in the bay is on the same spot of the screen whichever way the raft leaves", () => {
	for (const w of [214, 261, 640]) {
		// Both ways, the view begins with the raft's seat where it was moored.
		const at = -berth("east", w).seat;
		const across = { east: (x: number) => x - at, west: (x: number, wide: number) => w - (x - at) - wide };
		for (const [x, wide] of [[-304, 330], [211, 200], [0, 26]] as const) {
			assert.equal(across.west(over(x, wide, w), wide), across.east(x));
			assert.equal(over(over(x, wide, w), wide, w), x);
		}
		// The west raft's own start is its mooring.
		assert.equal(across.west(0, SEAT), berth("west", w).seat);
		// The view counted the other way is where it was at the jetty, and goes back as the raft goes on.
		assert.equal(over(at, w, w), at);
		assert.equal(over(at + 40, w, w), at - 40);
	}
});
