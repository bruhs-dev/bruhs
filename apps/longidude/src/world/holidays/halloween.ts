/** Halloween. Jack-o'-lanterns with the Bruh's own face, lights in three colors, bats, and a few guests nobody asked. */
import { line } from "../art.ts";
import { foam } from "../fruit.ts";
import { clamp, col, type Ctx, dot, hash } from "../ink.ts";
import type { Stage } from "../place.ts";
import { bulb, type Trim } from "../trim.ts";
import autumn from "./autumn.ts";
import { adrift, bruhFace, drawn, pixels, strand, swags, under, wire, wound } from "./kit.ts";

const LIGHTS = ["persimmon", "mangosteen", "pandan", "persimmon"];

/** A pumpkin with a light in it and the logo's face cut out of it. `r` is how far it reaches to either side. */
function jack(g: Ctx, x: number, base: number, r: number, n = 0): void {
	const ry = Math.round(r * 0.84);
	const y = base - ry;
	for (let dy = -ry; dy <= ry; dy++) for (let dx = -r; dx <= r; dx++) {
		const d = Math.hypot(dx / (r + 0.3), dy / (ry + 0.3));
		if (d > 1) continue;
		// Its ribs are narrower toward the sides.
		const u = Math.asin(clamp(dx / (r + 0.3) / Math.sqrt(Math.max(0.04, 1 - (dy / (ry + 1)) ** 2)), -1, 1)) / Math.PI;
		const rib = r > 3 && Math.abs(((u * (r > 8 ? 7 : 5) + 9.5) % 1) - 0.5) > 0.4;
		const light = -(dx + dy * 0.9) / r;
		dot(g, x + dx, y + dy, col(`persimmon-${d > 0.88 && dx + dy > 0 ? 800 : rib ? 700 : light > 0.65 ? 300 : light > -0.25 ? 400 : light > -0.85 ? 500 : 600}`));
	}
	const s = Math.max(1, Math.round(r / 5));
	dot(g, x - s, y - ry - s * 2, col("pandan-800"), s * 2, s * 2 + 1); dot(g, x - s, y - ry - s * 2, col("pandan-600"), s, s * 2); dot(g, x, y - ry - s * 3, col("pandan-700"), s * 2, s);
	const thick = Math.max(1, Math.round(r * 0.19));
	if (r > 6) bruhFace(g, x, y - 1, r * 0.96, "persimmon-900", "persimmon-900", thick + 1);
	bruhFace(g, x, y, r * 0.96, "durian-200", "durian-200", thick);
	bulb(g, x, y, n, "persimmon", true);
}
/** A ghost with the logo's face. `y` is the middle of its head. */
function ghost(k: Ctx, x: number, y: number, r: number, clock: number, n = 0): void {
	const long = Math.round(r * 1.7);
	for (let dy = -r; dy <= long; dy++) {
		const half = dy < 0 ? Math.round(r * Math.sqrt(1 - (dy / (r + 0.4)) ** 2)) : Math.round(r + dy * 0.08);
		const lean = Math.round(Math.sin(clock * 1.8 + n + dy * 0.14) * (Math.max(0, dy) / long) * 2);
		for (let dx = -half; dx <= half; dx++) {
			// Its hem is in points that ripple.
			if (dy > long - 4 && Math.sin((dx + clock * 5 + n * 3) * (7 / r)) * 2 + 2 < dy - long + 3.4) continue;
			const u = dx / r;
			dot(k, x + dx + lean, y + dy, col(dx === half || (dy > long - 3 && u > 0) ? "blueberry-300" : u > 0.45 ? "blueberry-200" : u > 0.1 && dy > r * 0.4 ? "blueberry-100" : "rambutan-50"));
		}
	}
	for (const side of [-1, 1]) { const up = Math.round(Math.sin(clock * 2.4 + n + side) * 1.5); dot(k, x + side * (r + 1) - 1, y + r * 0.55 - up, col(side < 0 ? "rambutan-50" : "blueberry-200"), 3, 4); }
	bruhFace(k, x, y, r, "longan-950", "longan-950", Math.max(1, Math.round(r * 0.18)));
}
/** A bat, with its wings up or down. */
function bat(g: Ctx, x: number, y: number, up: boolean, ink: string, big = false): void {
	const rows = big
		? up ? ["#...........#", "##..#...#..##", "###.#####.###", "#############", ".#.#######.#.", "....#####....", "......#......"] : ["....#...#....", "....#####....", "..#########..", ".###########.", "####.###.####", "##....#....##", "#...........#"]
		: up ? ["#.....#", "##.#.##", ".#####.", "...#..."] : ["..#.#..", ".#####.", "##.#.##", "#.....#"];
	pixels(g, Math.round(x - rows[0]!.length / 2), Math.round(y), rows, { "#": ink });
}
/** A pointed hat for a head `w` wide. Its brim is on row `base`. */
function pointed(g: Ctx, x: number, base: number, w: number): void {
	const tall = Math.min(Math.round(w * 0.95), base - 6);
	const brim = Math.max(2, Math.round(w * 0.09));
	for (let up = 0; up < tall; up++) {
		const t = up / tall;
		const half = Math.max(1, Math.round(w * 0.36 * (1 - t) ** 0.85));
		const lean = t > 0.6 ? Math.round((t - 0.6) ** 1.4 * w * 0.7) : 0;
		const band = t > 0.06 && t < 0.24;
		for (let dx = -half; dx <= half; dx++) { const u = dx / half; dot(g, x + dx + lean, base - up, col(band ? (u < 0.4 ? "persimmon-500" : "persimmon-700") : u < -0.6 ? "mangosteen-600" : u < 0.3 ? "mangosteen-800" : "mangosteen-900")); }
	}
	const [bw, by, bh] = [Math.max(3, Math.round(w * 0.16)), base - tall * 0.24, Math.max(2, Math.round(tall * 0.18))];
	dot(g, x - (bw >> 1), by, col("durian-300"), bw, bh); if (bw > 4) dot(g, x - (bw >> 1) + 2, by + 2, col("mangosteen-800"), bw - 4, bh - 4);
	const reach = Math.round(w * 0.64);
	for (let dx = -reach; dx <= reach; dx++) for (let d = 0; d < brim; d++) dot(g, x + dx, base + d + (Math.abs(dx) > reach * 0.8 ? 1 : 0), col(d === 0 ? "mangosteen-600" : "mangosteen-900"));
}
/** A spider's web from a middle, `r` across. `open` says where there's room for it. */
function web(g: Ctx, x: number, y: number, r: number, open: (dx: number, dy: number) => boolean = () => true): void {
	const put = (dx: number, dy: number) => { if (open(dx, dy)) dot(g, x + dx, y + dy, col("rambutan-100")); };
	const SPOKES = 10;
	for (let i = 0; i < SPOKES; i++) { const a = (i / SPOKES) * Math.PI * 2 + 0.2; for (let d = 0; d < r; d++) put(Math.cos(a) * d, Math.sin(a) * d); }
	for (let ringed = r * 0.22; ringed < r; ringed += r * 0.2) for (let i = 0; i < SPOKES; i++) {
		const [a, b] = [(i / SPOKES) * Math.PI * 2 + 0.2, ((i + 1) / SPOKES) * Math.PI * 2 + 0.2];
		const n = Math.ceil(ringed);
		for (let j = 0; j <= n; j++) { const t = j / n; const dip = 1 - Math.sin(t * Math.PI) * 0.13; put(((Math.cos(a) * (1 - t)) + Math.cos(b) * t) * ringed * dip, (Math.sin(a) * (1 - t) + Math.sin(b) * t) * ringed * dip); }
	}
}
/** Two eyes in the dark. */
function eyes(g: Ctx, x: number, y: number, n: number, wood = "pandan"): void {
	for (const dx of [-3, 1]) { dot(g, x + dx, y, col(`${wood}-300`), 2, 2); dot(g, x + dx + 1, y, col(`${wood}-600`), 1, 2); }
	bulb(g, x, y, n, wood, true);
}
const spider = (k: Ctx, x: number, top: number, y: number) => {
	for (let d = top; d < y; d++) dot(k, x, d, col("rambutan-200"));
	dot(k, x - 3, y, col("longan-950"), 7, 5); dot(k, x - 2, y - 1, col("longan-950"), 5, 7); dot(k, x - 2, y, col("mangosteen-700"), 2, 2);
	for (const side of [-1, 1]) for (const [i, dy] of [-2, 0, 3, 5].entries()) { dot(k, x + side * 4, y + dy + (i < 2 ? 1 : 0), col("longan-950")); dot(k, x + side * 5, y + dy, col("longan-950")); dot(k, x + side * 6, y + dy + (i < 2 ? -1 : 1), col("longan-950")); }
	dot(k, x - 1, y + 3, col("lychee-400")); dot(k, x + 1, y + 3, col("lychee-400"));
};
/** Ghosts that wander round a place. Each has a spot it keeps coming back to. */
const haunt = (...all: readonly (readonly [x: number, up: number, r: number])[]) => ({ k, x, y, clock, light }: Stage) => {
	for (const [i, [dx, up, r]] of all.entries()) {
		const [gx, gy] = [Math.round(x + dx + Math.sin(clock * 0.5 + i * 2.4) * 7), Math.round(y - up + Math.sin(clock * 1.3 + i * 1.9) * 3)];
		ghost(k, gx, gy, r, clock, i);
		light(gx, gy + 3, r * 3, 0.55, col("blueberry-200"));
	}
};

