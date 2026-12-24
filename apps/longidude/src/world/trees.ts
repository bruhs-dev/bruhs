/** The trees that bear the lands' fruit. Each has a shape of its own, so a land can be told by its trees alone. */
import type { LandName } from "../game/lands.ts";
import { GRASS, leaves } from "./art.ts";
import { bunch, hang } from "./fruit.ts";
import { clamp, col, type Ctx, dot, hash } from "./ink.ts";
import { trim } from "./trim.ts";

type Ball = readonly [x: number, y: number, r: number];
type Spot = readonly [x: number, y: number];
interface Shape {
	/** How big it is before it's scaled, and how far up its foot the leaves stop. */
	w: number; h: number;
	balls: readonly Ball[];
	fruit: readonly Spot[];
	/** Limbs from one spot to another, thickest at the first. The first limb is the trunk. */
	limbs: readonly (readonly [...Spot, ...Spot, thick: number])[];
	/** Strands of leaves that hang: from where, and how long. */
	falls?: readonly Ball[];
}
type Bearing = Exclude<LandName, "dragonfruit" | "blueberry" | "persimmon" | "jackfruit" | "coconut">;

export const SHAPES: Record<Bearing, Shape> = {
	// A sea almond, for shade. It grows in flat shelves, and the pandans round it bear the fruit.
	pandan: {
		w: 68, h: 62,
		balls: [[10, 40, 7], [21, 38, 8], [33, 39, 8], [46, 38, 8], [58, 40, 7], [17, 23, 7], [28, 21, 8], [40, 21, 8], [51, 23, 6], [27, 8, 6], [35, 7, 7], [43, 9, 5]],
		fruit: [],
		limbs: [[34, 62, 34, 8, 6], [34, 50, 14, 42, 3], [34, 48, 55, 41, 3], [34, 33, 20, 26, 2], [34, 32, 48, 25, 2]],
	},
	// Tall and straight, with the fruit on stalks from its boughs.
	durian: {
		w: 50, h: 76,
		balls: [[25, 8, 7], [18, 18, 8], [32, 19, 8], [25, 26, 10], [12, 31, 8], [38, 33, 9], [25, 41, 10], [11, 45, 8], [38, 47, 7]],
		fruit: [[10, 50], [26, 50], [40, 51], [17, 32], [34, 34], [25, 13]],
		limbs: [[25, 76, 25, 20, 6], [25, 56, 11, 48, 3], [25, 57, 39, 50, 3]],
	},
	// Low and wide, its bunches spilling out all round the hem.
	lychee: {
		w: 78, h: 54,
		balls: [[8, 32, 7], [70, 32, 7], [19, 25, 11], [59, 25, 11], [31, 17, 13], [47, 17, 13], [39, 27, 13]],
		fruit: [[7, 33], [21, 32], [38, 34], [55, 32], [69, 33], [28, 15], [49, 17]],
		limbs: [[39, 54, 38, 34, 9], [38, 46, 18, 30, 4], [40, 46, 60, 30, 4]],
	},
	// A pointed one, thick to the ground.
	mangosteen: {
		w: 50, h: 68,
		balls: [[25, 8, 6], [20, 16, 7], [30, 16, 7], [16, 29, 7], [34, 29, 7], [25, 28, 8], [12, 42, 8], [38, 42, 8], [25, 42, 10], [9, 53, 7], [41, 53, 7], [25, 53, 9]],
		fruit: [[25, 14], [17, 27], [34, 30], [11, 44], [26, 42], [40, 48]],
		limbs: [[25, 68, 25, 40, 7]],
	},
	// An umbrella on bare limbs. The fruit hangs under it.
	rambutan: {
		w: 78, h: 64,
		balls: [[10, 24, 8], [68, 24, 8], [22, 17, 10], [56, 17, 10], [33, 12, 11], [46, 12, 11], [39, 21, 10]],
		fruit: [[9, 27], [21, 24], [31, 28], [47, 27], [58, 23], [69, 26]],
		limbs: [[39, 64, 39, 44, 7], [39, 47, 14, 26, 4], [39, 45, 30, 22, 3], [39, 45, 50, 22, 3], [39, 47, 65, 26, 4]],
	},
	// Two trunks from one root, one crown above the other.
	longan: {
		w: 60, h: 66,
		balls: [[9, 38, 8], [22, 40, 9], [15, 30, 11], [38, 11, 10], [50, 22, 9], [32, 21, 9], [43, 28, 11]],
		fruit: [[8, 38], [21, 41], [15, 27], [37, 12], [50, 27], [35, 28]],
		limbs: [[30, 66, 43, 26, 6], [29, 60, 16, 36, 5]],
	},
	// It weeps, and the fruit is at the ends of what hangs down.
	starfruit: {
		w: 60, h: 56,
		balls: [[17, 16, 9], [43, 16, 9], [30, 12, 11]],
		fruit: [[7, 34], [18, 39], [42, 37], [53, 33], [30, 22]],
		limbs: [[31, 56, 29, 16, 6]],
		falls: [[5, 18, 14], [9, 15, 18], [13, 18, 12], [18, 18, 20], [23, 18, 10], [37, 18, 11], [42, 17, 19], [47, 18, 11], [51, 15, 17], [55, 18, 12]],
	},
};
const BARK = ["persimmon-950", "persimmon-900", "persimmon-700", "persimmon-500"] as const;
const bears = (name: LandName): name is Bearing => name in SHAPES;

