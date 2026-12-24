/** New Year. Gold lights and pennants on whatever a land has, the year on balloons, and fireworks in the colors of each land's own fruit. */
import type { LandName } from "../../game/lands.ts";
import { line } from "../art.ts";
import { foam } from "../fruit.ts";
import { FONT } from "../glyphs.ts";
import { clamp, col, type Ctx, dot, hash, sheet } from "../ink.ts";
import { bulb, type Trim } from "../trim.ts";
import { adrift, pennants, swags, wire, wound } from "./kit.ts";

const GOLD = ["durian", "rambutan", "durian", "persimmon"];
const FLAGS = ["dragonfruit", "durian", "blueberry"];
/** The year that's coming, or that has just come. */
const YEAR = (() => { const now = new Date(); return `${now.getFullYear() + (now.getMonth() > 5 ? 1 : 0)}`; })();
/** What each land's fireworks are made of: the skin of its fruit and what's inside. */
const BURSTS: Record<LandName, readonly [string, string]> = {
	pandan: ["pandan", "durian"], durian: ["durian", "pandan"], dragonfruit: ["dragonfruit", "pandan"], blueberry: ["blueberry", "mangosteen"], persimmon: ["persimmon", "durian"], lychee: ["rambutan", "durian"], mangosteen: ["mangosteen", "rambutan"],
	rambutan: ["lychee", "pandan"], longan: ["persimmon", "rambutan"], jackfruit: ["pandan", "durian"], coconut: ["rambutan", "blueberry"], starfruit: ["durian", "dragonfruit"],
};

/** One firework, `t` seconds after it was lit: up, out, and down. */
function firework(g: Ctx, x: number, y: number, from: number, r: number, n: number, t: number, [skin, core]: readonly [string, string], dark: boolean): void {
	const RISE = 0.9;
	// By day the pale steps would be lost in the sky.
	const [hot, warm, cool, dim] = dark ? [100, 300, 500, 700] : [400, 500, 600, 700];
	if (t < RISE) {
		const up = 1 - (1 - t / RISE) ** 2;
		for (let i = 0; i < 9; i++) dot(g, x + Math.round(Math.sin((up * 9 - i) * 0.8)), from + (y - from) * up + i * 2, col(i < 2 ? "durian-100" : i < 5 ? "durian-400" : "persimmon-600"), 1, 2);
		return;
	}
	const age = (t - RISE) / 1.7;
	if (age > 1) return;
	const out = 1 - (1 - Math.min(1, age * 1.35)) ** 3;
	const willow = n % 3 === 1;
	const rays = willow ? 16 : 22;
	const spark = (a: number, far: number, ink: string, tail: number) => {
		for (let i = 0; i < tail; i++) {
			const d = far * out - i * (willow ? 2.6 : 2.2);
			if (d < 1) break;
			// It breaks up as it goes out, from its tail to its tip.
			if (age > 0.55 && hash(Math.round(a * 50) + i, n) < (age - 0.55) * 2 + i * 0.05) continue;
			const step = i === 0 ? (age < 0.45 ? hot : warm) : i < tail * 0.45 ? warm! : age > 0.6 ? dim! : cool!;
			dot(g, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.94 + age * age * (willow ? 24 : 9) * (d / r), col(`${ink}-${step}`), i < 3 ? 2 : 1, i < 3 ? 2 : 1);
		}
	};
	for (let i = 0; i < rays; i++) spark((i / rays) * Math.PI * 2 + n, r * (0.9 + hash(i, n) * 0.16), willow && dark ? "durian" : skin, willow ? 9 : 6);
	if (!willow) for (let i = 0; i < 10; i++) spark((i / 10) * Math.PI * 2 + n * 1.7, r * 0.52, core, 4);
	if (age < 0.16) for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) if (Math.hypot(dx, dy) < 3.4 - age * 14) dot(g, x + dx, y + dy, col("durian-50"));
}

