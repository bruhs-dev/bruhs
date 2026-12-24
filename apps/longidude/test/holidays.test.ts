import assert from "node:assert/strict";
import { test } from "node:test";
import { holidayOn } from "../src/game/holidays.ts";

const on = (month: number, day: number, year = 2026) => holidayOn(new Date(year, month - 1, day, 12));

test("each holiday comes and goes on its days", () => {
	assert.deepEqual([on(12, 19), on(12, 20), on(12, 26), on(12, 27)], [null, "christmas", "christmas", null]);
	assert.deepEqual([on(12, 30), on(12, 31), on(1, 1), on(1, 2)], [null, "newyear", "newyear", null]);
	assert.deepEqual([on(10, 28), on(10, 29), on(10, 31), on(11, 1)], [null, "halloween", "halloween", null]);
});
test("a holiday lasts from the player's own midnight to their own midnight", () => {
	assert.equal(holidayOn(new Date(2026, 11, 19, 23, 59, 59)), null);
	assert.equal(holidayOn(new Date(2026, 11, 20, 0, 0, 0)), "christmas");
	assert.equal(holidayOn(new Date(2026, 11, 26, 23, 59, 59)), "christmas");
});
