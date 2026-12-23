// The seven lands again, drawn from cleaner parts, each with its own light, its own air and things afloat.
import { clamp, col, type Ctx, dot, hash, inks, sheet } from "./5-ink.ts";
import { DOWN, fence, GRASS, hut, line, palm, SAND, SIDE, UP } from "./5-islands.ts";
import { ASH, cactus, crystals, DUNE, house, ICE, igloo, type LandName, LANDS as OLD, type Look, mushroom, pine, PLUM, pyramid, RED, ROSE, SNOW } from "./6-lands.ts";
import { bush, cloud, ground, hill, patch, range, rock, skyline, slabs, tree } from "./7-art.ts";

export type { LandName };
/** What a place does while it's looked at: draws what moves, and says where its lights and its spray are. `x` is its
 * left edge and `y` its walking line. */
export interface Stage { k: Ctx; x: number; y: number; clock: number; light: (x: number, y: number, r: number, power: number, ink: string) => void; spray: (x: number, y: number, kind: "mist" | "smoke" | "ember" | "steam", often: number) => void }
export interface Place { art: HTMLCanvasElement; w: number; live?: (stage: Stage) => void }
export interface Air { kind: "drift" | "grain" | "mote"; inks: string[]; /** How many a second over a hundred pixels. */ rate: number; /** Pixels a second. */ wind: number; fall: number; life: number; rise?: number }
export type Afloat = "lily" | "barrel" | "lantern" | "floe" | "log" | "crust" | "jelly";
export interface Land { name: string; look: Look; /** What the land's light does to its colors. */ ambient: [number, number, number]; dark: number; far: () => [HTMLCanvasElement, HTMLCanvasElement]; places: (() => Place)[]; air: Air[]; afloat: Afloat; aurora?: string[]; birds?: boolean }

type Base = Parameters<typeof ground>[4] & { seed: number; open?: boolean };
function make(w: number, paint: (g: Ctx, at: (x: number) => number) => void, base: Base, live?: Place["live"]): Place {
	const [art, g] = sheet(w + SIDE * 2, UP + DOWN);
	paint(g, (x) => x + SIDE);
	ground(g, w, base.seed, base.open ?? false, base);
	return { art, w, live };
}
const DOWNY = inks("dragonfruit-900", "dragonfruit-800", "dragonfruit-600", "dragonfruit-500", "dragonfruit-400", "dragonfruit-300", "dragonfruit-100");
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

export const home = () => make(330, (g, at) => {
	hill(g, at(116), 106, 54, 3);
	tree(g, at(66), line - 38, 3, "durian", 1.55);
	bush(g, at(118), line - 47, 7, 5);
	hut(g, at(174), line + 1, 1.35);
	fence(g, at(222), line + 1, 36);
	tree(g, at(280), line + 1, 8, "lychee", 2.05);
	bush(g, at(246), line + 1, 6, 9);
}, { seed: 3, open: true }, (s) => s.spray(s.x + 192, s.y - 90, "smoke", 5));
export const finish = () => make(246, (g, at) => {
	hill(g, at(134), 98, 40, 9);
	rock(g, at(160), 58, 112, 9, GRASS);
	hill(g, at(96), 70, 34, 4);
	tree(g, at(60), line - 20, 9, "lychee", 1.45);
	tree(g, at(210), line - 8, 11, "durian", 1.4);
	bush(g, at(120), line + 1, 7, 2);
	dot(g, at(160), 40, col("persimmon-800"), 2, 42);
}, { seed: 9 }, ({ k, x, y, clock }) => {
	for (let i = 0; i < 28; i++) {
		const dip = Math.round(Math.sin(clock * 5 - i * 0.4) * Math.min(1.8, i / 8));
		for (let j = 0; j < 17; j++) dot(k, x + 162 + i, y - UP + 41 + j + dip, col(j < 1 ? "durian-100" : j > 14 ? "durian-500" : Math.sin(clock * 5 - i * 0.4) > 0.7 ? "durian-200" : "bruh-base"));
	}
	for (const [i, wide, down, ink] of [[7, 4, 46, "bruh-eye"], [16, 4, 46, "bruh-eye"], [9, 11, 52, "bruh-mouth"]] as const) dot(k, x + 162 + i, y - UP + down, col(ink), wide, 2);
});

