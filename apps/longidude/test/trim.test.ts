import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { test } from "node:test";
import type { Occasion } from "../src/game/holidays.ts";
import type { LandName } from "../src/game/lands.ts";
import { col, dress } from "../src/world/ink.ts";
import type { Place } from "../src/world/place.ts";
import { hatFor, wear } from "../src/world/secrets.ts";
import { celebrate, celebrated, trim } from "../src/world/trim.ts";

const { colors } = createRequire(import.meta.url)("@bruhs/theme/tokens.json") as { colors: Record<string, { hex: string }> };
dress(Object.fromEntries(Object.entries(colors).map(([name, { hex }]) => [name, hex])));
/** Every canvas here only adds what is drawn on it to one sum. */
let sum = createHash("md5");
/** What has been drawn since the last time this was asked. */
const drawnSince = () => { const all = sum.digest("hex"); sum = createHash("md5"); return all; };
const canvas = () => {
	const made = { width: 0, height: 0, getContext: () => g };
	const g = {
		canvas: made, fillStyle: "",
		fillRect(...at: number[]) { assert.match(this.fillStyle, /^#[0-9a-f]{6}$/i); assert.ok(at.every(Number.isFinite), `${at}`); sum.update(`${this.fillStyle}${at}`); },
		drawImage(_: unknown, ...at: number[]) { assert.ok(at.every(Number.isFinite), `${at}`); sum.update(`${at}`); },
		getImageData: (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }),
		createImageData: (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }),
		putImageData() {},
		clearRect() {},
	};
	return made;
};
Object.assign(globalThis, { document: { createElement: canvas } });
const { finish, home, LANDS } = await import("../src/world/lands.ts");
const places: [string, () => Place][] = [["home", home], ["finish", finish], ...Object.entries(LANDS).flatMap(([land, { places: all }]) => all.map((place, i): [string, () => Place] => [`${land} ${i}`, place]))];

/** What each place looks like: everything that's drawn, still and moving, and every light. */
function looks(): Map<string, string> {
	return new Map(places.map(([name, place]) => {
		const drawn = place();
		drawnSince();
		// Drawing it again draws all of it.
		drawn.pick(-1);
		const k = canvas().getContext() as unknown as CanvasRenderingContext2D;
		drawn.live?.({ k, x: 0, y: 186, clock: 1.5, light() {}, spray() {} });
		return [name, `${drawnSince()} ${JSON.stringify(drawn.bulbs())}`];
	}));
}
// Whatever is drawn once and kept has to have been, or the first look wouldn't be like the rest.
looks();
const plain = looks();
const LANDS_IN = Object.keys(LANDS) as LandName[];

/** A season is only in the bay. A holiday is everywhere. */
const BAY = ["home", "pandan 0", "pandan 1", "pandan 2"];
const OCCASIONS: Record<Occasion, "everywhere" | "the bay"> = { christmas: "everywhere", newyear: "everywhere", lunar: "everywhere", valentine: "everywhere", halloween: "everywhere", spring: "the bay", summer: "the bay", autumn: "the bay", winter: "the bay" };
for (const [occasion, where] of Object.entries(OCCASIONS) as [Occasion, string][]) test(`${occasion} changes every place in ${where === "everywhere" ? "every land" : where}, and leaves no trace once it's over`, async () => {
	await celebrate(occasion);
	assert.equal(celebrated(), occasion);
	looks();
	const festive = looks();
	const changed = [...festive].filter(([name, look]) => look !== plain.get(name)).map(([name]) => name);
	assert.deepEqual(changed, places.map(([name]) => name).filter((name) => where === "everywhere" || BAY.includes(name)));
	// Picking a fruit draws the place again, and the decorations with it.
	assert.deepEqual(looks(), festive);
	for (const [name, place] of places) for (const { x, y } of place().bulbs()) assert.ok(x >= 0 && x < place().art.width && y >= 0 && y < 200, `a light in ${name} is off its sheet, at ${x}, ${y}`);
	// What the scene draws by itself, which it does many times a second. A color the theme doesn't have throws.
	const k = canvas().getContext() as unknown as CanvasRenderingContext2D;
	const up = trim();
	for (let n = -8; n < 8; n++) {
		up?.afloat?.(k, 100, 100, n, n / 3);
		up?.sky?.(k, { w: 300, head: 40, horizon: 260, clock: n * 1.7 + 20, still: n === 0, fruit: LANDS_IN[Math.abs(n)]!, dark: n % 2 ? 0 : 1 });
		up?.lantern?.(k, 100, 100, Math.abs(n));
		for (let i = 0; i < 3; i++) if (up?.pole) col(up.pole(Math.abs(n), i));
	}
	up?.jetty?.(k, 0, 60, 100);
	if (up?.cap) col(`${up.cap}-500`);
	for (const air of Object.values(up?.air ?? {}).flat()) for (const ink of air.inks) col(ink);
	const hat = hatFor(occasion);
	if (hat) wear(k, hat, 100, 100, 1);
	await celebrate(null);
	assert.deepEqual(looks(), plain);
});
test("the water changes with the season at the jetty, never in the next land", async () => {
	const { Skies } = await import("../src/world/sky.ts");
	const skies = new Skies([LANDS.pandan, LANDS.durian]);
	for (const occasion of ["summer", "autumn", "winter", "newyear", null] as const) {
		await celebrate(occasion);
		skies.fit(300, 200);
		skies.stand(0);
		const bay = trim()?.bay ?? LANDS.pandan.look;
		assert.deepEqual(skies.now.sea, bay.sea.map(col));
		assert.deepEqual(skies.now.water, bay.water.map(col));
		skies.stand(1);
		assert.deepEqual(skies.now.sea, LANDS.durian.look.sea.map(col));
		assert.deepEqual(skies.now.water, LANDS.durian.look.water.map(col));
	}
});
test("no light is hung over a fruit", async () => {
	for (const occasion of Object.keys(OCCASIONS) as Occasion[]) {
		await celebrate(occasion);
		for (const [name, place] of places) {
			const { bulbs, marks } = place();
			for (const b of bulbs()) for (const m of marks()) assert.ok(b.bare || m.kind !== "fruit" || Math.hypot(b.x - m.x, b.y - m.y) >= 5, `${occasion}, ${name}, at ${b.x}, ${b.y}`);
		}
	}
	await celebrate(null);
});
test("a holiday that can't be loaded leaves everything plain, and nothing fails", async () => {
	const { error } = console;
	console.error = () => {};
	await celebrate("christmas", () => Promise.reject(new Error("offline")));
	console.error = error;
	assert.equal(trim(), null);
	assert.deepEqual(looks(), plain);
});
test("the last holiday asked for is the one that's up, however long the others take to load", async () => {
	let late = (_: { default: object }) => {};
	const slow = celebrate("christmas", () => new Promise((done) => { late = done; }));
	await celebrate(null);
	late({ default: {} });
	await slow;
	assert.deepEqual([celebrated(), trim()], [null, null]);
});
