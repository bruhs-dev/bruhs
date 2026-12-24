/** The five lands only the way west has: a reef, an old forest, a ruin, a storm and a sky full of islands. */
import { CUTS } from "@bruhs/theme/brand";
import { bruhGeometry } from "@bruhs/theme/logo";
import { NAMES } from "../game/lands.ts";
import { FAR, GRASS, hill, leaves, line, patch, range, rock, slabs } from "./art.ts";
import { bunch, fallen, hang } from "./fruit.ts";
import { bayer, clamp, col, type Ctx, dot, hash, inks, sheet } from "./ink.ts";
import { falls, type Land, make, windows } from "./place.ts";
import { fence, hut } from "./props.ts";
import { mark } from "./marks.ts";
import { trim } from "./trim.ts";
import { tree } from "./trees.ts";

type WestName = "rambutan" | "longan" | "jackfruit" | "coconut" | "starfruit";

const SHELL = inks("persimmon-400", "persimmon-300", "persimmon-200", "durian-200", "durian-100", "durian-50", "rambutan-50");
const AUTUMN = inks("longan-900", "longan-800+persimmon-900", "persimmon-800", "persimmon-700", "persimmon-600+durian-600", "durian-500+persimmon-500", "durian-400");
const JUNGLE = inks("pandan-950", "pandan-900", "pandan-800", "pandan-700", "pandan-600", "pandan-500", "pandan-300+durian-300");
const WORN = inks("longan-950", "rambutan-900", "rambutan-800", "rambutan-600", "rambutan-500", "rambutan-400", "rambutan-300");
const WET = inks("pandan-950+blueberry-950", "pandan-900+blueberry-900", "pandan-800+rambutan-800", "pandan-700+rambutan-700", "pandan-600+rambutan-600", "pandan-500+rambutan-500", "pandan-400+rambutan-300");
const SLATE = inks("longan-950+blueberry-950", "blueberry-950+rambutan-900", "blueberry-900+rambutan-800", "blueberry-800+rambutan-700", "blueberry-700+rambutan-600", "blueberry-500+rambutan-500", "blueberry-300+rambutan-300");
const LILAC = inks("mangosteen-900", "mangosteen-700+blueberry-700", "mangosteen-500+pandan-600", "mangosteen-400+pandan-500", "pandan-400+blueberry-300", "pandan-300+blueberry-200", "pandan-200+dragonfruit-100");
const LOOSE = inks("mangosteen-900", "mangosteen-800", "mangosteen-700", "mangosteen-600", "mangosteen-500", "mangosteen-400", "mangosteen-200");

const SHOAL = { turf: GRASS, beach: SHELL, bare: 24 };
const LITTER = { shore: "roots", turf: AUTUMN, beach: AUTUMN.slice(3), soil: inks("longan-950", "persimmon-900+longan-800", "persimmon-950+longan-900") } as const;
const OVERGROWN = { shore: "ruin", turf: JUNGLE, beach: WORN.slice(2, 6), soil: inks("longan-700", "longan-800", "longan-950"), stone: WORN } as const;
const SOAKED = { shore: "mud", turf: WET, beach: inks("rambutan-700", "persimmon-400+rambutan-600", "persimmon-300+rambutan-500", "persimmon-200+rambutan-400"), soil: inks("rambutan-800", "rambutan-900", "longan-950") } as const;
const PALE = { shore: "islets", turf: LILAC, beach: LOOSE.slice(3), soil: inks("mangosteen-600", "mangosteen-700", "mangosteen-900") } as const;

/* ---------------------------------------------------------------- the reef */
/** A branching coral, thick and round at its tips. */
function coral(g: Ctx, x: number, base: number, tall: number, c: string, seed: number) {
	const limb = (lx: number, ly: number, angle: number, long: number, wide: number, deep: number) => {
		let [px, py, a] = [lx, ly, angle];
		for (let s = 0; s < long; s++) {
			a += (hash(s >> 2, seed + deep * 5 + Math.round(lx)) - 0.5) * 0.2;
			px += Math.cos(a);
			py -= Math.sin(a);
			dot(g, px - wide / 2 - 1, py, col(`${c}-900`), wide + 2, 2);
			dot(g, px - wide / 2, py, col(`${c}-500`), wide, 2);
			dot(g, px - wide / 2, py, col(`${c}-300`), Math.max(1, wide >> 1), 1);
		}
		if (deep === 0) { dot(g, px - 2, py - 2, col(`${c}-200`), 4, 2); return; }
		for (const turn of deep === 2 ? [-0.7, 0.05, 0.75] : [-0.5, 0.5]) limb(px, py, a + turn, long * 0.7, Math.max(2, wide - 1), deep - 1);
	};
	limb(x, base, Math.PI / 2, tall * 0.34, 4, 2);
}
function lighthouse(g: Ctx, cx: number, base: number, tall: number) {
	for (let up = 0; up < tall; up++) {
		const half = Math.round(16 - (up / tall) * 6 + (up < 5 ? 3 : 0));
		for (let x = -half; x < half; x++) {
			const red = trim()?.stripe?.(up, x) ?? Math.floor(up / 17) % 2 === 0;
			const u = x / half;
			const step = u < -0.7 ? 0 : u < 0.15 ? 1 : u < 0.6 ? 2 : 3;
			const chip = hash((x + 40) >> 2, up >> 1) > 0.965;
			dot(g, cx + x, base - 1 - up, col(red ? ["lychee-400", "lychee-500", "lychee-600", "lychee-800"][step + (chip && step < 3 ? 1 : 0)]! : ["rambutan-50", "rambutan-50", "rambutan-200", "rambutan-400"][step + (chip && step < 3 ? 1 : 0)]!));
		}
	}
	// The door is the Bruh's size, and so is the walk round the lamp.
	for (let up = 0; up < 22; up++) { const half = up < 13 ? 8 : Math.round(8 * Math.sqrt(1 - ((up - 13) / 9) ** 2)); dot(g, cx - half - 1, base - 1 - up, col("persimmon-950"), half * 2 + 2, 1); if (up < 21 && half > 1) dot(g, cx - half + 1, base - 1 - up, col("persimmon-600"), half * 2 - 2, 1); }
	dot(g, cx + 4, base - 11, col("durian-300"), 2, 2);
	mark(g, { kind: "door", x: cx, y: base - 11, r: 10, foot: base, tall: 21, half: (up) => (up < 13 ? 7 : 7 * Math.sqrt(1 - ((up - 13) / 9) ** 2)), ink: "persimmon-800" });
	mark(g, { kind: "lamp", x: cx, y: base - tall - 11, r: 16 });
	for (const up of [0.42, 0.68]) { dot(g, cx - 4, base - tall * up - 4, col("longan-950"), 6, 9); dot(g, cx - 3, base - tall * up - 3, col("blueberry-400"), 4, 7); dot(g, cx - 3, base - tall * up - 3, col("blueberry-200"), 2, 3); }
	const top = base - tall;
	dot(g, cx - 15, top - 3, col("longan-900"), 30, 3); dot(g, cx - 15, top - 3, col("rambutan-500"), 30, 1);
	for (let x = -15; x < 15; x += 4) dot(g, cx + x, top - 10, col("longan-900"), 1, 7);
	dot(g, cx - 15, top - 10, col("rambutan-400"), 30, 1);
	dot(g, cx - 8, top - 18, col("durian-300"), 16, 15); dot(g, cx - 5, top - 16, col("durian-50"), 8, 11);
	for (const x of [-8, -3, 3, 7]) dot(g, cx + x, top - 18, col("longan-900"), 1, 15);
	for (let up = 0; up < 12; up++) { const half = Math.round(12 * (1 - (up / 12) ** 1.6)); dot(g, cx - half, top - 19 - up, col("lychee-600"), half * 2, 1); dot(g, cx - half, top - 19 - up, col("lychee-400"), Math.max(1, half - 2), 1); }
	dot(g, cx - 1, top - 36, col("durian-400"), 2, 6);
}

