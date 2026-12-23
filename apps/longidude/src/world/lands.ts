/** The seven lands. Each is a sky and a sea, two far shores and three places to sail past, all in the colors of the
 * fruit it is named after, with its own light, its own air and things afloat. */
import { type LandName, NAMES } from "../game/lands.ts";
import { clamp, col, type Ctx, dot, hash, inks, sheet } from "./ink.ts";
import { berryBush, bunch, dragonfruitPlant, fallen, pandanClump, pandanTree, persimmonTree } from "./fruit.ts";
import { ASH, cactus, crystals, DUNE, fence, house, hut, ICE, igloo, mushroom, palm, pine, PLUM, pyramid, RED, ROSE, SNOW } from "./props.ts";
import { bush, DOWN, GRASS, ground, hill, patch, line, range, rock, SAND, SIDE, skyline, slabs, tree, UP } from "./art.ts";

export interface Look { sky: string[]; sea: string[]; water: string[]; cloud: string[]; sun: string[]; /** How high the sun or moon stands, from 0 to 1. */ high: number; stars: number }
/** What a place does while it's looked at: draws what moves, and says where its lights and its spray are. `x` is its
 * left edge and `y` its walking line. */
export interface Stage { k: Ctx; x: number; y: number; clock: number; light: (x: number, y: number, r: number, power: number, ink: string) => void; spray: (x: number, y: number, kind: "mist" | "smoke" | "ember" | "steam", often: number) => void }
export interface Place { art: HTMLCanvasElement; w: number; live?: (stage: Stage) => void }
export interface Air { kind: "drift" | "grain" | "mote"; inks: string[]; /** How many a second over a hundred pixels. */ rate: number; /** Pixels a second. */ wind: number; fall: number; life: number; rise?: number }
export type Afloat = "lily" | "barrel" | "lantern" | "floe" | "log" | "crust" | "jelly";
export interface Land { name: string; fruit: LandName; look: Look; /** What the land's light does to its colors. */ ambient: [number, number, number]; dark: number; far: () => [HTMLCanvasElement, HTMLCanvasElement]; places: (() => Place)[]; air: Air[]; afloat: Afloat; aurora?: string[]; birds?: boolean }

/** Draws something the first time it is needed, and keeps it. */
function once<T>(draw: () => T): () => T {
	let kept: T | undefined;
	return () => (kept ??= draw());
}

type Base = Parameters<typeof ground>[4] & { seed: number; open?: boolean };
function make(w: number, paint: (g: Ctx, at: (x: number) => number) => void, base: Base, live?: Place["live"]): Place {
	const [art, g] = sheet(w + SIDE * 2, UP + DOWN);
	paint(g, (x) => x + SIDE);
	ground(g, w, base.seed, base.open ?? false, base);
	return live ? { art, w, live } : { art, w };
}
const NIGHT = inks("mangosteen-950", "pandan-950+mangosteen-900", "pandan-900+blueberry-900", "pandan-800+blueberry-800", "pandan-700+blueberry-700", "pandan-600+blueberry-600", "pandan-400+blueberry-400");
const SINGED = inks("longan-950", "pandan-950", "pandan-900", "pandan-800", "pandan-700", "pandan-600", "pandan-500");
const PINK = { turf: ROSE };
const SANDY = { turf: DUNE, beach: SAND };
const COLD = { turf: SNOW, beach: ICE.slice(3), soil: inks("blueberry-300", "blueberry-400", "blueberry-500"), stone: ICE };
const CLAY = { turf: RED, beach: RED.slice(3), soil: inks("persimmon-800", "persimmon-900", "lychee-950") };
const BURNT = { turf: ASH, beach: ASH.slice(1, 5), soil: inks("lychee-800", "longan-900", "longan-950"), stone: ASH, stony: true };
const DUSK = { turf: PLUM, beach: PLUM.slice(2, 6), soil: inks("mangosteen-800", "mangosteen-900", "mangosteen-950") };

