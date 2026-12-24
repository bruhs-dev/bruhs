import assert from "node:assert/strict";
import { test } from "node:test";
import { REFRESH_TOKEN_STORAGE_KEY } from "@convex-dev/auth/browser";
import * as api from "bruhs-accounts/longidude";
import { lists } from "../src/data/lists/index.ts";
import { OWNER, type Row, SESSION, type Store, bringBack, daysOf, inApp, meet, ownerOf, putAside, returned, rowsOf, send, saving, setOwner, stores, syncs, wanted } from "../src/game/account.ts";
import * as calendar from "../src/game/calendar.ts";
import * as lands from "../src/game/lands.ts";
import type { Save } from "../src/game/save.ts";

type Days = Save["days"];
const played = (...points: number[]): Days[string] => ({ east: points.map((each) => ({ name: null, points: each })), west: [] });
const mine: Days = { 1: played(1, 2), 2: played(3) };
const theirs: Days = { 1: played(1, 2) };

function shelf(kept: Record<string, string> = {}): Store & { kept: Map<string, string> } {
	const map = new Map(Object.entries(kept));
	return { kept: map, getItem: (key) => map.get(key) ?? null, setItem: (key, value) => void map.set(key, value), removeItem: (key) => void map.delete(key) };
}
const broken: Store = {
	getItem: () => { throw new Error("blocked"); },
	setItem: () => { throw new Error("full"); },
	removeItem: () => { throw new Error("blocked"); },
};

test("signing in joins, asks or puts aside", () => {
	assert.equal(meet("sam", "sam", mine, theirs), "join");
	assert.equal(meet(null, "sam", mine, {}), "join");
	assert.equal(meet(null, "sam", {}, theirs), "join");
	assert.equal(meet(null, "sam", theirs, theirs), "join", "nothing new to add");
	assert.equal(meet(null, "sam", mine, theirs), "ask");
	assert.equal(meet("alex", "sam", mine, theirs), "aside");
	assert.equal(meet("alex", "sam", mine, {}), "aside", "a new account doesn't get them either");
	assert.equal(meet("alex", "sam", {}, theirs), "join", "nothing to put aside");
});

test("a tab that is still signed in stops once another has signed out", () => {
	assert.equal(syncs("sam", "sam"), true);
	assert.equal(syncs(null, "sam"), false);
	assert.equal(syncs("alex", "sam"), false);
	assert.equal(syncs("sam", null), false);
	assert.equal(syncs(null, null), false);
});

test("the browser remembers whose voyages it has", () => {
	const store = shelf();
	assert.equal(ownerOf(store), null);
	setOwner(store, "sam");
	assert.equal(ownerOf(store), "sam");
	setOwner(store, null);
	assert.equal(ownerOf(store), null);
	assert.equal(store.kept.size, 0);
});

test("voyages put aside come back once, to the account they belong to", () => {
	const store = shelf();
	putAside(store, "sam", { 1: played(1) });
	putAside(store, "sam", { 1: played(1, 2), 2: played(3) });
	assert.deepEqual(bringBack(store, "alex"), {});
	assert.deepEqual(bringBack(store, "sam"), mine);
	assert.deepEqual(bringBack(store, "sam"), {});
	assert.equal(store.kept.size, 0);
});

test("damaged voyages that were put aside are none at all", () => {
	assert.deepEqual(bringBack(shelf({ "bruhs:longidude:aside:sam": "{oh no" }), "sam"), {});
});

test("voyages put aside before the days were made again don't come back", () => {
	assert.deepEqual(bringBack(shelf({ "bruhs:longidude:aside:sam": JSON.stringify({ v: 2, days: mine, muted: false }) }), "sam"), {});
});

test("nothing breaks where storage is blocked or full", () => {
	assert.equal(ownerOf(broken), null);
	assert.equal(wanted(broken, ""), false);
	assert.deepEqual(bringBack(broken, "sam"), {});
	assert.doesNotThrow(() => setOwner(broken, "sam"));
	assert.doesNotThrow(() => setOwner(broken, null));
	assert.equal(putAside(broken, "sam", mine), false, "and it says so, so they aren't cleared away");
	assert.equal(putAside(shelf(), "sam", mine), true);
});

test("the account is only loaded for somebody who has one or is coming back from Google", () => {
	assert.equal(wanted(shelf(), ""), false);
	assert.equal(wanted(shelf(), "?day=3"), false);
	assert.equal(wanted(shelf({ [SESSION]: "token" }), ""), true);
	assert.equal(wanted(shelf({ [OWNER]: "sam" }), ""), true);
	assert.equal(wanted(shelf(), "?convexAuthCode=x"), true);
	assert.equal(wanted(broken, "?convexAuthError=access_denied"), true);
	assert.equal(SESSION, `${REFRESH_TOKEN_STORAGE_KEY}_bruhs`);
});