export const LANDS: Record<LandName, Land> = {
	pandan: {
		name: "Pandan Bay", look: OLD.pandan.look, ambient: [1.02, 1, 0.97], dark: 0, afloat: "lily", birds: true,
		air: [{ kind: "drift", inks: ["pandan-300", "pandan-400", "durian-300"], rate: 1.3, wind: 20, fall: 15, life: 12 }],
		far: () => [
			range({ seed: 4, many: 7, tall: 88, steep: 0.8, snow: 13 }, inks("blueberry-200", "blueberry-300", "blueberry-400", "blueberry-100")),
			range({ seed: 12, many: 8, tall: 46, steep: 0.62, floor: 5 }, inks("pandan-300", "pandan-400+blueberry-400", "pandan-600+blueberry-500", "pandan-200+blueberry-200")),
		],
		places: [
			() => make(200, (g, at) => { hill(g, at(112), 74, 15, 4, SAND.concat(col("durian-100")), true); palm(g, at(104), line - 9, 104, -20, 4); palm(g, at(132), line - 9, 74, 22, 6); bush(g, at(176), line + 1, 7, 4); bush(g, at(52), line + 1, 5, 7); }, { seed: 4 }),
			() => make(226, (g, at) => { hill(g, at(126), 90, 40, 5); tree(g, at(78), line - 24, 8, "durian", 1.4); tree(g, at(180), line - 22, 5, "lychee", 1.35); tree(g, at(128), line - 6, 6, "dragonfruit", 1.95); fence(g, at(158), line + 1, 45); bush(g, at(48), line + 1, 7, 2); }, { seed: 5 }),
			() => make(220, (g, at) => { rock(g, at(82), 40, 78, 10); rock(g, at(134), 56, 146, 6); tree(g, at(196), line + 1, 6, "lychee", 1.55); bush(g, at(48), line + 1, 7, 6); bush(g, at(168), line + 1, 5, 3); }, { seed: 6, stony: true }, (s) => falls(s, s.x + 122, s.y - 112, s.y + 8, 19)),
		],
	},
	durian: {
		name: "Durian Dunes", look: OLD.durian.look, ambient: [0.98, 0.9, 0.76], dark: 0, afloat: "barrel", birds: true,
		air: [{ kind: "drift", inks: ["durian-200", "durian-300", "persimmon-200"], rate: 44, wind: 78, fall: 20, life: 9 }],
		far: () => [
			range({ seed: 2, many: 6, tall: 74, steep: 0.55, round: true, floor: 14 }, inks("durian-200", "durian-200", "durian-300+persimmon-200", "durian-100")),
			range({ seed: 7, many: 7, tall: 46, steep: 0.5, round: true, floor: 9 }, inks("durian-300", "durian-400", "durian-500+persimmon-400", "durian-200")),
		],
		places: [
			() => make(216, (g, at) => { hill(g, at(118), 90, 28, 5, DUNE, true); palm(g, at(74), line - 16, 78, -14, 2); palm(g, at(98), line - 22, 58, 16, 5); cactus(g, at(158), line - 18, 44); }, { ...SANDY, seed: 5 }),
			() => make(244, (g, at) => { hill(g, at(48), 42, 20, 8, DUNE, true); pyramid(g, at(136), 84, 92); hill(g, at(206), 36, 16, 9, DUNE, true); cactus(g, at(30), line - 12, 32); }, { ...SANDY, seed: 8 }),
			() => make(220, (g, at) => { hill(g, at(138), 78, 56, 3, DUNE, true); hill(g, at(72), 60, 30, 4, DUNE, true); cactus(g, at(62), line - 28, 54); cactus(g, at(178), line - 40, 32); }, { ...SANDY, seed: 3 }),
		],
	},
	dragonfruit: {
		name: "Dragonfruit Town", look: OLD.dragonfruit.look, ambient: [0.66, 0.54, 0.74], dark: 0.75, afloat: "lantern",
		air: [{ kind: "drift", inks: ["dragonfruit-200", "dragonfruit-300", "dragonfruit-100", "dragonfruit-400"], rate: 17, wind: 17, fall: 17, life: 13 }],
		far: () => [
			range({ seed: 9, many: 6, tall: 90, steep: 0.72 }, inks("dragonfruit-500", "dragonfruit-600", "mangosteen-600", "dragonfruit-400")),
			skyline(3, inks("mangosteen-500", "mangosteen-700", "mangosteen-900", "dragonfruit-500+mangosteen-500"), col("durian-300"), 4),
		],
		places: [
			() => make(226, (g, at) => { tree(g, at(36), line + 1, 4, "lychee", 1.35, DOWNY); house(g, at(100), line, 32, 2); house(g, at(178), line, 28, 1, "blueberry"); }, { ...PINK, seed: 2 }, (s) => { windows(s, [[92, -24], [170, -24]]); lamps(s, s.x + 62, s.y - 52, s.x + 206, s.y - 30, 6); }),
			() => make(222, (g, at) => { house(g, at(112), line, 38, 4); bush(g, at(36), line + 1, 9, 3, DOWNY); bush(g, at(192), line + 1, 8, 5, DOWNY); }, { ...PINK, seed: 6 }, (s) => { windows(s, [[96, -24], [128, -24], [112, -46]]); lamps(s, s.x + 16, s.y - 26, s.x + 74, s.y - 42, 3); lamps(s, s.x + 150, s.y - 42, s.x + 210, s.y - 26, 3); }),
			() => make(240, (g, at) => { house(g, at(56), line, 26, 1, "pandan"); house(g, at(124), line, 30, 3); tree(g, at(202), line + 1, 7, "durian", 1.65, DOWNY); }, { ...PINK, seed: 7 }, (s) => { windows(s, [[56, -24], [124, -24], [124, -44]]); lamps(s, s.x + 30, s.y - 30, s.x + 160, s.y - 48, 6); }),
		],
	},
	blueberry: {
		name: "Blueberry Ice", look: OLD.blueberry.look, ambient: [0.9, 0.96, 1.05], dark: 0.25, afloat: "floe", aurora: inks("pandan-300", "pandan-400+blueberry-400", "blueberry-500", "mangosteen-500"),
		air: [{ kind: "drift", inks: ["rambutan-50", "rambutan-50", "blueberry-100"], rate: 84, wind: 12, fall: 21, life: 13 }],
		far: () => [
			range({ seed: 11, many: 7, tall: 94, steep: 1.25, snow: 26 }, inks("blueberry-300", "blueberry-400", "blueberry-500", "blueberry-200")),
			range({ seed: 6, many: 9, tall: 52, steep: 1, snow: 17, floor: 5 }, inks("blueberry-200", "blueberry-400", "blueberry-600", "blueberry-100")),
		],
		places: [
			() => make(222, (g, at) => { rock(g, at(152), 56, 92, 3, SNOW, ICE, 1.6); rock(g, at(80), 42, 48, 7, SNOW, ICE, 1.4); }, { ...COLD, stony: true, seed: 4 }),
			() => make(238, (g, at) => { hill(g, at(150), 82, 26, 6, SNOW, true); pine(g, at(120), line - 18, 58); pine(g, at(154), line - 24, 80); pine(g, at(186), line - 14, 50); igloo(g, at(62), line, 27); }, { ...COLD, seed: 6 }, (s) => s.light(s.x + 42, s.y - 7, 15, 0.6, col("persimmon-500"))),
			() => make(230, (g, at) => { rock(g, at(76), 38, 116, 9, SNOW, ICE, 1.6); rock(g, at(146), 62, 64, 5, SNOW, ICE, 1.5); pine(g, at(208), line, 40); }, { ...COLD, stony: true, seed: 9 }),
		],
	},
	persimmon: {
		name: "Persimmon Canyon", look: OLD.persimmon.look, ambient: [1, 0.88, 0.84], dark: 0.1, afloat: "log", birds: true,
		air: [{ kind: "drift", inks: ["persimmon-200", "durian-200"], rate: 6, wind: 42, fall: 9, life: 12 }],
		far: () => [slabs(3, inks("persimmon-300", "persimmon-300+persimmon-400", "persimmon-400", "durian-200"), 92), slabs(6, inks("persimmon-400", "persimmon-500", "persimmon-600+lychee-500", "persimmon-300"), 60)],
		places: [
			() => make(232, (g, at) => { mesa(g, at(130), 78, 96, 4, 34); mesa(g, at(30), 22, 42, 6); }, { ...CLAY, seed: 4 }),
			() => make(230, (g, at) => { mesa(g, at(56), 36, 64, 8); mesa(g, at(154), 60, 122, 3); cactus(g, at(100), line, 38); }, { ...CLAY, seed: 7 }),
			() => make(224, (g, at) => { mesa(g, at(44), 18, 76, 2); mesa(g, at(90), 21, 108, 5); mesa(g, at(140), 17, 60, 9); mesa(g, at(184), 23, 88, 1); cactus(g, at(116), line, 26); }, { ...CLAY, seed: 2 }),
		],
	},
	lychee: {
		name: "Lychee Volcano", look: OLD.lychee.look, ambient: [0.86, 0.62, 0.62], dark: 0.8, afloat: "crust",
		air: [{ kind: "drift", inks: ["longan-500", "longan-600", "rambutan-500"], rate: 24, wind: -8, fall: 14, life: 15 }, { kind: "mote", inks: ["persimmon-400", "durian-300", "lychee-400"], rate: 5, wind: 7, fall: 0, life: 5, rise: 21 }],
		far: () => [
			range({ seed: 5, many: 5, tall: 94, steep: 0.85, crater: 9 }, inks("lychee-800", "lychee-900", "lychee-950", "lychee-700"), col("persimmon-400")),
			range({ seed: 8, many: 8, tall: 44, steep: 0.8, floor: 4 }, inks("longan-800+lychee-900", "lychee-950", "longan-950+lychee-950", "lychee-800")),
		],
		places: [
			() => make(226, (g, at) => { rock(g, at(76), 46, 52, 3, null, ASH); rock(g, at(156), 52, 84, 8, null, ASH); }, { ...BURNT, seed: 3 }, (s) => { lava(s, (d) => s.x + 74 + Math.sin(d * 0.14) * 3 + d * 0.08, s.y - 48, 58, 7); lava(s, (d) => s.x + 150 + Math.sin(d * 0.1 + 1) * 4 - d * 0.06, s.y - 78, 88, 9); }),
			() => make(262, (g, at) => volcano(g, at(134), 116, 132, 5), { ...BURNT, seed: 5 }, (s) => { lava(s, (d) => s.x + 126 - d * 0.16 + Math.sin(d * 0.09) * 5, s.y - 130, 140, 8); lava(s, (d) => s.x + 138 + (d / 100) ** 1.7 * 42 + Math.sin(d * 0.13) * 3, s.y - 130, 104, 7); s.light(s.x + 134, s.y - 136, 52, 0.95 + Math.sin(s.clock * 5) * 0.08, col("persimmon-500")); s.spray(s.x + 134, s.y - 134, "smoke", 9); s.spray(s.x + 134, s.y - 134, "ember", 14); }),
			() => make(220, (g, at) => {
				hill(g, at(110), 88, 32, 6, ASH, true);
				for (const [x, t] of [[56, 50], [100, 70], [156, 44]] as const) {
					for (let up = 0; up < t; up++) { const w = Math.max(2, Math.round(7 - up / 12)); const cx = at(x) + Math.round(Math.sin(up / 14) * 3); dot(g, cx, line - 16 - up, col("longan-950"), w, 1); dot(g, cx, line - 16 - up, ASH[4]!); }
					for (const [h, s, long] of [[0.45, -1, 17], [0.62, 1, 15], [0.8, -1, 11], [0.92, 1, 8]] as const) for (let i = 0; i < long; i++) { dot(g, at(x) + s * i + 2, line - 16 - t * h - i * 0.4 - (i * i) / 22, col("longan-950"), 2, i > long * 0.6 ? 1 : 2); }
				}
			}, { ...BURNT, stony: false, seed: 6 }, (s) => { glows(s, [[78, -10, 30, "persimmon"], [140, -12, 26, "lychee"]]); s.spray(s.x + 78, s.y - 20, "ember", 5); s.spray(s.x + 140, s.y - 20, "ember", 5); }),
		],
	},
	mangosteen: {
		name: "Mangosteen Night", look: OLD.mangosteen.look, ambient: [0.58, 0.56, 0.86], dark: 1, afloat: "jelly",
		air: [{ kind: "mote", inks: ["pandan-300", "pandan-200", "blueberry-200", "durian-200"], rate: 4, wind: 0, fall: 0, life: 8, rise: 5 }],
		far: () => [
			range({ seed: 7, many: 8, tall: 90, steep: 1.5 }, inks("mangosteen-700", "mangosteen-800", "mangosteen-900", "mangosteen-700+blueberry-700")),
			range({ seed: 14, many: 11, tall: 48, steep: 1.7, floor: 5 }, inks("mangosteen-500+blueberry-500", "mangosteen-700", "mangosteen-900", "mangosteen-600+blueberry-600")),
		],
		places: [
			() => make(222, (g, at) => { mushroom(g, at(66), line, 46, 28, "dragonfruit", 1); mushroom(g, at(146), line, 84, 48, "mangosteen", 2); mushroom(g, at(196), line, 28, 17, "blueberry", 3); }, { ...DUSK, seed: 4 }, (s) => glows(s, [[68, -44, 40, "dragonfruit"], [148, -80, 62, "mangosteen"], [198, -26, 28, "blueberry"]])),
			() => make(216, (g, at) => { crystals(g, at(76), line, 3, "blueberry", 1.15); crystals(g, at(148), line, 5, "dragonfruit", 1.5); }, { ...DUSK, seed: 7 }, (s) => glows(s, [[72, -34, 52, "blueberry"], [144, -48, 62, "dragonfruit"]])),
			() => make(230, (g, at) => { crystals(g, at(46), line, 8, "pandan", 0.9); mushroom(g, at(116), line, 104, 42, "blueberry", 4); mushroom(g, at(176), line, 58, 34, "dragonfruit", 2); }, { ...DUSK, seed: 9 }, (s) => glows(s, [[42, -26, 42, "pandan"], [116, -100, 58, "blueberry"], [178, -54, 46, "dragonfruit"]])),
		],
	},
};
export { cloud, GRASS };
