import assert from "node:assert/strict";
import { test } from "node:test";
import { counted, placeOf } from "../src/game/visits.ts";

test("a visit is sent as a page and nothing after it, so a sign-in code never is", () => {
	assert.equal(placeOf("https://bruhs.io/longidude?convexAuthCode=secret&day=3#top"), "https://bruhs.io/longidude");
	assert.equal(placeOf("https://bruhs.io/longidude/credits"), "https://bruhs.io/longidude/credits");
});
test("only the real address is counted", () => {
	assert.equal(counted("bruhs.io"), true);
	for (const host of ["longidude-bruhs.localhost", "localhost", "bruhs-longidude.vercel.app", "www.bruhs.io.example.com"]) assert.equal(counted(host), false, host);
});
