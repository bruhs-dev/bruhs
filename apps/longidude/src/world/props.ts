/** What stands on the lands: huts, palms, pines, pagodas, mushrooms. */
import { GRASS, line } from "./art.ts";
import { col, type Ctx, dot, hash, inks, tone } from "./ink.ts";
import { mark } from "./marks.ts";
import { trim } from "./trim.ts";

export const DUNE = inks("persimmon-700", "persimmon-600+durian-600", "durian-600", "durian-500", "durian-400", "durian-300", "durian-100");
export const RED = inks("lychee-950", "persimmon-900+lychee-900", "persimmon-800", "persimmon-700", "persimmon-600", "persimmon-500", "persimmon-300");
export const ASH = inks("longan-950", "longan-950+lychee-950", "longan-900+lychee-950", "longan-800+lychee-900", "longan-700+mangosteen-900", "longan-600", "longan-500+lychee-400");
export const ICE = inks("blueberry-700", "blueberry-600", "blueberry-500", "blueberry-400", "blueberry-300", "blueberry-200", "blueberry-50");
export const SNOW = inks("blueberry-400", "blueberry-300", "blueberry-200", "blueberry-100", "rambutan-50", "rambutan-50", "rambutan-50");
export const PLUM = inks("mangosteen-950", "mangosteen-900", "mangosteen-800", "mangosteen-700", "mangosteen-600", "blueberry-500+mangosteen-500", "pandan-300+blueberry-300");
export const ROSE = inks("dragonfruit-950", "dragonfruit-900", "dragonfruit-800", "dragonfruit-700+pandan-700", "pandan-700", "pandan-600", "pandan-400");

/** A pandan palm: a ringed trunk that leans, long leaves that droop, and its orange fruit. */
export function palm(g: Ctx, x: number, base: number, tall: number, lean: number, seed: number) {
	const at = (t: number) => x + lean * t * t;
	for (let up = 0; up < tall; up++) {
		const wide = up < 4 ? 8 : up < tall * 0.5 ? 6 : 5;
		const ring = up % 6 === 0;
		for (let i = 0; i < wide; i++) dot(g, at(up / tall) - (wide >> 1) + i, base - 1 - up, col(ring ? "persimmon-900" : i === 0 ? "persimmon-400" : i < wide - 1 ? "persimmon-600" : "persimmon-800"));
	}
	trim()?.palm?.(g, (up) => at(up / tall), base, tall, seed);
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
	mark(g, { kind: "door", x: x - z(10), y: base - r, r, foot: base - 1, tall: r * 2 - 2, half: (up) => Math.sqrt(Math.max(0, (r - 1.5) ** 2 - (up + 1.5 - r) ** 2)), ink: door === "bruh-base" ? "durian-600" : door });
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
	trim()?.door?.(g, x - z(10), base - r, r);
	trim()?.hut?.(g, { x, base, half, wall, sill: { x: wx - 1, y: wy + ws, w: ws + 1 } });
}

/** Rails and posts about as high as the Bruh's mouth. */
export function fence(g: Ctx, x: number, base: number, long: number) {
	for (const up of [4, 8]) { dot(g, x, base - up, col("persimmon-500"), long, 1); dot(g, x, base - up + 1, col("persimmon-900"), long, 1); }
	for (let i = 0; i <= long; i += 9) { dot(g, x + i, base - 11, col("persimmon-400"), 2, 11); dot(g, x + i + 1, base - 10, col("persimmon-800"), 1, 10); }
	trim()?.fence?.(g, x, base, long);
}

export function pyramid(g: Ctx, cx: number, half: number, tall: number) {
	for (let up = 0; up < tall; up++) {
		const tier = Math.floor(up / 10);
		const wide = Math.round(half * (1 - (tier * 10) / (tall + 8)));
		for (let x = -wide; x < wide; x++) {
			const lip = up % 10 > 7;
			const brick = up % 5 === 0 || (x + (Math.floor(up / 5) % 2) * 5 + 200) % 10 === 0;
			const light = (x < wide * 0.25 ? 0.72 : 0.36) + (lip ? 0.2 : 0) - (brick ? 0.13 : 0) + (hash(x >> 2, up >> 2) - 0.5) * 0.1;
			dot(g, cx + x, line - 1 - up, tone(DUNE, light, cx + x, up, 0.3));
		}
	}
	for (let up = 0; up < tall; up++) dot(g, cx - 7, line - 1 - up, DUNE[up % 4 < 2 ? 5 : 2]!, 14, 1);
	const top = line - tall;
	dot(g, cx - 9, top - 14, DUNE[2]!, 18, 14);
	dot(g, cx - 9, top - 14, DUNE[4]!, 11, 14);
	dot(g, cx - 4, top - 10, col("persimmon-950"), 7, 10);
	dot(g, cx - 12, top - 17, DUNE[5]!, 24, 3);
	trim()?.pyramid?.(g, cx, half, tall);
}

