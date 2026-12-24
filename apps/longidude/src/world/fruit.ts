/** The fruit each land is named after, and what it grows on. A fruit is about half as tall as the Bruh. */
import type { LandName } from "../game/lands.ts";
import { bayer, clamp, col, type Ctx, dot, hash, inks, sheet } from "./ink.ts";
import { hung } from "./marks.ts";
import { trim } from "./trim.ts";

/** Each fruit in pixels. `k` is its outline, 1 to 5 its ramp from dark to light, and the rest are named below. */
const DRAWN: Record<LandName, { ramp: string[]; rows: string[]; cut: string[] }> = {
	// The pandan's own fruit, a ball of orange wedges.
	pandan: {
		ramp: ["persimmon-800", "persimmon-600", "persimmon-500", "persimmon-400", "durian-300"],
		rows: ["....gg.....", "..kkGgkk...", ".k44k45kk..", "k454k344k3k", "k34k454k33k", "kkk4343kkkk", "k44k33k332k", "k343k3332k.", ".kkk323kk..", "...kk2k....", "....kk....."],
		cut: [],
	},
	durian: {
		ramp: ["pandan-900+durian-800", "pandan-700+durian-700", "pandan-600+durian-600", "durian-500+pandan-400", "durian-300"],
		rows: ["......s......", ".....ss......", "..k.kk.k.k...", ".k5k55k44k3k.", "..k55254342k.", "k552554243k2k", ".k5254424322k", "k554244232k2k", ".k5244232422k", "k442442322k1k", ".k2442324221k", "..k42322321k.", ".k.k3k22k1.k.", "...k.k.k.k..."],
		cut: ["....k.k.k....", "..kk4k4k4kk..", ".k44rrrrr33k.", "k4rrYyYrrr33k", ".krYyyyYrrr2k", "k4rYyyyyrYr2k", ".krrYyyrYyrk.", "k44rrrrrYr2k.", ".kk4k3k3k2kk.", "...k.k.k.k..."],
	},
	dragonfruit: {
		ramp: ["dragonfruit-900", "dragonfruit-700", "dragonfruit-600", "dragonfruit-500", "dragonfruit-300"],
		rows: ["..g..g..g..", "..Gg.G.gG..", "..kGgGgGk..", ".k44GgG43kg", "gk554444kG.", ".Gg544443gk", "k5Gg44443Gk", "k5544443g2k", "gk444433G2k", ".Gg4433322k", "..kG43322k.", "...kg322k..", "....kkkk..."],
		cut: [".g..g...g...", "..Gkkkkg.g..", ".kk4444kkG..", "k44wwww443k.", "k4wwswwsw43k", "k4swwwswww3k", "k4wwswwwsw3k", "k44wwswww33k", ".kk34ww33kk.", "...kkkkkk..."],
	},
	blueberry: {
		ramp: ["blueberry-950", "blueberry-800", "blueberry-700", "blueberry-500", "blueberry-300"],
		rows: ["..k1k1k..", ".k41114k.", "k4511443k", "k4544433k", "k4444333k", "k4443332k", ".k33322k.", "..kkkkk.."],
		cut: [],
	},
	persimmon: {
		ramp: ["persimmon-700", "persimmon-600", "persimmon-500", "persimmon-400", "durian-200"],
		rows: ["....ss.....", "..gGgGgg...", ".kkgGGgkkk.", "k44kgg44kk.", "k5544444433", "k5444444332", "k4444443332", "k4444433322", ".k33333222k", "..kkkkkkkk."].map((row) => row.padEnd(11, ".")),
		cut: [],
	},
	lychee: {
		ramp: ["lychee-900", "lychee-700", "lychee-600", "lychee-500", "lychee-300"],
		rows: ["...ss...", "..kkkk..", ".k4543k.", "k454343k", "k543432k", "k434323k", ".k3232k.", "..kkkk.."],
		cut: ["..kkkkk..", ".kwwwwwk.", "kwwwwvvvk", "k4wwvvv2k", "k545434 k".replace(" ", "2"), "k4343322k", ".k33322k.", "..kkkkk.."],
	},
	// Hairy all over, red under green tips. Peeled, the top is bare and white.
	rambutan: {
		ramp: ["lychee-900", "lychee-700", "lychee-600", "lychee-500", "lychee-400"],
		rows: ["..G.ss..G...", "G..kGGk..G..", ".Gk4G44kG...", "..k55G4G3kG.", "Gk5G4443G3k.", ".kG444G433kG", "Gk44G4443Gk.", ".kG443G332k.", "G.k43G332kG.", ".G.kG323k...", "..G.kkkk.G..", "....G..G...."],
		cut: ["...kkkkk....", "..kwwwwwk...", ".kwwwwwvvk..", ".kwwwwvvvkG.", "GkG4wvw4Gk..", ".k54G4G43kG.", "Gk4G443G3k..", ".kG4G433Gk..", "G.k43G33k.G.", "...kkkkk...."],
	},
	// Its name means dragon's eye, and cut open it is one.
	longan: {
		ramp: ["persimmon-900", "persimmon-700+longan-600", "persimmon-600+longan-500", "persimmon-500+durian-500", "durian-300"],
		rows: ["...ss...", "..kkkk..", ".k4443k.", "k554433k", "k544433k", "k444332k", ".k3322k.", "..kkkk.."],
		cut: ["..kkkkk..", ".kwwwwwk.", "kwwwwwvvk", "kwwkkkwvk", "kwkk4kkvk", "kwwkkkvvk", "k4wwwvv2k", ".k44332k.", "..kkkkk.."],
	},
	jackfruit: {
		ramp: ["pandan-900+durian-900", "pandan-700+durian-700", "durian-600+pandan-600", "durian-500+pandan-500", "durian-400"],
		rows: ["......s......", "....kkskk....", "...k45354k...", "..k5453543k..", ".k454543432k.", ".k545454343k.", "k45454543432k", "k54545434323k", "k45454343232k", "k54543434323k", ".k454343232k.", ".k343432323k.", "..k3432321k..", "...kk232kk...", ".....kkk....."],
		cut: ["....kkkkk....", "..kk44444kk..", ".k44rrrrr43k.", ".k4rYyrYyr3k.", "k44rYYrYYr43k", "k4rrrrwrrrr3k", "k4rYyrwrYyr3k", "k4rYYrwrYYr3k", "k44rrYyyrr43k", ".k4rrYYYrr3k.", ".k44rrrrr33k.", "..kk43333kk..", "....kkkkk...."],
	},
	coconut: {
		ramp: ["persimmon-950", "persimmon-900", "persimmon-800+longan-700", "persimmon-700+longan-600", "persimmon-500+longan-500"],
		rows: ["...kkkk...", ".kk4544kk.", ".k554443k.", "k5544k433k", "k54k444k3k", "k44443332k", "k44433332k", ".k433322k.", ".kk3322kk.", "...kkkk..."],
		cut: ["..kkkkkk..", ".kwwwwwwk.", "kwwvvvvwwk", "kwvvvvvvwk", "kkwwwwwwkk", "k44444433k", ".k433332k.", "..kkkkkk.."],
	},
	// Three ribs from the side, with a point to each. Cut across, it's a star.
	starfruit: {
		ramp: ["durian-800+pandan-800", "durian-600+pandan-500", "bruh-base+persimmon-400", "bruh-base", "bruh-base+durian-300"],
		rows: [".....s.....", "...kkkkk...", "..k42524k..", ".k4425243k.", ".k5425243k.", "k544254233k", "k544254233k", ".k5425243k.", ".k5425233k.", "..k42523k..", "..k4k5k3k..", "..k4k4k3k..", "...k.k.k..."],
		cut: [".....k.....", "....k5k....", "....k5k....", "kkkk545kkkk", ".k5554555k.", "..k44k44k..", "..k55455k..", ".k554k455k.", ".k54k.k45k.", "k5kk...kk5k", "kk.......kk"],
	},
	mangosteen: {
		ramp: ["mangosteen-950", "mangosteen-800+dragonfruit-900", "mangosteen-700+dragonfruit-800", "mangosteen-600+dragonfruit-600", "mangosteen-400"],
		rows: ["....ss.....", ".gGGggGGg..", ".gGgGGgGgk.", "k4gg44gg33k", "k5544443332", "k5444433332", "k4444333322", "k4443333222", ".k33332222k", "..kk222kk..", "....kkk...."],
		cut: ["...kkkkk...", ".kk44444kk.", "k44wwvww43k", "k4wwvwwvw3k", "k4vvwwwvv3k", "k4wwvwvww2k", "k44wwvww33k", ".kk33333kk.", "...kkkkk..."],
	},
};
const NAMED: Record<string, string> = { g: "pandan-500", G: "pandan-300", s: "persimmon-900", r: "durian-100", Y: "durian-400", y: "durian-300", w: "rambutan-50", v: "rambutan-200" };
const kept = new Map<string, HTMLCanvasElement>();
export function fruit(name: LandName, open = false): HTMLCanvasElement {
	const key = `${name}${open}`;
	const before = kept.get(key);
	if (before) return before;
	const { ramp, rows, cut } = DRAWN[name];
	const map = open && cut.length ? cut : rows;
	const [art, g] = sheet(Math.max(...map.map((row) => row.length)), map.length);
	for (const [y, row] of map.entries()) for (const [x, mark] of [...row].entries()) {
		if (mark === ".") continue;
		// Seeds share their mark with the stem, and are the same near black.
		dot(g, x, y, col(mark === "k" ? "longan-950" : (NAMED[mark] ?? ramp[Number(mark) - 1]!)));
	}
	kept.set(key, art);
	return art;
}
/** Hangs one with its stem at `x`, `y`. */
export const hang = (g: Ctx, name: LandName, x: number, y: number) => { const art = fruit(name); if (hung(g, name, x, y + art.height / 2)) g.drawImage(art, Math.round(x - art.width / 2), Math.round(y)); };
/** One that has dropped, settled a little into the ground. */
export const fallen = (g: Ctx, name: LandName, x: number, base: number, open = false) => { const art = fruit(name, open); if (hung(g, name, x, base - art.height / 2)) g.drawImage(art, Math.round(x - art.width / 2), Math.round(base - art.height)); };
/** Small fruit grows in bunches. */
export function bunch(g: Ctx, name: LandName, x: number, y: number, seed: number, many = 4) {
	const { width: w, height: h } = fruit(name);
	const spots = [[0, 0], [-0.62, 0.55], [0.6, 0.5], [-0.05, 1.05], [0.75, 1.2]] as const;
	for (const [i, [dx, dy]] of spots.slice(0, many).entries()) hang(g, name, x + dx * w + (hash(i, seed) - 0.5), y + dy * h * 0.8);
}

