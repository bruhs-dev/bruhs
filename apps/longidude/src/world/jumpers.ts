/** What leaps out of the water. Every land has its own, and touching one in the air sends it up again. */
import type { LandName } from "../game/lands.ts";
import { clamp, col, type Ctx, dot, sheet } from "./ink.ts";

export type Jumper = "clown" | "puffer" | "koi" | "penguin" | "salmon" | "ember" | "lantern" | "flyer" | "carp" | "frog" | "marlin" | "manta" | "turtle" | "jelly";
export const AT_HOME: Record<LandName, Jumper> = {
	pandan: "clown", durian: "puffer", dragonfruit: "koi", blueberry: "penguin", persimmon: "salmon", lychee: "ember", mangosteen: "lantern",
	rambutan: "flyer", longan: "carp", jackfruit: "frog", coconut: "marlin", starfruit: "manta",
};
/** How high it goes and how far, in the scene's pixels. What glows says what color. */
export interface Habit { high: number; span: number; glow?: string }
export const HABITS: Record<Jumper, Habit> = {
	clown: { high: 34, span: 40 }, puffer: { high: 26, span: 28 }, koi: { high: 38, span: 44 }, penguin: { high: 32, span: 52 }, salmon: { high: 42, span: 44 },
	ember: { high: 40, span: 42, glow: "persimmon-500" }, lantern: { high: 28, span: 36, glow: "pandan-300" }, flyer: { high: 30, span: 76 }, carp: { high: 34, span: 38 },
	frog: { high: 38, span: 40 }, marlin: { high: 44, span: 58 }, manta: { high: 36, span: 54 }, turtle: { high: 20, span: 30 }, jelly: { high: 26, span: 20, glow: "blueberry-300" },
};
export const GRAVITY = 300;
/** How fast it leaves the water to get as high as it does, and how fast it goes along. */
export function launchOf({ high, span }: Habit): { vy: number; vx: number } {
	const vy = Math.sqrt(2 * GRAVITY * high);
	return { vy, vx: (span * GRAVITY) / (2 * vy) };
}