/** A tree with a land's fruit on it. No two of a kind are quite alike, and half of them face the other way. */
export function tree(g: Ctx, x: number, base: number, seed: number, name: LandName, scale = 1, ramp = GRASS): void {
	if (!bears(name)) throw new Error(`${name} doesn't grow on a tree of this kind`);
	const { w, h, balls, fruit, limbs, falls = [] } = SHAPES[name];
	const s = (v: number) => Math.round(v * scale);
	const flip = hash(seed, 41) > 0.5;
	const stray = (i: number, k: number) => (hash(i + k * 7, seed + 3) - 0.5) * 4;
	/** From the shape to the ground it stands on. */
	const at = (px: number, py: number): Spot => [x + (flip ? w / 2 - px : px - w / 2) * scale, base - (h - py) * scale];
	for (const [n, [x0, y0, x1, y1, thick]] of limbs.entries()) {
		const [[ax, ay], [bx, by]] = [at(x0, y0), at(x1, y1)];
		const long = Math.ceil(Math.max(Math.abs(bx - ax), Math.abs(by - ay)));
		for (let i = 0; i <= long; i++) {
			const t = i / long;
			// Only the trunk flares into the ground.
			const wide = Math.max(2, Math.round(thick * scale * (1 - t * 0.35) + (n ? 0 : (1 - t) ** 7 * 7 * scale)));
			const bow = Math.sin(t * Math.PI) * (n ? 0 : (hash(seed, 7) - 0.5) * 5 * scale);
			const [px, py] = [Math.round(ax + (bx - ax) * t + bow - wide / 2), Math.round(ay + (by - ay) * t)];
			// A limb that lies over is lit along its top.
			if (n) { dot(g, px, py, col(BARK[2]), wide, 1); dot(g, px, py + 1, col(BARK[0]), wide, 1); continue; }
			for (let k = 0; k < wide; k++) { const u = k / wide; dot(g, px + k, py - 1, col(u < 0.2 ? BARK[3] : u < 0.55 ? ((i + k * 3) % 9 === 0 ? BARK[1] : BARK[2]) : u < 0.82 ? BARK[1] : BARK[0])); }
		}
	}
	const [left, top] = [Math.round(x - (w * scale) / 2) - 4, Math.round(base - h * scale) - 4];
	const grown = balls.map(([bx, by, r], i): [number, number, number] => {
		const [px, py] = at(bx + stray(i, 0) * 0.5, by + stray(i, 1) * 0.5);
		return [px - left, py - top, Math.max(3, (r + stray(i, 2) * 0.4) * scale)];
	});
	g.drawImage(leaves(s(w) + 8, s(h) + 8, grown, (name === "pandan" && trim()?.almond?.(seed)) || ramp, seed), left, top);
	trim()?.tree?.(g, grown.map(([bx, by, r]) => [bx + left, by + top, r] as const), seed, scale);
	for (const [i, [fx, fy, long]] of falls.entries()) {
		const [px, py] = at(fx, fy);
		const end = (long + stray(i, 4)) * scale;
		for (let d = 0; d < end; d++) {
			const sway = Math.round(Math.sin(d * 0.16 + i * 2) * 1.2);
			const light = clamp(0.8 - (d / end) * 0.5 - (flip ? w - fx : fx) / w / 4);
			dot(g, px + sway - 1, py + d, ramp[0]!, 4, 2);
			dot(g, px + sway + (d % 4 < 2 ? 0 : 1), py + d, ramp[Math.round(light * 5) + 1]!, 2, 1);
		}
		// Its flowers are small and pink.
		if (i % 3 === 0) { dot(g, px - 1, py + end * 0.4, col("dragonfruit-400"), 3, 2); dot(g, px, py + end * 0.4, col("dragonfruit-200")); }
	}
	for (const [i, [fx, fy]] of fruit.entries()) {
		const [ox, oy] = at(fx + stray(i, 5), fy + stray(i, 6));
		if (name === "lychee" || name === "longan") { bunch(g, name, ox, oy, seed + i, 3 + (i % 2)); continue; }
		if (name === "durian") dot(g, ox, oy - 3, col("persimmon-900"), 1, 5);
		hang(g, name, ox, oy);
	}
}
