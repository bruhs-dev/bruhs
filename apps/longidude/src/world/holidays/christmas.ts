/** Christmas. Lights and greenery on whatever a land has, and one thing in each that no other land has. */
import { line } from "../art.ts";
import { foam } from "../fruit.ts";
import { col, type Ctx, dot, hash } from "../ink.ts";
import { bulb, type Trim } from "../trim.ts";
import { adrift, drawn, garland, gift, loops, scarf, snowBruh, star, swags, wire, wound, wreath } from "./kit.ts";

const LIGHTS = ["lychee", "durian", "pandan", "blueberry", "dragonfruit"];
const PAPERS = [["lychee", "durian"], ["pandan", "lychee"], ["blueberry", "rambutan"], ["mangosteen", "durian"]] as const;

/** A hat `w` wide at the brim, which sits on row `base` and flops over to the left. */
function santa(g: Ctx, x: number, base: number, w: number): void {
	const brim = Math.max(3, Math.round(w * 0.2));
	// There's only so much sheet over a tall head, so its hat is a squatter one.
	const tall = Math.min(Math.round(w * 0.92), Math.round((base - brim - w * 0.12 - 5) / 0.97));
	const spine = (t: number): [number, number] => [x - w * 0.5 * Math.max(0, t - 0.25) ** 1.5 * 1.35, base - brim - tall * Math.sin(t * Math.PI * 0.62)];
	for (let i = 0; i <= tall * 3; i++) {
		const t = i / (tall * 3);
		const [cx, cy] = spine(t);
		const half = Math.max(1, w * 0.44 * (1 - t) ** 0.72);
		for (let dx = -half; dx < half; dx++) {
			const u = dx / half;
			const fold = Math.abs(u - 0.18 + t * 0.5) < 0.1 && w > 18;
			dot(g, cx + dx, cy, col(u < -0.72 ? "lychee-400" : fold ? "lychee-700" : u < 0.35 ? "lychee-500" : u < 0.78 ? "lychee-600" : "lychee-800"), 1, 2);
		}
	}
	const puff = (px: number, py: number, rx: number, ry: number) => {
		for (let dy = -ry; dy <= ry; dy++) for (let dx = -rx; dx <= rx; dx++) {
			if ((dx / rx) ** 2 + (dy / ry) ** 2 + (w > 18 ? (hash((dx + 90) >> 1, (dy + 90) >> 1) - 0.5) * 0.24 : 0) > 1.05) continue;
			const light = -dy / ry - (dx / rx) * 0.5;
			dot(g, px + dx, py + dy, col(light > -0.2 ? "rambutan-50" : light > -0.85 ? "rambutan-200" : "rambutan-300"));
		}
	};
	const [ex, ey] = spine(1);
	const pom = Math.max(2, Math.round(w * 0.12));
	puff(Math.round(ex), Math.round(ey) + 1, pom, pom);
	puff(Math.round(x), Math.round(base - brim / 2), Math.round(w / 2), Math.max(2, Math.round(brim / 2)));
}
/** Presents in a row, the first `x` along. */
const pile = (g: Ctx, base: number, ...all: readonly (readonly [x: number, w: number, h: number, paper: number])[]) => { for (const [x, w, h, paper] of all) gift(g, x, base, w, h, PAPERS[paper]!); };

/** `x` is the middle of its cuff and `y` the wire it hangs from. */
function stocking(k: Ctx, x: number, y: number, wood: string, sway: number): void {
	const d = (dx: number, dy: number, w: number, h: number, ink: string) => dot(k, x + dx + (dy > 5 ? sway : 0), y + dy, col(ink), w, h);
	d(-4, 1, 9, 4, "longan-950"); d(-4, 5, 8, 7, "longan-950"); d(-8, 10, 12, 6, "longan-950");
	d(-3, 1, 7, 3, "rambutan-50"); d(2, 1, 2, 3, "rambutan-300");
	d(-3, 4, 6, 7, `${wood}-500`); d(1, 4, 2, 9, `${wood}-700`); d(-7, 11, 10, 4, `${wood}-500`); d(-7, 14, 10, 1, `${wood}-700`); d(-7, 11, 3, 3, "rambutan-100"); d(-3, 4, 1, 7, `${wood}-400`);
}
/** Drawn facing right, with a sack in the back of it. */
const sleigh = () => drawn("sleigh", 58, 38, (g) => {
	const d = (x: number, y: number, w: number, h: number, ink: string) => dot(g, x, y, col(ink), w, h);
	for (let i = 0; i < 17; i++) { const half = Math.round(Math.sqrt(1 - ((i - 10) / 10.5) ** 2) * 10); d(17 - half, 3 + i, half * 2, 1, "persimmon-800"); d(17 - half, 3 + i, Math.max(1, half), 1, "persimmon-600"); d(17 - half + 1, 3 + i, 2, 1, "persimmon-400"); }
	d(13, 1, 8, 3, "persimmon-700"); d(12, 4, 10, 1, "durian-400");
	gift(g, 25, 19, 11, 10, PAPERS[1]); gift(g, 34, 20, 9, 7, PAPERS[2]);
	// Its side sweeps up at the back and again at the front.
	for (let x = 0; x < 48; x++) {
		const top = Math.round(17 - 9 * Math.max(0, 1 - x / 9) ** 2 - 8 * Math.max(0, (x - 36) / 12) ** 2);
		const foot = Math.round(29 - 3 * Math.max(0, 1 - x / 8) ** 2 - 9 * Math.max(0, (x - 38) / 10) ** 2);
		d(x, top, 1, foot - top, "lychee-600"); d(x, top, 1, 2, "durian-300"); d(x, top + 2, 1, 1, "lychee-400"); d(x, foot - 2, 1, 2, "lychee-800");
		if (x > 5 && x < 40 && x % 7 === 3) { d(x, 22, 1, 3, "durian-300"); d(x - 1, 23, 3, 1, "durian-300"); }
	}
	for (const x of [9, 32]) { d(x, 29, 2, 5, "durian-600"); d(x, 29, 1, 5, "durian-400"); }
	for (let x = 2; x < 56; x++) { const lift = Math.round(11 * Math.max(0, (x - 42) / 13) ** 2); d(x, 34 - lift, 1, 2, "durian-600"); d(x, 34 - lift, 1, 1, "durian-300"); }
});

