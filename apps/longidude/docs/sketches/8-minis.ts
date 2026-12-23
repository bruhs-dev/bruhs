/** The seven lands, each small enough to stand on a planet: 44 pixels square, walking line at 40. */
import { col, type Ctx, dot, inks, sheet } from "../../src/world/ink.ts";
import type { LandName } from "../../src/game/lands.ts";
import { ASH, DUNE, RED } from "../../src/world/props.ts";

export const [SIZE, BASE] = [44, 40];
type Put = (x: number, up: number, c: string, w?: number, h?: number) => void;
/** A lump with a lit left side. */
function mound(p: Put, cx: number, half: number, tall: number, [lit, body, shade]: string[], pow = 0.7) {
	for (let x = -half; x <= half; x++) {
		const high = Math.max(1, Math.round(tall * (1 - (x / half) ** 2) ** pow));
		for (let up = 0; up < high; up++) p(cx + x, up, x > half * 0.35 + (high - up) * 0.4 ? shade! : up >= high - 1 ? lit! : body!);
	}
}
function peak(p: Put, cx: number, half: number, tall: number, [lit, body, shade]: string[], cap = 0, crater = 0) {
	for (let up = 0; up < tall; up++) {
		const w = Math.max(crater, Math.round(half * (1 - up / tall) ** (crater ? 1.45 : 1)));
		for (let x = -w; x <= w; x++) {
			const sunny = x < Math.round(Math.sin(up * 0.7) * 1.4);
			p(cx + x, up, tall - up <= cap + (x & 1) ? (sunny ? col("rambutan-50") : col("blueberry-200")) : x === -w ? lit! : sunny ? body! : shade!);
		}
	}
}
const DRAW: Record<LandName, (p: Put) => void> = {
	pandan(p) {
		mound(p, 20, 17, 7, inks("pandan-300", "pandan-500", "pandan-700"));
		// hut
		for (let x = 0; x < 11; x++) p(20 + x, 6, col(x < 3 ? "persimmon-400" : x > 8 ? "persimmon-700" : "persimmon-500"), 1, 6);
		for (let up = 0; up < 8; up++) p(18 + up, 12 + up, col(up % 3 === 2 ? "persimmon-600" : "durian-300"), Math.max(1, 15 - up * 2), 1);
		p(23, 6, col("persimmon-950"), 3, 4);
		// palm
		for (let up = 0; up < 21; up++) p(9 - Math.round((up / 21) ** 2 * 3), 4 + up, col(up % 4 ? "persimmon-600" : "persimmon-900"), 2, 1);
		for (const [s, long, drop] of [[-1, 6, 4], [1, 10, 5], [-1, 5, -1], [1, 7, -2]] as const) for (let i = 0; i < long; i++) p(6 + s * i, 26 - Math.round((i / long) ** 2 * drop) + (drop < 0 ? i * 0.3 : 0), col(drop < 0 ? "pandan-300" : "pandan-500"), 1, 2);
		p(5, 22, col("persimmon-400"), 3, 3); p(5, 24, col("durian-300"));
	},
	durian(p) {
		mound(p, 22, 19, 4, [DUNE[6]!, DUNE[4]!, DUNE[2]!]);
		for (let up = 0; up < 20; up++) { const w = 15 - Math.floor(up / 4) * 3; for (let x = -w; x <= w; x++) p(24 + x, 2 + up, up % 4 === 3 ? DUNE[6]! : x < 1 ? DUNE[5]! : DUNE[2]!); }
		p(22, 2, col("persimmon-950"), 4, 5);
		p(6, 2, col("pandan-600"), 3, 13); p(6, 2, col("pandan-400"), 1, 13); p(3, 7, col("pandan-600"), 2, 5); p(3, 7, col("pandan-600"), 4, 2); p(10, 5, col("pandan-600"), 2, 5); p(8, 5, col("pandan-600"), 3, 2); p(6, 15, col("dragonfruit-400"), 3, 2);
	},
	dragonfruit(p) {
		mound(p, 22, 18, 4, inks("pandan-400", "pandan-600", "pandan-800"));
		let up = 3;
		for (const half of [10, 7, 4]) {
			for (let x = -half + 1; x < half; x++) p(22 + x, up, col(x < -half * 0.3 ? "lychee-500" : "lychee-700"), 1, 6);
			for (let x = -half + 2; x < half - 1; x += 4) p(22 + x, up + 2, col("durian-300"), 2, 3);
			up += 6;
			p(22 - half - 3, up, col("durian-400"), half * 2 + 6, 1);
			p(22 - half - 2, up + 1, col("mangosteen-500"), half * 2 + 4, 1);
			p(22 - half, up + 2, col("mangosteen-600"), half * 2, 1);
			p(22 - half - 3, up + 1, col("durian-300")); p(22 + half + 2, up + 1, col("durian-300"));
			up += 2;
		}
		p(21, up + 1, col("durian-300"), 2, 5);
		for (const x of [4, 37]) { p(x, 2, col("pandan-500"), 2, 9); p(x - 3, 6, col("pandan-400"), 8, 2); p(x - 4, 3, col("dragonfruit-500"), 3, 3); p(x + 3, 3, col("dragonfruit-400"), 3, 3); }
	},
	blueberry(p) {
		peak(p, 15, 14, 29, inks("blueberry-100", "blueberry-300", "blueberry-500"), 9);
		peak(p, 28, 11, 20, inks("blueberry-100", "blueberry-200", "blueberry-400"), 6);
		mound(p, 22, 19, 4, inks("rambutan-50", "blueberry-100", "blueberry-300"));
		mound(p, 30, 8, 10, inks("rambutan-50", "blueberry-50", "blueberry-300"), 0.5);
		p(25, 0, col("blueberry-900"), 4, 5);
		for (let up = 0; up < 15; up++) { const w = Math.round((1 - up / 15) * 3 + (1 - (up % 5) / 5) * 1.6); p(7 - w, 2 + up, col(up % 5 > 2 ? "rambutan-50" : "pandan-800"), w * 2 + 1, 1); }
	},
	persimmon(p) {
		for (let x = -14; x <= 14; x++) for (let up = 0; up < 22 - (Math.abs(x) > 12 ? 5 : 0) - (x % 5 === 0 ? 1 : 0); up++) {
			if (Math.hypot(x / 6, (up - 1) / 13) < 1) continue;
			p(21 + x, up, RED[(x < 4 ? 5 : 3) - (up % 6 < 2 ? 1 : 0) + (up > 19 ? 1 : 0)]!);
		}
		for (let x = 0; x < 6; x++) p(36 + x, 0, RED[x < 3 ? 5 : 3]!, 1, 12 - (x === 5 ? 2 : 0));
		for (let i = 0; i < 17; i++) p(4 + Math.round(Math.sin(i * 0.4)), i, col("longan-950"), 2, 1);
		for (const [x, up] of [[0, 15], [8, 17], [3, 21], [1, 9], [8, 11]] as const) { p(Math.min(x, 5), up - 1, col("longan-950"), Math.abs(x - 5) + 1, 1); p(x - 1, up - 1, col("persimmon-500"), 3, 3); p(x - 1, up + 1, col("durian-200")); }
	},
	lychee(p) {
		peak(p, 22, 20, 30, [col("lychee-600"), ASH[5]!, ASH[3]!], 0, 5);
		p(17, 29, col("persimmon-500"), 11, 1); p(19, 30, col("durian-200"), 7, 1);
		for (let d = 0; d < 28; d++) { p(20 - Math.round(d * 0.22 + Math.sin(d * 0.5)), 29 - d, col(d % 5 < 2 ? "durian-300" : "persimmon-400"), 2, 1); p(22 - Math.round(d * 0.22 + Math.sin(d * 0.5)), 29 - d, col("lychee-500")); }
		for (let d = 0; d < 18; d++) p(25 + Math.round(d * 0.4), 29 - d, col(d % 4 ? "lychee-500" : "persimmon-400"), 2, 1);
		p(39, 0, col("longan-950"), 2, 9); p(36, 8, col("pandan-700"), 8, 5); p(37, 12, col("pandan-500"), 5, 2); for (const [x, u] of [[37, 9], [41, 10], [39, 7]] as const) p(x, u, col("lychee-400"), 2, 2);
	},
	mangosteen(p) {
		mound(p, 22, 18, 4, inks("mangosteen-400", "mangosteen-600", "mangosteen-800"));
		const cap = (cx: number, tall: number, r: number, c: string) => {
			p(cx - 1, 2, col("mangosteen-200"), 3, tall); p(cx + 1, 2, col("mangosteen-400"), 1, tall);
			for (let up = 0; up < r * 0.85; up++) { const w = Math.round(r * Math.sqrt(1 - (up / (r * 0.85)) ** 2)); for (let x = -w; x <= w; x++) p(cx + x, tall + up, col(up === 0 ? `${c}-700` : x < -w * 0.2 ? `${c}-300` : x < w * 0.5 ? `${c}-500` : `${c}-600`)); }
			p(cx - Math.round(r * 0.5), tall + 2, col("durian-50"), 2, 2); p(cx + 1, tall + Math.round(r * 0.45), col("durian-50"), 2, 2); p(cx + Math.round(r * 0.5), tall + 1, col("durian-50"), 2, 1);
		};
		cap(20, 17, 13, "mangosteen"); cap(33, 9, 7, "dragonfruit"); cap(8, 6, 5, "blueberry");
		for (const [x, t, w] of [[26, 11, 3], [23, 7, 2]] as const) for (let up = 0; up < t; up++) p(x, 2 + up, col(up > t - 3 ? "rambutan-50" : "pandan-300"), Math.max(1, Math.min(w, t - up)), 1);
	},
};
const kept = new Map<string, HTMLCanvasElement>();
export function mini(name: LandName): HTMLCanvasElement {
	let art = kept.get(name);
	if (!art) {
		const [c, g] = sheet(SIZE, SIZE, true);
		DRAW[name]((x, up, ink, w = 1, h = 1) => dot(g, x, BASE - Math.round(up) - h, ink, w, h));
		kept.set(name, (art = c));
	}
	return art;
}
/** The raft from far off. The Bruh is nine pixels wide, with its slits still on it. */
export function tinyRaft(g: Ctx, x: number, y: number, cloth = "persimmon") {
	const p = (dx: number, dy: number, c: string, w = 1, h = 1) => dot(g, x + dx, y + dy, col(c), w, h);
	p(-10, -3, "persimmon-950", 21, 4); p(-10, -3, "persimmon-400", 20, 1); p(-9, -1, "persimmon-600", 18, 1);
	p(5, -21, "persimmon-900", 1, 18);
	for (let i = 0; i < 9; i++) { const w = 5 - Math.round(Math.abs(i - 4) * 0.4); p(6, -20 + i, i % 4 < 2 ? `${cloth}-400` : "rambutan-50", w, 1); }
	for (const [dy, w] of [[-12, 5], [-11, 7], [-10, 9], [-9, 9], [-8, 9], [-7, 9], [-6, 9], [-5, 7], [-4, 5]] as const) p(-4 - ((w - 1) >> 1), dy, "bruh-base", w);
	p(-7, -9, "bruh-eye", 2); p(-3, -9, "bruh-eye", 2); p(-6, -6, "bruh-mouth", 4);
}
