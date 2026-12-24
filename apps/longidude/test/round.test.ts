import assert from "node:assert/strict";
import { test } from "node:test";
import { festive } from "../src/data/course.ts";
import { days } from "../src/data/days.ts";
import { dateHere, dayNumber } from "../src/game/calendar.ts";
import { holidayOn } from "../src/game/holidays.ts";
import { fileOf } from "../src/game/round.ts";

const total = days.length;
const asks = festive(days);
const file = (day: number) => fileOf(day, total, asks);
/** The last day the lunar calendar in `holidays.ts` knows. */
const END = dayNumber(new Date(2100, 11, 31, 12));

test("the days that are written ask their own questions", () => {
	for (let day = 1; day <= total; day++) assert.equal(file(day), day);
	assert.equal(asks.length, days.filter((day) => JSON.stringify(day).includes(" holidays")).length);
});
test("after the last day they go round again from the first", () => {
	assert.deepEqual([file(total + 5), file(total + 100), file(total * 3 + 100)], [5, 100, 100]);
	assert.equal(fileOf(11, 10, []), 1);
	assert.equal(fileOf(21, 10, []), 1);
});
test("every day to 2100 has questions, and no holiday gives its own away", () => {
	const plain = Array.from({ length: END - total }, (_, at) => total + 1 + at);
	for (const day of plain) {
		assert.ok(Number.isInteger(file(day)) && file(day) >= 1 && file(day) <= total, `day ${day}`);
		if (!holidayOn(dateHere(day))) assert.equal(file(day), ((day - 1) % total) + 1, `day ${day}`);
		else assert.ok(!asks.includes(file(day)), `day ${day}`);
	}
});
test("a day that stands in for another isn't one that was just asked, or is about to be", () => {
	let moved = 0;
	for (let day = total + 1; day <= END; day++) {
		if (file(day) === ((day - 1) % total) + 1) continue;
		moved++;
		for (let off = 1; off <= 21; off++) for (const near of [day - off, day + off]) assert.notEqual(file(near), file(day), `days ${near} and ${day}`);
	}
	assert.ok(moved > 0);
});
