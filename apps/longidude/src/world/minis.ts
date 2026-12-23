/** Every land small enough to stand on the planet: 44 pixels square, with its walking line at 40. */
import { CUTS } from "@bruhs/theme/brand";
import { bruhGeometry } from "@bruhs/theme/logo";
import type { LandName } from "../game/lands.ts";
import { clamp, col, type Ctx, dot, hash, inks, sheet } from "./ink.ts";
import { ASH, DUNE, RED } from "./props.ts";

export const [SIZE, BASE] = [44, 40];
/** `up` counts from the ground. */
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
/** A round crown, bright at the upper left, in broken clumps. */
function crown(p: Put, cx: number, cy: number, r: number, ramp: string[], seed: number) {
	for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
		if (Math.hypot(x, y) > r + (hash(x + seed, y) - 0.6)) continue;
		p(cx + x, cy + y, ramp[Math.round(clamp(0.5 + (y - x * 0.7) / (r * 2.4) + (hash((x + 40) >> 1, ((y + 40) >> 1) + seed) - 0.5) * 0.5) * (ramp.length - 1))]!);
	}
}
function island(p: Put, cx: number, up: number, half: number, deep: number) {
	for (let d = 0; d < deep; d++) { const w = Math.round(half * (1 - (d / deep) ** 1.4)); for (let x = -w; x <= w; x++) p(cx + x, up - d, col(d < 2 ? (x < w * 0.3 ? "pandan-300" : "pandan-500") : x < -w * 0.2 ? "mangosteen-400" : x < w * 0.5 ? "mangosteen-600" : "mangosteen-800")); }
}
const star = (p: Put, x: number, up: number) => { p(x, up - 1, col("durian-300"), 1, 3); p(x - 1, up, col("durian-300"), 3, 1); p(x, up, col("durian-50")); };
/** A stone Bruh, with its slits and mouth where the logo has them. */
function head(p: Put, cx: number, from: number, half: number, tall: number) {
	const stone = inks("rambutan-800", "rambutan-600", "rambutan-500", "rambutan-400", "rambutan-300");
	for (let up = 0; up < tall; up++) {
		const v = up / tall;
		const w = Math.round(half * (v > 0.6 ? Math.sqrt(Math.max(0, 1 - ((v - 0.6) / 0.42) ** 2)) : 1));
		for (let x = -w; x <= w; x++) p(cx + x, from + up, x === w ? stone[0]! : x === -w ? stone[4]! : stone[x > half * 0.4 ? 1 : hash((x + 20) >> 1, up >> 1) > 0.85 ? 2 : 3]!);
	}
	const { base, faces } = bruhGeometry;
	const k = half / base.r;
	const slit = (at: { x: number; y: number }, rx: number, ink: string) => { const w = Math.max(2, Math.round(rx * 2 * k)); p(Math.round(cx + 0.5 + (at.x - base.cx) * k - w / 2), from + tall - half - Math.round((at.y - base.cy) * k), col(ink), w, 1); };
	slit(faces.original.leftEye, CUTS.small.eyeRx, "longan-950");
	slit(faces.original.rightEye, CUTS.small.eyeRx, "longan-950");
	slit(faces.original.mouth, CUTS.small.mouthRx, "longan-950");
	for (let x = -half + 1; x < half; x++) { const v = Math.round(tall * (0.6 + 0.42 * Math.sqrt(Math.max(0, 1 - (x / half) ** 2)))); p(cx + x, from + v - 2, col(x < 1 ? "pandan-400" : "pandan-600"), 1, 2 + (hash(x, half) > 0.6 ? 1 : 0)); }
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
const kept = new Map<LandName, HTMLCanvasElement>();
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