/* ---------------------------------------------------------------- the woods */
/** A tree so old and wide that it has rooms in it. `rooms` are where its windows are, from its foot. */
function elder(g: Ctx, x: number, base: number, tall: number, half: number, seed: number, rooms: readonly (readonly [number, number])[] = [], door = false) {
	const bark = inks("longan-950", "persimmon-950+longan-900", "persimmon-900+longan-800", "persimmon-800+longan-700", "persimmon-700+longan-600", "persimmon-500+longan-500");
	const trunk = tall * 0.66;
	const wide = (up: number) => half * (0.62 + 0.75 * Math.max(0, 1 - up / 20) ** 2.2 + 0.3 * Math.max(0, (up - trunk * 0.72) / (trunk * 0.28)));
	const lean = (up: number) => Math.round(Math.sin((up / trunk) * 2.2 + seed) * 3);
	for (let up = 0; up < trunk; up++) {
		const w = Math.round(wide(up));
		for (let i = -w; i <= w; i++) {
			const u = i / w;
			// Bark runs up it in cords that wander and part round the knots.
			const cord = Math.sin(u * (6 + half * 0.22) + patch(up / 26, u * 2 + 4, seed) * 3.2);
			const tone = clamp(0.62 - u * 0.36 + (cord > 0.72 ? -0.34 : cord > 0.3 ? 0.06 : 0) + (i === -w ? 0.2 : i === w ? -0.6 : 0));
			dot(g, x + lean(up) + i, base - 1 - up, bark[Math.round(tone * 5)]!);
		}
	}
	for (const side of [-1, 1]) for (let i = 0; i < half * 1.7; i++) { const thick = Math.max(3, Math.round(half * 0.42 * (1 - i / (half * 2.4)))); dot(g, x + side * (half * 0.5 + i * 0.8), base - trunk * 0.78 - i * 0.62, bark[side < 0 ? 4 : 1]!, 2, thick); dot(g, x + side * (half * 0.5 + i * 0.8), base - trunk * 0.78 - i * 0.62 + thick - 1, bark[0]!, 2, 1); }
	const [w, h] = [Math.round(half * 6.4), Math.round(tall * 0.62)];
	const r = Math.min(h * 0.36, half * 1.35);
	const balls = ([[0.17, 0.62, 0.86], [0.83, 0.6, 0.86], [0.36, 0.7, 0.78], [0.65, 0.7, 0.78], [0.3, 0.38, 1], [0.7, 0.37, 1], [0.5, 0.34, 1.02], [0.5, 0.6, 0.9]] as const).map(([a, b, c]) => [a * w, b * h, r * c] as [number, number, number]);
	g.drawImage(leaves(w, h, balls, AUTUMN, seed), Math.round(x - w / 2), base - tall);
	trim()?.tree?.(g, balls.map(([bx, by, br]) => [x - w / 2 + bx, base - tall + by, br] as const), seed, 1.6);
	for (const [i, [u, v]] of ([[0.14, 0.7], [0.3, 0.52], [0.46, 0.74], [0.56, 0.42], [0.72, 0.62], [0.86, 0.68], [0.4, 0.24], [0.68, 0.22]] as const).entries()) bunch(g, "longan", x - w / 2 + u * w, base - tall + v * h, seed + i, 3 + (i % 3));
	if (door) roundDoor(g, x + lean(6) - 2, base);
	for (const [dx, up] of rooms) porthole(g, x + lean(up) + dx, base - up);
}
function roundDoor(g: Ctx, x: number, base: number) {
	for (let y = -11; y < 11; y++) for (let dx = -11; dx < 11; dx++) { const d = Math.hypot(dx + 0.5, y + 0.5); if (d <= 11) dot(g, x + dx, base - 11 + y, col(d > 9.5 ? "longan-950" : (dx + 60) % 6 === 0 ? "pandan-900" : dx < 0 ? "pandan-600" : "pandan-700")); }
	dot(g, x + 4, base - 11, col("durian-300"), 2, 2);
	mark(g, { kind: "door", x, y: base - 11, r: 11, foot: base - 1, tall: 20, half: (up) => Math.sqrt(Math.max(0, 9.5 ** 2 - (up + 1.5 - 11) ** 2)), ink: "pandan-800" });
	trim()?.door?.(g, x, base - 11, 11);
}
function porthole(g: Ctx, x: number, y: number) {
	dot(g, x - 5, y - 4, col("longan-950"), 10, 9); dot(g, x - 4, y - 5, col("longan-950"), 8, 11);
	dot(g, x - 3, y - 3, col("durian-300"), 6, 7); dot(g, x - 3, y - 3, col("durian-100"), 3, 3); dot(g, x, y - 3, col("longan-900"), 1, 7);
}
/** A cabin on a branch, with room for one Bruh. */
function cabin(g: Ctx, cx: number, floor: number) {
	dot(g, cx - 20, floor, col("persimmon-950"), 40, 4); dot(g, cx - 20, floor, col("persimmon-400"), 40, 1); dot(g, cx - 20, floor + 1, col("persimmon-600"), 40, 1);
	for (let x = -14; x < 14; x++) dot(g, cx + x, floor - 23, col((x + 42) % 5 === 0 ? "persimmon-900" : x < -6 ? "persimmon-500" : x > 8 ? "persimmon-800" : "persimmon-700"), 1, 23);
	dot(g, cx - 9, floor - 16, col("longan-950"), 11, 11); dot(g, cx - 8, floor - 15, col("durian-300"), 9, 9); dot(g, cx - 8, floor - 15, col("durian-100"), 4, 4); dot(g, cx - 4, floor - 15, col("longan-900"), 1, 9);
	for (let up = 0; up < 15; up++) { const half = Math.round(20 - up * 1.25); dot(g, cx - half, floor - 23 - up, col(up % 5 === 0 ? "lychee-900" : "lychee-700"), half * 2, 1); dot(g, cx - half, floor - 23 - up, col("lychee-500"), 3, 1); }
	for (const x of [-19, 18]) dot(g, cx + x, floor - 9, col("persimmon-500"), 1, 9);
	dot(g, cx + 12, floor - 9, col("persimmon-500"), 7, 1);
}
/** A walk of planks on two ropes. */
function ropeWalk(g: Ctx, x0: number, y0: number, x1: number, y1: number) {
	for (let x = x0; x <= x1; x++) {
		const t = (x - x0) / (x1 - x0);
		const y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * 9;
		dot(g, x, y - 9, col("longan-900"));
		if ((x - x0) % 7 === 0) dot(g, x, y - 9, col("longan-900"), 1, 9);
		dot(g, x, y, col((x - x0) % 4 === 3 ? "persimmon-950" : "persimmon-500"), 1, 1); dot(g, x, y + 1, col("persimmon-900"), 1, 2);
	}
	trim()?.walk?.(g, (t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * 9], x1 - x0);
}

