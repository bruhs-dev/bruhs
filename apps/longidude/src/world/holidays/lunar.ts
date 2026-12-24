/** Lunar New Year. Red lanterns and gold on whatever a land has, sky lanterns behind it, a lion at the bay and a dragon in the town. */
import { line } from "../art.ts";
import { foam } from "../fruit.ts";
import { clamp, col, type Ctx, dot, hash } from "../ink.ts";
import type { Stage } from "../place.ts";
import { bulb, type Trim } from "../trim.ts";
import { adrift, drawn, pixels, rising, strand, swags, tangerine, under, wire, wound } from "./kit.ts";

const GOLD = ["durian", "lychee", "durian", "persimmon"];

/** A red lantern on a string that ends at `x`, `y`. `r` is how far it reaches to either side. */
function lamp(g: Ctx, x: number, y: number, r: number, n = 0, string = 1): void {
	const ry = Math.max(2, Math.round(r * 0.82));
	const cap = Math.max(1, Math.round(r * 0.5));
	const [top, cy] = [y + string, y + string + 1 + ry];
	dot(g, x, y, col("longan-950"), 1, string + 1);
	for (let dy = -ry; dy <= ry; dy++) {
		const half = Math.round(r * Math.sqrt(1 - (dy / (ry + 0.7)) ** 2));
		for (let dx = -half; dx <= half; dx++) {
			const u = dx / r;
			// Its ribs, and the flame behind the paper.
			const rib = r > 3 && (Math.abs(Math.abs(dx) - Math.round(half * 0.45)) < 0.5);
			const lit = r > 2 && Math.hypot(u * 1.9, (dy - ry * 0.2) / ry) < 0.55;
			dot(g, x + dx, cy + dy, col(dx === half || dy === ry ? "lychee-800" : lit ? (r > 5 ? (rib ? "persimmon-400" : "durian-300") : "persimmon-400") : rib ? "lychee-700" : u < -0.5 ? "lychee-400" : u > 0.5 ? "lychee-600" : "lychee-500"));
		}
	}
	const band = Math.max(1, Math.round(r * 0.2));
	dot(g, x - cap, top, col("durian-300"), cap * 2 + 1, band); dot(g, x - cap, cy + ry, col("durian-500"), cap * 2 + 1, band);
	const long = Math.max(2, Math.round(r * 0.9));
	dot(g, x, cy + ry + band, col("durian-500"), 1, long); if (r > 3) { dot(g, x - 1, cy + ry + band + 1, col("lychee-500"), 1, long); dot(g, x + 1, cy + ry + band + 1, col("lychee-600"), 1, long); }
	// Every other one is lit from inside, or a string of them would be one bright blur.
	if (n % 2 === 0) bulb(g, x, cy, n, "lychee", true);
}
/** A red envelope on a thread. */
function envelope(g: Ctx, x: number, y: number): void {
	dot(g, x, y, col("durian-500"), 1, 3);
	dot(g, x - 2, y + 3, col("lychee-800"), 6, 8); dot(g, x - 2, y + 3, col("lychee-500"), 5, 7); dot(g, x - 2, y + 3, col("lychee-400"), 5, 1); dot(g, x - 1, y + 4, col("lychee-600"), 3, 1);
	dot(g, x - 1, y + 6, col("durian-300"), 3, 2);
}
/** A blossom, for branches with nothing else on them. */
function bloom(g: Ctx, x: number, y: number, n: number): void {
	const wood = n % 3 ? "dragonfruit" : "lychee";
	dot(g, x - 1, y, col(`${wood}-400`), 3, 1); dot(g, x, y - 1, col(`${wood}-300`), 1, 3); if (n % 2) { dot(g, x - 1, y - 1, col(`${wood}-200`)); dot(g, x + 1, y + 1, col(`${wood}-500`)); }
	dot(g, x, y, col("durian-300"));
}
/** The sign for luck on a square of red paper turned on its corner. It reads the same mirrored, as some of the lands are. */
function luck(g: Ctx, x: number, y: number, r: number): void {
	for (let dy = -r; dy <= r; dy++) { const half = r - Math.abs(dy); dot(g, x - half, y + dy, col("durian-400"), half * 2 + 1, 1); if (half) dot(g, x - half + 1, y + dy, col(dy < 0 ? "lychee-500" : "lychee-600"), half * 2 - 1, 1); }
	pixels(g, x - 2, y - 4, ["..#..", "#####", "..#..", ".###.", ".....", "#####", "#...#", "#####"], { "#": "durian-200" });
}
/** A string of firecrackers, red with gold at both ends. */
function crackers(k: Ctx, x: number, y: number, long: number, clock: number): number {
	const sway = (d: number) => Math.round(Math.sin(clock * 1.7 + d * 0.05) * (d / long) * 2);
	for (let d = 0; d < long; d += 4) {
		const at = x + sway(d);
		dot(k, at, y + d, col("durian-600"), 1, 4);
		for (const side of [-1, 1]) { const left = side < 0 ? at - 4 : at + 1; const low = side < 0 ? 0 : 2; dot(k, left, y + d + low, col("lychee-600"), 4, 3); dot(k, left, y + d + low, col("lychee-400"), 4, 1); dot(k, side < 0 ? left : left + 3, y + d + low, col("durian-300"), 1, 3); }
	}
	return x + sway(long);
}
const RED = { r: "lychee-500", R: "lychee-700", y: "durian-300", Y: "durian-500", w: "rambutan-50", W: "rambutan-300", k: "longan-950", p: "dragonfruit-500", g: "pandan-500", o: "persimmon-500" };
/** A dancing lion's head, looking out at you. Its jaw is apart from it. */
const HEAD = [
	"...........oo...........", "..........oyyo..........", "...ww.....oyyo.....ww...", "..wrrw..wwwyywww..wrrw..", ".wrppRwwrrryyrrrwwRpprw.", ".wrpRwrryyrrrryyrrwRprw.", "..wRwrryggyrryggyrrwRw..", "...wrryyyyyrryyyyyrrw...",
	"..wrrwwwwwwrrwwwwwwrrw..", "..wrwwwwwwwrrwwwwwwwrw..", "..wrwwwkkwwrrwwkkwwwrw..", "..wrwwwkkwwrrwwkkwwwrw..", "..wrrwwwwwoyyowwwwwrrw..", "..wrrrwwwroyyorwwwrrrw..", ".wyrrprrrroooorrrrprryw.", ".wyyrrrrrrrrrrrrrrrryyw.",
	".wwyyyyyyyyyyyyyyyyyyww.",
];
const JAW = [".wkkkkkkkkkkkkkkkkkkkkw.", "..wkrpppppppppppppprkw..", "..wwyyyyyyyyyyyyyyyyww..", "...wwwwwwwwwwwwwwwwww...", "....w.ww.wwwwww.ww.w....", ".....w..w..ww..w..w....."];
const lionHead = () => drawn("lion head", 24, 17, (g) => pixels(g, 0, 0, HEAD, RED));
const lionJaw = () => drawn("lion jaw", 24, 6, (g) => pixels(g, 0, 0, JAW, RED));
/** The lion, `x` the middle of its head and `ground` the row its posts stand on. Two people are in it, and they dance on the tops of the posts. */
function lion(k: Ctx, x: number, ground: number, clock: number): void {
	const base = ground - 19;
	for (const [i, dx] of [-4, 7, 18, 32].entries()) for (let d = 0; d < 19; d++) for (let j = 0; j < 5; j++) dot(k, x + dx - 3 + j, base + d, col(d === 0 ? "durian-200" : Math.floor((d + i * 2) / 4) % 3 === 0 ? ["durian-300", "durian-400", "durian-400", "durian-600", "durian-700"][j]! : ["lychee-400", "lychee-500", "lychee-500", "lychee-700", "lychee-900"][j]!));
	const beat = clock * 3.4;
	const hop = Math.round(Math.max(0, Math.sin(beat)) * 4);
	const bite = Math.sin(beat * 2) > 0 ? 2 : 0;
	const side = Math.round(Math.sin(beat / 2) * 2);
	const leg = (lx: number, up: number) => {
		dot(k, lx - 3, base - 10 - up, col("lychee-600"), 6, 6); dot(k, lx - 3, base - 10 - up, col("lychee-400"), 2, 6);
		dot(k, lx - 4, base - 6 - up, col("rambutan-50"), 7, 2); dot(k, lx + 1, base - 6 - up, col("rambutan-300"), 2, 2); dot(k, lx - 4, base - 4 - up, col("durian-400"), 7, 3); dot(k, lx - 4, base - 2 - up, col("durian-600"), 7, 1);
	};
	leg(x + 18, 0); leg(x + 32, hop > 1 ? 0 : 1); leg(x - 4, hop > 2 ? 2 : 0); leg(x + 6, hop);
	// Its back is one long cloth, gold scales on red with a fringe of wool.
	for (let i = 0; i < 40; i++) {
		const t = i / 39;
		const rise = Math.round(Math.sin(t * Math.PI) * 4 + hop * (1 - t));
		const top = base - 22 - rise + (i > 34 ? (i - 34) * 2 : 0);
		const deep = 13 + (i > 34 ? -(i - 34) : 0);
		for (let d = 0; d < deep; d++) {
			// Round scales, each with a gold rim.
			const [row, u] = [Math.floor(d / 5), (i + (Math.floor(d / 5) % 2) * 4) % 8];
			const rim = d % 5 === (u < 1 || u > 6 ? 1 : u < 2 || u > 5 ? 3 : 4);
			dot(k, x + i, top + d, col(d < 2 ? "rambutan-50" : rim ? "durian-400" : row === 0 ? "lychee-400" : d > deep - 4 ? "lychee-700" : "lychee-500"));
		}
		dot(k, x + i, top + deep, col(i % 2 ? "rambutan-50" : "rambutan-200"), 1, 2 + (i % 3 === 0 ? 1 : 0));
	}
	// A tail that wags.
	for (let i = 0; i < 8; i++) { const up = i * 0.9 + Math.sin(beat + i * 0.4) * 1.5; dot(k, x + 38 + i, base - 15 - up, col(i > 4 ? "rambutan-50" : "lychee-500"), 2, i > 4 ? 4 : 3); if (i > 4) dot(k, x + 38 + i, base - 12 - up, col("rambutan-300"), 2, 1); }
	const [hx, hy] = [Math.round(x - 12 + side), base - 32 - hop];
	k.drawImage(lionJaw(), hx, hy + 15 + bite);
	k.drawImage(lionHead(), hx, hy);
}
/** A dragon of paper and silk, `long` from nose to tail, winding through the air. */
function dragon({ k, clock, light }: Stage, x: number, y: number, long: number): void {
	const at = (d: number): [number, number] => [x + d, y + Math.sin(d * 0.075 - clock * 2.1) * (5 + d * 0.06)];
	// A dark edge, so it stands out from the roofs.
	for (let d = long; d >= 6; d--) { const [px, py] = at(d); const half = Math.max(1, Math.round(6 * Math.min(1, (1 - d / long) * 3.2))) + 1; dot(k, px, py - half, col("lychee-950"), 1, half * 2 + 1); }
	for (let d = long; d >= 6; d--) {
		const [px, py] = at(d);
		const t = d / long;
		const half = Math.max(1, Math.round(6 * Math.min(1, (1 - t) * 3.2)));
		for (let i = -half; i <= half; i++) {
			const scale = (d + Math.abs(i) * 2) % 7 < 2;
			dot(k, px, py + i, col(i === half ? "persimmon-800" : i > half * 0.4 ? (d % 4 < 1 ? "durian-500" : "durian-300") : scale ? "durian-400" : i < -half * 0.5 ? "lychee-400" : i < half * 0.1 ? "lychee-500" : "lychee-700"));
		}
		// A crest down its back.
		if (d % 6 < 3) dot(k, px, py - half - 3 + (d % 6), col("durian-400"), 1, 3 - (d % 6));
		if (d === Math.round(long * 0.3) || d === Math.round(long * 0.62)) for (const [dx, dy] of [[0, 0], [-1, 1], [-2, 2], [-4, 3], [-1, 3], [1, 3]] as const) dot(k, px + dx, py + half + dy, col("durian-500"), 2, 2);
	}
	const [tx, ty] = at(long);
	for (const [dx, dy] of [[0, -3], [2, -5], [4, -6], [1, 0], [3, 0], [5, -1], [0, 3], [2, 5], [4, 6]] as const) dot(k, tx + dx, ty + dy, col("durian-400"), 2, 2);
	const [hx, hy] = at(6);
	k.drawImage(drawn("dragon head", 26, 24, (g) => pixels(g, 0, 0, [
		"................Y.....Y...", "...............Yy....Yy...", "..............Yy....Yy....", ".............Yyr...Yy.....", "...........rrrrrrrYywo....", ".........rrrrrrrrrrrwwoo..", "....rr..rryyyrrrrrrrgwwoo.", "...rrrrrryywwwrrrrrrggwwo.", "..rkrrrrryywkwrrrrrggwwoo.", "..rrrrrrrrrwwwrrryrrgwwwo.", ".yyyrrrrrrrrrrrryyrggwwoo.", "yy.wkwkwkrrrrrrryrrrgwwo..", "y...ppppppkRrrrrrrrggwwoo.", "y..wpwpwppkRrrrrrrrrgwoo..", "...RrRrRrrrRRrrrrrrgwwo...", "....RRRRRRRRRrrrrrrwwo....", "......ww..wwRRrrrwwoo.....", ".......w...wwwwwwwo.......", "............wwwwo.........", ".............ww...........",
	], RED)), Math.round(hx - 20), Math.round(hy - 11));
	for (const d of [8, 50, 92]) { const [lx, ly] = at(d); light(lx, ly, 28, 0.55, col("durian-300")); }
	// The pearl it's after.
	const [px, py] = [Math.round(hx - 34), Math.round(hy - 2 + Math.sin(clock * 2.6) * 4)];
	for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) if (Math.hypot(dx, dy) < 4.4) dot(k, px + dx, py + dy, col(dx + dy < -2 ? "rambutan-50" : dx + dy < 2 ? "durian-200" : "durian-400"));
}
/** A lantern let go into the sky, with its flame under it. */
function loosed(g: Ctx, x: number, y: number, near: number, n: number): void {
	const flick = n % 2 ? "durian-200" : "durian-100";
	if (near > 0.6) {
		for (const [dy, half] of [[0, 2], [1, 3], [2, 4], [3, 4], [4, 4], [5, 4], [6, 3], [7, 3]] as const) { dot(g, x - half, y + dy, col(dy < 3 ? "lychee-500" : dy < 5 ? "persimmon-500" : "persimmon-400"), half * 2 + 1, 1); dot(g, x + half, y + dy, col("lychee-700")); if (dy > 3) dot(g, x - 1, y + dy, col("durian-300"), 3, 1); }
		dot(g, x - 1, y + 8, col(flick), 3, 1);
	} else if (near > 0.3) {
		for (const [dy, half] of [[0, 1], [1, 2], [2, 2], [3, 2], [4, 1]] as const) dot(g, x - half, y + dy, col(dy < 2 ? "lychee-500" : "persimmon-400"), half * 2 + 1, 1);
		dot(g, x, y + 4, col(flick));
	} else { dot(g, x, y, col("lychee-400"), 2, 1); dot(g, x, y + 1, col("durian-300"), 2, 1); }
}
/** A candle inside a block of ice, cut like a lantern. */
function ice(g: Ctx, x: number, base: number, tall: number, n: number): void {
	for (let up = 0; up < tall; up++) {
		const half = up < 2 || up > tall - 3 ? 6 : 5;
		for (let dx = -half; dx <= half; dx++) {
			const glow = Math.hypot(dx / 4, (up - tall * 0.42) / (tall * 0.34));
			dot(g, x + dx, base - 1 - up, col(half === 6 ? (dx < 0 ? "rambutan-50" : "blueberry-200") : dx === half ? "blueberry-500" : dx === -half ? "blueberry-50" : glow < 0.45 ? "durian-200" : glow < 0.8 ? "persimmon-400" : glow < 1.15 ? "lychee-400" : "blueberry-300"));
		}
	}
	bulb(g, x, base - tall / 2, n, "lychee", true);
}
/** Tangerines piled for luck, `x` the middle of the pile. */
function pile(g: Ctx, x: number, base: number): void { for (const [dx, up] of [[-9, 0], [0, 0], [9, 0], [-4, 7], [5, 7], [0, 14]] as const) tangerine(g, x + dx, base - up, 4); }
/** A garland of red and gold round something's neck. */
function lei(g: Ctx, x: number, y: number, half: number): void {
	const many = Math.max(7, Math.round(half * 1.1));
	const big = half > 30 ? 3 : 2;
	for (let i = 0; i <= many; i++) { const u = (i / many) * 2 - 1; const [px, py] = [x + u * half * 0.96, y + (1 - u * u) * half * 0.36]; const wood = i % 3 ? "lychee" : "durian"; dot(g, px - big, py - big + 1, col(`${wood}-700`), big * 2 + 1, big * 2); dot(g, px - big + 1, py - big, col(`${wood}-500`), big * 2 - 1, big * 2); dot(g, px - 1, py - 1, col(`${wood}-300`), big - 1, big - 1); }
}