const BLADE = inks("pandan-900", "pandan-700", "pandan-600", "pandan-500", "pandan-300");
/** Long blades springing from one point, with a pale rib, that bend over as they reach out. */
function blades(g: Ctx, x: number, y: number, long: number, seed: number, from: number, to: number, many: number) {
	const order = Array.from({ length: many }, (_, i) => i).sort((a, b) => hash(a, seed) - hash(b, seed));
	for (const [n, i] of order.entries()) {
		const a = from + ((to - from) * (i + 0.5)) / many;
		const reach = long * (0.8 + hash(i, seed + 1) * 0.35);
		const near = n / many;
		for (let s = 0; s <= reach * 1.5; s++) {
			const t = s / (reach * 1.5);
			const [bx, by] = [x + Math.cos(a) * reach * t, y - Math.sin(a) * reach * t + reach * 0.62 * t * t * Math.abs(Math.cos(a))];
			const wide = t < 0.12 ? 3 : t < 0.62 ? 4 : t < 0.86 ? 2 : 1;
			dot(g, bx, by, BLADE[near < 0.4 ? 0 : 1]!, 2, wide);
			dot(g, bx, by, BLADE[Math.cos(a) < 0.2 ? (near < 0.4 ? 2 : 3) : near < 0.4 ? 1 : 2]!, 1, Math.max(1, wide - 1));
			if (near > 0.3 && s % 2 === 0) dot(g, bx, by, BLADE[4]!);
		}
	}
}
/** A clump of pandan, the leaves people cook with, about as high as the Bruh. */
export function pandanClump(g: Ctx, x: number, base: number, long: number, seed: number, bearing = false) {
	blades(g, x, base - 3, long, seed, 0.12, Math.PI - 0.12, 13);
	if (bearing) hang(g, "pandan", x + 1, base - 13);
}
/** A grown pandan stands on stilts and carries its leaves in tufts. */
export function pandanTree(g: Ctx, x: number, base: number, tall: number, seed: number) {
	const bark = (bx: number, y: number, wide: number, ring: boolean) => { for (let i = 0; i < wide; i++) dot(g, bx + i, y, col(ring ? "persimmon-900" : i === 0 ? "persimmon-400" : i < wide - 1 ? "persimmon-600" : "persimmon-900")); };
	const fork = tall * 0.52;
	for (const [i, spread] of [-13, 12, -8, 7, -3].entries()) for (let up = 0; up < tall * 0.3; up++) { const t = 1 - up / (tall * 0.3); dot(g, x + spread * t, base - 1 - up, col(i % 2 ? "persimmon-800" : "persimmon-600"), 2, 1); }
	for (let up = Math.round(tall * 0.22); up < fork; up++) bark(Math.round(x - 3), base - 1 - up, 6, up % 6 === 0);
	const tufts = [[-19, 0.8], [18, 0.86], [1, 1.08]] as const;
	for (const [dx, high] of tufts) for (let s = 0; s <= 40; s++) { const t = s / 40; bark(Math.round(x - 2 + dx * t ** 0.8), Math.round(base - fork - (tall * high - fork) * t), 4, s % 9 === 0); }
	for (const [i, [dx, high]] of tufts.entries()) {
		const [tx, ty] = [x + dx, base - tall * high];
		blades(g, tx, ty, 24, seed + i * 3, -0.5, Math.PI + 0.5, 15);
		hang(g, "pandan", tx + (i === 0 ? -3 : 3), ty + 2);
	}
	trim()?.branches?.(g, [tufts[0], tufts[2], tufts[1]].map(([dx, high]) => [x + dx, base - tall * high] as const), seed);
}
/** The dragonfruit's cactus: ribbed arms that climb a post and spill over the top, with a fruit at the ends. */
export function dragonfruitPlant(g: Ctx, x: number, base: number, tall: number, seed: number) {
	dot(g, x - 2, base - tall, col("persimmon-950"), 5, tall);
	dot(g, x - 2, base - tall, col("persimmon-700"), 2, tall);
	const ends: [number, number][] = [];
	for (const [i, [side, reach, drop]] of ([[-1, 0.62, 0.5], [1, 0.6, 0.62], [-1, 0.42, 0.86], [1, 0.36, 0.34], [-1, 0.24, 0.18], [1, 0.16, 0.9]] as const).entries()) {
		const wide = reach * tall * (0.9 + hash(i, seed) * 0.25);
		let [px, py] = [x, base - tall];
		for (let s = 0; s <= 70; s++) {
			const t = s / 70;
			px = x + side * wide * Math.sin(t * Math.PI * 0.56);
			py = base - tall - Math.sin(t * Math.PI) * 11 + drop * tall * t * t;
			const rib = s % 9 < 2;
			dot(g, px - 2, py - 1, col("pandan-950"), 5, 5);
			dot(g, px - 1, py - 1, col(side < 0 ? "pandan-500" : "pandan-600"), 4, 3);
			dot(g, px, py - (rib ? 2 : 1), col(rib ? "pandan-300" : "pandan-400"), 1, 2);
		}
		ends.push([px, py]);
	}
	for (const [i, [ex, ey]] of ends.entries()) if (i < 4 || i === 5) hang(g, "dragonfruit", ex, Math.min(ey, base - 14));
	// It flowers at night, wide and white.
	const [fx, fy] = [x + 1, base - tall - 14];
	dot(g, fx - 5, fy + 2, col("durian-200"), 11, 3); dot(g, fx - 4, fy, col("rambutan-50"), 9, 4); dot(g, fx - 2, fy - 2, col("rambutan-50"), 5, 3); dot(g, fx - 1, fy + 1, col("durian-400"), 3, 2);
}
const SPRIG = inks("pandan-950+blueberry-950", "pandan-800+blueberry-800", "pandan-700", "pandan-500", "pandan-300+blueberry-200");
/** A low bush of blueberries with snow lying on it. */
export function berryBush(g: Ctx, x: number, base: number, half: number, tall: number, seed: number) {
	const top = (dx: number) => tall * Math.sqrt(Math.max(0, 1 - (dx / half) ** 2)) * (0.86 + hash(dx >> 2, seed) * 0.2);
	for (let dx = -half; dx <= half; dx++) for (let up = 0, high = top(dx); up < high; up++) {
		const leaf = hash((dx + (up % 4 < 2 ? 0 : 2)) >> 2, (up >> 1) + seed);
		dot(g, x + dx, base - 1 - up, high - up < 3 + hash(dx >> 1, seed) * 3 ? col(dx < half * 0.4 ? "rambutan-50" : "blueberry-200") : SPRIG[Math.round(clamp(0.2 + leaf * 0.5 + (up / tall) * 0.3 - dx / half / 6) * 4)]!);
	}
	for (const [i, [u, v]] of ([[-0.62, 0.42], [-0.1, 0.7], [0.45, 0.62], [0.05, 0.28], [0.72, 0.3]] as const).entries()) bunch(g, "blueberry", x + u * half, base - v * tall - 5, seed + i, i % 2 ? 1 : 2);
}
/** A persimmon tree drops its leaves and keeps its fruit, so it stands bare and full of orange. */
export function persimmonTree(g: Ctx, x: number, base: number, tall: number, seed: number) {
	const tips: [number, number][] = [];
	const limb = (lx: number, ly: number, angle: number, long: number, wide: number, deep: number) => {
		let [px, py, a] = [lx, ly, angle];
		for (let s = 0; s < long; s++) {
			a += (hash(s >> 2, seed + deep * 7 + Math.round(lx)) - 0.5) * 0.16;
			px += Math.cos(a);
			py -= Math.sin(a);
			const w = Math.max(1, Math.round(wide * (1 - (s / long) * 0.45)));
			dot(g, px - w / 2, py, col("longan-950"), w + 1, 2);
			if (w > 1) dot(g, px - w / 2, py, col(w > 3 ? "longan-600" : "longan-700"), Math.max(1, w >> 1), 1);
		}
		if (deep === 0) { tips.push([px, py]); return; }
		if (deep < 3) tips.push([lx + (px - lx) * 0.55, ly + (py - ly) * 0.55]);
		for (const turn of deep === 3 ? [-0.75, 0.05, 0.8] : [-0.55, 0.5]) limb(px, py, a + turn + (hash(px, deep) - 0.5) * 0.3, long * 0.68, wide * 0.62, deep - 1);
	};
	limb(x, base, Math.PI / 2, tall * 0.36, Math.max(5, tall / 12), 3);
	const hung: [number, number][] = [];
	for (const [tx, ty] of tips) if (ty < base - 18 && !hung.some(([a, b]) => Math.abs(a - tx) < 9 && Math.abs(b - ty) < 9)) hung.push([tx, ty]);
	for (const [tx, ty] of hung) hang(g, "persimmon", tx, ty);
	for (const [i, [tx, ty]] of tips.entries()) if (i % 3 === 0) { dot(g, tx - 5, ty - 1, col("persimmon-600"), 4, 2); dot(g, tx - 4, ty - 2, col("durian-400"), 2, 1); }
	trim()?.branches?.(g, hung.toSorted(([a], [b]) => a - b), seed);
}
/** The sea closing over the foot of something `w` wide. */
export function foam(L: Ctx, left: number, y: number, w: number, n: number, clock: number) {
	for (let i = -2; i < w + 2; i++) if (bayer(i, n) > 0.3 + Math.sin(clock * 2 + i) * 0.2) dot(L, left + i, y + 3, col("rambutan-50"));
}
/** One bobbing in the water, low enough that the sea closes over its foot. */
export function bobbing(L: Ctx, name: LandName, x: number, y: number, n: number, clock: number) {
	const art = fruit(name, n % 4 === 0);
	const dip = Math.round(Math.sin(clock * 1.6 + n) * 0.8);
	const show = Math.round(art.height * 0.74) + dip;
	const left = Math.round(x - art.width / 2);
	L.drawImage(art, 0, 0, art.width, show, left, Math.round(y + 3 - show), art.width, show);
	foam(L, left, y, art.width, n, clock);
}
