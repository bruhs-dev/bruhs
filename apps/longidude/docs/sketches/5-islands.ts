// The islands of one day: the Bruh's own shore, then six stops, each somewhere you could name.
import { bayer, clumps, col, type Ctx, dot, hash, inks, sheet, tone } from "./5-ink.ts";

export const STOPS = ["home", "palms", "falls", "orchard", "village", "light", "peak"] as const;
export type Stop = (typeof STOPS)[number];
/** Pixels above the walking line, below it, and past each end, that an island's picture takes. */
export const [UP, DOWN, SIDE] = [186, 14, 14];
export interface Island { art: HTMLCanvasElement; live?: (g: Ctx, x: number, y: number, clock: number, night: number) => void }

export const GRASS = inks("pandan-900", "pandan-800", "pandan-700", "pandan-600", "pandan-500", "pandan-400", "pandan-300");
export const STONE = inks("mangosteen-950", "longan-800+mangosteen-900", "rambutan-900", "rambutan-700", "rambutan-500", "rambutan-400", "rambutan-200");
export const SAND = inks("persimmon-600+persimmon-400", "persimmon-300", "persimmon-200", "durian-200");
export const line = UP;

export function hill(g: Ctx, cx: number, half: number, tall: number, seed: number, ramp = GRASS) {
	for (let x = -half; x <= half; x++) {
		const u = x / half;
		const top = Math.round(tall * (1 - u * u) ** 0.75 + Math.sin(x * 0.35 + seed) * 1.2 + hash(x >> 1, seed) * 1.6);
		for (let up = 0; up < top; up++) {
			const deep = top - up;
			const n = hash((cx + x) >> 1, (up >> 1) + seed * 3) - 0.5;
			// Loose tufts along each shelf catch the light.
			const shelf = (up + Math.round(Math.sin(x * 0.12 + seed) * 3)) % 11;
			const light = deep < 2 ? 1 : 0.6 - u * 0.36 - deep / 90 + n * 0.22 + (shelf === 0 && hash((cx + x) >> 2, up) > 0.55 ? 0.2 : 0) + Math.sin(x * 0.16 + up * 0.09 + seed) * 0.07;
			dot(g, cx + x, line - 1 - up, tone(ramp, light, cx + x, up));
		}
		if (top > 3 && hash(x, seed + 5) > 0.7) dot(g, cx + x, line - top - 1, ramp.at(-2)!, 1, 1);
	}
}
/** A rock of flat faces: every pixel belongs to its nearest corner, and each face takes one tone. */
export function rock(g: Ctx, cx: number, half: number, tall: number, seed: number, moss = true, stone = STONE, top_ = GRASS) {
	const faces: [number, number, number][] = [];
	for (let y = 0; y < tall + 8; y += 11) for (let x = -half; x <= half; x += 13) faces.push([x + hash(x, y + seed) * 13, y + hash(y, x + seed) * 11, hash(x + seed, y)]);
	for (let x = -half; x <= half; x++) {
		const u = Math.abs(x / half);
		const top = Math.round(tall * (1 - u ** 2.4) - hash(Math.floor((x + half) / 5), seed) * Math.min(9, tall * 0.16));
		for (let up = 0; up < top; up++) {
			let [near, next, face] = [1e9, 1e9, faces[0]!];
			for (const f of faces) {
				const d = Math.hypot(f[0] - x, (f[1] - up) * 0.8);
				if (d < near) [next, near, face] = [near, d, f];
				else if (d < next) next = d;
			}
			const light = 0.44 - (face[0] / half) * 0.3 + (face[1] / tall) * 0.18 + (face[2] - 0.5) * 0.34;
			const crack = next - near < 0.7;
			const c = moss && u < 0.72 && top - up < 3 + face[2] * 3 ? top_[x < 0 ? 5 : 4]! : tone(stone, crack ? light - 0.22 : light, cx + x, up, 0.35);
			dot(g, cx + x, line - 1 - up, c);
		}
	}
}
export function tree(g: Ctx, x: number, base: number, seed: number, fruit: string, scale = 1, leaves = GRASS) {
	const s = (v: number) => Math.round(v * scale);
	const [w, h] = [s(46), s(52)];
	for (let y = s(26); y < h; y++) {
		const lean = Math.round(Math.sin((y - 26) / 11) * 1.6);
		const wide = Math.max(2, s(y > h - 4 ? 7 : 5));
		for (let i = 0; i < wide; i++) dot(g, x - (wide >> 1) + lean + i, base - h + y, col(i < 1 ? "persimmon-700" : i < wide - 2 ? "persimmon-800" : "persimmon-950"));
	}
	g.drawImage(clumps(w, s(40), ([[14, 22, 11], [31, 21, 12], [22, 13, 12], [23, 26, 11]] as const).map(([a, b, r]) => [a * scale, b * scale, r * scale]), leaves, { seed, rough: 0.34 }), x - (w >> 1), base - h);
	for (const [fx, fy] of [[12, 21], [20, 11], [28, 26], [34, 17], [21, 28], [27, 14], [16, 29]] as const) {
		const [ox, oy] = [x - (w >> 1) + s(fx), base - h + s(fy)];
		if (scale < 0.8) { dot(g, ox, oy, col(`${fruit}-500`), 2, 2); dot(g, ox, oy, col(`${fruit}-300`)); continue; }
		dot(g, ox, oy + 1, col(`${fruit}-600`), 4, 2);
		dot(g, ox + 1, oy, col(`${fruit}-500`), 2, 4);
		dot(g, ox, oy + 1, col(`${fruit}-400`), 3, 1);
		dot(g, ox + 1, oy, col(`${fruit}-200`));
	}
}
/** A pandan palm: a ringed trunk that leans, long leaves that droop, and its orange fruit. */
export function palm(g: Ctx, x: number, base: number, tall: number, lean: number, seed: number) {
	const at = (t: number) => x + lean * t * t;
	for (let up = 0; up < tall; up++) {
		const wide = up < 4 ? 8 : up < tall * 0.5 ? 6 : 5;
		const ring = up % 6 === 0;
		for (let i = 0; i < wide; i++) dot(g, at(up / tall) - (wide >> 1) + i, base - 1 - up, col(ring ? "persimmon-900" : i === 0 ? "persimmon-400" : i < wide - 1 ? "persimmon-600" : "persimmon-800"));
	}
	const [hx, hy] = [at(1), base - tall];
	const leaves = [-0.2, 3.34, 0.35, 2.8, -0.75, 3.9, -1.25, 4.4];
	for (const [n, a] of leaves.entries()) {
		const long = 28 + tall * 0.13 + hash(n, seed) * 10;
		for (let i = 0; i <= long * 1.7; i++) {
			const t = i / (long * 1.7);
			const [lx, ly] = [hx + Math.cos(a) * long * t, hy + Math.sin(a) * long * t * 0.85 + 25 * t * t];
			const back = n < 4;
			dot(g, lx, ly + 1, GRASS[back ? 2 : 3]!, 1, t < 0.75 ? 4 : 2);
			if (i % 3 === 0 && t > 0.15) dot(g, lx, ly + 4, GRASS[1]!, 1, t < 0.85 ? 4 : 2);
			dot(g, lx, ly, GRASS[Math.cos(a) < 0 ? 6 : 5]!, 1, 1);
		}
	}
	for (const [fx, fy] of [[-6, 2], [2, 3], [-2, 7]] as const) {
		dot(g, hx + fx + 1, hy + fy, col("persimmon-600"), 5, 7);
		dot(g, hx + fx, hy + fy + 1, col("persimmon-600"), 7, 5);
		dot(g, hx + fx + 1, hy + fy + 1, col("persimmon-400"), 4, 3);
		dot(g, hx + fx + 1, hy + fy + 1, col("durian-300"), 2, 1);
	}
}
/** A thatched hut. Its round door is just wide enough for the Bruh, however big the hut. */
export function hut(g: Ctx, x: number, base: number, scale = 1, door = "bruh-base") {
	const z = (v: number) => Math.round(v * scale);
	const [half, wall, roof] = [z(33), z(33), z(36)];
	for (let dx = -half + z(5); dx < half - z(5); dx++) for (let up = 0; up < wall; up++) {
		const plank = (dx + 100) % 6 === 0;
		const knot = hash(Math.floor((dx + 100) / 6), up >> 2) > 0.93;
		dot(g, x + dx, base - 1 - up, col(up > wall - 4 ? "persimmon-950" : plank || knot ? "persimmon-800" : dx < -half + z(13) ? "persimmon-400" : dx > half - z(14) ? "persimmon-700" : "persimmon-500"));
	}
	for (let up = 0; up < roof; up++) {
		const reach = Math.round(half + 2 - (up / roof) ** 1.15 * (half - z(3)));
		for (let dx = -reach; dx < reach; dx++) {
			const lip = (up + Math.round(hash(dx >> 1, 3) * 2)) % 7 === 0;
			const n = hash(dx + 50, up >> 2);
			dot(g, x + dx, base - wall + 1 - up + (up === 0 && n > 0.5 ? 1 : 0), col(lip ? "persimmon-700" : dx < -reach + 4 || up > roof - 4 ? "durian-300" : dx > reach * 0.4 ? (n > 0.5 ? "durian-600" : "persimmon-500") : n > 0.7 ? "durian-400" : "persimmon-300"));
		}
	}
	const r = 11;
	for (let y = -r; y < r; y++) for (let dx = -r; dx < r; dx++) {
		const d = Math.hypot(dx + 0.5, y + 0.5);
		if (d > r) continue;
		dot(g, x - z(10) + dx, base - r + y, d > r - 1.5 ? col("persimmon-950") : (dx + 60) % 7 === 0 ? col(`${door === "bruh-base" ? "durian" : door.split("-")[0]}-600`) : col(door));
	}
	dot(g, x - z(10) + 5, base - r, col("persimmon-950"), 2, 2);
	dot(g, x - half + z(5), base - 1, col("persimmon-900"), half * 2 - z(10), 1);
	// A small round window up in the thatch.
	dot(g, x - 3, base - wall - z(13), col("persimmon-950"), 7, 7);
	dot(g, x - 2, base - wall - z(13) + 1, col("blueberry-500"), 5, 5);
	const [wx, wy, ws] = [x + z(9), base - z(23), z(12)];
	dot(g, wx, wy, col("persimmon-950"), ws, ws);
	dot(g, wx + 1, wy + 1, col("blueberry-800"), ws - 2, ws - 2);
	dot(g, wx + 1, wy + 1, col("blueberry-400"), ws >> 1, 2);
	dot(g, wx + (ws >> 1), wy, col("persimmon-950"), 1, ws);
	dot(g, wx - 1, wy + ws, col("persimmon-300"), ws + 2, 2);
}
/** The same window with a lamp behind it. */
export const glow = (g: Ctx, x: number, base: number, scale = 1) => {
	const z = (v: number) => Math.round(v * scale);
	const [wx, wy, ws] = [x + z(9), base - z(23), z(12)];
	dot(g, wx + 1, wy + 1, col("durian-400"), ws - 2, ws - 2);
	dot(g, wx + 2, wy + 2, col("durian-100"), ws >> 1, ws >> 1);
	dot(g, wx + (ws >> 1), wy, col("persimmon-900"), 1, ws);
	dot(g, wx, wy + (ws >> 1), col("persimmon-900"), ws, 1);
};
export const smoke = (g: Ctx, x: number, y: number, clock: number) => {
	for (let i = 0; i < 4; i++) {
		const t = (clock * 0.22 + i / 4) % 1;
		const r = 2 + Math.round(t * 4);
		const [cx, cy] = [Math.round(x + Math.sin(t * 5 + i) * 4 + t * 14), Math.round(y - t * 38)];
		for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (dx * dx + dy * dy <= r * r + 1 && bayer(cx + dx, cy + dy) > t * t) dot(g, cx + dx, cy + dy, col(dy < 0 ? "rambutan-50" : "rambutan-200"));
	}
};
const TOWER = 88;
function tower(g: Ctx, x: number, base: number) {
	for (let up = 0; up < TOWER; up++) {
		const half = 14 - up * 0.056;
		const red = Math.floor(up / 18) % 2 === 1;
		for (let dx = Math.round(-half); dx < Math.round(half); dx++) {
			const light = 0.95 - Math.abs((dx + 0.5) / half + 0.35) * 0.62;
			dot(g, x + dx, base - 1 - up, tone(red ? inks("lychee-700", "lychee-600", "lychee-500", "lychee-400", "lychee-300") : inks("rambutan-500", "rambutan-400", "rambutan-300", "rambutan-100", "rambutan-50"), light, dx + 20, up));
		}
	}
	dot(g, x - 5, base - 21, col("persimmon-950"), 10, 21);
	dot(g, x - 4, base - 23, col("persimmon-950"), 8, 2);
	dot(g, x - 4, base - 20, col("persimmon-700"), 8, 20);
	dot(g, x + 2, base - 11, col("durian-300"), 1, 2);
	for (const up of [40, 64]) { dot(g, x - 2, base - up, col("mangosteen-950"), 4, 7); dot(g, x - 2, base - up, col("mangosteen-500"), 2, 2); }
	const top = base - TOWER;
	dot(g, x - 13, top - 3, col("longan-950"), 26, 3);
	dot(g, x - 13, top - 3, col("rambutan-500"), 26, 1);
	for (let i = -13; i <= 12; i += 5) dot(g, x + i, top - 8, col("longan-950"), 1, 5);
	dot(g, x - 13, top - 8, col("longan-950"), 26, 1);
	dot(g, x - 7, top - 17, col("longan-950"), 14, 14);
	dot(g, x - 6, top - 16, col("blueberry-200"), 12, 13);
	for (let i = 0; i < 8; i++) dot(g, x - 9 + i, top - 18 - i, col(i < 1 ? "lychee-700" : "lychee-500"), 18 - i * 2, 1);
	for (let i = 1; i < 7; i++) dot(g, x - 9 + i, top - 18 - i, col("lychee-300"), 3, 1);
	dot(g, x - 1, top - 30, col("lychee-600"), 2, 5);
}
/** The ground walked on: turf over earth, with sand or stones running out into the water at each end. */
export function ground(g: Ctx, w: number, seed: number, open: boolean, stony: boolean, turf = GRASS, beach_ = SAND, soil = inks("persimmon-700", "persimmon-800", "persimmon-950"), stone = STONE) {
	const [left, right] = [open ? -SIDE : 0, w];
	for (let x = left - SIDE; x < right + SIDE; x++) {
		const px = x + SIDE;
		const out = Math.max(open ? -99 : -x, x - right + 1);
		const fringe = 3 + Math.floor(hash(x >> 1, seed) * 3) + (hash(x >> 3, seed) > 0.7 ? 2 : 0);
		for (let y = 0; y < DOWN; y++) {
			const spread = y < 7 ? -((y > 2 ? hash(y >> 1, seed) * 2 : 2 - y) | 0) : Math.round((y - 7) ** 1.35 + hash(y, seed + (x > w / 2 ? 9 : 0)) * 1.5);
			if (out > spread) continue;
			const beach = y - 6 - Math.round(Math.sin(x * 0.13 + seed) * 1.6 + hash(x >> 2, seed) * 1.5) + Math.max(0, out + 6) * 0.4;
			const n = hash(x >> 2, (y >> 1) + seed);
			let c: string;
			if (y === 0) c = turf[6]!;
			else if (y === 1) c = turf[5]!;
			else if (y < fringe && out < 0) c = turf[4]!;
			else if (y === fringe && out < 0) c = soil[2]!;
			else if (beach > 0) c = stony ? tone(stone, 0.42 + (hash(x >> 2, y >> 1) - 0.5) * 0.6 + (x < w * 0.5 ? 0.1 : -0.08), x, y) : tone(beach_, y > DOWN - 3 ? 0.05 : 0.35 + beach * 0.16 + (n - 0.5) * 0.3, x, y);
			else c = soil[n > 0.8 ? 0 : n < 0.18 ? 2 : 1]!;
			dot(g, px, line + y, c);
		}
		if (out < -1 && hash(x, seed + 5) > 0.74) dot(g, px, line - 1 - Math.floor(hash(x, seed) * 2), turf[5]!, 1, 2);
		if (turf === GRASS && out < -4 && hash(x, seed + 8) > 0.95) { dot(g, px, line - 3, col(["rambutan-50", "dragonfruit-300", "durian-300"][x % 3 & 3] ?? "rambutan-50"), 2, 2); dot(g, px, line - 1, turf[3]!); }
	}
}