/** A flat-topped rock in bands, with a way through it if there's a hole. */
function mesa(g: Ctx, cx: number, half: number, tall: number, seed: number, hole = 0) {
	const top = (x: number) => { const side = half - Math.abs(x); return Math.round(side < 8 ? tall * (0.3 + side * 0.08) + patch(x / 3, 2, seed) * 5 : tall - patch(x / 7, 0, seed) * 4); };
	const through = (x: number, up: number) => (hole ? Math.hypot(x / hole, (up - 2) / (tall * 0.64)) : 9);
	for (let x = -half; x <= half; x++) for (let up = 0, high = top(x); up < high; up++) {
		const near = through(x, up);
		if (near < 1) continue;
		const deep = high - up;
		const band = Math.floor((up + patch(x / 18, 1, seed) * 5) / 6);
		const turn = half * 0.22 + (patch(1, up / 9, seed) - 0.5) * 12;
		const column = patch(x / 5, up / 40, seed + 4);
		let light = x < turn ? 0.66 : 0.32;
		light += (hash(band, seed) - 0.5) * 0.22 + (column > 0.66 ? -0.16 : column < 0.3 ? 0.08 : 0);
		if (deep < 3 && Math.abs(x) < half - 5) light = x < turn ? 1 : 0.7;
		else if (deep < 5) light -= 0.15;
		if (near < 1.12) light = x < 0 ? 0.12 : 0.9;
		if (x === half || top(x + 1) < up) light = 0.05;
		dot(g, cx + x, line - 1 - up, RED[Math.round(clamp(light) * 6)]!);
	}
}
function volcano(g: Ctx, cx: number, half: number, tall: number, seed: number) {
	for (let up = 0; up < tall; up++) {
		const wide = Math.round(15 + (half - 15) * (1 - up / tall) ** 1.6 + (patch(0, up / 6, seed) - 0.5) * 3);
		for (let x = -wide; x <= wide; x++) {
			// Gullies run down from the rim, widening as they go.
			const v = (x / wide) * 7;
			const gully = patch(v, up / 34, seed);
			let light = (x < wide * 0.12 ? 0.6 : 0.34) + (gully > 0.62 ? 0.17 : gully < 0.36 ? -0.17 : 0);
			if (x === -wide || x === 1 - wide) light = 0.95;
			if (x === wide) light = 0;
			dot(g, cx + x, line - 1 - up, ASH[Math.round(clamp(light) * 6)]!);
		}
	}
	dot(g, cx - 15, line - tall - 1, col("persimmon-500"), 31, 2);
	dot(g, cx - 12, line - tall - 2, col("durian-200"), 24, 2);
}
/** A run of lava. Bright clots creep down through a darker skin. */
function lava({ k, light, spray, clock }: Stage, path: (down: number) => number, top: number, long: number, wide: number) {
	for (let down = 0; down < long; down++) {
		const x = Math.round(path(down));
		const w = Math.round(wide * (0.8 + patch(down / 9, 0, 3) * 0.6));
		for (let i = 0; i < w; i++) {
			const heat = patch(i / 2.2 + 9, (down - clock * 13) / 7, 5) + 0.22 - Math.abs((i + 0.5) / w - 0.5) * 0.9;
			dot(k, x + i, top + down, col(heat > 0.62 ? "durian-200" : heat > 0.42 ? "persimmon-400" : heat > 0.16 ? "lychee-500" : "lychee-700"));
		}
		if (down % 22 === 8) light(x + w / 2, top + down, 26, 0.55 + Math.sin(clock * 3 + down) * 0.07, col("persimmon-500"));
	}
	spray(path(long * 0.4), top + long * 0.4, "ember", 3);
}
/** Water coming down in ropes that stretch as they fall. */
function falls({ k, spray, clock }: Stage, x: number, top: number, foot: number, wide: number) {
	for (let i = 0; i < wide; i++) {
		const rope = hash(i, 4);
		const sway = Math.round(Math.sin(clock * 2 + i) * 0.4);
		for (let y = top; y < foot; y++) {
			const down = y - top;
			const v = patch(i / 1.6, (down - clock * (95 + rope * 34)) / (7 + down * 0.05), 8);
			const rim = i === 0 || i === wide - 1;
			if (rim && v > 0.5) continue;
			dot(k, x + i + sway, y, col(down < 2 ? "blueberry-50" : v > 0.66 ? "rambutan-50" : v > 0.46 ? "blueberry-100" : v > 0.26 ? "blueberry-300" : "blueberry-400"));
		}
	}
	for (let i = 0; i < 4; i++) spray(x + hash(i, Math.floor(clock * 8)) * wide, foot - 1, "mist", 11);
}
function lamps({ k, clock, light }: Stage, x0: number, y0: number, x1: number, y1: number, many: number) {
	const sag = (t: number) => y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * 13;
	for (let i = 0; i <= 70; i++) dot(k, x0 + (x1 - x0) * (i / 70), sag(i / 70), col("longan-950"));
	for (let i = 0; i < many; i++) {
		const t = (i + 0.7) / (many + 0.4);
		const swing = Math.round(Math.sin(clock * 1.6 + i * 1.3) * 1.1);
		const [x, y] = [Math.round(x0 + (x1 - x0) * t), Math.round(sag(t))];
		const c = ["lychee", "persimmon", "dragonfruit"][i % 3]!;
		dot(k, x, y, col("longan-950"), 1, 2);
		const [lx, ly] = [x + swing, y + 2];
		dot(k, lx - 1, ly, col("persimmon-800"), 3, 1);
		dot(k, lx - 3, ly + 1, col(`${c}-600`), 7, 6);
		dot(k, lx - 2, ly + 1, col(`${c}-400`), 4, 6);
		dot(k, lx - 1, ly + 2, col("durian-200"), 3, 4);
		dot(k, lx, ly + 3, col("durian-50"), 1, 2);
		dot(k, lx - 1, ly + 7, col("persimmon-800"), 3, 1);
		dot(k, lx, ly + 8, col("durian-400"), 1, 3);
		light(lx, ly + 4, 23, 0.62 + hash(i, Math.floor(clock * 7)) * 0.1, col(i % 3 === 1 ? "durian-400" : `${c}-400`));
	}
}
const windows = (s: Stage, spots: [number, number][]) => { for (const [x, y] of spots) s.light(s.x + x, s.y + y, 20, 0.45, col("durian-400")); };
const glows = (s: Stage, spots: [number, number, number, string][]) => { for (const [i, [x, y, r, c]] of spots.entries()) s.light(s.x + x, s.y + y, r, 0.6 + Math.sin(s.clock * 1.1 + i * 2) * 0.12, col(`${c}-400`)); };

