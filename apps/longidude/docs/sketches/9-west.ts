/** Round 9: five lands for the way west, so the two ways round share only where they start and where they meet. */
import { clamp, col, type Ctx, dot, hash, inks, sheet } from "../../src/world/ink.ts";
import { BASE, SIZE } from "./8-minis.ts";

export type WestName = "rambutan" | "longan" | "jackfruit" | "coconut" | "starfruit";
export const WEST: Record<WestName, { name: string; sky: string[]; sea: string[]; foam: string; shore: [string, string] }> = {
	rambutan: {
		name: "Rambutan Reef",
		sky: ["blueberry-600", "blueberry-500", "blueberry-400+pandan-400", "blueberry-300+pandan-300", "blueberry-200+pandan-200", "pandan-100+blueberry-50", "rambutan-50"],
		sea: ["pandan-200+blueberry-200", "pandan-300+blueberry-300", "pandan-400+blueberry-400", "pandan-600+blueberry-500", "blueberry-700"], foam: "rambutan-50", shore: ["durian-100", "persimmon-200"],
	},
	longan: {
		name: "Longan Woods",
		sky: ["longan-800", "longan-600+persimmon-700", "persimmon-600+longan-500", "persimmon-400+durian-500", "durian-400+persimmon-300", "durian-200", "durian-100"],
		sea: ["durian-300+persimmon-300", "persimmon-500+longan-500", "longan-600+pandan-700", "longan-700+pandan-800", "longan-900"], foam: "durian-100", shore: ["persimmon-600+durian-600", "longan-700"],
	},
	jackfruit: {
		name: "Jackfruit Ruins",
		sky: ["pandan-900", "pandan-700+blueberry-700", "pandan-600+blueberry-500", "pandan-400+blueberry-400", "pandan-300", "pandan-200+durian-200", "durian-100"],
		sea: ["pandan-300+durian-300", "pandan-400+blueberry-400", "pandan-600", "pandan-700+blueberry-700", "pandan-900"], foam: "pandan-100", shore: ["pandan-500", "pandan-800"],
	},
	coconut: {
		name: "Coconut Storm",
		sky: ["longan-950+blueberry-950", "blueberry-950", "blueberry-900+rambutan-800", "blueberry-800+rambutan-700", "blueberry-700+rambutan-600", "blueberry-500+rambutan-500", "blueberry-300+rambutan-300"],
		sea: ["blueberry-400+rambutan-400", "blueberry-700+rambutan-600", "blueberry-800+rambutan-800", "blueberry-900", "blueberry-950"], foam: "blueberry-100", shore: ["persimmon-300+rambutan-500", "rambutan-700"],
	},
	starfruit: {
		name: "Starfruit Sky",
		sky: ["mangosteen-900", "mangosteen-800+blueberry-800", "mangosteen-600+blueberry-600", "mangosteen-400+blueberry-400", "dragonfruit-300+mangosteen-300", "dragonfruit-200+persimmon-200", "durian-100"],
		sea: ["dragonfruit-200+mangosteen-200", "mangosteen-400+blueberry-300", "mangosteen-600+blueberry-600", "mangosteen-800+blueberry-800", "mangosteen-950"], foam: "durian-100", shore: ["mangosteen-300+blueberry-300", "mangosteen-600"],
	},
};
type Put = (x: number, up: number, c: string, w?: number, h?: number) => void;
function mound(p: Put, cx: number, half: number, tall: number, [lit, body, shade]: string[]) {
	for (let x = -half; x <= half; x++) { const high = Math.max(1, Math.round(tall * (1 - (x / half) ** 2) ** 0.7)); for (let up = 0; up < high; up++) p(cx + x, up, up >= high - 1 ? lit! : x > half * 0.35 ? shade! : body!); }
}
/** A round crown, bright at the upper left, in broken clumps. */
function crown(p: Put, cx: number, cy: number, r: number, ramp: string[], seed: number) {
	for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
		if (Math.hypot(x, y) > r + (hash(x + seed, y) - 0.6)) continue;
		p(cx + x, cy + y, ramp[Math.round(clamp(0.5 + (y - x * 0.7) / (r * 2.4) + (hash((x + 40) >> 1, ((y + 40) >> 1) + seed) - 0.5) * 0.5) * (ramp.length - 1))]!);
	}
}
/** A stone head. Its face is the Bruh's: two slits and a flat mouth. */
function head(p: Put, cx: number, from: number, half: number, tall: number) {
	const stone = inks("rambutan-800", "rambutan-600", "rambutan-500", "rambutan-400", "rambutan-300");
	for (let up = 0; up < tall; up++) {
		const v = up / tall;
		const w = Math.round(half * (v > 0.6 ? Math.sqrt(Math.max(0, 1 - ((v - 0.6) / 0.42) ** 2)) : 1));
		for (let x = -w; x <= w; x++) p(cx + x, from + up, x === w ? stone[0]! : x === -w ? stone[4]! : stone[x > half * 0.4 ? 1 : hash((x + 20) >> 1, up >> 1) > 0.85 ? 2 : 3]!);
	}
	const eye = from + Math.round(tall * 0.58);
	const wide = Math.max(2, Math.round(half * 0.5));
	for (const side of [-1, 1]) p(cx + (side < 0 ? -wide - 1 : 1), eye, col("longan-950"), wide, 1);
	p(cx - Math.round(half * 0.4), eye - Math.round(tall * 0.24), col("rambutan-900"), Math.round(half * 0.9), 1);
	for (let x = -half + 1; x < half; x++) { const v = Math.round(tall * (0.6 + 0.42 * Math.sqrt(Math.max(0, 1 - (x / half) ** 2)))); p(cx + x, from + v - 2, col(x < 1 ? "pandan-400" : "pandan-600"), 1, 2 + (hash(x, half) > 0.6 ? 1 : 0)); }
}
function island(p: Put, cx: number, up: number, half: number, deep: number) {
	for (let d = 0; d < deep; d++) { const w = Math.round(half * (1 - (d / deep) ** 1.4)); for (let x = -w; x <= w; x++) p(cx + x, up - d, col(d < 2 ? (x < w * 0.3 ? "pandan-300" : "pandan-500") : x < -w * 0.2 ? "mangosteen-400" : x < w * 0.5 ? "mangosteen-600" : "mangosteen-800")); }
}
const star = (p: Put, x: number, up: number) => { p(x, up - 1, col("durian-300"), 1, 3); p(x - 1, up, col("durian-300"), 3, 1); p(x, up, col("durian-50")); };
const DRAW: Record<WestName, (p: Put) => void> = {
	rambutan(p) {
		mound(p, 22, 18, 3, inks("durian-50", "durian-200", "persimmon-300"));
		for (let up = 0; up < 24; up++) { const w = up < 12 ? 4 : 3; const red = Math.floor(up / 5) % 2 === 0; for (let x = -w; x <= w; x++) p(22 + x, 3 + up, col(red ? (x < 1 ? "lychee-500" : "lychee-700") : x < 1 ? "rambutan-50" : "rambutan-300")); }
		p(17, 27, col("longan-900"), 11, 1); p(19, 28, col("durian-100"), 7, 4); p(21, 28, col("durian-300"), 1, 4); p(18, 32, col("lychee-700"), 9, 1); p(19, 33, col("lychee-600"), 7, 1); p(21, 34, col("lychee-500"), 3, 1);
		p(21, 3, col("persimmon-950"), 3, 5);
		for (const [x, c, s] of [[8, "dragonfruit", 1], [13, "persimmon", 0.6]] as const) { p(x, 0, col(`${c}-500`), 2, Math.round(11 * s)); p(x - 3, Math.round(4 * s), col(`${c}-400`), 3, 2); p(x - 4, Math.round(4 * s), col(`${c}-400`), 2, Math.round(7 * s)); p(x + 2, Math.round(6 * s), col(`${c}-400`), 3, 2); p(x + 3, Math.round(6 * s), col(`${c}-300`), 2, Math.round(7 * s)); }
		p(33, 2, col("persimmon-800"), 2, 7); crown(p, 33, 11, 6, inks("pandan-800", "pandan-600", "pandan-500", "pandan-300"), 3);
		for (const [x, up] of [[29, 10], [34, 13], [36, 8]] as const) { p(x - 1, up, col("pandan-200"), 5, 3); p(x, up - 1, col("pandan-200"), 3, 5); p(x, up, col("lychee-500"), 3, 3); p(x, up + 2, col("lychee-300")); }
	},
	longan(p) {
		mound(p, 22, 18, 3, inks("durian-500", "persimmon-700", "longan-800"));
		for (let up = 0; up < 22; up++) { const w = Math.round(4 + 5 * (1 - up / 22) ** 4 + Math.max(0, up - 17)); for (let x = -w; x <= w; x++) p(22 + x, 2 + up, col(x === -w ? "longan-400" : (x + (up >> 3) + 30) % 4 === 0 ? "longan-900" : x < w * 0.3 ? "longan-600" : "longan-800")); }
		const leaf = inks("longan-800+pandan-900", "persimmon-800", "persimmon-600", "durian-500+persimmon-500", "durian-400");
		crown(p, 12, 25, 8, leaf, 1); crown(p, 32, 25, 8, leaf, 2); crown(p, 22, 31, 8, leaf, 5);
		for (const [x, up] of [[8, 23], [16, 28], [27, 30], [34, 24], [22, 25]] as const) { p(x, up, col("persimmon-200"), 2, 2); p(x + 2, up - 2, col("persimmon-300"), 2, 2); p(x - 1, up - 2, col("persimmon-200"), 2, 2); }
		p(20, 3, col("longan-950"), 5, 7); p(21, 3, col("durian-300"), 3, 6);
		p(20, 15, col("longan-950"), 4, 4); p(21, 16, col("durian-200"), 2, 2);
		p(26, 11, col("persimmon-400"), 7, 1); p(28, 12, col("longan-500"), 4, 4); p(29, 13, col("durian-200"), 2, 2); p(27, 16, col("lychee-700"), 6, 1); p(28, 17, col("lychee-600"), 4, 1);
	},
	jackfruit(p) {
		mound(p, 22, 18, 4, inks("pandan-300", "pandan-500", "pandan-800"));
		head(p, 19, 2, 9, 28); head(p, 34, 1, 5, 15);
		p(4, 2, col("persimmon-800"), 3, 14); p(4, 2, col("persimmon-600"), 1, 14); crown(p, 6, 18, 6, inks("pandan-950", "pandan-800", "pandan-600", "pandan-400"), 7);
		for (const [x, up] of [[6, 7], [1, 11]] as const) { p(x, up, col("durian-600"), 4, 6); p(x + 1, up - 1, col("durian-600"), 2, 8); p(x, up + 2, col("durian-400"), 2, 3); p(x + 1, up + 4, col("durian-200")); }
	},
	coconut(p) {
		mound(p, 22, 18, 2, inks("persimmon-200+rambutan-300", "persimmon-300+rambutan-500", "rambutan-700"));
		// The hull lies over on its side.
		for (let x = 0; x < 25; x++) { const low = 1 + Math.round(((x - 11) / 13) ** 4 * 4); const top = 11 + Math.round(x * 0.22) + (x > 19 ? 3 : 0) - (x > 5 && x < 9 ? 4 : 0); for (let up = low; up < top; up++) p(11 + x, up, col(up === top - 1 ? "persimmon-400" : up % 3 === 0 ? "persimmon-950" : x < 9 ? "persimmon-700" : "persimmon-800")); }
		p(24, 5, col("longan-950"), 5, 4);
		for (let up = 0; up < 17; up++) p(23 + Math.round(up * 0.42), 13 + up, col("persimmon-600"), 2, 1);
		for (let y = 0; y < 9; y++) p(27 + Math.round(y * 0.42), 17 + y, col(y % 3 ? "rambutan-200" : "rambutan-400"), Math.max(1, 9 - y - Math.round(hash(y, 3) * 4)), 1);
		// A palm bent right over by the wind.
		for (let up = 0; up < 17; up++) p(4 + Math.round((up / 17) ** 2 * 6), 1 + up, col(up % 4 ? "persimmon-600" : "persimmon-900"), 2, 1);
		for (const [long, rise] of [[9, 2], [10, -1], [8, -4]] as const) for (let i = 0; i < long; i++) p(10 + i, 18 + Math.round(Math.sin((i / long) * 2) * 2 + (rise * i) / long), col(rise > 0 ? "pandan-400" : "pandan-600"), 1, 2);
		p(9, 15, col("longan-700"), 3, 3); p(12, 14, col("longan-600"), 3, 3); p(9, 17, col("longan-400"));
		for (const [x, up, w, h, c] of [[5, 34, 32, 4, 700], [9, 37, 22, 3, 600], [14, 32, 24, 3, 800], [2, 35, 8, 2, 800]] as const) p(x, up, col(`rambutan-${c}`), w, h);
		for (const [x, up] of [[17, 29], [16, 27], [15, 25], [17, 24], [16, 22], [15, 20]] as const) p(x, up, col("durian-100"), 2, 3);
		for (let i = 0; i < 9; i++) p(5 + i * 4, 22 + Math.round(hash(i, 2) * 8), col("blueberry-300"), 1, 3);
	},
	starfruit(p) {
		mound(p, 22, 10, 2, inks("pandan-300+blueberry-200", "mangosteen-400", "mangosteen-600"));
		island(p, 18, 19, 12, 11); island(p, 35, 29, 6, 7); island(p, 36, 11, 5, 5);
		for (let up = 1; up < 18; up++) p(27, up, col((up + 1) % 4 ? "blueberry-100" : "blueberry-300"), 2, 1);
		p(15, 20, col("persimmon-700"), 2, 7); crown(p, 16, 29, 7, inks("pandan-900", "pandan-700", "pandan-500", "pandan-300"), 4);
		for (const [x, up] of [[12, 28], [18, 31], [20, 26], [15, 25]] as const) star(p, x, up);
		p(34, 30, col("persimmon-700"), 1, 3); crown(p, 34, 34, 3, inks("pandan-700", "pandan-500", "pandan-300"), 2); star(p, 35, 34);
		p(8, 20, col("lychee-500"), 5, 4); p(7, 24, col("durian-300"), 7, 1); p(8, 25, col("durian-300"), 5, 1); p(10, 20, col("persimmon-950"), 1, 2);
	},
};
const kept = new Map<WestName, HTMLCanvasElement>();
export function westMini(name: WestName): HTMLCanvasElement {
	let art = kept.get(name);
	if (!art) {
		const [c, g]: [HTMLCanvasElement, Ctx] = sheet(SIZE, SIZE, true);
		DRAW[name]((x, up, ink, w = 1, h = 1) => dot(g, x, BASE - Math.round(up) - h, ink, w, h));
		kept.set(name, (art = c));
	}
	return art;
}