/** Rails and posts about as high as the Bruh's mouth. */
export function fence(g: Ctx, x: number, base: number, long: number) {
	for (const up of [4, 8]) { dot(g, x, base - up, col("persimmon-500"), long, 1); dot(g, x, base - up + 1, col("persimmon-900"), long, 1); }
	for (let i = 0; i <= long; i += 9) { dot(g, x + i, base - 11, col("persimmon-400"), 2, 11); dot(g, x + i + 1, base - 10, col("persimmon-800"), 1, 10); }
}
function sign(g: Ctx, x: number, base: number) {
	dot(g, x, base - 20, col("persimmon-700"), 2, 20);
	dot(g, x - 7, base - 20, col("persimmon-900"), 16, 8);
	dot(g, x - 7, base - 20, col("persimmon-400"), 16, 7);
	dot(g, x - 5, base - 18, col("persimmon-800"), 11, 1);
	dot(g, x - 5, base - 16, col("persimmon-800"), 7, 1);
}
export const bush = (g: Ctx, x: number, base: number, r: number, seed: number) => g.drawImage(clumps(r * 4, r * 2, [[r, r * 1.2, r * 0.9], [r * 2, r, r], [r * 3, r * 1.2, r * 0.85]], GRASS, { seed, rough: 0.3, flat: r * 1.8 }), Math.round(x - r * 2), Math.round(base - r * 1.8));