/** A cone of striped card, `w` wide, with a tuft on top. */
function partyHat(g: Ctx, x: number, base: number, w: number): void {
	const tall = Math.min(Math.round(w * 1.05), base - 6);
	for (let up = 0; up < tall; up++) {
		const half = Math.max(1, Math.round((w / 2) * (1 - up / tall)));
		for (let dx = -half; dx <= half; dx++) {
			const band = Math.floor((up + dx * 0.55 + 90) / Math.max(3, w * 0.16)) % 2;
			const wood = band ? "dragonfruit" : "blueberry";
			dot(g, x + dx, base - up, col(`${wood}-${dx === half ? 800 : dx > half * 0.35 ? 600 : dx < -half * 0.55 ? 300 : 400}`));
		}
	}
	for (let dx = -Math.round(w / 2); dx <= w / 2; dx++) dot(g, x + dx, base + (Math.abs(dx) > w * 0.36 ? 0 : 1), col(dx % 2 ? "durian-300" : "durian-500"), 1, 2);
	const tuft = Math.max(2, Math.round(w * 0.13));
	for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; for (let d = 0; d <= tuft; d++) dot(g, x + Math.cos(a) * d, base - tall + Math.sin(a) * d, col(d < tuft ? "durian-300" : "durian-100")); }
}
const kept = new Map<string, HTMLCanvasElement>();
function drawn(name: string, w: number, h: number, paint: (g: Ctx) => void): HTMLCanvasElement {
	let art = kept.get(name);
	if (!art) { const [made, g] = sheet(w, h); paint(g); kept.set(name, (art = made)); }
	return art;
}
/** A numeral made of gold foil and full of air. */
const foil = (mark: string) => drawn(`foil ${mark}`, 15, 20, (g) => {
	const rows = FONT[mark]!;
	const on = (r: number, b: number) => r >= 0 && r < 7 && b >= 0 && b < 5 && (Number.parseInt(rows.slice(r * 2, r * 2 + 2), 16) & (16 >> b)) !== 0;
	const each = (paint: (x: number, y: number, r: number, b: number) => void) => { for (let r = 0; r < 7; r++) for (let b = 0; b < 5; b++) if (on(r, b)) paint(1 + Math.round(b * 2.3), 1 + Math.round(r * 2.35), r, b); };
	each((x, y) => dot(g, x - 1, y - 1, col("persimmon-900"), 6, 6));
	each((x, y) => dot(g, x, y, col("durian-600"), 4, 4));
	each((x, y) => dot(g, x, y, col("durian-400"), 3, 3));
	each((x, y, r, b) => { if (!on(r - 1, b)) dot(g, x, y, col("durian-100"), 2, 1); });
});
/** A round balloon on a string. `x` and `y` are the middle of it. */
function balloon(k: Ctx, x: number, y: number, tie: readonly [number, number], wood: string): void {
	const long = tie[1] - y - 7;
	for (let i = 0; i <= long; i++) { const t = i / Math.max(1, long); dot(k, x + (tie[0] - x) * t + Math.sin(t * Math.PI) * 2, y + 7 + i, col("rambutan-200")); }
	for (let dy = -6; dy <= 6; dy++) for (let dx = -5; dx <= 5; dx++) {
		const d = Math.hypot(dx / 5, dy / 6);
		if (d > 1.04) continue;
		const light = -dx * 0.7 - dy;
		dot(k, x + dx, y + dy, col(`${wood}-${d > 0.86 && dx + dy > 1 ? 800 : light > 2.5 ? 300 : light > -3 ? 500 : 600}`));
	}
	dot(k, x - 2, y - 4, col("rambutan-50"), 2, 2); dot(k, x - 1, y + 7, col(`${wood}-700`), 3, 1);
}
/** Three balloons tied to one spot. */
function bunch(k: Ctx, x: number, y: number, clock: number, n = 0): void {
	for (const [i, [dx, up]] of ([[-8, 33], [7, 37], [0, 47]] as const).entries()) balloon(k, Math.round(x + dx + Math.sin(clock * 0.9 + i * 2 + n) * 1.6), Math.round(y - up + Math.sin(clock * 1.3 + i + n)), [x, y], FLAGS[(i + n) % 3]!);
}
/** Folded from what was left of the paper for the pennants. */
const boat = (wood: string) => drawn(`boat ${wood}`, 21, 15, (g) => {
	for (let i = 0; i < 9; i++) { dot(g, 10 - i, i, col(`${wood}-300`), i + 1, 1); dot(g, 11, i, col(`${wood}-600`), i, 1); dot(g, 9 - i, i, col(`${wood}-950`)); dot(g, 11 + i, i, col(`${wood}-950`)); }
	for (let i = 0; i < 6; i++) { dot(g, i, 9 + i, col(`${wood}-950`), 21 - i * 2, 1); dot(g, i + 1, 9 + i, col(i ? "rambutan-100" : "rambutan-50"), 10 - i, 1); dot(g, 11, 9 + i, col("rambutan-300"), 9 - i, 1); }
});