export const home = once(() => make(330, (g, at) => {
	hill(g, at(116), 106, 54, 3);
	tree(g, at(66), line - 38, 3, "pandan", 1.55);
	bush(g, at(118), line - 47, 7, 5);
	hut(g, at(174), line + 1, 1.35);
	fence(g, at(222), line + 1, 36);
	tree(g, at(280), line + 1, 8, "pandan", 2.05);
	pandanClump(g, at(244), line + 1, 24, 9, true);
	pandanClump(g, at(311), line + 1, 18, 4);
}, { seed: 3, open: true }, (s) => s.spray(s.x + 192, s.y - 90, "smoke", 5)));
export const finish = once(() => make(246, (g, at) => {
	hill(g, at(134), 98, 40, 9);
	rock(g, at(160), 58, 112, 9, GRASS);
	hill(g, at(96), 70, 34, 4);
	tree(g, at(60), line - 20, 9, "lychee", 1.45);
	tree(g, at(210), line - 8, 11, "mangosteen", 1.4);
	// One from every land on the way.
	for (const [i, name] of (["pandan", "durian", "dragonfruit", "blueberry", "persimmon", "lychee", "mangosteen"] as const).entries()) fallen(g, name, at(92 + i * 15), line + 1);
	dot(g, at(160), 40, col("persimmon-800"), 2, 42);
}, { seed: 9 }, ({ k, x, y, clock }) => {
	for (let i = 0; i < 28; i++) {
		const dip = Math.round(Math.sin(clock * 5 - i * 0.4) * Math.min(1.8, i / 8));
		for (let j = 0; j < 17; j++) dot(k, x + 162 + i, y - UP + 41 + j + dip, col(j < 1 ? "durian-100" : j > 14 ? "durian-500" : Math.sin(clock * 5 - i * 0.4) > 0.7 ? "durian-200" : "bruh-base"));
	}
	for (const [i, wide, down, ink] of [[7, 4, 46, "bruh-eye"], [16, 4, 46, "bruh-eye"], [9, 11, 52, "bruh-mouth"]] as const) dot(k, x + 162 + i, y - UP + down, col(ink), wide, 2);
}));