/** The sheet they're all drawn on, facing right. */
export const [WIDE, TALL] = [34, 26];
type Point = readonly [number, number];
class Brush {
	readonly #g: Ctx;
	readonly #on = new Set<number>();
	constructor(g: Ctx) { this.#g = g; }
	put(x: number, y: number, ink: string) {
		if (x < 1 || y < 1 || x >= WIDE - 1 || y >= TALL - 1) return;
		this.#on.add(y * WIDE + x);
		dot(this.#g, x, y, col(ink));
	}
	/** Only where something is already. */
	over(x: number, y: number, ink: string) { if (this.#on.has(y * WIDE + x)) dot(this.#g, x, y, col(ink)); }
	/** A round shape, lit from above: its light, its own color, its shade, and its belly if that's another. */
	round(cx: number, cy: number, rx: number, ry: number, [light, body, shade]: readonly [string, string, string], belly?: string) {
		for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
			const [u, v] = [(x - cx) / rx, (y - cy) / ry];
			if (u * u + v * v < 0.98) this.put(x, y, v < -0.45 ? light : v > 0.3 ? (belly ?? (v > 0.62 ? shade : body)) : body);
		}
	}
	flat(points: readonly Point[], ink: string) {
		for (let y = 0; y < TALL; y++) for (let x = 0; x < WIDE; x++) {
			let inside = false;
			for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
				const [[ax, ay], [bx, by]] = [points[i]!, points[j]!];
				if (ay > y + 0.01 !== by > y + 0.01 && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
			}
			if (inside) this.put(x, y, ink);
		}
	}
	/** A dark line round everything, so it stands off whatever is behind it. */
	outline() {
		for (let y = 0; y < TALL; y++) for (let x = 0; x < WIDE; x++) if (!this.#on.has(y * WIDE + x) && ([[1, 0], [-1, 0], [0, 1], [0, -1]] as const).some(([dx, dy]) => x + dx >= 0 && x + dx < WIDE && this.#on.has((y + dy) * WIDE + x + dx))) dot(this.#g, x, y, col("longan-950"));
	}
	eye(x: number, y: number, big = 2) {
		for (let j = 0; j < big; j++) for (let i = 0; i < big; i++) this.over(x + i, y + j, "rambutan-50");
		this.over(x + big - 1, y + big - 1, "longan-950");
		if (big > 2) this.over(x + big - 2, y + big - 1, "longan-950");
	}
}
const DRAWN: Record<Jumper, (b: Brush) => void> = {
	clown(b) {
		b.flat([[3, 7], [3, 19], [11, 13]], "persimmon-600");
		b.flat([[13, 8], [22, 8], [16, 3]], "persimmon-600");
		b.round(18, 13, 9, 6, ["persimmon-400", "persimmon-500", "persimmon-700"]);
		for (const x of [13, 14, 21, 22]) for (let y = 4; y < 21; y++) b.over(x, y, "rambutan-50");
		for (const x of [12, 15, 20, 23]) for (let y = 7; y < 20; y++) b.over(x, y, "longan-950");
		b.eye(24, 11);
	},
	puffer(b) {
		b.flat([[4, 9], [4, 17], [10, 13]], "durian-600");
		for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; for (const r of [9, 10, 11]) b.put(Math.round(17 + Math.cos(a) * r), Math.round(13 + Math.sin(a) * (r - 1)), "durian-700"); }
		b.round(17, 13, 9, 9, ["durian-500+pandan-400", "durian-600+pandan-500", "durian-700"], "durian-100");
		for (const [x, y] of [[13, 8], [18, 7], [10, 12], [16, 11], [21, 9]] as const) b.over(x, y, "durian-800");
		b.eye(20, 10, 3);
		b.over(25, 15, "lychee-600"); b.over(24, 15, "lychee-600");
	},
	koi(b) {
		b.flat([[2, 6], [4, 13], [2, 20], [11, 13]], "rambutan-100");
		b.flat([[13, 9], [22, 9], [16, 4]], "lychee-500");
		b.flat([[17, 17], [22, 17], [17, 21]], "rambutan-100");
		b.round(18, 13, 10, 5, ["rambutan-50", "rambutan-50", "rambutan-200"]);
		for (const [cx, cy, r] of [[14, 10, 3.4], [21, 11, 2.8], [18, 15, 1.8]] as const) for (let y = 7; y < 19; y++) for (let x = 8; x < 29; x++) if (Math.hypot(x - cx, y - cy) < r) b.over(x, y, "lychee-500");
		b.eye(25, 11);
	},
	penguin(b) {
		b.flat([[2, 10], [2, 13], [10, 13]], "persimmon-500");
		b.flat([[2, 14], [2, 17], [10, 14]], "persimmon-500");
		b.flat([[28, 11], [28, 15], [33, 13]], "persimmon-500");
		b.round(16, 13, 10, 6, ["blueberry-800", "blueberry-900", "blueberry-900"], "rambutan-50");
		b.round(25, 12, 5.4, 5.4, ["blueberry-800", "blueberry-900", "blueberry-900"]);
		for (let y = 10; y < 17; y++) for (let x = 24; x < 30; x++) if (Math.hypot(x - 27, y - 13) < 3.4) b.over(x, y, "rambutan-50");
		b.flat([[13, 13], [19, 13], [8, 22]], "blueberry-700");
		for (const [x, y] of [[26, 11], [27, 11], [26, 12], [27, 12]] as const) b.over(x, y, "longan-950");
		b.over(26, 11, "rambutan-50");
	},
	salmon(b) {
		b.flat([[2, 7], [6, 13], [2, 19], [11, 13]], "lychee-700");
		b.flat([[14, 9], [21, 9], [16, 5]], "lychee-700");
		b.round(18, 13, 11, 5, ["lychee-400", "lychee-500", "lychee-600"], "dragonfruit-200");
		for (let y = 7; y < 19; y++) for (let x = 24; x < 31; x++) b.over(x, y, y > 14 ? "pandan-300" : "pandan-600");
		for (const [x, y] of [[13, 10], [17, 9], [20, 11], [15, 12]] as const) b.over(x, y, "lychee-800");
		b.eye(25, 11);
	},
	ember(b) {
		b.flat([[1, 5], [6, 11], [2, 13], [6, 15], [1, 21], [12, 13]], "persimmon-500");
		b.flat([[11, 9], [14, 2], [17, 6], [20, 1], [23, 9]], "persimmon-500");
		b.flat([[14, 9], [17, 6], [21, 9]], "durian-300");
		b.round(18, 13, 10, 6, ["lychee-800", "lychee-900", "longan-950"], "persimmon-600");
		for (const [x, y] of [[12, 13], [13, 14], [15, 12], [16, 13], [17, 14], [19, 12], [20, 13], [21, 14]] as const) b.over(x, y, "durian-300");
		b.eye(24, 10);
	},
	lantern(b) {
		b.flat([[3, 8], [3, 18], [10, 13]], "mangosteen-600");
		for (const [x, y] of [[18, 6], [19, 4], [21, 3], [23, 2], [25, 3], [27, 4]] as const) { b.put(x, y, "mangosteen-400"); b.put(x + 1, y, "mangosteen-400"); }
		for (let y = 5; y < 9; y++) for (let x = 27; x < 31; x++) b.put(x, y, x < 29 && y < 7 ? "rambutan-50" : "pandan-300");
		b.round(17, 14, 9, 8, ["mangosteen-500", "mangosteen-700", "mangosteen-800"]);
		for (let x = 18; x < 27; x++) { b.over(x, 17, "longan-950"); b.over(x, 18, x % 2 ? "rambutan-50" : "longan-950"); }
		b.eye(20, 10, 3);
	},
	flyer(b) {
		b.flat([[2, 9], [6, 14], [3, 21], [11, 15]], "blueberry-500");
		b.round(18, 15, 11, 4, ["blueberry-500", "blueberry-600", "blueberry-700"], "rambutan-50");
		b.flat([[14, 14], [22, 14], [12, 2], [6, 3]], "blueberry-200");
		for (let i = 0; i < 10; i++) for (const s of [0, 3, 6]) b.over(8 + s + Math.round(i * 0.8), 4 + i, "blueberry-400");
		b.eye(25, 13);
	},
	carp(b) {
		b.flat([[2, 6], [6, 13], [2, 20], [11, 13]], "persimmon-700");
		b.flat([[12, 8], [23, 8], [14, 4]], "persimmon-700");
		b.round(18, 13, 10, 6, ["durian-500", "persimmon-500+durian-600", "persimmon-700"], "durian-300");
		for (let y = 9; y < 15; y += 2) for (let x = 11 + (y % 4 === 1 ? 0 : 1); x < 23; x += 3) b.over(x, y, "persimmon-800");
		b.put(28, 17, "persimmon-700"); b.put(29, 18, "persimmon-700");
		b.eye(24, 11);
	},
	frog(b) {
		b.flat([[2, 20], [4, 22], [15, 16], [12, 12]], "pandan-600");
		b.flat([[1, 14], [2, 17], [12, 15], [12, 12]], "pandan-700");
		b.flat([[21, 15], [24, 15], [28, 21], [25, 21]], "pandan-600");
		b.round(17, 13, 8, 5.5, ["pandan-300", "pandan-400", "pandan-600"], "durian-200");
		b.round(24, 11, 5, 4, ["pandan-300", "pandan-400", "pandan-400"], "durian-200");
		b.round(24, 7, 2.6, 2.6, ["pandan-300", "pandan-400", "pandan-400"]);
		for (const [x, y] of [[12, 11], [16, 10], [19, 12]] as const) { b.over(x, y, "pandan-700"); b.over(x + 1, y, "pandan-700"); }
		b.eye(24, 6);
	},
	marlin(b) {
		b.flat([[1, 5], [6, 14], [3, 23], [10, 15]], "blueberry-700");
		b.flat([[10, 13], [12, 2], [19, 6], [23, 13]], "blueberry-500");
		for (const [x, from] of [[13, 4], [16, 6], [19, 8]] as const) for (let y = from; y < 12; y++) b.over(x, y, "blueberry-700");
		b.round(17, 15, 9, 4.5, ["blueberry-600", "blueberry-800", "blueberry-800"], "rambutan-200");
		for (let x = 24; x < 33; x++) b.put(x, x > 28 ? 14 : 15, "blueberry-700");
		b.eye(22, 13);
	},
	manta(b) {
		for (let x = 1; x < 9; x++) b.put(x, 13 + Math.round(Math.sin(x * 0.6)), "mangosteen-600");
		b.flat([[8, 13], [13, 2], [25, 10], [27, 13], [24, 16], [12, 23]], "mangosteen-600");
		b.flat([[11, 12], [15, 5], [23, 10], [23, 12]], "mangosteen-400");
		for (const [x, y] of [[27, 11], [28, 11], [27, 15], [28, 15]] as const) b.put(x, y, "mangosteen-500");
		for (const [x, y] of [[14, 9], [17, 8], [15, 16], [18, 16]] as const) { b.over(x, y, "dragonfruit-200"); b.over(x + 1, y, "dragonfruit-200"); }
		b.eye(23, 11);
	},
	turtle(b) {
		b.flat([[3, 15], [4, 19], [12, 15]], "pandan-500");
		b.flat([[20, 15], [26, 22], [22, 22], [15, 16]], "pandan-500");
		b.round(27, 12, 4, 3.4, ["pandan-300", "pandan-400", "pandan-500"]);
		b.round(16, 12, 10, 6.5, ["pandan-500", "pandan-700", "pandan-800"], "durian-400");
		for (const [x, y] of [[11, 9], [16, 8], [20, 10], [13, 12], [18, 12]] as const) for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]] as const) b.over(x + dx, y + dy, "durian-500");
		b.eye(28, 10);
	},
	jelly(b) {
		for (const [i, x] of [10, 14, 18, 22].entries()) for (let y = 12; y < 23 - (i % 2) * 3; y++) b.put(x + Math.round(Math.sin(y * 0.8 + i) * 1.2), y, "blueberry-300");
		b.round(17, 11, 9, 7, ["blueberry-100", "blueberry-300", "blueberry-400"]);
		b.over(13, 11, "longan-950"); b.over(14, 11, "longan-950"); b.over(19, 11, "longan-950"); b.over(20, 11, "longan-950");
	},
};
const kept = new Map<Jumper, HTMLCanvasElement>();
export function jumper(name: Jumper): HTMLCanvasElement {
	let art = kept.get(name);
	if (!art) {
		const [c, g] = sheet(WIDE, TALL);
		const brush = new Brush(g);
		DRAWN[name](brush);
		brush.outline();
		kept.set(name, (art = c));
	}
	return art;
}
/** Draws one in the air. `x` and `y` are its middle, `slope` how steeply it's going up, and nothing under `water` shows. */
export function leaping(k: Ctx, name: Jumper, x: number, y: number, way: 1 | -1, slope: number, water: number): void {
	const art = jumper(name);
	const tip = clamp(slope, -0.62, 0.62);
	for (let i = 0; i < WIDE; i++) {
		// Turned a column at a time, so its pixels stay whole.
		const top = Math.round(y - TALL / 2 - (i - WIDE / 2) * tip);
		const show = Math.min(TALL, water - top);
		if (show > 0) k.drawImage(art, i, 0, 1, show, Math.round(x + (i - WIDE / 2) * way - (way < 0 ? 1 : 0)), top, 1, show);
	}
}

