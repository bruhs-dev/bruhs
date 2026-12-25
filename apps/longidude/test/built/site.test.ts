// What only the built site can show. Run with: pnpm run build && pnpm run test:built
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const dist = new URL("../../dist/", import.meta.url);

// The game lives in a folder of the host's, and the host looks for this page at the top.
test("a missing address has a page where the host looks for one, and everything on it is there", () => {
	const page = readFileSync(new URL("404.html", dist), "utf8");
	assert.match(page, /<h1>Nothing out here<\/h1>/);
	assert.match(page, /<a class="key" href="\/longidude">/);
	assert.doesNotMatch(page, /rel="canonical"|og:url/);
	const own = [...page.matchAll(/(?:src|href)="(\/[^"]+)"/g)].map(([, at]) => String(at)).filter((at) => at !== "/longidude");
	assert.ok(own.length > 4);
	for (const at of own) assert.ok(existsSync(new URL(at.slice(1), dist)), at);
});

test("the stylesheet carries none of the theme's component classes, since the game uses none", () => {
	const folder = new URL("longidude/_astro/", dist);
	const css = readdirSync(folder).filter((name) => name.endsWith(".css")).map((name) => readFileSync(new URL(name, folder), "utf8")).join("");
	assert.match(css, /--role-canvas/);
	assert.doesNotMatch(css, /\.(?:btn-primary|surface-card|dialog|toast|palette)\b/);
});