export function cactus(g: Ctx, x: number, base: number, tall: number) {
	const limb = (lx: number, from: number, to: number, w: number) => {
		for (let up = from; up < to; up++) for (let i = 0; i < w; i++) dot(g, lx + i, base - 1 - up, col(i === 0 ? "pandan-400" : i === w - 1 ? "pandan-800" : (up + i) % 5 === 0 ? "pandan-300" : "pandan-600"));
		dot(g, lx + 1, base - 1 - to, col("pandan-500"), w - 2, 1);
	};
	limb(x, 0, tall, 7);
	limb(x - 9, tall * 0.45, tall * 0.78, 5);
	dot(g, x - 5, base - tall * 0.45 - 4, col("pandan-600"), 6, 4);
	limb(x + 11, tall * 0.32, tall * 0.62, 5);
	dot(g, x + 6, base - tall * 0.32 - 4, col("pandan-700"), 6, 4);
	dot(g, x + 1, base - tall - 4, col("dragonfruit-400"), 5, 3);
	dot(g, x + 2, base - tall - 5, col("dragonfruit-200"), 2, 2);
	trim()?.cactus?.(g, x, base, tall);
}

/** A house on posts under roofs that turn up at the ends. */
export function house(g: Ctx, cx: number, base: number, half: number, tiers: number, wall = "lychee") {
	for (const x of [-half + 3, -4, 3, half - 5]) dot(g, cx + x, base - 12, col("longan-900"), 3, 13);
	let [y, wide] = [base - 11, half];
	dot(g, cx - wide - 3, y, col("persimmon-800"), wide * 2 + 6, 3);
	dot(g, cx - wide - 3, y, col("persimmon-500"), wide * 2 + 6, 1);
	for (let t = 0; t < tiers; t++) {
		const tall = t ? 13 : 20;
		for (let x = -wide + 3; x < wide - 3; x++) for (let up = 0; up < tall; up++) dot(g, cx + x, y - 1 - up, col((x + 60) % 9 === 0 ? `${wall}-900` : x < -wide * 0.4 ? `${wall}-500` : x > wide * 0.5 ? `${wall}-800` : `${wall}-600`));
		for (let x = -wide + 7; x < wide - 9; x += 12) { dot(g, cx + x, y - tall + 4, col("longan-950"), 8, 10); dot(g, cx + x + 1, y - tall + 5, col("durian-300"), 6, 8); dot(g, cx + x + 3, y - tall + 5, col("persimmon-600"), 1, 8); dot(g, cx + x + 1, y - tall + 8, col("persimmon-600"), 6, 1); }
		y -= tall;
		const roof = t === tiers - 1 ? 17 : 10;
		for (let up = 0; up < roof; up++) {
			const reach = Math.round((wide + 9) * (1 - (up / roof) ** 0.62 * (t === tiers - 1 ? 0.92 : 0.42)));
			for (let x = -reach; x < reach; x++) dot(g, cx + x, y + 1 - up, col(up === 0 ? "durian-400" : (x + 90) % 4 === 0 ? "mangosteen-900" : x < 0 ? "mangosteen-600" : "mangosteen-700"));
		}
		for (const side of [-1, 1]) for (let i = 0; i < 5; i++) dot(g, cx + side * (wide + 6 + i), y - i * 1.3, col(i > 3 ? "durian-300" : "mangosteen-600"), 2, 3);
		y -= roof - 3;
		wide = Math.round(wide * 0.68);
	}
	dot(g, cx - 1, y - 9, col("durian-300"), 2, 9);
	trim()?.house?.(g, cx, base, half, y - 8);
}

export function pine(g: Ctx, x: number, base: number, tall: number) {
	dot(g, x - 2, base - 8, col("persimmon-950"), 4, 8);
	for (let up = 0; up < tall; up++) {
		const tier = tall / 4;
		const reach = Math.round((1 - up / tall) * tall * 0.3 + (1 - (up % tier) / tier) * 5);
		for (let dx = -reach; dx <= reach; dx++) {
			const snow = up % tier > tier * 0.45 + hash(dx + 40, up >> 2) * 4 || up > tall - 5;
			dot(g, x + dx, base - 6 - up, col(snow ? (dx < reach * 0.3 ? "rambutan-50" : "blueberry-200") : dx < 0 ? "pandan-700+blueberry-600" : "pandan-900+blueberry-800"));
		}
	}
	trim()?.pine?.(g, x, base, tall);
}

