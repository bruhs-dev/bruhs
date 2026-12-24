/** Autumn in Pandan Bay. A sea almond turns red and gold before it drops its leaves, which few trees this far south do. */
import { line } from "../art.ts";
import { col, type Ctx, dot, hash, inks } from "../ink.ts";
import type { Trim } from "../trim.ts";

/** Leaves raked up, `half` wide either side. */
function heap(g: Ctx, x: number, base: number, half: number, tall: number, seed: number): void {
	for (let dx = -half; dx <= half; dx++) { const high = tall * (1 - (dx / (half + 1)) ** 2) + hash(dx >> 1, seed) * 2; for (let up = 0; up < high; up++) dot(g, x + dx, base - 1 - up, col(["lychee-600", "persimmon-500", "durian-400", "persimmon-600", "lychee-500", "persimmon-400"][Math.floor(hash((dx + 90) >> 1, up + seed * 5) * 6)]!)); }
	for (let i = 0; i < half; i++) dot(g, x + (hash(i, seed) - 0.5) * half * 3.4, base - 1, col(i % 2 ? "persimmon-500" : "lychee-500"), 2, 1);
}
const RAMPS = [
	() => inks("lychee-950", "lychee-800", "lychee-700", "lychee-600", "persimmon-600", "persimmon-500", "persimmon-300"),
	() => inks("persimmon-900", "persimmon-800", "persimmon-700", "persimmon-600", "persimmon-500", "persimmon-400", "durian-300"),
	() => inks("persimmon-900", "persimmon-700", "persimmon-600", "durian-600", "durian-500", "durian-400", "durian-200"),
];
const autumn: Trim = {
	almond: (seed) => RAMPS[({ 8: 0, 3: 2, 6: 1, 5: 0 } as Record<number, number>)[seed] ?? 1]!(),
	air: { pandan: [{ kind: "drift", inks: ["lychee-500", "persimmon-500", "persimmon-400", "durian-400"], rate: 9, wind: 26, fall: 19, life: 12, big: 2 }] },
	places: {
		home(g, at) { heap(g, at(262), line + 2, 11, 9, 2); heap(g, at(302), line + 2, 13, 7, 5); heap(g, at(84), line - 36, 8, 4, 3); },
		"pandan 0": (g, at) => heap(g, at(84), line + 1, 10, 6, 4),
		"pandan 1"(g, at) { heap(g, at(142), line + 1, 13, 9, 3); heap(g, at(196), line - 20, 8, 5, 6); },
		"pandan 2": (g, at) => heap(g, at(70), line + 1, 10, 6, 1),
	},
};
export default autumn;