const christmas: Trim = {
	tree: (g, crown, seed, scale) => swags(g, crown, seed, scale, LIGHTS),
	palm: (g, at, base, tall, seed) => wound(g, at, 6, base, 10, tall - 8, LIGHTS, seed),
	branches(g, tips, seed) {
		for (const [i, [x, y]] of tips.entries()) { const next = tips[i + 1]; if (next) wire(g, [x, y - 1], [next[0], next[1] - 1], 5, LIGHTS, 7, i + seed); }
	},
	pine(g, x, base, tall) {
		for (let i = 0; i < 4; i++) { const up = (tall / 4) * i + 9; const reach = Math.round((1 - (up - 6) / tall) * tall * 0.3 + 4); if (reach > 3) wire(g, [x - reach, base - up - 2], [x + reach, base - up + 1], 3, LIGHTS, 6, i * 2 + tall); }
		star(g, x, base - tall - 3, tall > 60);
	},
	hut(g, { x, base, half, wall, sill }) {
		loops(g, [x - half - 1, base - wall + 2], [x + half + 1, base - wall + 2], 4, 4, LIGHTS);
		garland(g, sill.x, sill.y, sill.w, sill.w, false);
	},
	door: (g, x, y, r) => wreath(g, x, y - r + 7, 6),
	fence: (g, x, base, long) => garland(g, x, base - 9, long - (long % 18), 18),
	house(g, x, base, half, peak) {
		star(g, x, peak);
		garland(g, x - half - 2, base - 11, half * 2 + 4, Math.round((half * 2 + 4) / 4));
	},
	cactus(g, x, base, tall) {
		wound(g, () => x + 3, 6, base, 5, tall - 8, LIGHTS, tall);
		santa(g, x + 4, base - tall + 3, 15);
	},
	// It's the biggest Christmas tree for miles.
	pyramid(g, x, half, tall) {
		for (let tier = 1; tier < tall / 10; tier += 2) { const wide = Math.round(half * (1 - (tier * 10) / (tall + 8))); const y = line - tier * 10 - 9; loops(g, [x - wide, y], [x + wide, y], Math.max(1, Math.round(wide / 17)), 5, LIGHTS, 8, tier); }
		star(g, x, line - tall - 17, true);
	},
	igloo(g, x, base, r) {
		for (let i = 0; i < 9; i++) { const a = Math.PI * (i / 8); bulb(g, x - r + 12 - Math.cos(a) * 14, base - 2 - Math.sin(a) * 17, i, LIGHTS[i % LIGHTS.length]!); }
		wreath(g, x + Math.round(r * 0.42), base - Math.round(r * 0.5), 5);
	},
	idol(g, x, base, half, tall, cy) {
		scarf(g, x, Math.min(base - 4, cy + Math.round(half * 0.98)), half);
		santa(g, x - Math.round(half * 0.04), base - tall + Math.round(half * 0.36), Math.round(half * 1.55));
	},
	walk: (g, at, long) => { const many = Math.round(long / 25); for (let i = 0; i < many; i++) { const [a, b] = [at(i / many), at((i + 1) / many)]; wire(g, [a[0], a[1] - 9], [b[0], b[1] - 9], 4, LIGHTS, 7, i * 2); } },
	wreck(g, mast, base) {
		// Strung from the masthead to either end of the deck.
		wire(g, [mast(114), base - 114], [mast(34) - 46, base - 36], 3, LIGHTS, 8);
		wire(g, [mast(114), base - 114], [mast(34) + 48, base - 56], 3, LIGHTS, 8, 2);
		star(g, mast(118) + 1, base - 116, true);
	},
	stripe: (up, x) => Math.floor((up + x * 0.9 + 60) / 13) % 2 === 0,
	cap: "lychee",
	lantern(k, x, y, n) {
		if (n % 2) {
			for (const [dy, half] of [[0, 0], [1, 0], [2, 1], [3, 5], [4, 4], [5, 3], [6, 3], [7, 4]] as const) dot(k, x - half, y + dy, col(dy < 4 ? "durian-100" : "durian-300"), half * 2 + 1, 1);
			dot(k, x - 5, y + 8, col("durian-400"), 3, 1); dot(k, x + 3, y + 8, col("durian-400"), 3, 1);
			return;
		}
		const wood = n % 4 ? "pandan" : "lychee";
		dot(k, x - 1, y, col("durian-400"), 3, 2);
		for (let dy = -5; dy <= 5; dy++) for (let dx = -5; dx <= 5; dx++) if (Math.hypot(dx, dy) < 5.4) { const light = -dx - dy; dot(k, x + dx, y + 7 + dy, col(`${wood}-${light > 3 ? 300 : light > -3 ? 500 : 700}`)); }
		dot(k, x - 5, y + 7, col("durian-200"), 11, 1); dot(k, x - 3, y + 4, col("rambutan-50"), 2, 2);
	},
	// A stick of candy.
	pole: (up, i) => (Math.floor((up + i * 1.5 + 60) / 5) % 2 ? ["lychee-400", "lychee-500", "lychee-700"] : ["rambutan-50", "rambutan-100", "rambutan-300"])[i]!,
	jetty: (k, left, right, top) => garland(k, left, top + 3, right - left - 1, Math.floor((right - left - 1) / 2)),
	afloat(k, x, y, n, clock) {
		const paper = ((n % PAPERS.length) + PAPERS.length) % PAPERS.length;
		adrift(k, drawn(`gift ${paper}`, 14, 15, (g) => gift(g, 0, 15, 14, 12, PAPERS[paper]!)), x, y, n, clock, foam);
	},
	places: {
		home(g, at) {
			star(g, at(277), line - 121, true);
			pile(g, line + 2, [at(290), 16, 13, 0], [at(258), 13, 10, 2], [at(303), 11, 9, 1]);
		},
		"blueberry 0"(g, at) { pile(g, line + 3, [at(44), 14, 11, 0], [at(138), 13, 10, 3], [at(60), 11, 8, 1]); },
		"blueberry 1"(g, at) { santa(g, at(166), snowBruh(g, at(166), line + 2, 10, "pandan") + 5, 17); pile(g, line + 3, [at(181), 13, 10, 0]); },
		"persimmon 0"(g, at) {
			for (const dx of [-1, 1]) for (let i = 0; i < 9; i++) dot(g, at(130) + dx * i * 0.9, line - 66 + i, col("lychee-500"), 2, 1);
			wreath(g, at(130), line - 37, 20);
		},
		"lychee 2"(g, at) { for (const [x, tall] of [[56, 50], [100, 70], [156, 44]] as const) wound(g, (up) => at(x) + 2 + Math.sin(up / 14) * 3, 6, line - 16, 6, tall - 4, LIGHTS, x); },
		"coconut 1"(g, at) { pile(g, line + 2, [at(196), 13, 10, 0], [at(236), 12, 11, 2], [at(222), 11, 8, 3], [at(66), 12, 9, 1], [at(82), 14, 12, 0]); },
		"coconut 2"(g, at) { pile(g, line + 2, [at(212), 13, 11, 1], [at(182), 11, 8, 0]); },
		finish(g, at) { star(g, at(210), line - 97, true); pile(g, line + 2, [at(200), 14, 11, 0], [at(216), 12, 9, 2]); },
	},
	live: {
		"lychee 0"({ k, x, y, clock }) {
			const [from, long] = [x + 38, 78];
			const sag = (t: number) => y - 38 + Math.sin(t * Math.PI) * 5;
			for (let i = 0; i <= long; i++) dot(k, from + i, sag(i / long), col("longan-950"));
			for (let i = 0; i < 4; i++) { const t = (i + 0.6) / 4.2; stocking(k, Math.round(from + long * t), Math.round(sag(t)), ["lychee", "pandan", "lychee", "blueberry"][i]!, Math.round(Math.sin(clock * 1.5 + i * 1.7) * 0.8)); }
			for (const side of [from, from + long]) dot(k, side - 1, y - 39, col("durian-400"), 3, 3);
		},
		"starfruit 1"({ k, x, y, clock, spray }) {
			const [sx, sy] = [x + 192, y - 118 + Math.round(Math.sin(clock * 1.1) * 2)];
			const [ax, ay] = [x + 178, y - 90];
			for (let i = 0; i <= 26; i++) { const t = i / 26; dot(k, ax + (sx + 10 - ax) * t, ay + (sy + 33 - ay) * t + Math.sin(t * Math.PI) * 4, col("persimmon-900")); }
			dot(k, ax - 1, ay, col("persimmon-950"), 3, 14); dot(k, ax, ay, col("persimmon-500"), 1, 14);
			k.drawImage(sleigh(), sx, sy);
			spray(sx + 8, sy + 36, "glint", 1.2);
		},
	},
};
export default christmas;
