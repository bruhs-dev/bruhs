import assert from "node:assert/strict";
import { test } from "node:test";
import { drawnFor, floats, pixel } from "../src/world/size.ts";

test("the raft floats over the answer box, and under the text when there's little room", () => {
	const px = pixel(402, 714, 3);
	// Well over the bottom on a whole screen.
	assert.equal(floats(714, 111, px), Math.round(Math.ceil(714 / px) - 190 / px));
	// With a keyboard up it's as far down as it can be without going behind the box.
	const short = floats(404, 95, px) * px;
	assert.ok(short > 95 + 100 && short < 404 - 74, `${short}`);
});

test("a keyboard that comes up moves the picture, and doesn't have it drawn again", () => {
	const phone = { width: 402, tall: 714, height: 714 };
	assert.equal(drawnFor(phone, 402, 404, 3, true), 714);
	// It's still the same one with a taller keyboard, and as the keyboard goes down after the box has lost focus.
	assert.equal(drawnFor({ ...phone, height: 404 }, 402, 360, 3, true), 714);
	assert.equal(drawnFor({ ...phone, height: 404 }, 402, 404, 3, false), 714);
	assert.equal(drawnFor({ ...phone, height: 404 }, 402, 714, 3, false), 714);
});

test("anything else that changes the window has the picture drawn for it", () => {
	const phone = { width: 402, tall: 714, height: 714 };
	assert.equal(drawnFor(phone, 402, 600, 3, false), 600, "nobody is typing");
	assert.equal(drawnFor({ ...phone, height: 404 }, 874, 200, 3, true), 200, "turned on its side");
	assert.equal(drawnFor({ ...phone, tall: 404, height: 404 }, 402, 714, 3, true), 714, "more room than it was drawn for");
	assert.equal(drawnFor({ width: 2000, tall: 1000, height: 1000 }, 2000, 660, 1, true), 660, "its pixels change size");
	assert.equal(drawnFor({ width: 0, tall: 0, height: 0 }, 402, 714, 3, false), 714, "the first time");
});