/* ---------------------------------------------------------------- the ruins */
/** A stone Bruh. Its slits and mouth are where the logo has them. */
function idol(g: Ctx, cx: number, base: number, half: number, tall: number, seed: number, turn: "left" | "original" | "right" = "original") {
	const { base: disc, faces } = bruhGeometry;
	const k = half / disc.r;
	const crown = half * 0.9;
	const wide = (up: number) => Math.round(up > tall - crown ? half * Math.sqrt(Math.max(0, 1 - ((up - (tall - crown)) / crown) ** 2)) : half * (1 + 0.05 * Math.sin((up / tall) * 5)));
	const top = (x: number) => { let up = tall; while (up > 0 && wide(up) < Math.abs(x)) up--; return up; };
	for (let x = -half - 1; x <= half + 1; x++) {
		const high = top(x);
		const moss = 3 + Math.round(patch(x / 5, 2, seed) * (8 + half * 0.16));
		for (let up = 0; up < high; up++) {
			if (Math.abs(x) > wide(up)) continue;
			const u = x / half;
			// Blocks laid in courses, each a little lighter or darker than the next.
			const course = Math.floor(up / 13);
			const block = Math.floor((x + (course % 2) * 9 + 200) / 18);
			const seam = up % 13 === 0 || (x + (course % 2) * 9 + 200) % 18 === 0;
			let light = 0.6 - u * 0.3 + (hash(block, course + seed) - 0.5) * 0.16 + (patch(x / 7, up / 6, seed) - 0.5) * 0.16 - (seam ? 0.17 : 0);
			if (Math.abs(x) >= wide(up)) light = x < 0 ? 0.95 : 0.05;
			const deep = high - up;
			dot(g, cx + x, base - 1 - up, deep <= moss ? JUNGLE[clamp(Math.round(deep < 2 ? 6 : 4.4 - u * 1.6 - (deep > moss - 2 ? 1 : 0)), 1, 6)]! : WORN[Math.round(clamp(light) * 6)]!);
		}
	}
	const cy = base - tall + half;
	const thick = Math.max(2, Math.round(half * 0.11));
	const slit = (at: { x: number; y: number }, rx: number) => {
		const w = Math.max(3, Math.round(rx * 2 * k));
		const [x, y] = [Math.round(cx + (at.x - disc.cx) * k - w / 2), Math.round(cy + (at.y - disc.cy) * k)];
		dot(g, x, y, col("longan-950"), w, thick);
		// Light catches the lip under a cut.
		dot(g, x, y + thick, col("rambutan-200"), w, 1);
		return { x, y, w };
	};
	const face = faces[turn];
	const eyes = [face.leftEye, face.rightEye].map((eye) => slit(eye, CUTS.small.eyeRx));
	mark(g, { kind: "head", x: cx, y: cy, r: half, eyes, thick });
	slit(face.mouth, CUTS.small.mouthRx);
	// Vines come down its sides, clear of its face.
	for (const [i, u] of [-0.8, 0.9, -0.92].entries()) for (let d = 0, long = tall * (0.3 + hash(i, seed) * 0.3); d < long; d++) { const x = cx + u * half + Math.sin(d * 0.22 + i) * 1.6; dot(g, x, base - top(Math.round(u * half)) + d, JUNGLE[2]!, 2, 1); if (d % 5 === i) dot(g, x - 2, base - top(Math.round(u * half)) + d, JUNGLE[5]!, 5, 2); }
	trim()?.idol?.(g, cx, base, half, tall, cy, turn);
}
/** What's left of a gate: two pillars, one of them short, and a lintel that has slipped. */
function gate(g: Ctx, cx: number, base: number) {
	const block = (x: number, y: number, w: number, h: number, seed: number) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const edge = i === 0 || j === 0 ? 0.92 : i === w - 1 || j === h - 1 ? 0.1 : 0.62 - (i / w) * 0.26 + (patch(i / 5, j / 4, seed) - 0.5) * 0.24; dot(g, x + i, y + j, WORN[Math.round(clamp(edge) * 6)]!); } };
	for (let i = 0; i < 5; i++) block(cx - 42 + (i % 2), base - 14 * (i + 1), 20, 14, i);
	for (let i = 0; i < 4; i++) block(cx + 22 - (i % 2), base - 14 * (i + 1), 20, 14, i + 7);
	for (let i = 0; i < 4; i++) block(cx - 48 + i * 24, base - 84 + i * 6, 24, 15, i + 20);
	for (let x = -48; x < 48; x++) { const y = base - 84 + Math.floor((x + 48) / 24) * 6; const deep = 2 + Math.round(patch(x / 5, 3, 8) * 7); for (let d = 0; d < deep; d++) dot(g, cx + x, y + d, JUNGLE[d === 0 ? 6 : d === deep - 1 ? 3 : 4]!); }
}
/** A jackfruit tree carries its fruit on its trunk, as nothing else here does. */
function jackfruitTree(g: Ctx, x: number, base: number, tall: number, seed: number) {
	const h = Math.round(tall * 0.55);
	const w = Math.round(tall * 0.72);
	for (let up = 0; up < tall * 0.7; up++) { const half = Math.round(4 + 4 * Math.max(0, 1 - up / 9) ** 2); for (let i = -half; i < half; i++) dot(g, x + i, base - 1 - up, col(i === -half ? "persimmon-500" : i < 0 ? "persimmon-700" : i < half - 2 ? "persimmon-900" : "persimmon-950")); }
	const balls = ([[0.24, 0.62, 0.26], [0.76, 0.6, 0.26], [0.34, 0.34, 0.27], [0.66, 0.33, 0.27], [0.5, 0.5, 0.3]] as const).map(([a, b, r]) => [a * w, b * h, r * w * 0.95] as [number, number, number]);
	g.drawImage(leaves(w, h, balls, JUNGLE, seed), Math.round(x - w / 2), base - tall);
	trim()?.tree?.(g, balls.map(([bx, by, br]) => [x - w / 2 + bx, base - tall + by, br] as const), seed, 1.2);
	for (const [dx, up] of [[-9, 0.26], [8, 0.36], [-8, 0.5], [9, 0.56]] as const) if (up * tall > 17) { dot(g, x + (dx < 0 ? dx : 3), base - up * tall - 1, col("persimmon-800"), Math.abs(dx) - 2, 2); hang(g, "jackfruit", x + dx, base - up * tall); }
}

