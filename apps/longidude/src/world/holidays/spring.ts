/** Spring in Pandan Bay. The big trees are in flower, and their petals come down on the raft. */
import { line } from "../art.ts";
import { col, type Ctx, dot, hash, inks } from "../ink.ts";
import type { Trim } from "../trim.ts";

/** Flowers all over a rise in the ground, or along the shore if it isn't one. */
function meadow(g: Ctx, cx: number, half: number, tall: number, many: number, seed: number): void {
	for (let i = 0; i < many; i++) {
		const u = (hash(i, seed) * 2 - 1) * 0.94;
		const x = Math.round(cx + u * half);
		const y = Math.round(line + 1 - (tall && (tall * (1 - u * u) ** 0.8 - 3) * hash(seed, i + 3)));
		const wood = ["dragonfruit", "durian", "rambutan", "mangosteen"][i % 4]!;
		dot(g, x, y - 4, col("pandan-800"), 1, 4);
		dot(g, x - 1, y - 6, col(`${wood}-${wood === "rambutan" ? 50 : 300}`), 3, 3); dot(g, x, y - 5, col(wood === "durian" ? "persimmon-500" : "durian-400"));
	}
}
/** Petals lying under a tree. */
function fallen(g: Ctx, x: number, half: number, many: number): void { for (let i = 0; i < many; i++) dot(g, x + (hash(i, 6) + hash(i, 7) - 1) * half, line - 1 + (i % 3), col(i % 3 ? "dragonfruit-300" : "dragonfruit-100"), 2, 1); }

const spring: Trim = {
	almond: () => inks("mangosteen-800+dragonfruit-900", "dragonfruit-700", "dragonfruit-600+dragonfruit-500", "dragonfruit-400", "dragonfruit-300", "dragonfruit-200", "dragonfruit-50"),
	air: { pandan: [{ kind: "drift", inks: ["dragonfruit-200", "dragonfruit-300", "dragonfruit-100", "dragonfruit-300"], rate: 13, wind: 18, fall: 15, life: 14, big: 2 }] },
	places: {
		home(g, at) { meadow(g, at(78), 64, 46, 26, 1); meadow(g, at(278), 46, 0, 9, 4); fallen(g, at(280), 52, 40); },
		"pandan 0": (g, at) => meadow(g, at(112), 70, 12, 11, 3),
		"pandan 1": (g, at) => { meadow(g, at(126), 86, 38, 24, 2); fallen(g, at(128), 44, 30); },
		"pandan 2": (g, at) => meadow(g, at(120), 84, 0, 12, 5),
	},
};
export default spring;
