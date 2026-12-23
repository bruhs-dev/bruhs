import assert from "node:assert/strict";
import { test } from "node:test";
import { LONG, pour, undersides } from "../src/world/shower.ts";

test("rain leaves a cloud where the cloud ends, column by column", () => {
	const cloud = [
		".##..",
		"####.",
		"#.#..",
		".....",
	];
	const data = new Uint8ClampedArray(cloud.flatMap((row) => [...row].flatMap((dot) => [0, 0, 0, dot === "#" ? 255 : 0])));
	assert.deepEqual([...undersides(data, 5, 4)], [3, 2, 3, 2, -1]);
});

test("a shower builds up, holds, and thins out before it stops", () => {
	assert.equal(pour(0), 0);
	assert.ok(pour(0.1) > 0 && pour(0.1) < pour(0.3));
	assert.equal(pour(LONG / 2), 1);
	assert.ok(pour(LONG - 0.8) > pour(LONG - 0.3) && pour(LONG - 0.3) > 0);
	assert.equal(pour(LONG), 0);
	assert.equal(pour(LONG + 1), 0);
});
