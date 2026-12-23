// The seven lands of a voyage, in the order each way passes them. A land is a sky and sea, a far shore, and three
// places to sail past. Everything is drawn from the palette of the fruit it's named after.
import { bayer, clamp, col, type Ctx, dot, hash, inks, sheet, tone } from "./5-ink.ts";
import { bush, DOWN, fence, ground, hill, type Island, island, line, palm, rock, SIDE, smoke, tree, UP, WIDE } from "./5-islands.ts";

export interface Look { sky: string[]; sea: string[]; water: string[]; cloud: string[]; bank: string[]; sun: string[]; /** How high the sun or moon stands, from 0 to 1. */ high: number; stars: number }
export type Place = Island & { w: number };
export interface Land { name: string; look: Look; far: () => HTMLCanvasElement; places: (() => Place)[] }

type Live = NonNullable<Island["live"]>;
function make(w: number, paint: (g: Ctx, at: (x: number) => number) => void, base: { turf?: string[]; beach?: string[]; soil?: string[]; stone?: string[]; stony?: boolean; seed: number }, live?: Live): Place {
	const [art, g] = sheet(w + SIDE * 2, UP + DOWN);
	paint(g, (x) => x + SIDE);
	ground(g, w, base.seed, false, base.stony ?? false, base.turf, base.beach, base.soil, base.stone);
	return { art, w, live };
}

/* ---------------------------------------------------------------- far shores */
const FAR = { w: 520, h: 84 };
type Shape = (x: number) => { up: number; lit: boolean };
/** A far shore: a height for every column, sinking into the sea at both ends so the next land can take over. */
function far(shape: Shape, [lit, body, shade]: [string, string, string], extra?: (g: Ctx, x: number, top: number) => void) {
	const [c, g] = sheet(FAR.w, FAR.h);
	for (let x = 0; x < FAR.w; x++) {
		const ease = clamp(Math.min(x, FAR.w - 1 - x) / 90) ** 0.7;
		const { up, lit: sunny } = shape(x);
		const top = Math.round(up * ease);
		for (let y = 0; y < top; y++) {
			const deep = top - y;
			dot(g, x, FAR.h - 1 - y, col(y < 4 && bayer(x, y) > y / 4 ? body : sunny ? (deep < 3 + hash(x >> 2, y >> 2) * 6 ? lit : body) : shade));
		}
		if (top > 0) extra?.(g, x, FAR.h - top);
	}
	return c;
}
const cones = (seed: number, many: number, tall: number, steep: number, flat = 0): Shape => {
	const tops = Array.from({ length: many }, (_, i) => [((i + 0.2 + hash(i, seed) * 0.6) / many) * FAR.w, tall * (0.55 + hash(seed, i) * 0.45), steep * (0.75 + hash(i + 3, seed) * 0.5)] as const);
	return (x) => {
		let [up, lit] = [0, false];
		for (const [px, high, slope] of tops) {
			const here = Math.min(high - flat, high - Math.abs(x - px) * slope) + Math.round(hash(x >> 1, px) * 1.5);
			if (here > up) [up, lit] = [here, x < px + Math.sin(here * 0.5) * 2];
		}
		return { up, lit };
	};
};
const waves = (seed: number, tall: number, long: number): Shape => (x) => {
	const a = (x + seed * 40) / long;
	const up = tall * (0.45 + 0.35 * Math.abs(Math.sin(a)) ** 1.3 + 0.2 * Math.sin(a * 0.43 + seed));
	return { up, lit: Math.sin(a * 2) > 0 };
};
const roofs = (seed: number): Shape => (x) => {
	const i = Math.floor(x / 22);
	const dx = Math.abs((x % 22) - 11);
	const tiers = 1 + Math.floor(hash(i, seed) * 3.2);
	let up = 7;
	for (let t = 0; t < tiers; t++) if (dx < 10 - t * 2.4) up = 8 + t * 11 + Math.max(0, 7 - dx * 0.8) + (dx > 8 - t * 2.4 ? 2 : 0);
	return { up, lit: x % 22 < 9 };
};
const slabs = (seed: number): Shape => (x) => {
	const i = Math.floor(x / 46);
	const into = x % 46;
	const wide = 26 + hash(i, seed) * 18;
	const up = into < wide ? 20 + hash(seed, i) * 40 - (into < 3 || into > wide - 3 ? 7 : 0) : 8 + hash(x >> 2, seed) * 2;
	return { up, lit: into < wide * 0.6 };
};