/* ---------------------------------------------------------------- the storm */
/** A coconut palm with the wind in it. Every leaf streams the same way. */
function windPalm(g: Ctx, x: number, base: number, tall: number, lean: number, seed: number) {
	const at = (t: number) => x + lean * t * t;
	for (let up = 0; up < tall; up++) { const wide = up < 4 ? 8 : up < tall * 0.5 ? 6 : 5; for (let i = 0; i < wide; i++) dot(g, at(up / tall) - (wide >> 1) + i, base - 1 - up, col(up % 6 === 0 ? "longan-950" : i === 0 ? "persimmon-500+longan-400" : i < wide - 1 ? "persimmon-800+longan-600" : "persimmon-900+longan-800")); }
	trim()?.palm?.(g, (up) => at(up / tall), base, tall, seed);
	const [hx, hy] = [at(1), base - tall];
	const side = Math.sign(lean);
	for (const [n, [rise, long]] of ([[0.7, 24], [-0.3, 38], [0.2, 34], [0.95, 20], [0.45, 40], [-0.05, 42]] as const).entries()) for (let i = 0; i <= long * 1.6; i++) {
		const t = i / (long * 1.6);
		const [lx, ly] = [hx + side * long * t, hy - Math.sin(t * Math.PI * 0.62) * 17 * rise + t * t * 13 + (hash(n, seed) - 0.5) * 4];
		dot(g, lx, ly + 1, WET[n < 3 ? 2 : 3]!, 1, t < 0.7 ? 4 : 2);
		if (i % 3 === 0 && t > 0.12) dot(g, lx + side * 2, ly + 4, WET[1]!, 2, t < 0.85 ? 4 : 2);
		dot(g, lx, ly, WET[n < 3 ? 4 : 6]!);
	}
	for (const [dx, dy] of [[-6, 0], [1, 2], [-3, 6]] as const) hang(g, "coconut", hx + dx, hy + dy);
}
/** Half a ship, thrown up on the sand with its bow in the air. */
function wreck(g: Ctx, cx: number, base: number) {
	const deck = (x: number) => 34 + ((x + 60) / 120) ** 2 * 26 + (x > 40 ? 6 : 0);
	const keel = (x: number) => Math.max(0, ((x - 6) / 60) ** 4 * 44 * (x > 6 ? 1 : 0.2));
	const torn = (x: number) => (x < -34 ? (-34 - x) * 1.5 + hash(x >> 2, 4) * 9 : 0);
	for (let x = -60; x <= 60; x++) {
		const [low, high] = [Math.round(keel(x)), Math.round(deck(x) - torn(x))];
		for (let up = low; up < high; up++) {
			const plank = (up - Math.round(((x + 60) / 120) ** 2 * 22) + 60) % 6;
			const hole = Math.hypot((x + 8) / 17, (up - 17) / 11 + Math.sin(x) * 0.1) < 1;
			if (hole) { dot(g, cx + x, base - 1 - up, col(plank === 0 ? "persimmon-950" : "longan-950")); continue; }
			const light = 0.66 - ((x + 60) / 120) * 0.34 + (hash(Math.floor((x + 70) / 19), Math.floor(up / 6)) - 0.5) * 0.22 - (plank === 0 ? 0.4 : 0) - (up < low + 3 ? 0.2 : 0);
			dot(g, cx + x, base - 1 - up, inks("longan-950", "persimmon-950", "persimmon-900", "persimmon-800", "persimmon-700", "persimmon-600")[Math.round(clamp(light) * 5)]!);
		}
		if (high > low + 4) { dot(g, cx + x, base - high - 1, col("persimmon-500"), 1, 1); dot(g, cx + x, base - high, col("persimmon-800"), 1, 2); }
	}
	// Its ribs show where the stern has gone.
	for (const [i, x] of [-66, -58, -50].entries()) for (let up = 0; up < 20 + i * 7; up++) { const bend = Math.round((up / 34) ** 2 * -7); dot(g, cx + x + bend, base - 1 - up, col("persimmon-950"), 4, 1); dot(g, cx + x + bend, base - 1 - up, col("persimmon-700"), 2, 1); }
	const mast = (up: number) => cx - 4 + Math.round(up * 0.2);
	for (let up = 34; up < 118; up++) { dot(g, mast(up), base - up, col("persimmon-950"), 5, 1); dot(g, mast(up), base - up, col(up % 11 === 0 ? "longan-950" : "persimmon-600"), 3, 1); }
	for (let i = 0; i < 46; i++) { dot(g, mast(98) - 22 + i, base - 104 + Math.round(i * 0.24), col("persimmon-950"), 1, 4); dot(g, mast(98) - 22 + i, base - 104 + Math.round(i * 0.24), col("persimmon-600"), 1, 1); }
	// What's left of the sail.
	for (let i = 0; i < 40; i++) { const long = 14 + patch(i / 5, 0, 3) * 40 - (i % 9 < 2 ? 14 : 0); for (let d = 0; d < long; d++) dot(g, mast(96) - 19 + i, base - 100 + Math.round(i * 0.24) + d, col(Math.sin(i * 0.8 + d * 0.06) > 0.5 ? "rambutan-400" : i > 28 ? "rambutan-300" : "rambutan-100")); }
	for (let i = 0; i < 60; i++) dot(g, mast(116) + i, base - 116 + (i / 60) ** 1.4 * 54, col("longan-900"));
	trim()?.wreck?.(g, mast, base);
}
function crates(g: Ctx, x: number, base: number) {
	for (const [dx, up, w] of [[0, 0, 14], [15, 0, 12], [6, 14, 11]] as const) { dot(g, x + dx, base - up - w, col("persimmon-950"), w, w); dot(g, x + dx + 1, base - up - w + 1, col("persimmon-700"), w - 2, w - 2); dot(g, x + dx + 1, base - up - w + 1, col("persimmon-500"), w - 2, 1); for (let i = 1; i < w - 1; i++) dot(g, x + dx + i, base - up - i - 1, col("persimmon-900")); }
}

