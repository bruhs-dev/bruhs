import assert from "node:assert/strict";
import { test } from "node:test";
import { days } from "../src/data/days.ts";
import { sendMiss } from "../src/game/misses.ts";

const miss = { question: "long animals fly", word: "Sugar Glider", day: 3 };

test("a word we may have missed is sent with its question and day, and nothing else", async () => {
	const sent: { url: string; init: RequestInit }[] = [];
	const saved = await sendMiss("https://api.test/longidude/misses", miss, async (url, init) => {
		sent.push({ url: String(url), init: init ?? {} });
		return Response.json({ status: "noted" });
	});
	assert.equal(saved, true);
	assert.equal(sent.length, 1);
	const [{ url, init }] = sent as [{ url: string; init: RequestInit }];
	assert.equal(url, "https://api.test/longidude/misses");
	assert.equal(init.method, "POST");
	assert.deepEqual(Object.fromEntries(init.body as URLSearchParams), { question: "long animals fly", word: "Sugar Glider", day: "3" });
	assert.equal(init.credentials, "omit");
	// Leaving the page straight after the tap doesn't lose the word.
	assert.equal(init.keepalive, true);
});

test("it says so when the word wasn't saved", async () => {
	assert.equal(await sendMiss("https://api.test/", miss, async () => new Response(null, { status: 429 })), false);
	assert.equal(await sendMiss("https://api.test/", miss, async () => Promise.reject(new TypeError("offline"))), false);
});

test("the API takes every question the game asks", () => {
	// The same as QUESTION in apps/api/convex/longidude.ts.
	const taken = /^(?:long|short) [a-z0-9+ -]{1,80}$/i;
	for (const id of days.flatMap(({ east, west }) => [...east, ...west])) assert.match(id, taken);
});