/* ---------------------------------------------------------------- things to sail past */
export const DUNE = inks("persimmon-700", "persimmon-600+durian-600", "durian-600", "durian-500", "durian-400", "durian-300", "durian-100");
export const RED = inks("lychee-950", "persimmon-900+lychee-900", "persimmon-800", "persimmon-700", "persimmon-600", "persimmon-500", "persimmon-300");
export const ASH = inks("longan-950", "longan-950+lychee-950", "longan-900+lychee-950", "longan-800+lychee-900", "longan-700+mangosteen-900", "longan-600", "longan-500+lychee-400");
export const ICE = inks("blueberry-700", "blueberry-600", "blueberry-500", "blueberry-400", "blueberry-300", "blueberry-200", "blueberry-50");
export const SNOW = inks("blueberry-400", "blueberry-300", "blueberry-200", "blueberry-100", "rambutan-50", "rambutan-50", "rambutan-50");
export const PLUM = inks("mangosteen-950", "mangosteen-900", "mangosteen-800", "mangosteen-700", "mangosteen-600", "blueberry-500+mangosteen-500", "pandan-300+blueberry-300");
export const ROSE = inks("dragonfruit-950", "dragonfruit-900", "dragonfruit-800", "dragonfruit-700+pandan-700", "pandan-700", "pandan-600", "pandan-400");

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
}
/** A flat-topped rock in bands, with a way through it if there's a hole. */
function mesa(g: Ctx, cx: number, half: number, tall: number, seed: number, hole = 0) {
	for (let x = -half; x <= half; x++) {
		const edge = half - Math.abs(x);
		const top = Math.round(edge < 9 ? tall * (0.35 + edge * 0.07) : tall - hash(x >> 3, seed) * 3);
		for (let up = 0; up < top; up++) {
			if (hole && Math.hypot(x / hole, (up - 4) / (tall * 0.62)) < 1) continue;
			const band = Math.floor((up + Math.sin(x * 0.05 + seed) * 2.4 + hash(x >> 2, seed) * 1.4) / 7);
			const crack = hash(x >> 1, seed + 2) > 0.86 && hash(up >> 3, x >> 1) > 0.4;
			const near = hole ? Math.hypot(x / hole, (up - 4) / (tall * 0.62)) : 9;
			const light = 0.46 + hash(band, seed + 1) * 0.34 - (x > half * 0.3 ? 0.24 : 0) - (crack ? 0.2 : 0) + (top - up < 3 ? 0.3 : 0) - (near < 1.16 && x > 0 ? -0.12 : near < 1.16 ? 0.2 : 0);
			dot(g, cx + x, line - 1 - up, tone(RED, light, cx + x, up, 0.4));
		}
	}
}
function volcano(g: Ctx, cx: number, half: number, tall: number, seed: number) {
	for (let up = 0; up < tall; up++) {
		const wide = Math.round(15 + (half - 15) * (1 - up / tall) ** 1.55);
		for (let x = -wide; x <= wide; x++) {
			const gully = Math.sin(x * 0.28 + up * 0.05 + seed) * 0.1;
			const light = 0.5 - (x / wide) * 0.3 + gully + (hash(x >> 1, up >> 1) - 0.5) * 0.2 + (Math.abs(x) > wide - 2 && x < 0 ? 0.3 : 0);
			dot(g, cx + x, line - 1 - up, tone(ASH, light, cx + x, up));
		}
	}
	dot(g, cx - 15, line - tall - 1, col("lychee-500"), 31, 2);
	dot(g, cx - 12, line - tall - 2, col("durian-300"), 24, 2);
}
const lava = (k: Ctx, cx: number, foot: number, tall: number, clock: number, half: number) => {
	for (const [n, start, lean] of [[0, -7, -0.5], [1, 3, 0.18], [2, 10, 0.85]] as const) for (let down = 0; down < tall * (0.95 - n * 0.16); down++) {
		const spread = (half - 15) * (1 - (1 - down / tall)) ** 1.55;
		const x = cx + start + lean * spread * 0.7 + Math.sin(down * 0.16 + n * 2) * 3;
		const hot = (Math.floor(down / 3 - clock * 5) + n * 3) % 5;
		dot(k, x, foot - tall + down, col("lychee-600"), 5 - (down > tall * 0.6 ? 1 : 0), 1);
		dot(k, x + 1, foot - tall + down, col(hot === 0 ? "durian-200" : hot < 3 ? "persimmon-400" : "lychee-400"), 2, 1);
	}
};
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
}
export const lanterns = (k: Ctx, x0: number, y0: number, x1: number, y1: number, many: number, clock: number) => {
	for (let i = 0; i <= 60; i++) { const t = i / 60; dot(k, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * 13, col("longan-950")); }
	for (let i = 0; i < many; i++) {
		const t = (i + 0.7) / (many + 0.4);
		const [x, y] = [x0 + (x1 - x0) * t + Math.round(Math.sin(clock * 1.6 + i) * 0.8), y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * 13 + 1];
		const c = ["lychee", "persimmon", "dragonfruit"][i % 3]!;
		dot(k, x - 2, y, col("longan-950"), 5, 1);
		dot(k, x - 3, y + 1, col(`${c}-500`), 7, 6);
		dot(k, x - 2, y + 2, col(hash(i, Math.floor(clock * 3)) > 0.2 ? "durian-200" : "durian-300"), 4, 3);
		dot(k, x - 2, y + 7, col("longan-950"), 5, 1);
		dot(k, x, y + 8, col("durian-300"), 1, 3);
	}
};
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
}
export function igloo(g: Ctx, cx: number, base: number, r: number) {
	for (let up = 0; up < r; up++) {
		const half = Math.round(Math.sqrt(r * r - up * up) * 1.2);
		for (let x = -half; x < half; x++) dot(g, cx + x, base - 1 - up, up % 7 === 0 || (x + 100 + (Math.floor(up / 7) % 2) * 6) % 12 === 0 ? col("blueberry-300") : col(x < half * 0.2 ? "rambutan-50" : x < half * 0.65 ? "blueberry-100" : "blueberry-200"));
	}
	for (let y = 0; y < 17; y++) { const half = Math.round(Math.sqrt(Math.max(0, 289 - y * y)) * 0.72); dot(g, cx - r - half + 12, base - 1 - y, col("blueberry-200"), half * 2, 1); dot(g, cx - r - half + 15, base - 1 - y, col("blueberry-900"), Math.max(0, half * 2 - 6), 1); }
}
export function mushroom(g: Ctx, cx: number, base: number, tall: number, r: number, c: string, seed: number) {
	for (let up = 0; up < tall; up++) {
		const wide = Math.round(r * 0.2 + (up < 8 ? (8 - up) * 0.6 : 0) + Math.max(0, up - tall + 10) * 0.3);
		const lean = Math.round(Math.sin((up / tall) * 2 + seed) * 4);
		for (let x = -wide; x < wide; x++) dot(g, cx + lean + x, base - 1 - up, col(x < -wide * 0.3 ? "blueberry-100" : x < wide * 0.4 ? "mangosteen-200" : "mangosteen-400"));
	}
	const [x0, y0] = [cx + Math.round(Math.sin(2 + seed) * 4), base - tall];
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
	for (const [dx, tall, wide, lean] of [[-20, 38, 8, -0.32], [16, 50, 9, 0.24], [-6, 74, 11, -0.06], [28, 26, 6, 0.42], [6, 34, 8, 0.1]] as const) for (let up = 0; up < tall * scale; up++) {
		const left = tall * scale - up;
		const half = Math.min(wide * scale, left * 0.7) / 2;
		for (let x = Math.round(-half); x < Math.round(half); x++) {
			const face = x < -half * 0.25 ? 200 : x < half * 0.45 ? 400 : 700;
			dot(g, cx + dx * scale + up * lean + x, base - 1 - up, col(hash(up >> 3, x + seed) > 0.93 ? "rambutan-50" : `${c}-${face}`));
		}
	}
}
const twinkles = (k: Ctx, x: number, y: number, w: number, tall: number, clock: number, c: string, many: number) => {
	for (let i = 0; i < many; i++) {
		const t = (clock * (0.1 + hash(i, 3) * 0.12) + hash(i)) % 1;
		if (t > 0.85) continue;
		dot(k, x + hash(i, 8) * w + Math.sin(clock + i) * 5, y - t * tall, col(i % 3 ? c : "rambutan-50"), 1 + (i % 4 === 0 ? 1 : 0), 1 + (i % 4 === 0 ? 1 : 0));
	}
};