/* ---------------------------------------------------------------- the sky */
/** An island that has come loose. Its turf is `up` over the ground, and its roots hang down. */
function loose(g: Ctx, cx: number, up: number, half: number, deep: number, seed: number) {
	for (let x = -half; x <= half; x++) {
		const u = Math.abs(x / half);
		const long = Math.round(deep * (1 - u ** 1.7) * (0.8 + patch(x / 6, 1, seed) * 0.4)) + 3;
		const turf = 4 + Math.round(patch(x / 6, 5, seed) * 4);
		for (let d = 0; d < long; d++) {
			const facet = patch((x + d * 0.5) / 9, d / 11, seed);
			const light = 0.66 - (x / half) * 0.26 - (d / deep) * 0.3 + (facet > 0.6 ? 0.14 : facet < 0.4 ? -0.12 : 0) - (d > long - 2 ? 0.2 : 0);
			dot(g, cx + x, line - up + d, d < turf ? LILAC[d === 0 ? 6 : d < turf - 1 ? (x < half * 0.2 ? 5 : 4) : 2]! : LOOSE[Math.round(clamp(light) * 6)]!);
		}
		if (hash(x, seed) > 0.9 && u < 0.8) for (let d = 0; d < 5 + hash(seed, x) * 12; d++) dot(g, cx + x, line - up + long + d, col("pandan-700+mangosteen-600"));
	}
}

/* ---------------------------------------------------------------- far away */
/** A forest seen from off shore: crown over crown. */
function woods(seed: number, [lit, body, shade, haze]: string[], tall: number) {
	const [c, g] = sheet(FAR.w, FAR.h);
	const crowns = Array.from({ length: 70 }, (_, i) => { const x = 14 + ((i + hash(i, seed)) / 70) * (FAR.w - 28); return { x, r: 9 + hash(seed, i) * 11, up: tall * (0.35 + hash(i, seed + 2) * 0.65) * clamp(Math.min(x, FAR.w - x) / 110) ** 0.6 }; }).sort((a, b) => b.up - a.up);
	for (const { x, r, up } of crowns) {
		dot(g, x - 1, FAR.h - up, shade!, 3, Math.round(up));
		for (let y = -r; y <= r; y++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, y * 1.25); if (d > r + (hash((i + 99) >> 1, (y + 99) >> 1) - 0.6) * 2) continue; const py = FAR.h - up + y; if (py >= FAR.h) continue; const light = (-y * 1.1 - i * 0.6) / r + (patch((x + i) / 4, py / 3, seed) - 0.5) * 1.5; dot(g, x + i, py, light > 0.55 ? lit! : light > -0.6 ? body! : shade!); }
	}
	for (let x = 0; x < FAR.w; x++) for (let up = 0; up < 13; up++) if (bayer(x, up) > up / 13 && clamp(Math.min(x, FAR.w - x) / 40) > bayer(x + 1, up)) dot(g, x, FAR.h - 1 - up, haze!);
	return c;
}
/** More stone Bruhs, all looking out to sea. */
function idols(seed: number, [lit, body, shade, haze]: string[], tall: number) {
	const [c, g] = sheet(FAR.w, FAR.h);
	for (let i = 0; i < 7; i++) {
		const x = 60 + i * 68 + hash(i, seed) * 26;
		const half = 10 + hash(seed, i) * 9;
		const high = tall * (0.5 + hash(i, seed + 1) * 0.5);
		for (let up = 0; up < high; up++) { const w = Math.round(up > high - half ? half * Math.sqrt(1 - ((up - high + half) / half) ** 2) : half); for (let dx = -w; dx <= w; dx++) dot(g, x + dx, FAR.h - 1 - up, up < 9 && bayer(x + dx, up) > up / 9 ? haze! : dx < -w * 0.5 ? lit! : dx < w * 0.45 ? body! : shade!); }
		for (const [dx, w] of [[-0.62, 0.42], [0.12, 0.42]] as const) dot(g, x + dx * half, FAR.h - high + half * 0.82, shade!, Math.round(w * half) + 1, 2);
		dot(g, x - half * 0.32, FAR.h - high + half * 1.4, shade!, Math.round(half * 0.6), 1);
	}
	return c;
}
/** More loose islands, too far off to land on. */
function adriftFar(seed: number, [lit, body, shade, grass]: string[], many: number, big: number) {
	const [c, g] = sheet(FAR.w, FAR.h);
	for (let i = 0; i < many; i++) {
		const x = 40 + ((i + hash(i, seed) * 0.8) / many) * (FAR.w - 90);
		const half = big * (0.45 + hash(seed, i) * 0.75);
		const y = 16 + hash(i, seed + 3) * 48;
		for (let dx = -half; dx <= half; dx++) { const long = half * 0.9 * (1 - Math.abs(dx / half) ** 1.6) + 2 + hash(Math.round(dx) >> 1, i) * 3; for (let d = 0; d < long; d++) dot(g, x + dx, y + d, d < 2 ? grass! : dx < -half * 0.2 ? lit! : dx < half * 0.4 ? body! : shade!); }
		if (half > big * 0.7) for (let r = 0; r < 5; r++) dot(g, x - 5 + r, y - 3 - r, grass!, 10 - r * 2, 1);
	}
	return c;
}