/** Somewhere to jump that's clear of the raft, which floats between `from` and `to` on a screen `w` wide. Null when a long word leaves no room. */
export function clear(w: number, from: number, to: number, span: number, pick: number): number | null {
	const need = span + WIDE;
	const gaps = [[6, from - 6], [to + 6, w - 6]].map(([a, b]) => [a!, b! - need] as const).filter(([a, b]) => b >= a);
	const room = gaps.reduce((sum, [a, b]) => sum + b - a + 1, 0);
	let at = clamp(pick, 0, 0.9999) * room;
	for (const [a, b] of gaps) {
		if (at < b - a + 1) return Math.round(a + at + WIDE / 2);
		at -= b - a + 1;
	}
	return null;
}

/* ---------------------------------------------------------------- the whale */
/** Seconds from the first bubble to the last ripple. */
export const DIVE = 7;
/** How far out of the water its back is and its tail is, from 0 to 1, `t` seconds in. */
export function surfacing(t: number): { back: number; tail: number; blows: boolean } {
	const ease = (u: number) => { const v = clamp(u); return v * v * (3 - 2 * v); };
	return { back: ease(t / 1.3) * (1 - ease((t - 4) / 1.2)), tail: ease((t - 4.7) / 0.7) * (1 - ease((t - 5.9) / 0.8)), blows: t > 1.5 && t < 2.9 };
}
/** Half as wide as it is long. */
export const WHALE = 50;
export function whale(k: Ctx, x: number, water: number, way: 1 | -1, t: number): void {
	const { back, tail } = surfacing(t);
	const [long, tall] = [WHALE, 30];
	const inks = ["blueberry-700", "blueberry-800", "blueberry-900"] as const;
	const up = Math.round(back * tall);
	const put = (dx: number, y: number, ink: string, w = 1, h = 1) => dot(k, x + dx * way - (way < 0 ? w - 1 : 0), y, col(ink), w, h);
	for (let dx = -long; dx <= long; dx++) {
		// Blunt at the head and drawn out toward the tail.
		const u = dx > 0 ? (dx / long) ** 3.2 : (-dx / long) ** 1.7;
		const high = Math.round(tall * (1 - u));
		for (let i = 0; i < high; i++) {
			const y = water + tall - up - high + i;
			if (y >= water) break;
			put(dx, y, i === 0 ? "longan-950" : i < 2 ? "blueberry-500" : i < 5 ? inks[0] : i < 13 ? inks[1] : inks[2]);
		}
	}
	const top = water - up;
	const face = (dx: number, down: number, w: number, ink: string) => { if (top + down < water - 1) put(dx, top + down, ink, w, 1); };
	// It has the same look on its face as everyone else here.
	if (up > 10) { face(6, 10, 7, "longan-950"); face(21, 10, 7, "longan-950"); face(9, 17, 16, "bruh-mouth"); for (const [dx, down] of [[-14, 8], [-22, 11], [-6, 6]] as const) face(dx, down, 3, "blueberry-600"); }
	const rise = Math.round(tail * 24);
	if (rise > 0) for (let i = 0; i < 24; i++) {
		const y = water - rise + i;
		if (y >= water) break;
		const half = i < 9 ? Math.round(18 - Math.abs(i - 4) * 2.2) : 3 + Math.round((i - 9) * 0.2);
		for (let dx = -half; dx <= half; dx++) if (i > 3 || Math.abs(dx) > 5 - i) put(dx - long * 0.7, y, i === 0 || Math.abs(dx) === half ? "longan-950" : dx < 0 ? inks[0] : inks[1]);
	}
}