test("a browser inside another app is told apart from Safari and Chrome", () => {
	const phone = "Mozilla/5.0 (iPhone; CPU iPhone OS 19_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)";
	const android = "Mozilla/5.0 (Linux; Android 16; Pixel 9";
	const inside = [
		`${phone} Mobile/15E148 Instagram 400.0.0.0`,
		`${phone} Mobile/15E148 [FBAN/FBIOS;FBAV/500.0]`,
		`${phone} Mobile/15E148 musical_ly_39.0 BytedanceWebview`,
		`${phone} Mobile/15E148 Snapchat/13.0`,
		`${phone} Mobile/15E148 Safari Line/14.0.0`,
		`${android}; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/140.0 Mobile Safari/537.36`,
	];
	for (const agent of inside) assert.equal(inApp(agent), true, agent);
	assert.equal(inApp(`${phone} Version/19.1 Mobile/15E148 Safari/604.1`), false);
	assert.equal(inApp(`${phone} CriOS/140.0 Mobile/15E148 Safari/604.1`), false);
	assert.equal(inApp(`${android}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36`), false);
});

test("the game and the accounts API agree on what a day holds", () => {
	assert.equal(api.FIRST_DAY, calendar.FIRST_DAY);
	assert.equal(api.BEST, lands.BEST);
	assert.equal(api.QUESTIONS, lands.QUESTIONS);
	for (const list of Object.values(lists)) for (const { names } of list.entries) for (const { name } of names) assert.ok(name.length <= api.LONGEST, name);
});

test("days go to the account as rows and come back the same", () => {
	const days: Days = { 2: played(3), 10: { ...played(1, 2), late: ["east"] } };
	assert.deepEqual(rowsOf(days).map(({ day }) => day), [2, 10]);
	assert.deepEqual(daysOf(rowsOf(days)), days);
	assert.deepEqual(daysOf([]), {});
});

test("coming back from Google is told apart from any other visit", () => {
	assert.equal(returned("?convexAuthCode=x"), true);
	assert.equal(returned("?convexAuthError=access_denied"), true);
	assert.equal(returned("?day=3"), false);
});

/** An account that takes days as the real one does: all of a call, or none of it if any day in it is bad. */
function account(...bad: number[]) {
	const [calls, saved]: [number[], number[]] = [[], []];
	const save = async (rows: Row[]) => {
		calls.push(rows.length);
		if (rows.some(({ day }) => bad.includes(day))) throw Object.assign(new Error("refused"), { data: { code: "INVALID" } });
		saved.push(...rows.map(({ day }) => day));
	};
	return { calls, saved, save };
}
const many = (count: number): Days => Object.fromEntries(Array.from({ length: count }, (_, at) => [at + 1, played(1)]));

test("days are sent at most 400 to a call", async () => {
	const { calls, save } = account();
	assert.deepEqual(await send(many(900), save), []);
	assert.deepEqual(calls, [400, 400, 100]);
});

test("a day the account won't take doesn't hold back the others", async () => {
	const { saved, save } = account(3, 7);
	assert.deepEqual(await send(many(10), save), ["3", "7"]);
	assert.deepEqual(saved.sort((a, b) => a - b), [1, 2, 4, 5, 6, 8, 9, 10]);
});

test("any other failure stops the sending", async () => {
	let calls = 0;
	const down = async () => { calls += 1; throw new Error("no connection"); };
	await assert.rejects(send(many(900), down), /no connection/);
	assert.equal(calls, 1);
});

test("voyages from an account that has been deleted are asked about, and never put aside for it", () => {
	assert.equal(meet("sam", "alex", mine, {}), "aside");
	assert.equal(meet("sam", "alex", mine, {}, true), "ask");
	assert.equal(meet("sam", "alex", mine, theirs, true), "ask");
	assert.equal(meet("sam", "alex", {}, theirs, true), "join", "there are none");
	assert.equal(meet("sam", "alex", theirs, theirs, true), "join", "nothing new to add");
});

test("the map says somebody is signed in only once the voyages here are theirs", () => {
	assert.equal(saving(shelf()), false);
	assert.equal(saving(shelf({ [SESSION]: "x" })), false, "the question hasn't been answered");
	assert.equal(saving(shelf({ [OWNER]: "sam" })), false, "the session has ended");
	assert.equal(saving(shelf({ [SESSION]: "x", [OWNER]: "sam" })), true);
	assert.equal(saving(broken), false);
});

test("a browser that blocks storage is found out without anything being thrown", () => {
	assert.equal(stores(shelf()), true);
	assert.equal(stores(broken), false);
});