export const WEST: Record<WestName, Omit<Land, "fruit">> = {
	rambutan: {
		name: NAMES.rambutan, look: {
			sky: ["blueberry-600", "blueberry-500", "blueberry-400", "blueberry-300", "blueberry-200", "blueberry-100", "persimmon-100", "persimmon-200+durian-100"],
			sea: ["pandan-200+blueberry-100", "pandan-300+blueberry-200", "pandan-400+blueberry-300", "pandan-500+blueberry-400", "pandan-600+blueberry-600", "blueberry-700"],
			water: ["rambutan-50", "pandan-700+blueberry-600", "durian-100+pandan-200", "pandan-300+blueberry-200", "rambutan-50"],
			cloud: ["blueberry-300", "persimmon-200+blueberry-200", "persimmon-100", "durian-50", "rambutan-50"],
			clouds: "puffs",
			sun: ["durian-100", "rambutan-50"], high: 0.9, stars: 0,
		}, ambient: [1.03, 1.01, 0.98], dark: 0, afloat: "turtle", birds: true,
		air: [{ kind: "drift", inks: ["pandan-300", "lychee-300", "rambutan-50"], rate: 1.1, wind: 16, fall: 14, life: 12 }],
		far: () => [
			range({ seed: 15, many: 5, tall: 60, steep: 0.4, round: true, floor: 4 }, inks("pandan-300+blueberry-300", "pandan-400+blueberry-400", "pandan-500+blueberry-500", "blueberry-200+pandan-200")),
			range({ seed: 21, many: 9, tall: 26, steep: 0.5, round: true, floor: 6 }, inks("pandan-300", "pandan-500", "pandan-700+blueberry-600", "durian-100")),
		],
		places: [
			() => make(222, (g, at) => { hill(g, at(120), 92, 16, 6, SHELL, true); tree(g, at(66), line - 8, 5, "rambutan", 1.6); tree(g, at(154), line - 9, 8, "rambutan", 1.25); coral(g, at(112), line + 1, 34, "dragonfruit", 3); coral(g, at(198), line + 2, 26, "persimmon", 5); fallen(g, "rambutan", at(96), line - 6); fallen(g, "rambutan", at(184), line - 4, true); }, { ...SHOAL, seed: 4 }),
			() => make(236, (g, at) => { rock(g, at(128), 52, 26, 5, GRASS); lighthouse(g, at(128), line - 22, 102); tree(g, at(42), line + 1, 3, "rambutan", 1.55); coral(g, at(88), line + 2, 30, "persimmon", 7); coral(g, at(204), line + 2, 40, "dragonfruit", 2); fallen(g, "rambutan", at(64), line + 1, true); fallen(g, "rambutan", at(176), line + 1); }, { ...SHOAL, seed: 7 }, (s) => { s.light(s.x + 128, s.y - 134, 30 + Math.sin(s.clock * 1.4) * 9, 0.5, col("durian-300")); }),
			() => make(230, (g, at) => { rock(g, at(58), 34, 74, 8, GRASS); rock(g, at(108), 26, 44, 3, GRASS); hill(g, at(168), 56, 14, 3, SHELL, true); tree(g, at(172), line - 11, 11, "rambutan", 1.75); coral(g, at(132), line + 1, 46, "lychee", 9); coral(g, at(218), line + 2, 28, "persimmon", 4); coral(g, at(20), line + 2, 24, "dragonfruit", 6); fallen(g, "rambutan", at(200), line - 4); }, { ...SHOAL, seed: 9 }),
		],
	},
	longan: {
		name: NAMES.longan, look: {
			sky: ["longan-700+persimmon-800", "persimmon-700+longan-600", "persimmon-600", "persimmon-500+durian-500", "persimmon-400+durian-400", "durian-300+persimmon-200", "durian-200", "durian-50"],
			sea: ["durian-200+persimmon-200", "persimmon-400+durian-400", "persimmon-600+pandan-600", "longan-600+pandan-700", "longan-700+pandan-800", "longan-800+pandan-900"],
			water: ["durian-100", "longan-800", "durian-300+persimmon-300", "persimmon-500+longan-500", "durian-50"],
			cloud: ["persimmon-600+longan-500", "persimmon-400", "persimmon-300", "durian-200", "durian-50"],
			clouds: "heaps",
			sun: ["durian-200", "durian-50"], high: 0.3, stars: 0,
		}, ambient: [0.97, 0.87, 0.76], dark: 0.25, afloat: "leaf", birds: true,
		air: [{ kind: "drift", inks: ["durian-400", "persimmon-500", "persimmon-600", "lychee-600"], rate: 12, wind: 14, fall: 16, life: 13 }],
		far: () => [
			woods(5, inks("persimmon-300+durian-300", "persimmon-400+durian-400", "persimmon-500+durian-500", "durian-200"), 74),
			woods(11, inks("durian-500+persimmon-400", "persimmon-600", "persimmon-700+longan-700", "durian-300+persimmon-300"), 40),
		],
		places: [
			() => make(226, (g, at) => { elder(g, at(74), line + 1, 142, 20, 3, [[-2, 52]], true); tree(g, at(168), line + 1, 5, "longan", 1.75, AUTUMN); fence(g, at(104), line + 1, 36); tree(g, at(212), line + 1, 9, "longan", 1.1, AUTUMN); fallen(g, "longan", at(142), line + 1); fallen(g, "longan", at(150), line + 1, true); }, { ...LITTER, seed: 4 }, (s) => windows(s, [[74, -52]])),
			() => make(262, (g, at) => { elder(g, at(200), line + 1, 126, 15, 8, [[0, 44]]); elder(g, at(92), line + 1, 176, 27, 5, [[-8, 56], [8, 88]], true); ropeWalk(g, at(116), line - 62, at(166), line - 58); cabin(g, at(178), line - 57); fallen(g, "longan", at(148), line + 1); fallen(g, "longan", at(157), line + 1); }, { ...LITTER, seed: 6 }, (s) => windows(s, [[84, -56], [100, -88], [174, -67]])),
			() => make(228, (g, at) => {
				tree(g, at(38), line + 1, 7, "longan", 1.5, AUTUMN); elder(g, at(186), line + 1, 132, 17, 2, [[1, 48]], true);
				// One that came down long ago, and is hollow.
				for (let x = -44; x <= 44; x++) for (let up = 0; up < 38; up++) { const d = Math.hypot((up - 18) / 19); if (d > 1) continue; const end = x > 28 ? Math.hypot((x - 36) / 9, (up - 18) / 19) : 9; if (end > 1 && x > 36) continue; dot(g, at(104) + x, line - up, end < 0.72 ? col("longan-950") : end < 1 ? col("longan-300") : up > 33 ? AUTUMN[5]! : col((up + ((x + 90) >> 4)) % 5 === 0 ? "persimmon-950+longan-900" : up > 22 ? "persimmon-700+longan-600" : "persimmon-800+longan-700")); }
				fallen(g, "longan", at(80), line - 36); fallen(g, "longan", at(92), line - 36, true); fallen(g, "longan", at(154), line + 1);
			}, { ...LITTER, seed: 8 }, (s) => windows(s, [[187, -48]])),
		],
	},
	jackfruit: {
		name: NAMES.jackfruit, look: {
			sky: ["pandan-900+blueberry-900", "pandan-800+blueberry-700", "pandan-700+blueberry-600", "pandan-500+blueberry-400", "pandan-400+blueberry-200", "pandan-300+durian-200", "pandan-200+durian-100", "durian-50"],
			sea: ["pandan-200+durian-200", "pandan-400+durian-400", "pandan-500+blueberry-500", "pandan-600+blueberry-600", "pandan-800", "pandan-900"],
			water: ["pandan-50", "pandan-900", "pandan-300+durian-300", "pandan-500", "durian-50"],
			cloud: ["pandan-500+blueberry-400", "pandan-300+blueberry-300", "pandan-200+blueberry-200", "pandan-100", "durian-50"],
			clouds: "mist",
			sun: ["durian-100", "durian-50"], high: 0.6, stars: 0,
		}, ambient: [0.9, 0.97, 0.86], dark: 0.15, afloat: "lotus", birds: true,
		air: [{ kind: "mote", inks: ["durian-200", "pandan-200"], rate: 3, wind: 4, fall: 0, life: 9, rise: 4 }, { kind: "drift", inks: ["pandan-400", "pandan-600"], rate: 2, wind: 12, fall: 13, life: 12 }],
		far: () => [
			range({ seed: 17, many: 8, tall: 84, steep: 1.7 }, inks("pandan-300+blueberry-300", "pandan-400+blueberry-400", "pandan-500+blueberry-500", "pandan-200+durian-100")),
			idols(6, inks("pandan-400+rambutan-400", "pandan-500+rambutan-500", "pandan-700+rambutan-700", "pandan-200+durian-200"), 56),
		],
		places: [
			() => make(222, (g, at) => { idol(g, at(94), line + 1, 34, 96, 3, "right"); jackfruitTree(g, at(172), line + 1, 104, 4); jackfruitTree(g, at(28), line + 1, 66, 7); fallen(g, "jackfruit", at(146), line + 1); fallen(g, "jackfruit", at(202), line + 1, true); }, { ...OVERGROWN, seed: 4 }),
			() => make(246, (g, at) => { idol(g, at(126), line + 1, 48, 146, 6); idol(g, at(44), line + 1, 19, 48, 2, "right"); idol(g, at(204), line + 1, 24, 62, 9, "left"); fallen(g, "jackfruit", at(74), line + 1); fallen(g, "jackfruit", at(174), line + 1, true); }, { ...OVERGROWN, seed: 7 }),
			() => make(236, (g, at) => { gate(g, at(88), line + 1); idol(g, at(88), line + 1, 14, 34, 5); jackfruitTree(g, at(168), line + 1, 118, 9); idol(g, at(214), line + 1, 17, 40, 8, "left"); fallen(g, "jackfruit", at(140), line + 1, true); }, { ...OVERGROWN, seed: 9 }),
		],
	},
	coconut: {
		name: NAMES.coconut, look: {
			sky: ["longan-950+blueberry-950", "blueberry-950+rambutan-950", "blueberry-900+rambutan-900", "blueberry-900+rambutan-800", "blueberry-800+rambutan-700", "blueberry-700+rambutan-600", "blueberry-600+rambutan-500", "blueberry-300+rambutan-400"],
			sea: ["blueberry-400+rambutan-400", "blueberry-600+rambutan-600", "blueberry-800+rambutan-700", "blueberry-900+rambutan-800", "blueberry-950+rambutan-900", "blueberry-950"],
			water: ["blueberry-100", "blueberry-950", "blueberry-400+rambutan-500", "blueberry-600+rambutan-600", "rambutan-100"],
			cloud: ["longan-950+blueberry-950", "blueberry-950+rambutan-900", "blueberry-900+rambutan-900", "blueberry-900+rambutan-800", "blueberry-800+rambutan-700"],
			clouds: "storm",
			sun: ["blueberry-700+rambutan-600", "blueberry-700+rambutan-600"], high: 0.7, stars: 0,
		}, ambient: [0.72, 0.78, 0.92], dark: 0.6, afloat: "plank", storm: true,
		air: [{ kind: "rain", inks: ["blueberry-300", "blueberry-400", "blueberry-200"], rate: 26, wind: 60, fall: 300, life: 1 }],
		far: () => [
			slabs(9, inks("blueberry-700+rambutan-600", "blueberry-800+rambutan-700", "blueberry-900+rambutan-800", "blueberry-600+rambutan-500"), 84),
			range({ seed: 23, many: 7, tall: 40, steep: 0.8, floor: 4 }, inks("blueberry-800+rambutan-700", "blueberry-900+rambutan-800", "blueberry-950+rambutan-900", "blueberry-700+rambutan-600")),
		],
		places: [
			() => make(230, (g, at) => { hill(g, at(120), 96, 18, 5, WET); windPalm(g, at(58), line - 8, 82, 30, 3); windPalm(g, at(96), line - 14, 108, 40, 5); hut(g, at(186), line - 1, 1.1, "persimmon-800"); for (const [x, up, open] of [[128, 17, false], [140, 16, true], [150, 14, false]] as const) fallen(g, "coconut", at(x), line - up + 2, open); }, { ...SOAKED, seed: 5 }, (s) => windows(s, [[200, -20]])),
			() => make(262, (g, at) => { hill(g, at(136), 112, 9, 3, WET); wreck(g, at(130), line - 4); windPalm(g, at(30), line + 1, 70, 26, 8); crates(g, at(208), line + 1); fallen(g, "coconut", at(56), line + 1); fallen(g, "coconut", at(240), line + 1, true); }, { ...SOAKED, seed: 7 }, (s) => s.light(s.x + 122, s.y - 22, 22, 0.55 + Math.sin(s.clock * 7) * 0.05, col("persimmon-400"))),
			() => make(236, (g, at) => { rock(g, at(64), 40, 128, 4, WET, SLATE, 1.5); rock(g, at(112), 30, 70, 9, WET, SLATE, 1.4); windPalm(g, at(148), line + 1, 92, 36, 2); crates(g, at(196), line + 1); fallen(g, "coconut", at(180), line + 1); }, { ...SOAKED, stone: SLATE, seed: 8 }, (s) => falls(s, s.x + 74, s.y - 96, s.y + 8, 9)),
		],
	},
	starfruit: {
		name: NAMES.starfruit, look: {
			sky: ["mangosteen-950+blueberry-950", "mangosteen-900+blueberry-900", "mangosteen-700+blueberry-700", "mangosteen-600+blueberry-500", "mangosteen-400+dragonfruit-400", "dragonfruit-300+persimmon-300", "persimmon-200+dragonfruit-200", "durian-100"],
			sea: ["dragonfruit-200+persimmon-200", "dragonfruit-300+mangosteen-300", "mangosteen-400+blueberry-400", "mangosteen-600+blueberry-600", "mangosteen-700+blueberry-800", "mangosteen-900+blueberry-900"],
			water: ["durian-100", "mangosteen-900", "dragonfruit-300+mangosteen-300", "mangosteen-500+blueberry-500", "durian-50"],
			cloud: ["mangosteen-500+blueberry-500", "mangosteen-400+dragonfruit-400", "dragonfruit-300", "dragonfruit-200", "persimmon-100"],
			clouds: "towers",
			sun: ["durian-200", "durian-50"], high: 0.05, stars: 0.7,
		}, ambient: [0.96, 0.89, 1.0], dark: 0.45, afloat: "star", birds: true,
		air: [{ kind: "mote", inks: ["durian-200", "durian-300", "rambutan-50"], rate: 5, wind: 3, fall: 0, life: 7, rise: 6 }],
		far: () => [
			adriftFar(4, inks("mangosteen-400+dragonfruit-400", "mangosteen-500+dragonfruit-500", "mangosteen-600", "dragonfruit-300+pandan-200"), 8, 26),
			adriftFar(12, inks("mangosteen-500+blueberry-500", "mangosteen-600+blueberry-600", "mangosteen-800", "pandan-300+blueberry-300"), 6, 34),
		],
		places: [
			() => make(230, (g, at) => { hill(g, at(192), 28, 9, 4, LILAC); loose(g, at(86), 66, 52, 38, 3); tree(g, at(70), line - 65, 4, "starfruit", 1.5, LILAC); loose(g, at(180), 100, 30, 26, 7); tree(g, at(180), line - 99, 6, "starfruit", 1, LILAC); tree(g, at(186), line - 6, 2, "starfruit", 1, LILAC); fallen(g, "starfruit", at(112), line - 64, true); fallen(g, "starfruit", at(24), line + 1); }, { ...PALE, bits: [[158, 226], [8, 42]], seed: 5 }, (s) => falls(s, s.x + 118, s.y - 62, s.y + 9, 9)),
			() => make(248, (g, at) => { loose(g, at(128), 78, 74, 50, 5); hut(g, at(146), line - 77, 1); tree(g, at(84), line - 77, 8, "starfruit", 1.45, LILAC); loose(g, at(34), 42, 22, 20, 9); tree(g, at(34), line - 41, 3, "starfruit", 0.8, LILAC); loose(g, at(222), 40, 20, 18, 4); fallen(g, "starfruit", at(222), line - 38, true); fallen(g, "starfruit", at(184), line - 76); }, { ...PALE, bits: [[96, 118], [128, 184]], seed: 7 }, (s) => { falls(s, s.x + 60, s.y - 72, s.y + 9, 8); s.light(s.x + 162, s.y - 96, 20, 0.45, col("durian-400")); }),
			() => make(236, (g, at) => {
				hill(g, at(150), 26, 8, 3, LILAC);
				// Steps, for anyone who can jump.
				for (const [n, [x, up, half]] of ([[40, 28, 24], [94, 58, 25], [146, 90, 28], [198, 122, 26]] as const).entries()) { loose(g, at(x), up, half, half * 0.9, n + 11); tree(g, at(x) + (n % 2 ? -4 : 4), line - up + 1, n + 3, "starfruit", 0.85 + (n % 2) * 0.12, LILAC); }
				fallen(g, "starfruit", at(56), line - 26); fallen(g, "starfruit", at(158), line - 88, true); fallen(g, "starfruit", at(76), line + 1, true);
			}, { ...PALE, bits: [[58, 94], [118, 182]], seed: 9 }, (s) => falls(s, s.x + 212, s.y - 117, s.y + 9, 7)),
		],
	},
};
