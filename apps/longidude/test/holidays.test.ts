import assert from "node:assert/strict";
import { test } from "node:test";
import { holidayOn, occasionOn } from "../src/game/holidays.ts";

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
test("Lunar New Year moves with the moon, and is kept from its eve to its third day", () => {
	assert.deepEqual([on(2, 4, 2027), on(2, 5, 2027), on(2, 6, 2027), on(2, 8, 2027), on(2, 9, 2027)], [null, "lunar", "lunar", "lunar", null]);
	assert.deepEqual([on(1, 24, 2028), on(1, 25, 2028), on(1, 28, 2028), on(1, 29, 2028), on(2, 6, 2028)], [null, "lunar", "lunar", null, null]);
	// In 2029 its second day is Valentine's Day, and it's the bigger of the two.
	assert.deepEqual([on(2, 14, 2027), on(2, 14, 2029), on(2, 15, 2027)], ["valentine", "lunar", null]);
});
test("the bay has its seasons, and a holiday comes before them", () => {
	const dressed = (month: number, day: number) => occasionOn(new Date(2027, month - 1, day, 12));
	assert.deepEqual([dressed(2, 28), dressed(3, 1), dressed(5, 31), dressed(6, 1)], [null, "spring", "spring", null]);
	assert.deepEqual([dressed(8, 31), dressed(9, 1), dressed(10, 30), dressed(11, 1), dressed(12, 1)], [null, "autumn", "halloween", "autumn", null]);
	// A season isn't a holiday, so the holidays list can still be asked for.
	assert.equal(on(4, 1), null);
});
