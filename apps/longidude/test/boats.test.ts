import assert from "node:assert/strict";
import { test } from "node:test";
import tokens from "@bruhs/theme/tokens.json" with { type: "json" };
import { RATINGS } from "../src/game/rules.ts";
import { BOATS, INKS, SIDE } from "../src/world/boats.ts";

test("every rating has a boat, and so does no answer", () => {
	assert.deepEqual(Object.keys(BOATS).sort(), [...RATINGS.map(({ kind }) => kind), "anchor"].sort());
});

test("a boat fills its square, in the theme's colors", () => {
	assert.equal(SIDE, 16);
	for (const [name, rows] of Object.entries(BOATS)) {
		assert.deepEqual([rows.length, ...new Set(rows.map((row) => row.length))], [SIDE, SIDE], name);
		for (const mark of new Set(rows.join(""))) if (mark !== ".") assert.ok(INKS[mark] && INKS[mark] in tokens.colors, `${name} has "${mark}"`);
	}
});
