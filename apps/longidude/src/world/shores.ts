/** The ground each land stands on, and how it ends in the water. Everything stands on the same walking line, so only what's under it changes. */
import { DOWN, line, patch, SIDE } from "./art.ts";
import { clamp, col, type Ctx, dot, hash } from "./ink.ts";

/**
 * bank: turf over earth, then sand. dune: sand and nothing else. quay: a town's sea wall. floe: ice, with bits broken off.
 * ledge: bands of rock, like steps. basalt: columns. roots: earth held together by a forest. ruin: cut stone, some of it
 * gone. mud: a low shore with pools in it. islets: only a scrap here and there. shelf: a lip that hangs over the water.
 */
export type Shore = "bank" | "dune" | "quay" | "floe" | "ledge" | "basalt" | "roots" | "ruin" | "mud" | "islets" | "shelf";
export interface Ground {
	shore?: Shore;
	turf: readonly string[];
	beach: readonly string[];
	soil: readonly string[];
	stone: readonly string[];
	/** Pixels of bare beach at either end before the turf begins. */
	bare?: number;
	/** Where the islets are, from and to. */
	bits?: readonly (readonly [number, number])[];
}
/** What a spot is made of, or nothing. `out` is how far past the end it is, and below zero inside. */
type Inks = (x: number, y: number, out: number) => string | null;

const flat = (ramp: readonly string[], light: number) => ramp[Math.round(clamp(light) * (ramp.length - 1))]!;
/** Blocks laid in courses, each lit along its top and left. */
function blocks(stone: readonly string[], x: number, y: number, wide: number, tall: number, seed: number) {
	const course = Math.floor(y / tall);
	const along = x + 999 * wide + (course % 2) * (wide >> 1);
	const [left, up] = [along % wide, y % tall];
	return flat(stone, 0.42 + (hash(Math.floor(along / wide), course + seed) - 0.5) * 0.3 + (up === 0 ? 0.24 : 0) + (left === 0 ? 0.12 : 0) - (left === wide - 1 || up === tall - 1 ? 0.3 : 0));
}