const halloween: Trim = {
	// Halloween is in the autumn.
	almond: autumn.almond!,
	air: autumn.air!,
	sky(g, { w, head, horizon, clock, still, dark }) {
		const ink = dark > 0.5 ? "mangosteen-400" : dark > 0.2 ? "mangosteen-950" : "mangosteen-900";
		const [top, low] = [Math.max(head + 12, horizon - 165), horizon - 40];
		for (let i = 0; i < Math.max(5, Math.round(w / 38)); i++) {
			const fast = 16 + hash(i, 4) * 16;
			const all = ((still ? 0 : clock) * fast) / (w + 40) + hash(i, 6);
			const [turn, t] = [Math.floor(all), all % 1];
			const x = (i % 2 ? t : 1 - t) * (w + 40) - 20;
			bat(g, x, top + (low - top) * hash(i, turn + 8) + Math.sin(t * 22 + i) * 7, Math.sin((still ? i : clock * 11 + i * 2)) > 0, ink, i % 3 === 0);
		}
	},
	tree(g, crown, seed, scale) {
		swags(g, crown, seed, scale, LIGHTS);
		for (const [i, [x, y]] of under(crown, 25).entries()) if (i % 2) jack(g, x, y + 9, 4, i); else { dot(g, x, y - 2, col("longan-950"), 1, 5); bat(g, x, y + 2, false, "mangosteen-950"); }
	},
	palm: (g, at, base, tall, seed) => wound(g, at, 6, base, 10, tall - 8, LIGHTS, seed),
	branches(g, tips, seed) { for (const [i, [x, y]] of tips.entries()) { const next = tips[i + 1]; if (next) wire(g, [x, y - 1], [next[0], next[1] - 1], 5, LIGHTS, 7, i + seed); } },
	pine(g, x, base, tall) {
		for (let i = 0; i < 4; i++) { const up = (tall / 4) * i + 9; const reach = Math.round((1 - (up - 6) / tall) * tall * 0.3 + 4); if (reach > 3) wire(g, [x - reach, base - up - 2], [x + reach, base - up + 1], 3, LIGHTS, 6, i * 2 + tall); }
		jack(g, x, base - tall - 3, tall > 60 ? 6 : 4);
	},
	hut(g, { x, base, half, wall, sill }) {
		strand(g, [x - half - 1, base - wall + 2], [x + half + 1, base - wall + 2], 3, 12, (lx, y) => bat(g, lx, y - 1, false, "mangosteen-950"));
		jack(g, sill.x + (sill.w >> 1), sill.y, 4);
	},
	door: (g, x, y, r) => { web(g, x, y, r - 1, (dx, dy) => Math.hypot(dx, dy) < r - 2); },
	fence(g, x, base, long) { for (let i = 0; i <= long; i += 18) jack(g, x + i + 1, base - 10, 5, i); },
	house(g, x, base, half, peak) { for (const side of [-1, 1]) wire(g, [x, peak], [x + side * (half + 4), base - 12], 5, LIGHTS, 8, side + 1); pointed(g, x, peak + 3, 15); },
	cactus(g, x, base, tall) { pointed(g, x + 3, base - tall - 1, 17); bruhFace(g, x + 3, base - tall + 11, 7, "longan-950"); jack(g, x + 14, base + 1, 6); },
	pyramid(g, x, half, tall) {
		for (let tier = 1; tier < tall / 10; tier += 2) { const wide = Math.round(half * (1 - (tier * 10) / (tall + 8))); const y = line - tier * 10 - 9; for (const side of [-1, 1]) wire(g, [x + side * 9, y], [x + side * wide, y], 4, LIGHTS, 8, tier); }
		eyes(g, x, line - tall - 7, 0);
		for (const side of [-1, 1]) for (const up of [0, 2, 4]) jack(g, x + side * 14, line - up * 10 - (up ? 0 : -2), 5, up);
	},
	igloo(g, x, base, r) {
		for (let i = 0; i < 9; i++) { const a = Math.PI * (i / 8); bulb(g, x - r + 12 - Math.cos(a) * 14, base - 2 - Math.sin(a) * 17, i, LIGHTS[i % LIGHTS.length]!); }
		eyes(g, x - r + 13, base - 9, 0); jack(g, x + 14, base + 3, 7);
	},
	idol: (g, x, base, half, tall) => pointed(g, x, base - tall + Math.round(half * 0.3), Math.round(half * 1.55)),
	walk: (g, at, long) => { const many = Math.round(long / 25); for (let i = 0; i < many; i++) { const [a, b] = [at(i / many), at((i + 1) / many)]; wire(g, [a[0], a[1] - 9], [b[0], b[1] - 9], 4, LIGHTS, 7, i * 2); } },
	wreck(g, mast, base) {
		wire(g, [mast(114), base - 114], [mast(34) - 46, base - 36], 3, ["pandan"], 8);
		wire(g, [mast(114), base - 114], [mast(34) + 48, base - 56], 3, ["pandan"], 8, 2);
		eyes(g, mast(34) - 8, base - 18, 0); eyes(g, mast(34) + 2, base - 14, 1);
	},
	cap: "pandan",
	lantern: (k, x, y, n) => jack(k, x, y + 11, 6, n),
	pole: (up, i) => (Math.floor((up + i * 1.5 + 60) / 5) % 2 ? ["persimmon-400", "persimmon-500", "persimmon-700"] : ["mangosteen-700", "mangosteen-900", "mangosteen-950"])[i]!,
	jetty(k, left, right, top) { for (const x of [left + 6, right - 7]) jack(k, x, top + 13, 4); wire(k, [left + 8, top + 4], [right - 9, top + 4], 3, LIGHTS); },
	afloat(k, x, y, n, clock) { adrift(k, drawn("jack", 21, 20, (g) => jack(g, 10, 20, 9)), x, y, n, clock, foam); },
	places: {
		home(g, at) {
			autumn.places?.home?.(g, at);
			jack(g, at(197), line + 2, 8, 0); jack(g, at(209), line + 3, 5, 1);
			jack(g, at(297), line + 3, 11, 2); jack(g, at(313), line + 3, 6, 3); jack(g, at(266), line + 3, 7, 1);
		},
		"pandan 1": (g, at) => { autumn.places?.["pandan 1"]?.(g, at); jack(g, at(116), line + 3, 8, 0); },
		"persimmon 0"(g, at) { web(g, at(130), line - 32, 40, (dx, dy) => Math.hypot(dx / 33, (dy - 30) / 60) < 1 && dy < 31); },
		"lychee 2"(g, at) { for (const [x, tall] of [[56, 50], [100, 70], [156, 44]] as const) { wound(g, (up) => at(x) + 2 + Math.sin(up / 14) * 3, 6, line - 16, 6, tall - 4, LIGHTS, x); } bat(g, at(38), line - 38, false, "longan-950", true); jack(g, at(128), line - 28, 7); },
		"longan 0": (g, at) => { jack(g, at(94), line + 2, 7); jack(g, at(192), line + 2, 6, 1); },
		"longan 1": (g, at) => { jack(g, at(126), line + 2, 8); jack(g, at(222), line + 2, 6, 1); },
		"longan 2": (g, at) => { eyes(g, at(139), line - 17, 0, "durian"); jack(g, at(70), line + 2, 6); },
		"rambutan 1": (g, at) => { jack(g, at(150), line - 18, 6); },
		"coconut 2"(g, at) { jack(g, at(184), line + 2, 7); jack(g, at(214), line + 2, 5, 1); },
		"dragonfruit 0": (g, at) => jack(g, at(140), line + 2, 7),
		"starfruit 1": (g, at) => jack(g, at(122), line - 76, 6),
		"mangosteen 1": (g, at) => jack(g, at(196), line + 2, 8),
		finish(g, at) { jack(g, at(232), line + 1, 8); jack(g, at(84), line + 2, 6, 1); },
	},
	live: {
		home: haunt([128, 62, 9], [240, 66, 7]),
		"pandan 1": haunt([8, 56, 8]),
		"durian 2": haunt([96, 74, 8]),
		"dragonfruit 1": haunt([170, 78, 8]),
		"blueberry 0": haunt([112, 64, 9]),
		"blueberry 1": haunt([92, 52, 8]),
		"rambutan 1": haunt([84, 90, 9], [172, 66, 7]),
		"longan 1": haunt([142, 100, 8]),
		"jackfruit 2": haunt([128, 60, 8]),
		// The captain never left.
		"coconut 1": haunt([198, 88, 11]),
		"mangosteen 0": haunt([106, 66, 8]),
		"persimmon 0": ({ k, x, y, clock }) => spider(k, x + 142, y - 62, Math.round(y - 34 + Math.sin(clock * 0.8) * 9)),
		// Something is cooking.
		"lychee 0"({ k, x, y, clock, spray, light }) {
			const cx = x + 112;
			for (const side of [-1, 1]) for (let i = 0; i < 34; i++) dot(k, cx + side * (17 - i * 0.5), y + 1 - i, col(side < 0 ? "persimmon-700" : "persimmon-900"), 2, 1);
			dot(k, cx, y - 34, col("longan-950"), 1, 14);
			for (let dy = 0; dy < 17; dy++) { const half = Math.round(12 * Math.sqrt(1 - ((dy - 5) / 13) ** 2)); for (let dx = -half; dx <= half; dx++) dot(k, cx + dx, y - 20 + dy, col(dx < -half * 0.6 ? "longan-600" : dx > half * 0.5 ? "longan-950" : "longan-900")); }
			dot(k, cx - 13, y - 21, col("longan-700"), 27, 2); dot(k, cx - 11, y - 22, col("pandan-400"), 23, 1);
			for (let i = 0; i < 5; i++) { const t = (clock * (0.7 + hash(i, 2) * 0.5) + hash(i, 5)) % 1; const r = t < 0.6 ? 1 : 2; dot(k, cx - 9 + i * 4, y - 22 - t * 5 - r, col(i % 2 ? "pandan-300" : "pandan-500"), r + 1, r + 1); }
			for (let i = 0; i < 9; i++) { const up = 2 + Math.abs(Math.sin(clock * 9 + i * 1.7)) * 5; dot(k, cx - 9 + i * 2, y + 1 - up, col(i % 3 ? "persimmon-400" : "durian-300"), 2, Math.round(up)); }
			spray(cx, y - 26, "spore", 5);
			light(cx, y - 24, 30, 0.6 + Math.sin(clock * 4) * 0.08, col("pandan-400"));
		},
		// It's only waiting for whoever rode it here.
		"starfruit 1"({ k, x, y, clock }) {
			const [bx, by] = [x + 191, Math.round(y - 96 + Math.sin(clock * 1.4) * 3)];
			for (let i = 0; i < 40; i++) dot(k, bx + i, by - i * 0.14, col(i % 9 === 0 ? "persimmon-800" : "persimmon-500"), 1, 2);
			for (let i = 0; i < 15; i++) { const half = 2 + i * 0.36; for (let d = -Math.round(half); d <= half; d++) dot(k, bx - i, by + d + 1 + i * 0.14, col((d * 3 + i) % 4 === 0 ? "durian-700" : d < 0 ? "durian-400" : "durian-500")); }
			dot(k, bx - 3, by - 2, col("lychee-600"), 2, 7);
			pixels(k, bx + 13, by - 15, ["#.....#..", "##...##..", "#######..", "#y###y#..", "#######..", ".#####...", "..#####..", "..######.", ".#######.", ".#######.", ".########", "..##.##.#"], { "#": "longan-950", y: "durian-300" });
		},
	},
};
export default halloween;