const lunar: Trim = {
	sky: (g, sky) => rising(sky, 34, (x, y, near, n) => loosed(g, x, y, near, n)),
	tree(g, crown, seed, scale) {
		swags(g, crown, seed, scale, GOLD);
		for (const [i, [x, y]] of under(crown, 21 * Math.max(0.8, scale / 1.4)).entries()) lamp(g, x, y - 2, scale > 1.25 ? 4 : 3, i + seed, 2);
	},
	palm: (g, at, base, tall, seed) => wound(g, at, 6, base, 10, tall - 8, GOLD, seed),
	branches(g, tips, seed) { for (const [i, [x, y]] of tips.entries()) if ((i + seed) % 5 !== 4) envelope(g, x + 4, y + 3 + (i % 2) * 2); },
	pine(g, x, base, tall) {
		for (let i = 0; i < 4; i++) { const up = (tall / 4) * i + 9; const reach = Math.round((1 - (up - 6) / tall) * tall * 0.3 + 4); if (reach < 4) continue; wire(g, [x - reach, base - up - 2], [x + reach, base - up + 1], 3, GOLD, 6, i * 2 + tall); for (const side of [-1, 1]) if (i < 3) lamp(g, x + side * reach, base - up - 1, 2, i); }
	},
	hut(g, { x, base, half, wall }) { strand(g, [x - half - 1, base - wall + 2], [x + half + 1, base - wall + 2], 3, 15, (lx, y, n) => lamp(g, lx, y - 1, 3, n)); },
	door: (g, x, y, r) => luck(g, x, y - 1, r - 4),
	fence: (g, x, base, long) => strand(g, [x, base - 12], [x + long, base - 12], 2, 12, (lx, y, n) => lamp(g, lx, y - 1, 2, n)),
	house(g, x, base, half, peak) {
		for (const side of [-1, 1]) { wire(g, [x, peak], [x + side * (half + 4), base - 30], 5, GOLD, 8, side + 1); lamp(g, x + side * (half + 7), base - 31, 4, side + 1, 2); }
	},
	cactus(g, x, base, tall) {
		tangerine(g, x + 3, base - tall + 1, 5);
		lamp(g, x - 7, base - tall * 0.45 + 1, 3, 1, 1); lamp(g, x + 13, base - tall * 0.32 + 1, 3, 2, 1);
	},
	pyramid(g, x, half, tall) {
		for (let tier = 1; tier < tall / 10 - 1; tier += 2) { const wide = Math.round(half * (1 - (tier * 10) / (tall + 8))); const y = line - tier * 10 - 9; for (const side of [-1, 1]) strand(g, [x + side * 9, y], [x + side * wide, y], 3, 15, (lx, ly, n) => lamp(g, lx, ly - 1, 3, n + tier)); }
		// A carpet down the steps.
		for (let up = 0; up < tall; up++) { dot(g, x - 5, line - 1 - up, col(up % 4 < 2 ? "lychee-500" : "lychee-700"), 10, 1); dot(g, x - 5, line - 1 - up, col("durian-400")); dot(g, x + 4, line - 1 - up, col("durian-500")); }
		for (const side of [-1, 1]) lamp(g, x + side * 11, line - tall - 14, 4, 0, 1);
	},
	igloo(g, x, base, r) {
		for (const side of [-1, 1]) lamp(g, x - r + 12 + side * 14, base - 19, 3, side + 1, 2);
		luck(g, x + Math.round(r * 0.45), base - Math.round(r * 0.46), 6);
	},
	idol(g, x, base, half, tall, cy) {
		lei(g, x, Math.min(base - Math.round(half * 0.42), cy + Math.round(half * 0.86)), half);
		tangerine(g, x, base - tall + 2, Math.min(Math.round(half * 0.4), Math.floor((base - tall - 8) / 2.4)));
	},
	walk: (g, at, long) => { const many = Math.round(long / 25); for (let i = 0; i < many; i++) { const [a, b] = [at(i / many), at((i + 1) / many)]; strand(g, [a[0], a[1] - 9], [b[0], b[1] - 9], 3, 12, (x, y, n) => lamp(g, x, y + 10, 2, n + i), i * 2); } },
	wreck(g, mast, base) {
		strand(g, [mast(114), base - 114], [mast(34) - 46, base - 36], 3, 15, (x, y, n) => lamp(g, x, y - 1, 3, n));
		strand(g, [mast(114), base - 114], [mast(34) + 48, base - 56], 3, 15, (x, y, n) => lamp(g, x, y - 1, 3, n + 1));
	},
	cap: "lychee",
	lantern: (k, x, y) => lamp(k, x, y - 1, 5),
	pole: (up, i) => (Math.floor((up + 60) / 3) % 6 === 0 ? ["durian-200", "durian-400", "durian-600"] : ["lychee-400", "lychee-500", "lychee-700"])[i]!,
	jetty: (k, left, right, top) => { for (const x of [left + 8, Math.round((left + right) / 2), right - 9]) lamp(k, x, top + 4, 3); },
	afloat(k, x, y, n, clock) { adrift(k, drawn("tangerine", 17, 18, (g) => tangerine(g, 7, 18, 6)), x, y, n, clock, foam); },
	places: {
		home(g, at) { pile(g, at(202), line + 2); },
		"pandan 0"(g, at) { pile(g, at(76), line + 2); },
		"blueberry 0"(g, at) { ice(g, at(42), line + 3, 15, 0); ice(g, at(58), line + 3, 11, 1); ice(g, at(136), line + 3, 15, 2); },
		"blueberry 1"(g, at) { ice(g, at(92), line + 3, 15, 0); ice(g, at(150), line + 3, 13, 1); ice(g, at(166), line + 3, 17, 2); },
		// One big enough to fill the hole in the rock.
		"persimmon 0": (g, at) => lamp(g, at(130), line - 64, 21, 0, 3),
		"lychee 2"(g, at) {
			for (const [x, t] of [[56, 50], [100, 70], [156, 44]] as const) for (const [h, s, long] of [[0.45, -1, 17], [0.62, 1, 15], [0.8, -1, 11], [0.92, 1, 8]] as const) for (let i = 3; i < long + 2; i += 3) bloom(g, at(x) + s * i + 2, Math.round(line - 16 - t * h - i * 0.4 - (i * i) / 22) + (hash(i, x) > 0.5 ? -2 : 1), i + x);
		},
		"rambutan 1"(g, at) { strand(g, [at(122), line - 116], [at(86), line - 80], 4, 15, (x, y, n) => lamp(g, x, y - 1, 3, n)); strand(g, [at(134), line - 116], [at(204), line - 30], 8, 16, (x, y, n) => lamp(g, x, y - 1, 3, n)); dot(g, at(204), line - 31, col("persimmon-800"), 2, 34); },
		"coconut 1": (g, at) => pile(g, at(230), line + 2),
		"coconut 2": (g, at) => pile(g, at(184), line + 2),
		finish: (g, at) => lamp(g, at(236), line - 34, 5, 0, 2),
	},
	live: {
		home: ({ k, x, y, clock }) => lion(k, x + 272, y + 2, clock),
		"dragonfruit 1": (stage) => dragon(stage, stage.x + 56, stage.y - 66, 118),
		// Lit from below, and it never quite reaches the top.
		"lychee 0"({ k, x, y, clock, spray, light }) {
			const [px, top] = [x + 112, y - 74];
			dot(k, px - 1, top - 4, col("longan-950"), 3, 78); dot(k, px - 1, top - 4, col("persimmon-700"), 1, 78); dot(k, px - 1, top - 4, col("longan-950"), 14, 3); dot(k, px, top - 4, col("persimmon-600"), 12, 1);
			const long = 52 + Math.round(clamp(Math.sin(clock * 0.5)) * 4);
			const end = crackers(k, px + 10, top - 1, long, clock);
			spray(end, top + long + 2, "ember", 12); spray(end, top + long + 2, "glint", 6);
			light(end, top + long, 22, 0.6 + Math.sin(clock * 21) * 0.15, col("durian-300"));
			if (Math.sin(clock * 23) > 0) for (const [dx, dy] of [[-4, 0], [4, 1], [0, 4], [-3, 4], [3, -3], [0, 0]] as const) dot(k, end + dx, top + long + 1 + dy, col(dx ? "durian-300" : "rambutan-50"), 2, 2);
		},
		// A kite like a goldfish, tied to the island.
		"starfruit 1"({ k, x, y, clock }) {
			const [kx, ky] = [x + 196, Math.round(y - 128 + Math.sin(clock * 1.1) * 3)];
			for (let i = 0; i <= 40; i++) { const t = i / 40; dot(k, x + 179 + (kx - x - 175) * t, y - 78 + (ky + 9 - y + 78) * t + Math.sin(t * Math.PI) * 5, col("rambutan-200")); }
			for (let i = 0; i < 38; i++) {
				const wag = Math.sin(clock * 2.6 - i * 0.22) * (i / 38) * 4;
				const half = i < 18 ? Math.sqrt(1 - ((i - 9) / 10) ** 2) * 8 : 3 + (i - 18) * 0.42;
				for (let d = -Math.round(half); d <= half; d++) { if (i > 24 && Math.abs(d) < (i - 24) * 0.35) continue; dot(k, kx + i, ky + d + wag, col(i < 18 ? ((i + (d & 3)) % 5 === 0 ? "durian-400" : d < -2 ? "lychee-400" : d > 4 ? "durian-300" : "lychee-500") : (i + d) % 4 === 0 ? "durian-300" : "lychee-500")); }
			}
			dot(k, kx + 3, ky - 3, col("rambutan-50"), 4, 4); dot(k, kx + 4, ky - 2, col("longan-950"), 2, 2);
			for (let i = 0; i < 9; i++) dot(k, kx + 6 + i, ky - 8 - Math.sin((i / 8) * Math.PI) * 4, col("durian-400"), 1, 5);
		},
	},
};
export default lunar;
