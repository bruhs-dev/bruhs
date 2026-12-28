/** Spring in Pandan Bay. The big trees are in flower, and their petals come down on the raft. */
import { line } from "../art.ts";
import { col, type Ctx, dot, hash, inks } from "../ink.ts";
import type { Stage } from "../place.ts";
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

/** Butterflies circle the flowers, folding their wings as they climb. */
function butterflies(...flowers: [number, number][]) {
	return ({ k, x, y, clock }: Stage) => {
		for (const [i, [across, up]] of flowers.entries()) {
			const t = clock * 1.6 + across;
			const u = x + across + Math.round(15 * Math.sin(t));
			const v = y - up + Math.round(5 * Math.sin(t * 2) + 2 * Math.cos(t * 4));
			const span = 3 + Math.round(Math.cos(t * 8));
			const wing = col(i % 2 ? "blueberry-300" : "durian-300");
			for (const side of [-1, 1]) {
				const left = side < 0 ? u - span - 1 : u + 1;
				dot(k, left, v - 3, col("mangosteen-900"), span + 1, 3);
				dot(k, left + (side < 0 ? 1 : 0), v, col("mangosteen-900"), span, 3);
				dot(k, left + (side < 0 ? 1 : 0), v - 2, wing, span, 2);
				dot(k, left + (side < 0 ? 2 : 0), v, wing, span - 1, 2);
			}
			dot(k, u, v - 1, col("mangosteen-950"), 1, 3);
		}
	};
}

const spring: Trim = {
	live: {
		home: butterflies([82, 59], [259, 62], [316, 34]),
		"pandan 0": butterflies([78, 32]),
		"pandan 1": butterflies([106, 48], [180, 27]),
		"pandan 2": butterflies([61, 24]),
	},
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