/* ---------------------------------------------------------------- the lands */
const stop = (name: "home" | "palms" | "falls" | "orchard" | "peak", seed: number, fruit: string) => (): Place => ({ ...island(name, seed, fruit), w: WIDE[name] });
export const home = stop("home", 3, "durian");
export const finish = stop("peak", 9, "lychee");

export const LANDS = {
	pandan: {
		name: "Pandan Bay",
		look: {
			sky: ["blueberry-800", "blueberry-700", "blueberry-600", "blueberry-500", "blueberry-400", "blueberry-300", "blueberry-200", "blueberry-50"],
			sea: ["blueberry-200", "blueberry-300", "blueberry-400", "blueberry-500", "blueberry-600", "blueberry-700"],
			water: ["blueberry-50", "blueberry-600", "blueberry-200+pandan-200", "blueberry-400+pandan-300", "blueberry-50"],
			cloud: ["blueberry-300", "blueberry-200", "blueberry-100", "blueberry-50", "rambutan-50"],
			bank: ["blueberry-200", "blueberry-100", "blueberry-50"], sun: ["durian-100", "rambutan-50"], high: 0.8, stars: 0,
		},
		far: () => far(cones(4, 8, 62, 0.75), ["pandan-200+blueberry-200", "pandan-400+blueberry-400", "pandan-600+blueberry-500"]),
		places: [stop("palms", 4, "durian"), stop("orchard", 5, "dragonfruit"), stop("falls", 6, "lychee")],
	},
	durian: {
		name: "Durian Dunes",
		look: {
			sky: ["blueberry-800+pandan-800", "blueberry-700+pandan-700", "blueberry-600+pandan-500", "blueberry-400+pandan-400", "durian-300+pandan-300", "durian-300", "durian-200", "durian-50"],
			sea: ["durian-200+pandan-200", "pandan-300+blueberry-200", "pandan-400+blueberry-300", "pandan-500+blueberry-500", "pandan-600+blueberry-600", "pandan-700+blueberry-700"],
			water: ["durian-50", "pandan-700+blueberry-600", "durian-200+pandan-200", "pandan-300+blueberry-200", "durian-50"],
			cloud: ["durian-400", "durian-300", "durian-200", "durian-100", "rambutan-50"],
			bank: ["durian-300", "durian-200", "durian-100"], sun: ["durian-50", "rambutan-50"], high: 1, stars: 0,
		},
		far: () => far(waves(2, 46, 44), ["durian-200", "durian-400", "durian-500+persimmon-500"]),
		places: [
			() => make(216, (g, at) => { hill(g, at(120), 84, 26, 5, DUNE); palm(g, at(74), line - 14, 78, -14, 2); palm(g, at(98), line - 18, 58, 16, 5); cactus(g, at(158), line - 14, 44); }, { turf: DUNE, seed: 5 }),
			() => make(244, (g, at) => { hill(g, at(48), 40, 18, 8, DUNE); pyramid(g, at(136), 84, 92); hill(g, at(210), 30, 14, 9, DUNE); cactus(g, at(30), line - 10, 32); }, { turf: DUNE, seed: 8 }),
			() => make(210, (g, at) => { hill(g, at(130), 74, 48, 3, DUNE); hill(g, at(70), 58, 26, 4, DUNE); cactus(g, at(66), line - 22, 54); cactus(g, at(164), line - 30, 34); }, { turf: DUNE, seed: 3 }),
		],
	},
	dragonfruit: {
		name: "Dragonfruit Town",
		look: {
			sky: ["mangosteen-950", "mangosteen-900", "mangosteen-800", "mangosteen-700+dragonfruit-700", "dragonfruit-600", "dragonfruit-400", "dragonfruit-300", "persimmon-200"],
			sea: ["dragonfruit-300", "dragonfruit-400+mangosteen-400", "dragonfruit-600+mangosteen-600", "mangosteen-700", "mangosteen-800", "mangosteen-900"],
			water: ["dragonfruit-200", "mangosteen-900", "dragonfruit-400+mangosteen-400", "dragonfruit-700+mangosteen-600", "persimmon-100"],
			cloud: ["mangosteen-600", "dragonfruit-500", "dragonfruit-400", "dragonfruit-300", "persimmon-200"],
			bank: ["dragonfruit-500", "dragonfruit-400", "dragonfruit-300"], sun: ["persimmon-200", "durian-100"], high: 0.1, stars: 0.5,
		},
		far: () => far(roofs(3), ["dragonfruit-500+mangosteen-500", "mangosteen-700", "mangosteen-800"], (g, x, top) => { if (x % 11 < 2 && hash(x >> 2, 4) > 0.35) for (let y = top + 8; y < FAR.h - 4; y += 9) dot(g, x, y, col("durian-300"), 1, 2); }),
		places: [
			() => make(226, (g, at) => { tree(g, at(34), line + 1, 4, "lychee", 1.35, inks("dragonfruit-900", "dragonfruit-800", "dragonfruit-600", "dragonfruit-500", "dragonfruit-400", "dragonfruit-300", "dragonfruit-200")); house(g, at(96), line, 32, 2); house(g, at(176), line, 28, 1, "blueberry"); }, { turf: ROSE, seed: 2 }, (k, x, y, clock) => lanterns(k, x + 62, y - 52, x + 206, y - 30, 7, clock)),
			() => make(222, (g, at) => { house(g, at(112), line, 38, 4); bush(g, at(40), line + 1, 9, 3); bush(g, at(186), line + 1, 8, 5); }, { turf: ROSE, seed: 6 }, (k, x, y, clock) => { lanterns(k, x + 16, y - 26, x + 74, y - 42, 3, clock); lanterns(k, x + 150, y - 42, x + 210, y - 26, 3, clock + 2); }),
			() => make(236, (g, at) => { house(g, at(56), line, 26, 1, "pandan"); house(g, at(124), line, 30, 3); tree(g, at(200), line + 1, 7, "durian", 1.6, inks("dragonfruit-900", "dragonfruit-800", "dragonfruit-600", "dragonfruit-500", "dragonfruit-400", "dragonfruit-300", "dragonfruit-200")); }, { turf: ROSE, seed: 7 }, (k, x, y, clock) => lanterns(k, x + 30, y - 30, x + 160, y - 48, 6, clock)),
		],
	},
	blueberry: {
		name: "Blueberry Ice",
		look: {
			sky: ["blueberry-950", "blueberry-900", "blueberry-800", "blueberry-700", "blueberry-600+pandan-500", "blueberry-400+pandan-300", "blueberry-200", "rambutan-50"],
			sea: ["blueberry-100", "blueberry-300+pandan-200", "blueberry-500+pandan-500", "blueberry-700", "blueberry-800", "blueberry-900"],
			water: ["rambutan-50", "blueberry-800", "blueberry-200", "blueberry-400", "rambutan-50"],
			cloud: ["blueberry-500", "blueberry-400", "blueberry-300", "blueberry-200", "blueberry-50"],
			bank: ["blueberry-400", "blueberry-300", "blueberry-200"], sun: ["blueberry-100", "rambutan-50"], high: 0.25, stars: 0.8,
		},
		far: () => far(cones(9, 11, 72, 1.7), ["rambutan-50", "blueberry-200", "blueberry-400"]),
		places: [
			() => make(222, (g, at) => { rock(g, at(150), 52, 86, 3, true, ICE, SNOW); rock(g, at(84), 40, 46, 7, true, ICE, SNOW); }, { turf: SNOW, beach: ICE.slice(3), soil: inks("blueberry-300", "blueberry-400", "blueberry-500"), stone: ICE, stony: true, seed: 4 }),
			() => make(238, (g, at) => { hill(g, at(150), 82, 26, 6, SNOW); pine(g, at(120), line - 18, 58); pine(g, at(154), line - 22, 78); pine(g, at(186), line - 14, 50); igloo(g, at(62), line, 27); }, { turf: SNOW, beach: ICE.slice(3), soil: inks("blueberry-300", "blueberry-400", "blueberry-500"), seed: 6 }),
			() => make(230, (g, at) => { rock(g, at(76), 34, 112, 9, true, ICE, SNOW); rock(g, at(146), 60, 62, 5, true, ICE, SNOW); pine(g, at(204), line, 40); }, { turf: SNOW, beach: ICE.slice(3), soil: inks("blueberry-300", "blueberry-400", "blueberry-500"), stone: ICE, stony: true, seed: 9 }),
		],
	},
	persimmon: {
		name: "Persimmon Canyon",
		look: {
			sky: ["mangosteen-800", "dragonfruit-700+mangosteen-600", "lychee-500", "persimmon-500", "persimmon-400", "persimmon-300", "durian-300", "durian-100"],
			sea: ["persimmon-200", "persimmon-300+dragonfruit-300", "persimmon-500+mangosteen-500", "mangosteen-600+persimmon-700", "mangosteen-700+blueberry-800", "mangosteen-800+blueberry-900"],
			water: ["persimmon-100", "mangosteen-800", "persimmon-300", "persimmon-500+mangosteen-400", "durian-100"],
			cloud: ["lychee-500+mangosteen-500", "persimmon-500", "persimmon-400", "persimmon-200", "durian-100"],
			bank: ["persimmon-400", "persimmon-300", "persimmon-200"], sun: ["durian-200", "durian-50"], high: 0.35, stars: 0,
		},
		far: () => far(slabs(6), ["persimmon-300", "persimmon-500+lychee-400", "lychee-600+mangosteen-500"]),
		places: [
			() => make(232, (g, at) => { mesa(g, at(126), 76, 92, 4, 32); mesa(g, at(32), 20, 40, 6); }, { turf: RED, beach: RED.slice(3), soil: inks("persimmon-800", "persimmon-900", "lychee-950"), seed: 4 }),
			() => make(226, (g, at) => { mesa(g, at(60), 34, 62, 8); mesa(g, at(150), 56, 118, 3); cactus(g, at(98), line, 38); }, { turf: RED, beach: RED.slice(3), soil: inks("persimmon-800", "persimmon-900", "lychee-950"), seed: 7 }),
			() => make(214, (g, at) => { mesa(g, at(48), 14, 74, 2); mesa(g, at(88), 17, 104, 5); mesa(g, at(134), 13, 58, 9); mesa(g, at(172), 20, 84, 1); cactus(g, at(110), line, 26); }, { turf: RED, beach: RED.slice(3), soil: inks("persimmon-800", "persimmon-900", "lychee-950"), seed: 2 }),
		],
	},
	lychee: {
		name: "Lychee Volcano",
		look: {
			sky: ["longan-950", "longan-950+lychee-950", "lychee-950", "lychee-900", "lychee-800", "lychee-600", "lychee-500+persimmon-500", "persimmon-400"],
			sea: ["persimmon-400+lychee-500", "lychee-600", "lychee-800", "lychee-900+mangosteen-900", "lychee-950+mangosteen-950", "longan-950+mangosteen-950"],
			water: ["persimmon-300", "lychee-950", "lychee-600", "lychee-800", "durian-300"],
			cloud: ["longan-900", "longan-800+lychee-900", "longan-700+lychee-800", "longan-600+lychee-600", "lychee-400"],
			bank: ["lychee-900", "lychee-800", "lychee-600"], sun: ["persimmon-300", "durian-200"], high: 0, stars: 0.2,
		},
		far: () => far(cones(5, 6, 78, 0.9, 7), ["lychee-600", "lychee-900+mangosteen-900", "longan-900+lychee-950"], (g, x, top) => { if (top < 30) dot(g, x, top, col("durian-300"), 1, 2); }),
		places: [
			() => make(222, (g, at) => { rock(g, at(80), 44, 50, 3, false, ASH); rock(g, at(154), 48, 78, 8, false, ASH); }, { turf: ASH, beach: ASH.slice(1, 5), soil: inks("lychee-800", "longan-900", "longan-950"), stone: ASH, stony: true, seed: 3 }, (k, x, y, clock) => { for (const [a, b] of [[80, 48], [150, 74]] as const) for (let d = 0; d < b; d++) { const hot = Math.floor(d / 3 - clock * 5) % 4; dot(k, x + a + Math.sin(d * 0.2) * 3, y - b + d, col("lychee-600"), 5, 1); dot(k, x + a + 1 + Math.sin(d * 0.2) * 3, y - b + d, col(hot ? "persimmon-400" : "durian-200"), 2, 1); } twinkles(k, x + 30, y, 160, 90, clock, "persimmon-400", 16); }),
			() => make(262, (g, at) => volcano(g, at(134), 112, 128, 5), { turf: ASH, beach: ASH.slice(1, 5), soil: inks("lychee-800", "longan-900", "longan-950"), stone: ASH, stony: true, seed: 5 }, (k, x, y, clock) => { lava(k, x + 134, y, 126, clock, 112); smoke(k, x + 130, y - 134, clock); smoke(k, x + 138, y - 132, clock + 1.7); twinkles(k, x + 100, y - 120, 70, 50, clock * 2, "persimmon-300", 14); }),
			() => make(214, (g, at) => { hill(g, at(110), 84, 30, 6, ASH); for (const [x, t] of [[56, 46], [98, 62], [150, 40]] as const) { for (let up = 0; up < t; up++) dot(g, at(x) + Math.round(Math.sin(up / 14) * 3), line - 16 - up, col("longan-950"), Math.max(2, 6 - up / 14), 1); for (const [h, s] of [[0.5, -1], [0.7, 1], [0.86, -1]] as const) for (let i = 0; i < 13; i++) dot(g, at(x) + s * i + 2, line - 16 - t * h - i * 0.7, col("longan-950"), 2, 2); } }, { turf: ASH, beach: ASH.slice(1, 5), soil: inks("lychee-800", "longan-900", "longan-950"), stone: ASH, seed: 6 }, (k, x, y, clock) => twinkles(k, x + 20, y - 10, 170, 100, clock, "persimmon-400", 22)),
		],
	},
	mangosteen: {
		name: "Mangosteen Night",
		look: {
			sky: ["longan-950+mangosteen-950", "mangosteen-950", "mangosteen-950", "mangosteen-950+mangosteen-900", "mangosteen-900", "mangosteen-800", "mangosteen-700+blueberry-700", "blueberry-500+mangosteen-500"],
			sea: ["blueberry-500+mangosteen-500", "mangosteen-700+blueberry-700", "mangosteen-800+blueberry-800", "mangosteen-900+blueberry-900", "mangosteen-950", "mangosteen-950+blueberry-950"],
			water: ["pandan-300+blueberry-300", "mangosteen-950", "blueberry-500+pandan-500", "mangosteen-700+blueberry-600", "blueberry-200"],
			cloud: ["mangosteen-900", "mangosteen-800", "mangosteen-700", "mangosteen-600", "mangosteen-400"],
			bank: ["mangosteen-900", "mangosteen-800", "mangosteen-700"], sun: ["mangosteen-100", "rambutan-50"], high: 1, stars: 1,
		},
		far: () => far(cones(7, 14, 58, 2.6), ["blueberry-300+mangosteen-300", "mangosteen-600", "mangosteen-800"]),
		places: [
			() => make(222, (g, at) => { mushroom(g, at(66), line, 46, 28, "dragonfruit", 1); mushroom(g, at(146), line, 84, 48, "mangosteen", 2); mushroom(g, at(196), line, 28, 17, "blueberry", 3); }, { turf: PLUM, beach: PLUM.slice(2, 6), soil: inks("mangosteen-800", "mangosteen-900", "mangosteen-950"), seed: 4 }, (k, x, y, clock) => twinkles(k, x + 20, y - 4, 180, 100, clock, "pandan-300", 20)),
			() => make(216, (g, at) => { crystals(g, at(76), line, 3, "blueberry", 1.15); crystals(g, at(148), line, 5, "dragonfruit", 1.5); }, { turf: PLUM, beach: PLUM.slice(2, 6), soil: inks("mangosteen-800", "mangosteen-900", "mangosteen-950"), seed: 7 }, (k, x, y, clock) => twinkles(k, x + 20, y - 10, 170, 110, clock, "blueberry-200", 18)),
			() => make(230, (g, at) => { crystals(g, at(46), line, 8, "pandan", 0.9); mushroom(g, at(116), line, 104, 42, "blueberry", 4); mushroom(g, at(176), line, 58, 34, "dragonfruit", 2); fence(g, at(196), line + 1, 18); }, { turf: PLUM, beach: PLUM.slice(2, 6), soil: inks("mangosteen-800", "mangosteen-900", "mangosteen-950"), seed: 9 }, (k, x, y, clock) => twinkles(k, x + 20, y - 4, 190, 120, clock, "durian-200", 20)),
		],
	},
} satisfies Record<string, Land>;
export type LandName = keyof typeof LANDS;
export const FARS = FAR;
/** The order each way passes them. The same lands for now, met in a different order. */
export const EAST: LandName[] = ["pandan", "durian", "dragonfruit", "blueberry", "persimmon", "lychee", "mangosteen"];
export const WEST: LandName[] = ["pandan", "persimmon", "blueberry", "dragonfruit", "durian", "lychee", "mangosteen"];