const DRAWN: Record<LandName, Omit<Land, "fruit">> = {
	pandan: {
		name: NAMES.pandan, look: {
			sky: ["blueberry-800", "blueberry-700", "blueberry-600", "blueberry-500", "blueberry-400", "blueberry-300", "blueberry-200", "blueberry-50"],
			sea: ["blueberry-200", "blueberry-300", "blueberry-400", "blueberry-500", "blueberry-600", "blueberry-700"],
			water: ["blueberry-50", "blueberry-600", "blueberry-200+pandan-200", "blueberry-400+pandan-300", "blueberry-50"],
			cloud: ["blueberry-300", "blueberry-200", "blueberry-100", "blueberry-50", "rambutan-50"],
			sun: ["durian-100", "rambutan-50"], high: 0.8, stars: 0,
		}, ambient: [1.02, 1, 0.97], dark: 0, afloat: "lily", birds: true,
		air: [{ kind: "drift", inks: ["pandan-300", "pandan-400", "durian-300"], rate: 1.3, wind: 20, fall: 15, life: 12 }],
		far: () => [
			range({ seed: 4, many: 7, tall: 88, steep: 0.8, snow: 13 }, inks("blueberry-200", "blueberry-300", "blueberry-400", "blueberry-100")),
			range({ seed: 12, many: 8, tall: 46, steep: 0.62, floor: 5 }, inks("pandan-300", "pandan-400+blueberry-400", "pandan-600+blueberry-500", "pandan-200+blueberry-200")),
		],
		places: [
			() => make(200, (g, at) => { hill(g, at(112), 74, 15, 4, SAND.concat(col("durian-100")), true); palm(g, at(104), line - 9, 104, -20, 4); pandanTree(g, at(150), line - 6, 62, 6); pandanClump(g, at(48), line + 1, 20, 7, true); fallen(g, "pandan", at(118), line - 8); }, { seed: 4 }),
			() => make(226, (g, at) => { hill(g, at(126), 90, 40, 5); pandanTree(g, at(66), line - 18, 74, 8); tree(g, at(182), line - 22, 5, "pandan", 1.35); tree(g, at(128), line - 6, 6, "pandan", 1.95); fence(g, at(158), line + 1, 45); pandanClump(g, at(94), line + 1, 22, 2, true); pandanClump(g, at(36), line + 1, 16, 5); }, { seed: 5 }),
			() => make(220, (g, at) => { rock(g, at(82), 40, 78, 10); rock(g, at(134), 56, 146, 6); pandanTree(g, at(194), line + 1, 72, 6); pandanClump(g, at(46), line + 1, 22, 6, true); }, { seed: 6, stony: true }, (s) => falls(s, s.x + 122, s.y - 112, s.y + 8, 19)),
		],
	},
	durian: {
		name: NAMES.durian, look: {
			sky: ["blueberry-800+pandan-800", "blueberry-700+pandan-700", "blueberry-600+pandan-500", "blueberry-400+pandan-400", "durian-300+pandan-300", "durian-300", "durian-200", "durian-50"],
			sea: ["durian-200+pandan-200", "pandan-300+blueberry-200", "pandan-400+blueberry-300", "pandan-500+blueberry-500", "pandan-600+blueberry-600", "pandan-700+blueberry-700"],
			water: ["durian-50", "pandan-700+blueberry-600", "durian-200+pandan-200", "pandan-300+blueberry-200", "durian-50"],
			cloud: ["durian-400", "durian-300", "durian-200", "durian-100", "rambutan-50"],
			sun: ["durian-50", "rambutan-50"], high: 1, stars: 0,
		}, ambient: [0.98, 0.9, 0.76], dark: 0, afloat: "barrel", birds: true,
		air: [{ kind: "drift", inks: ["durian-200", "durian-300", "persimmon-200"], rate: 44, wind: 78, fall: 20, life: 9 }],
		far: () => [
			range({ seed: 2, many: 6, tall: 74, steep: 0.55, round: true, floor: 14 }, inks("durian-200", "durian-200", "durian-300+persimmon-200", "durian-100")),
			range({ seed: 7, many: 7, tall: 46, steep: 0.5, round: true, floor: 9 }, inks("durian-300", "durian-400", "durian-500+persimmon-400", "durian-200")),
		],
		places: [
			() => make(216, (g, at) => { hill(g, at(118), 90, 28, 5, DUNE, true); palm(g, at(74), line - 16, 78, -14, 2); tree(g, at(134), line - 22, 5, "durian", 1.5); cactus(g, at(186), line - 8, 34); fallen(g, "durian", at(100), line - 22); fallen(g, "durian", at(166), line - 14, true); }, { ...SANDY, seed: 5 }),
			() => make(244, (g, at) => { hill(g, at(48), 42, 20, 8, DUNE, true); pyramid(g, at(136), 84, 92); hill(g, at(206), 36, 16, 9, DUNE, true); tree(g, at(204), line - 12, 3, "durian", 1.35); tree(g, at(40), line - 16, 6, "durian", 1.2); for (const [x, up, open] of [[84, 1, false], [97, 1, true], [90, 10, false], [168, 1, false]] as const) fallen(g, "durian", at(x), line + 2 - up, open); }, { ...SANDY, seed: 8 }),
			() => make(220, (g, at) => { hill(g, at(138), 78, 56, 3, DUNE, true); hill(g, at(72), 60, 30, 4, DUNE, true); cactus(g, at(48), line - 24, 46); tree(g, at(140), line - 52, 4, "durian", 1.4); fallen(g, "durian", at(92), line - 26); fallen(g, "durian", at(186), line - 28, true); }, { ...SANDY, seed: 3 }),
		],
	},
	dragonfruit: {
		name: NAMES.dragonfruit, look: {
			sky: ["mangosteen-950", "mangosteen-900", "mangosteen-800", "mangosteen-700+dragonfruit-700", "dragonfruit-600", "dragonfruit-400", "dragonfruit-300", "persimmon-200"],
			sea: ["dragonfruit-300", "dragonfruit-400+mangosteen-400", "dragonfruit-600+mangosteen-600", "mangosteen-700", "mangosteen-800", "mangosteen-900"],
			water: ["dragonfruit-200", "mangosteen-900", "dragonfruit-400+mangosteen-400", "dragonfruit-700+mangosteen-600", "persimmon-100"],
			cloud: ["mangosteen-600", "dragonfruit-500", "dragonfruit-400", "dragonfruit-300", "persimmon-200"],
			sun: ["persimmon-200", "durian-100"], high: 0.1, stars: 0.5,
		}, ambient: [0.66, 0.54, 0.74], dark: 0.75, afloat: "lantern",
		air: [{ kind: "drift", inks: ["dragonfruit-200", "dragonfruit-300", "dragonfruit-100", "dragonfruit-400"], rate: 17, wind: 17, fall: 17, life: 13 }],
		far: () => [
			range({ seed: 9, many: 6, tall: 90, steep: 0.72 }, inks("dragonfruit-500", "dragonfruit-600", "mangosteen-600", "dragonfruit-400")),
			skyline(3, inks("mangosteen-500", "mangosteen-700", "mangosteen-900", "dragonfruit-500+mangosteen-500"), col("durian-300"), 4),
		],
		places: [
			() => make(226, (g, at) => { house(g, at(100), line, 32, 2); house(g, at(178), line, 28, 1, "blueberry"); dragonfruitPlant(g, at(36), line + 1, 46, 4); fallen(g, "dragonfruit", at(64), line + 1, true); dragonfruitPlant(g, at(216), line + 1, 30, 7); }, { ...PINK, seed: 2 }, (s) => { windows(s, [[92, -24], [170, -24]]); lamps(s, s.x + 62, s.y - 52, s.x + 206, s.y - 30, 6); }),
			() => make(222, (g, at) => { house(g, at(112), line, 38, 4); dragonfruitPlant(g, at(38), line + 1, 48, 3); dragonfruitPlant(g, at(188), line + 1, 40, 5); fallen(g, "dragonfruit", at(156), line + 1, true); }, { ...PINK, seed: 6 }, (s) => { windows(s, [[96, -24], [128, -24], [112, -46]]); lamps(s, s.x + 16, s.y - 26, s.x + 74, s.y - 42, 3); lamps(s, s.x + 150, s.y - 42, s.x + 210, s.y - 26, 3); }),
			() => make(240, (g, at) => { house(g, at(56), line, 26, 1, "pandan"); house(g, at(124), line, 30, 3); dragonfruitPlant(g, at(204), line + 1, 64, 8); dragonfruitPlant(g, at(160), line + 1, 34, 9); fallen(g, "dragonfruit", at(180), line + 1, true); }, { ...PINK, seed: 7 }, (s) => { windows(s, [[56, -24], [124, -24], [124, -44]]); lamps(s, s.x + 30, s.y - 30, s.x + 160, s.y - 48, 6); }),
		],
	},
	blueberry: {
		name: NAMES.blueberry, look: {
			sky: ["blueberry-950", "blueberry-900", "blueberry-800", "blueberry-700", "blueberry-600+pandan-500", "blueberry-400+pandan-300", "blueberry-200", "rambutan-50"],
			sea: ["blueberry-100", "blueberry-300+pandan-200", "blueberry-500+pandan-500", "blueberry-700", "blueberry-800", "blueberry-900"],
			water: ["rambutan-50", "blueberry-800", "blueberry-200", "blueberry-400", "rambutan-50"],
			cloud: ["blueberry-500", "blueberry-400", "blueberry-300", "blueberry-200", "blueberry-50"],
			sun: ["blueberry-100", "rambutan-50"], high: 0.25, stars: 0.8,
		}, ambient: [0.9, 0.96, 1.05], dark: 0.25, afloat: "floe", aurora: inks("pandan-300", "pandan-400+blueberry-400", "blueberry-500", "mangosteen-500"),
		air: [{ kind: "drift", inks: ["rambutan-50", "rambutan-50", "blueberry-100"], rate: 84, wind: 12, fall: 21, life: 13 }],
		far: () => [
			range({ seed: 11, many: 7, tall: 94, steep: 1.25, snow: 26 }, inks("blueberry-300", "blueberry-400", "blueberry-500", "blueberry-200")),
			range({ seed: 6, many: 9, tall: 52, steep: 1, snow: 17, floor: 5 }, inks("blueberry-200", "blueberry-400", "blueberry-600", "blueberry-100")),
		],
		places: [
			() => make(222, (g, at) => { rock(g, at(152), 56, 92, 3, SNOW, ICE, 1.6); rock(g, at(80), 42, 48, 7, SNOW, ICE, 1.4); berryBush(g, at(112), line + 1, 25, 24, 3); berryBush(g, at(22), line + 1, 19, 18, 6); }, { ...COLD, stony: true, seed: 4 }),
			() => make(238, (g, at) => { hill(g, at(150), 82, 26, 6, SNOW, true); pine(g, at(120), line - 18, 58); pine(g, at(154), line - 24, 80); pine(g, at(186), line - 14, 50); igloo(g, at(62), line, 27); berryBush(g, at(122), line - 2, 26, 26, 4); berryBush(g, at(208), line + 1, 22, 20, 8); }, { ...COLD, seed: 6 }, (s) => s.light(s.x + 42, s.y - 7, 15, 0.6, col("persimmon-500"))),
			() => make(230, (g, at) => { rock(g, at(76), 38, 116, 9, SNOW, ICE, 1.6); rock(g, at(146), 62, 64, 5, SNOW, ICE, 1.5); pine(g, at(214), line, 40); berryBush(g, at(108), line + 1, 25, 25, 5); berryBush(g, at(188), line + 1, 20, 18, 2); }, { ...COLD, stony: true, seed: 9 }),
		],
	},
	persimmon: {
		name: NAMES.persimmon, look: {
			sky: ["mangosteen-800", "dragonfruit-700+mangosteen-600", "lychee-500", "persimmon-500", "persimmon-400", "persimmon-300", "durian-300", "durian-100"],
			sea: ["persimmon-200", "persimmon-300+dragonfruit-300", "persimmon-500+mangosteen-500", "mangosteen-600+persimmon-700", "mangosteen-700+blueberry-800", "mangosteen-800+blueberry-900"],
			water: ["persimmon-100", "mangosteen-800", "persimmon-300", "persimmon-500+mangosteen-400", "durian-100"],
			cloud: ["lychee-500+mangosteen-500", "persimmon-500", "persimmon-400", "persimmon-200", "durian-100"],
			sun: ["durian-200", "durian-50"], high: 0.35, stars: 0,
		}, ambient: [1, 0.88, 0.84], dark: 0.1, afloat: "log", birds: true,
		air: [{ kind: "drift", inks: ["persimmon-200", "durian-200"], rate: 6, wind: 42, fall: 9, life: 12 }],
		far: () => [slabs(3, inks("persimmon-300", "persimmon-300+persimmon-400", "persimmon-400", "durian-200"), 92), slabs(6, inks("persimmon-400", "persimmon-500", "persimmon-600+lychee-500", "persimmon-300"), 60)],
		places: [
			() => make(232, (g, at) => { mesa(g, at(130), 78, 96, 4, 34); mesa(g, at(30), 22, 42, 6); persimmonTree(g, at(30), line - 38, 70, 4); persimmonTree(g, at(208), line + 1, 82, 7); fallen(g, "persimmon", at(180), line + 1); }, { ...CLAY, seed: 4 }),
			() => make(230, (g, at) => { mesa(g, at(56), 36, 64, 8); mesa(g, at(154), 60, 122, 3); persimmonTree(g, at(102), line + 1, 104, 3); cactus(g, at(208), line, 30); for (const x of [78, 124, 136]) fallen(g, "persimmon", at(x), line + 1); }, { ...CLAY, seed: 7 }),
			() => make(224, (g, at) => { mesa(g, at(44), 18, 76, 2); mesa(g, at(90), 21, 108, 5); mesa(g, at(140), 17, 60, 9); mesa(g, at(184), 23, 88, 1); persimmonTree(g, at(116), line + 1, 90, 5); persimmonTree(g, at(208), line + 1, 58, 2); fallen(g, "persimmon", at(142), line + 1); }, { ...CLAY, seed: 2 }),
		],
	},
	lychee: {
		name: NAMES.lychee, look: {
			sky: ["longan-950", "longan-950+lychee-950", "lychee-950", "lychee-900", "lychee-800", "lychee-600", "lychee-500+persimmon-500", "persimmon-400"],
			sea: ["persimmon-400+lychee-500", "lychee-600", "lychee-800", "lychee-900+mangosteen-900", "lychee-950+mangosteen-950", "longan-950+mangosteen-950"],
			water: ["persimmon-300", "lychee-950", "lychee-600", "lychee-800", "durian-300"],
			cloud: ["longan-900", "longan-800+lychee-900", "longan-700+lychee-800", "longan-600+lychee-600", "lychee-400"],
			sun: ["persimmon-300", "durian-200"], high: 0, stars: 0.2,
		}, ambient: [0.86, 0.62, 0.62], dark: 0.8, afloat: "crust",
		air: [{ kind: "drift", inks: ["longan-500", "longan-600", "rambutan-500"], rate: 24, wind: -8, fall: 14, life: 15 }, { kind: "mote", inks: ["persimmon-400", "durian-300", "lychee-400"], rate: 5, wind: 7, fall: 0, life: 5, rise: 21 }],
		far: () => [
			range({ seed: 5, many: 5, tall: 94, steep: 0.85, crater: 9 }, inks("lychee-800", "lychee-900", "lychee-950", "lychee-700"), col("persimmon-400")),
			range({ seed: 8, many: 8, tall: 44, steep: 0.8, floor: 4 }, inks("longan-800+lychee-900", "lychee-950", "longan-950+lychee-950", "lychee-800")),
		],
		places: [
			() => make(226, (g, at) => { rock(g, at(76), 46, 52, 3, null, ASH); rock(g, at(156), 52, 84, 8, null, ASH); tree(g, at(24), line + 1, 5, "lychee", 1.25, SINGED); tree(g, at(202), line + 1, 3, "lychee", 1.4, SINGED); fallen(g, "lychee", at(112), line + 1, true); fallen(g, "lychee", at(121), line + 1); }, { ...BURNT, seed: 3 }, (s) => { lava(s, (d) => s.x + 74 + Math.sin(d * 0.14) * 3 + d * 0.08, s.y - 48, 58, 7); lava(s, (d) => s.x + 150 + Math.sin(d * 0.1 + 1) * 4 - d * 0.06, s.y - 78, 88, 9); }),
			() => make(262, (g, at) => { volcano(g, at(134), 116, 132, 5); tree(g, at(40), line + 1, 4, "lychee", 1.45, SINGED); tree(g, at(226), line + 1, 7, "lychee", 1.3, SINGED); for (const [x, open] of [[74, false], [84, true], [186, false]] as const) fallen(g, "lychee", at(x), line + 1, open); }, { ...BURNT, seed: 5 }, (s) => { lava(s, (d) => s.x + 126 - d * 0.16 + Math.sin(d * 0.09) * 5, s.y - 130, 140, 8); lava(s, (d) => s.x + 138 + (d / 100) ** 1.7 * 42 + Math.sin(d * 0.13) * 3, s.y - 130, 104, 7); s.light(s.x + 134, s.y - 136, 52, 0.95 + Math.sin(s.clock * 5) * 0.08, col("persimmon-500")); s.spray(s.x + 134, s.y - 134, "smoke", 9); s.spray(s.x + 134, s.y - 134, "ember", 14); }),
			() => make(220, (g, at) => {
				hill(g, at(110), 88, 32, 6, ASH, true);
				for (const [x, t] of [[56, 50], [100, 70], [156, 44]] as const) {
					for (let up = 0; up < t; up++) { const w = Math.max(2, Math.round(7 - up / 12)); const cx = at(x) + Math.round(Math.sin(up / 14) * 3); dot(g, cx, line - 16 - up, col("longan-950"), w, 1); dot(g, cx, line - 16 - up, ASH[4]!); }
					for (const [h, s, long] of [[0.45, -1, 17], [0.62, 1, 15], [0.8, -1, 11], [0.92, 1, 8]] as const) for (let i = 0; i < long; i++) { dot(g, at(x) + s * i + 2, line - 16 - t * h - i * 0.4 - (i * i) / 22, col("longan-950"), 2, i > long * 0.6 ? 1 : 2); }
					// The fire took the leaves and left the lychees.
					for (const [n, h, dx] of [[0, 0.45, -14], [1, 0.62, 14], [2, 0.86, -7]] as const) bunch(g, "lychee", at(x) + dx + 2, line - 20 - t * h - 3, n + x, 4);
				}
			}, { ...BURNT, stony: false, seed: 6 }, (s) => { glows(s, [[78, -10, 30, "persimmon"], [140, -12, 26, "lychee"]]); s.spray(s.x + 78, s.y - 20, "ember", 5); s.spray(s.x + 140, s.y - 20, "ember", 5); }),
		],
	},
	mangosteen: {
		name: NAMES.mangosteen, look: {
			sky: ["longan-950+mangosteen-950", "mangosteen-950", "mangosteen-950", "mangosteen-950+mangosteen-900", "mangosteen-900", "mangosteen-800", "mangosteen-700+blueberry-700", "blueberry-500+mangosteen-500"],
			sea: ["blueberry-500+mangosteen-500", "mangosteen-700+blueberry-700", "mangosteen-800+blueberry-800", "mangosteen-900+blueberry-900", "mangosteen-950", "mangosteen-950+blueberry-950"],
			water: ["pandan-300+blueberry-300", "mangosteen-950", "blueberry-500+pandan-500", "mangosteen-700+blueberry-600", "blueberry-200"],
			cloud: ["mangosteen-900", "mangosteen-800", "mangosteen-700", "mangosteen-600", "mangosteen-400"],
			sun: ["mangosteen-100", "rambutan-50"], high: 1, stars: 1,
		}, ambient: [0.58, 0.56, 0.86], dark: 1, afloat: "jelly",
		air: [{ kind: "mote", inks: ["pandan-300", "pandan-200", "blueberry-200", "durian-200"], rate: 4, wind: 0, fall: 0, life: 8, rise: 5 }],
		far: () => [
			range({ seed: 7, many: 8, tall: 90, steep: 1.5 }, inks("mangosteen-700", "mangosteen-800", "mangosteen-900", "mangosteen-700+blueberry-700")),
			range({ seed: 14, many: 11, tall: 48, steep: 1.7, floor: 5 }, inks("mangosteen-500+blueberry-500", "mangosteen-700", "mangosteen-900", "mangosteen-600+blueberry-600")),
		],
		places: [
			() => make(222, (g, at) => { mushroom(g, at(66), line, 46, 28, "dragonfruit", 1); mushroom(g, at(146), line, 84, 48, "mangosteen", 2); mushroom(g, at(196), line, 28, 17, "blueberry", 3); tree(g, at(22), line + 1, 4, "mangosteen", 1.35, NIGHT); fallen(g, "mangosteen", at(98), line + 1, true); fallen(g, "mangosteen", at(111), line + 1); }, { ...DUSK, seed: 4 }, (s) => glows(s, [[68, -44, 40, "dragonfruit"], [148, -80, 62, "mangosteen"], [198, -26, 28, "blueberry"]])),
			() => make(216, (g, at) => { crystals(g, at(76), line, 3, "blueberry", 1.15); crystals(g, at(168), line, 5, "dragonfruit", 1.5); tree(g, at(114), line + 1, 6, "mangosteen", 1.7, NIGHT); for (const [x, open] of [[84, false], [140, true], [152, false]] as const) fallen(g, "mangosteen", at(x), line + 1, open); }, { ...DUSK, seed: 7 }, (s) => glows(s, [[72, -34, 52, "blueberry"], [164, -48, 62, "dragonfruit"]])),
			() => make(230, (g, at) => { crystals(g, at(46), line, 8, "pandan", 0.9); mushroom(g, at(116), line, 104, 42, "blueberry", 4); mushroom(g, at(170), line, 58, 34, "dragonfruit", 2); tree(g, at(212), line + 1, 3, "mangosteen", 1.15, NIGHT); fallen(g, "mangosteen", at(78), line + 1, true); fallen(g, "mangosteen", at(90), line + 1); }, { ...DUSK, seed: 9 }, (s) => glows(s, [[42, -26, 42, "pandan"], [116, -100, 58, "blueberry"], [172, -54, 46, "dragonfruit"]])),
		],
	},
};
export const LANDS = Object.fromEntries(
	Object.entries(DRAWN).map(([name, land]) => [name, { ...land, fruit: name, far: once(land.far), places: land.places.map(once) }]),
) as Record<LandName, Land>;