/** How wide each island is. The Bruh lands near its left end, so what it's known for stands to the right. */
export const WIDE = { home: 330, palms: 190, falls: 214, orchard: 216, village: 232, light: 200, peak: 246 } satisfies Record<Stop, number>;

export function island(stop: Stop, seed: number, fruit: string): Island & { w: number } {
	const w = WIDE[stop];
	const [art, g] = sheet(w + SIDE * 2, UP + DOWN);
	const at = (x: number) => x + SIDE;
	let live: Island["live"];
	if (stop === "home") {
		hill(g, at(w - 214), 104, 56, seed);
		tree(g, at(w - 262), line - 30, seed, fruit, 1.8);
		hut(g, at(w - 156), line + 1, 1.35);
		fence(g, at(w - 112), line + 1, 36);
		tree(g, at(w - 52), line + 1, seed + 1, fruit, 2.25);
		live = (k, x, y, clock) => smoke(k, x + w - 138, y - 88, clock);
	} else if (stop === "palms") {
		hill(g, at(118), 66, 15, seed, SAND.concat(col("durian-100")));
		palm(g, at(108), line - 9, 104, -20, seed);
		palm(g, at(136), line - 9, 74, 22, seed + 2);
		bush(g, at(168), line + 1, 7, seed);
	} else if (stop === "falls") {
		rock(g, at(88), 38, 72, seed + 4);
		rock(g, at(130), 52, 142, seed);
		tree(g, at(188), line + 1, seed, fruit, 1.8);
		bush(g, at(62), line + 1, 6, seed);
		live = (k, x, y, clock) => {
			const beat = Math.floor(clock * 10);
			for (let i = 0; i < 18; i++) for (let up = 0; up < 106; up++) {
				if ((i === 0 || i === 17) && hash(i, (up + beat) >> 1) > 0.6) continue;
				const n = hash(i >> 1, (up + beat) >> 3);
				dot(k, x + 122 + i, y - 1 - up, col(up < 7 ? (n > 0.4 ? "rambutan-50" : "blueberry-100") : up > 103 ? "blueberry-100" : n > 0.7 ? "rambutan-50" : n > 0.3 ? "blueberry-200" : "blueberry-400"));
			}
			for (let i = 0; i < 20; i++) dot(k, x + 112 + i * 2 + hash(i, beat >> 1) * 3, y - 1 - hash(beat >> 1, i) * 8, col("rambutan-50"), 2 + (i & 1), 2);
		};
	} else if (stop === "orchard") {
		hill(g, at(130), 82, 44, seed);
		tree(g, at(84), line - 26, seed + 3, "durian", 1.6);
		tree(g, at(176), line - 26, seed, "lychee", 1.6);
		tree(g, at(130), line - 8, seed + 1, fruit, 2.15);
		fence(g, at(154), line + 1, 45);
	} else if (stop === "village") {
		hill(g, at(126), 94, 38, seed);
		palm(g, at(200), line - 6, 108, 10, seed);
		hut(g, at(92), line - 27, 0.95, "dragonfruit-400");
		hut(g, at(152), line + 1, 1.35, "blueberry-400");
		sign(g, at(70), line + 1);
		live = (k, x, y, clock, night) => { smoke(k, x + 170, y - 88, clock); if (night > 0.05) { glow(k, x + 92, y - 27, 0.95); glow(k, x + 152, y + 1, 1.35); } };
	} else if (stop === "light") {
		rock(g, at(130), 64, 30, seed);
		tower(g, at(136), line - 23);
		fence(g, at(40), line + 1, 27);
		live = (k, x, y, clock, night) => {
			const [cx, cy] = [x + 136, y - 23 - TOWER - 14];
			dot(k, cx - 3, cy, col("durian-50"), 6, 9);
			if (night <= 0.05) return;
			const turn = Math.sin(clock * 0.8);
			const long = Math.round(150 * Math.abs(turn));
			for (let i = 9; i < long; i++) for (let j = -Math.round(2 + i * 0.13); j <= 2 + i * 0.13; j++) {
				const bx = cx + Math.sign(turn) * i;
				if (bayer(bx, cy + 4 + j) > 0.2 + (i / long) * 0.75) dot(k, bx, cy + 4 + j, col("durian-300"));
			}
		};
	} else {
		rock(g, at(166), 66, 108, seed);
		hill(g, at(134), 98, 54, seed);
		tree(g, at(66), line - 14, seed, fruit, 1.6);
		tree(g, at(208), line - 12, seed + 2, "durian", 1.5);
		palm(g, at(222), line, 82, 4, seed);
		sign(g, at(42), line + 1);
		// Steps up towards the flag.
		for (let i = 0; i < 17; i++) dot(g, at(124) + Math.round(Math.sin(i * 0.55) * 11), line - 4 - i * 3, SAND[3 - (i % 2)]!, 10 - (i >> 2), 2);
		dot(g, at(166), 44, col("persimmon-800"), 2, 50);
		live = (k, x, y, clock) => {
			for (let i = 0; i < 28; i++) {
				const dip = Math.round(Math.sin(Math.floor(clock * 8) / 1.6 - i * 0.4) * Math.min(1.4, i / 9));
				for (let j = 0; j < 17; j++) dot(k, x + 168 + i, y - UP + 45 + j + dip, col(j < 1 ? "durian-100" : j > 14 ? "durian-500" : "bruh-base"));
			}
			// The flag has the Bruh on it.
			for (const [i, wide, down, ink] of [[7, 4, 50, "bruh-eye"], [16, 4, 50, "bruh-eye"], [9, 11, 56, "bruh-mouth"]] as const) dot(k, x + 168 + i, y - UP + down, col(ink), wide, 2);
		};
	}
	ground(g, w, seed, stop === "home", stop === "falls" || stop === "light");
	return { art, live, w };
}