const newyear: Trim = {
	sky(g, { w, head, horizon, clock, still, fruit, dark }) {
		const inks = BURSTS[fruit];
		// Low enough to be over the land, and clear of the words wherever there's room.
		const [low, top] = [horizon - 62, Math.max(head + 34, horizon - 175)];
		const shells = Math.max(2, Math.round(w / 85));
		for (let i = 0; i < shells; i++) {
			// Each goes up again a while after it has gone out, somewhere else.
			const beat = 3.6 + (i % 3) * 0.7;
			const all = (still ? 1.75 : clock) + (still ? 0 : i * 1.9);
			const [turn, t] = [Math.floor(all / beat), all % beat];
			const n = turn * 7 + i * 3 + 1;
			const x = Math.round(w * ((i + 0.18 + hash(n, 3) * 0.64) / shells));
			firework(g, x, Math.round(Math.min(low, top) + Math.max(0, low - top) * hash(n, 5) * 0.8), horizon, 28 + hash(n, 7) * 16, n, t, inks, dark > 0.25);
		}
	},
	tree: (g, crown, seed, scale) => swags(g, crown, seed, scale, GOLD),
	palm: (g, at, base, tall, seed) => wound(g, at, 6, base, 10, tall - 8, GOLD, seed),
	branches(g, tips, seed) {
		for (const [i, [x, y]] of tips.entries()) { const next = tips[i + 1]; if (next) pennants(g, [x, y - 1], [next[0], next[1] - 1], 4, FLAGS, i + seed); }
	},
	pine(g, x, base, tall) {
		for (let i = 0; i < 4; i++) { const up = (tall / 4) * i + 9; const reach = Math.round((1 - (up - 6) / tall) * tall * 0.3 + 4); if (reach > 3) wire(g, [x - reach, base - up - 2], [x + reach, base - up + 1], 3, GOLD, 6, i * 2 + tall); }
	},
	hut: (g, { x, base, half, wall }) => pennants(g, [x - half - 1, base - wall + 2], [x + half + 1, base - wall + 2], 4, FLAGS),
	fence: (g, x, base, long) => pennants(g, [x, base - 11], [x + long, base - 11], 0, FLAGS),
	house(g, x, base, half, peak) {
		for (const side of [-1, 1]) wire(g, [x, peak], [x + side * (half + 4), base - 12], 5, GOLD, 8, side + 1);
	},
	cactus: (g, x, base, tall) => partyHat(g, x + 3, base - tall + 3, 12),
	// Lit along its edges, with a ball waiting at the top.
	pyramid(g, x, half, tall) {
		for (const side of [-1, 1]) wire(g, [x, line - tall - 8], [x + side * half, line - 4], -2, GOLD, 9, side + 1);
		ball(g, x, line - tall - 20, 9);
	},
	igloo(g, x, base, r) { for (let i = 0; i < 9; i++) { const a = Math.PI * (i / 8); bulb(g, x - r + 12 - Math.cos(a) * 14, base - 2 - Math.sin(a) * 17, i, GOLD[i % GOLD.length]!); } },
	idol: (g, x, base, half, tall) => partyHat(g, x, base - tall + Math.round(half * 0.2), Math.round(half * 1.1)),
	walk(g, at, long) { const many = Math.round(long / 25); for (let i = 0; i < many; i++) { const [a, b] = [at(i / many), at((i + 1) / many)]; pennants(g, [a[0], a[1] - 9], [b[0], b[1] - 9], 3, FLAGS, i); } },
	wreck(g, mast, base) {
		pennants(g, [mast(114), base - 114], [mast(34) - 46, base - 36], 3, FLAGS);
		pennants(g, [mast(114), base - 114], [mast(34) + 48, base - 56], 3, FLAGS, 2);
	},
	// The year, a numeral to a lantern.
	lantern(k, x, y, n) {
		const mark = YEAR[n];
		if (mark) { k.drawImage(foil(mark), Math.round(x - 7), y); return; }
		for (let dy = -4; dy <= 4; dy++) { const half = Math.round(Math.sqrt(1 - (dy / 5) ** 2) * 5); dot(k, x - half, y + 6 + dy, col(dy % 3 ? "durian-400" : "durian-600"), half * 2 + 1, 1); dot(k, x - half + 1, y + 6 + dy, col("durian-200"), 3, 1); }
		dot(k, x - 2, y + 1, col("persimmon-800"), 5, 1); dot(k, x - 2, y + 11, col("persimmon-800"), 5, 1); dot(k, x, y + 12, col("lychee-500"), 1, 4);
	},
	pole: (up, i) => (Math.floor((up + i * 1.5 + 60) / 5) % 2 ? ["durian-200", "durian-400", "durian-700"] : ["blueberry-500", "blueberry-700", "blueberry-900"])[i]!,
	jetty: (k, left, right, top) => pennants(k, [left, top + 2], [right, top + 2], 2, FLAGS),
	afloat: (k, x, y, n, clock) => adrift(k, boat(FLAGS[Math.abs(n) % 3]!), x, y, n, clock, foam),
	places: {
		home: (g, at) => ball(g, at(277), line - 133, 8),
		"rambutan 1": (g, at) => { pennants(g, [at(122), line - 116], [at(90), line - 82], 4, FLAGS); pennants(g, [at(134), line - 116], [at(204), line - 3], 6, FLAGS, 1); },
		finish: (g, at) => ball(g, at(210), line - 108, 7),
	},
	live: {
		home({ k, x, y, clock }) {
			for (const [i, mark] of [...YEAR].entries()) {
				const [dx, dy] = [x + 330 + i * 14 + Math.round(Math.sin(clock * 0.8 + i) * 1.2), y - 84 + (i % 2) * 4 + Math.round(Math.sin(clock * 1.2 + i * 1.4) * 1.5)];
				const long = y - dy - 17;
				// They're tied to a post on the shore.
				for (let j = 0; j < long; j++) dot(k, dx + 7 + Math.sin((j / long) * Math.PI) * 2 + ((x + 321 - dx - 7) * j) / long, dy + 18 + j, col("rambutan-200"));
				k.drawImage(foil(mark), dx, dy);
			}
			dot(k, x + 320, y - 5, col("persimmon-900"), 3, 7); dot(k, x + 320, y - 5, col("persimmon-500"), 1, 7);
			bunch(k, x + 196, y, clock);
		},
		"blueberry 0": ({ k, x, y, clock }) => bunch(k, x + 100, y, clock),
		"persimmon 0": ({ k, x, y, clock }) => bunch(k, x + 130, y, clock, 1),
		"lychee 2": ({ k, x, y, clock }) => bunch(k, x + 128, y, clock, 2),
		"coconut 2": ({ k, x, y, clock }) => bunch(k, x + 190, y, clock),
		"starfruit 1": ({ k, x, y, clock }) => bunch(k, x + 192, y - 78, clock, 1),
	},
};
/** A ball of little mirrors. */
function ball(g: Ctx, x: number, y: number, r: number): void {
	for (let dy = -r - 1; dy <= r + 1; dy++) for (let dx = -r - 1; dx <= r + 1; dx++) {
		const d = Math.hypot(dx, dy);
		if (d > r + 0.9) continue;
		if (d > r) { dot(g, x + dx, y + dy, col("persimmon-900")); continue; }
		const light = clamp(0.6 - (dx + dy) / r / 2.6 + (hash((dx + 40) >> 1, (dy + 40) >> 1) - 0.5) * 0.7);
		dot(g, x + dx, y + dy, col(light > 0.92 ? "rambutan-50" : light > 0.68 ? "durian-300" : light > 0.42 ? "durian-500" : light > 0.2 ? "persimmon-600" : "dragonfruit-500"));
	}
	dot(g, x - 1, y - r - 3, col("persimmon-700"), 3, 3); dot(g, x - 1, y + r + 1, col("persimmon-800"), 2, 5);
	bulb(g, x, y, 0, "durian", true);
}
export default newyear;