export function igloo(g: Ctx, cx: number, base: number, r: number) {
	for (let up = 0; up < r; up++) {
		const half = Math.round(Math.sqrt(r * r - up * up) * 1.2);
		for (let x = -half; x < half; x++) dot(g, cx + x, base - 1 - up, up % 7 === 0 || (x + 100 + (Math.floor(up / 7) % 2) * 6) % 12 === 0 ? col("blueberry-300") : col(x < half * 0.2 ? "rambutan-50" : x < half * 0.65 ? "blueberry-100" : "blueberry-200"));
	}
	for (let y = 0; y < 17; y++) { const half = Math.round(Math.sqrt(Math.max(0, 289 - y * y)) * 0.72); dot(g, cx - r - half + 12, base - 1 - y, col("blueberry-200"), half * 2, 1); dot(g, cx - r - half + 15, base - 1 - y, col("blueberry-900"), Math.max(0, half * 2 - 6), 1); }
	const mouth = (up: number) => Math.round(Math.sqrt(Math.max(0, 289 - up * up)) * 0.72);
	mark(g, { kind: "door", x: cx - r + 12, y: base - 8, r: 11, foot: base, tall: 16, half: (up) => Math.max(0, mouth(up) - 3), ink: "blueberry-200" });
	trim()?.igloo?.(g, cx, base, r);
}

export function mushroom(g: Ctx, cx: number, base: number, tall: number, r: number, own: string, seed: number) {
	const c = trim()?.cap ?? own;
	for (let up = 0; up < tall; up++) {
		const wide = Math.round(r * 0.2 + (up < 8 ? (8 - up) * 0.6 : 0) + Math.max(0, up - tall + 10) * 0.3);
		const lean = Math.round(Math.sin((up / tall) * 2 + seed) * 4);
		for (let x = -wide; x < wide; x++) dot(g, cx + lean + x, base - 1 - up, col(x < -wide * 0.3 ? "blueberry-100" : x < wide * 0.4 ? "mangosteen-200" : "mangosteen-400"));
	}
	const [x0, y0] = [cx + Math.round(Math.sin(2 + seed) * 4), base - tall];
	mark(g, { kind: "glow", x: x0, y: y0 - r * 0.35, r: r * 0.9, ink: `${c}-400`, hard: false });
	for (let up = -4; up < r * 0.78; up++) {
		const half = Math.round(r * Math.sqrt(Math.max(0, 1 - (Math.max(0, up) / (r * 0.78)) ** 2))) - (up < 0 ? -up * 3 : 0);
		for (let x = -half; x < half; x++) {
			const spot = [[-0.45, 0.35, 0.17], [0.1, 0.55, 0.14], [0.5, 0.22, 0.13], [-0.1, 0.12, 0.1]].some(([a, b, s]) => Math.hypot(x / r - a!, up / r - b!) < s!);
			const light = 0.62 - (x / r) * 0.32 + (up / r) * 0.3;
			dot(g, x0 + x, y0 - up, up < 0 ? col((x + 90) % 3 ? "mangosteen-300" : "mangosteen-500") : spot ? col("durian-50") : tone(inks(`${c}-800`, `${c}-700`, `${c}-600`, `${c}-500`, `${c}-400`, `${c}-300`), light, x0 + x, up));
		}
	}
}

export function crystals(g: Ctx, cx: number, base: number, seed: number, c: string, scale = 1) {
	mark(g, { kind: "glow", x: cx, y: base - 28 * scale, r: 26 * scale, ink: `${c}-400`, hard: true });
	for (const [dx, tall, wide, lean] of [[-20, 38, 8, -0.32], [16, 50, 9, 0.24], [-6, 74, 11, -0.06], [28, 26, 6, 0.42], [6, 34, 8, 0.1]] as const) for (let up = 0; up < tall * scale; up++) {
		const left = tall * scale - up;
		const half = Math.min(wide * scale, left * 0.7) / 2;
		for (let x = Math.round(-half); x < Math.round(half); x++) {
			const face = x < -half * 0.25 ? 200 : x < half * 0.45 ? 400 : 700;
			dot(g, cx + dx * scale + up * lean + x, base - 1 - up, col(hash(up >> 3, x + seed) > 0.93 ? "rambutan-50" : `${c}-${face}`));
		}
	}
}
