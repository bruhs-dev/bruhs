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
test("the bay changes season on the player's calendar, including leap day", () => {
	const dressed = (month: number, day: number, year = 2027) => occasionOn(new Date(year, month - 1, day));
	assert.deepEqual([dressed(2, 28), dressed(2, 29, 2028), dressed(3, 1), dressed(5, 31)], ["winter", "winter", "spring", "spring"]);
	assert.deepEqual([dressed(6, 1), dressed(8, 31), dressed(9, 1), dressed(11, 30), dressed(12, 1)], ["summer", "summer", "autumn", "autumn", "winter"]);
	// A season isn't a holiday, so the holidays list can still be asked for.
	for (const month of [1, 4, 7, 10]) assert.equal(on(month, 15), null);
});
test("the bay puts its season back up after each holiday", () => {
	const days = (month: number, ...dates: number[]) => dates.map((day) => occasionOn(new Date(2027, month - 1, day)));
	assert.deepEqual(days(12, 19, 20, 26, 27, 30, 31, 32, 33), ["winter", "christmas", "christmas", "winter", "winter", "newyear", "newyear", "winter"]);
	assert.deepEqual(days(2, 5, 9, 14, 15), ["lunar", "winter", "valentine", "winter"]);
	assert.deepEqual(days(10, 28, 29, 31, 32), ["autumn", "halloween", "halloween", "autumn"]);
});
test("every lunar year to 2100 begins when the moon says", () => {
	const chinese = new Intl.DateTimeFormat("en-u-ca-chinese", { month: "numeric", day: "numeric", timeZone: "UTC" });
	let last = 0;
	for (let year = 2027; year <= 2100; year++) {
		const eves = Array.from({ length: 60 }, (_, i) => new Date(year, 0, 1 + i, 12)).filter((date) => holidayOn(date) === "lunar");
		assert.equal(eves.length, 4, `${year}`);
		const first = Date.UTC(year, eves[1]!.getMonth(), eves[1]!.getDate());
		// Node's calendar only estimates the moon, so it can be a day out when the new moon is near midnight.
		assert.ok([-1, 0, 1].some((off) => chinese.format(first + off * 864e5) === "1/1"), `${year}: ${chinese.format(first)}`);
		const long = (first - last) / 864e5;
		if (last) assert.ok([353, 354, 355, 383, 384, 385].includes(long), `${year} comes ${long} days after the one before`);
		last = first;
	}
});
