import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("a stylesheet that loads later names no layer, which would put the layers in another order", () => {
	const css = readFileSync(new URL("../src/styles/account.css", import.meta.url), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
	assert.doesNotMatch(css, /@layer|@import/);
});