export function shore(g: Ctx, w: number, seed: number, open: boolean, made: Ground): void {
	const { turf, beach, soil, stone, bare = 0, bits = [] } = made;
	const kind = made.shore ?? "bank";
	const fringe = (x: number) => 3 + Math.round(Math.abs(Math.sin(x * 0.45 + Math.sin(x * 0.13 + seed) * 2)) * 2.4 + patch(x / 13, 0, seed) * 1.6);
	const grass = (y: number, deep: number) => turf[y === 0 ? 6 : y === 1 ? 5 : y === deep - 1 ? 3 : 4]!;
	const earth = (x: number, y: number) => (hash(Math.floor((x + y * 2) / 6), (y >> 1) + seed) > 0.82 ? soil[0]! : soil[patch(x / 9, y / 2, seed) > 0.62 ? 2 : 1]!);
	const sand = (x: number, y: number, from: number) => (y > DOWN - 4 ? beach[0]! : y === DOWN - 4 ? beach[1]! : beach[Math.min(beach.length - 1, y - from < 1 ? 1 : patch(x / 12, y / 3, seed) > 0.5 ? 3 : 2)]!);
	/** A slope running out into the water. */
	const slope = (x: number, y: number) => (y < 6 ? -Math.round((6 - y) * 0.4) : Math.round((y - 6) ** 1.3 + patch(y / 3, x > w / 2 ? 9 : 0, seed) * 2));
	const kinds: Record<Shore, Inks> = {
		bank(x, y, out) {
			if (out > slope(x, y)) return null;
			const ends = bare ? out + bare + Math.round(patch(x / 9, 4, seed) * 6) : 0;
			// Where the turf gives out, the sand comes up to the top.
			if (ends > 0) return y < 2 && ends < 3 ? turf[4]! : y < ends * 0.12 ? null : sand(x, y, 0);
			const deep = fringe(x);
			const from = 7 + Math.round(patch(x / 17, 2, seed) * 2.4) - Math.max(0, out + 5) * 0.5;
			return y < deep && out < 1 ? grass(y, deep) : y >= from ? sand(x, y, Math.round(from)) : y === deep ? soil[2]! : earth(x, y);
		},
		dune(x, y, out) {
			if (out > -15 + y * 2.1 + patch(y / 4, x > w / 2 ? 5 : 1, seed) * 3) return null;
			if (y > DOWN - 3) return beach[0]!;
			if (y === DOWN - 3) return beach[1]!;
			// Lines the wind and then the tide left.
			const wave = (y + Math.sin(x * 0.06 + seed) * 2.4 + Math.sin(x * 0.017) * 3 + 40) % 5;
			return y === 0 ? turf[6]! : wave < 1 ? turf[3]! : wave < 2 ? turf[5]! : turf[4]!;
		},
		quay(x, y, out) {
			// Steps go down to the water at one end, for whoever comes by boat.
			const steps = seed % 2 ? x > w / 2 : x <= w / 2;
			if (out > (steps ? Math.floor(y / 3) * 4 - 6 : 0)) return null;
			if (y < 3) return y === 0 ? stone[6]! : (x + 990) % 17 === 0 ? stone[2]! : stone[y === 1 ? 5 : 3]!;
			// Weed grows as high as the tide comes.
			if (y > DOWN - 3 - patch(x / 4, 2, seed) * 2.4) return turf[y === DOWN - 1 ? 1 : 3]!;
			return blocks(stone, x, y - 3, 13, 4, seed);
		},
		floe(x, y, out) {
			const off = Math.floor(patch(Math.floor(y / 4), x > w / 2 ? 8 : 2, seed) * 9);
			if (out > 1 - off) {
				// Pieces that have come away, low in the water.
				const [from, to] = seed % 2 === (x > w / 2 ? 1 : 0) ? [4, 13] : [6, 11];
				return y > 7 && y < 12 && out >= from - (y > 8 ? 1 : 0) && out <= to - (y > 10 ? 2 : 0) ? stone[y === 8 ? 6 : y === 9 ? 4 : 2]! : null;
			}
			const crack = Math.abs(((x + 900 + Math.round(y * 0.8 + hash(Math.floor((x + 900) / 31), seed) * 9)) % 31) - 15) < 0.6;
			if (y < 3 + patch(x / 8, 1, seed) * 2.5) return turf[y === 0 ? 6 : y === 1 ? 5 : 2]!;
			if (crack && y < 11) return stone[1]!;
			// Light gets into the ice, so it's brightest just over the water.
			return y < 8 ? flat(stone, 0.55 + (hash(Math.floor((x + 900) / 31), seed + 2) - 0.5) * 0.3) : y < 10 ? stone[5]! : y < 12 ? stone[3]! : stone[1]!;
		},
		ledge(x, y, out) {
			const step = Math.floor(y / 4);
			const reach = [-9, -2, 6, 13][step]! + Math.round((patch(step, x > w / 2 ? 6 : 3, seed) - 0.5) * 6);
			if (out > reach) return null;
			// Each band sticks out from under the one above, and catches the light.
			if (y % 4 === 0) return turf[6 - step]!;
			const worn = patch(x / 6, step * 3, seed);
			return turf[clamp([4, 3, 2, 1][step]! + (worn > 0.64 ? 1 : worn < 0.3 ? -1 : 0) - (y % 4 === 3 ? 1 : 0), 0, 6)]!;
		},
		basalt(x, y, out) {
			const column = Math.floor((x + 996) / 6);
			const inside = (x + 996) % 6;
			const [tall, long] = [hash(column, seed), hash(seed, column)];
			// Toward the ends each column has sunk lower than the last.
			const sunk = out > -20 ? Math.floor((out + 20) / 6) * 2 + Math.round(tall * 2) : 0;
			if (y < sunk || (long > 0.86 && y > 10) || out > 13) return null;
			const top = y - sunk;
			if (top < 2) return turf[top ? 4 : 5 + (tall > 0.5 ? 1 : 0)]!;
			// Some of the joints are still hot.
			if (inside === 5) return long > 0.72 && y > 6 ? col(y > 9 ? "durian-400" : "persimmon-600") : stone[0]!;
			return stone[clamp((inside === 0 ? 4 : inside < 3 ? 3 : 2) - (y > 10 ? 1 : 0) + (tall > 0.75 ? 1 : 0), 0, 6)]!;
		},
		roots(x, y, out) {
			// Roots wander down out of the turf and feel their way into the water.
			for (let i = -1; i <= Math.ceil(w / 23); i++) {
				const start = i * 23 + hash(i, seed) * 14;
				const lean = start < w * 0.2 ? -1.2 : start > w * 0.8 ? 1.2 : (hash(seed, i) - 0.5) * 1.6;
				const at = start + lean * y + Math.sin(y * 0.6 + i * 2) * 1.6;
				const wide = y < 4 ? 4 : y < 9 ? 3 : 2;
				if (y > 2 && x >= at && x < at + wide) return x - at < 1 ? soil[0]! : col(y > 10 ? "persimmon-900+longan-800" : "persimmon-700+longan-600");
			}
			if (out > slope(x, y) * 0.6) return null;
			const deep = fringe(x) - 1;
			return y < deep && out < 1 ? grass(y, deep) : y > DOWN - 3 ? beach[0]! : earth(x, y);
		},
		ruin(x, y, out) {
			const course = Math.floor(Math.max(0, y - 2) / 4);
			const missing = hash(Math.floor((x + 990 + (course % 2) * 7) / 14), course + seed * 3) > 0.84;
			if (out > course * 4 - 4 + (hash(course, seed + (x > w / 2 ? 3 : 0)) > 0.5 ? 2 : -2)) return null;
			const moss = 2 + Math.round(patch(x / 6, 7, seed) * 6);
			if (y < moss && out < 0) return grass(y, moss);
			if (missing) return y % 4 === 2 ? stone[0]! : soil[2]!;
			return y > DOWN - 3 ? turf[2]! : blocks(stone, x, y - 2 + 4, 14, 4, seed);
		},
		mud(x, y, out) {
			const lap = -13 + y * 2 + Math.round(patch(y / 2, x > w / 2 ? 7 : 1, seed) * 4);
			if (out > lap) return null;
			const tuft = patch(x / 15, 3, seed);
			if (out < -8 && y < 3 && tuft > 0.36) return grass(y, 3);
			// The rain stands in the low places.
			const pool = patch(x / 13, 9, seed + 1);
			if (pool > 0.58 && y > 4 && y < 8 && out < -10) return y === 5 ? col("blueberry-300+rambutan-300") : col("blueberry-600+rambutan-500");
			return y > DOWN - 3 ? beach[0]! : y === 0 ? beach[3]! : patch(x / 11, y / 3, seed) > 0.55 ? beach[2]! : beach[1]!;
		},
		islets(x, y) {
			for (const [i, [from, to]] of bits.entries()) {
				const u = (x - from) / (to - from);
				if (u < 0 || u > 1) continue;
				const long = Math.round(4 + (1 - (u * 2 - 1) ** 2) * 9 + patch(x / 5, i, seed) * 2);
				if (y >= long) continue;
				const deep = fringe(x) - 1;
				if (y < deep) return grass(y, deep);
				const facet = patch((x + y * 0.5) / 8, y / 6, seed + i);
				return flat(beach, 0.75 - u * 0.4 - y * 0.03 + (facet > 0.6 ? 0.18 : facet < 0.4 ? -0.16 : 0));
			}
			return null;
		},
		shelf(x, y, out) {
			// It's narrower underneath, like everything else that grows here.
			if (out > 11 - y * 1.7 + patch(y / 2, x > w / 2 ? 4 : 0, seed) * 3) return null;
			const deep = fringe(x);
			if (y < deep) return grass(y, deep);
			// Small lit caps stick out of the earth.
			const spot = Math.floor((x + 900) / 19);
			const [cx, cy] = [9 + hash(spot, seed) * 5, 7 + Math.floor(hash(seed, spot) * 3)];
			const from = ((x + 900) % 19) - cx;
			if (hash(spot, seed + 4) > 0.35 && Math.abs(from) < 5 - Math.max(0, cy - y) * 1.6 && y <= cy && y > cy - 3) return col(y === cy ? "pandan-600+blueberry-500" : from < 0 ? "pandan-200+blueberry-200" : "pandan-300+blueberry-300");
			return y > DOWN - 3 ? soil[2]! : earth(x, y);
		},
	};
	const inks = kinds[kind];
	const from = open ? -SIDE : 0;
	const covered = (x: number) => (kind === "islets" ? bits.some(([a, b]) => x > a + 2 && x < b - 2) : true);
	for (let x = from - SIDE; x < w + SIDE; x++) {
		const out = Math.max(open ? -99 : -x, x - w + 1);
		for (let y = 0; y < DOWN; y++) { const ink = inks(x, y, out); if (ink) dot(g, x + SIDE, line + y, ink); }
		if (kind === "quay") {
			// Posts to tie a boat to.
			if (out < -8 && (x + seed * 11) % 58 === 0) { dot(g, x + SIDE - 2, line - 6, stone[1]!, 5, 6); dot(g, x + SIDE - 2, line - 6, stone[4]!, 2, 6); dot(g, x + SIDE - 3, line - 7, stone[5]!, 7, 2); }
			continue;
		}
		if (kind === "ledge" || kind === "basalt" || kind === "dune" || !covered(x) || (bare && out > -bare)) continue;
		if (out < -9 && hash(x, seed + 5) > 0.7) { const tall = 1 + Math.floor(hash(x, seed) * 2.6); dot(g, x + SIDE, line - tall, turf[x % 3 ? 5 : 6]!, 1, tall); }
		if (kind === "bank" && out < -9 && hash(x, seed + 8) > 0.95) { const c = ["rambutan", "dragonfruit", "durian"][Math.floor(hash(x, 2) * 3)]!; dot(g, x + SIDE, line - 3, turf[3]!, 1, 3); dot(g, x + SIDE - 1, line - 4, col(`${c}-${c === "rambutan" ? 50 : 300}`), 3, 1); dot(g, x + SIDE, line - 5, col(`${c}-100`), 1, 1); }
	}
}
