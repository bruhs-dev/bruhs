/** Summer in Pandan Bay. Fireflies over the grass and little flashes on the shallows. */
import { col, dot, hash, inks } from "../ink.ts";
import type { Stage } from "../place.ts";
import { DECK } from "../rigging.ts";
import type { Trim } from "../trim.ts";

function shore(wide: number, seed: number) {
	return ({ k, x, y, clock, light }: Stage) => {
		// A slow drift with a different pulse for each firefly.
		for (let i = 0; i < wide / 23; i++) {
			const phase = i * 2.4 + seed;
			const t = phase + clock * (0.7 + hash(i, seed) * 0.5);
			const u = Math.round(x + 12 + i * 23 + 9 * Math.sin(t));
			const v = Math.round(y - 23 - hash(i, seed + 3) * 40 - 5 * Math.sin(t * 1.7));
			const glow = Math.sin(t * 2 + phase);
			if (glow < -0.65) continue;
			dot(k, u - 1, v - 1, col("pandan-800"), 3, 3);
			dot(k, u, v, col(glow > 0.5 ? "durian-100" : "durian-400"), 1, 2);
			if (glow > 0.2) {
				dot(k, u - 1, v, col("durian-300"), 3, 1);
				light(u, v, 11, glow, col("durian-300"));
			}
		}
		// A glint opens into a cross and shrinks back to a short crest.
		for (let i = 0; i < wide / 18; i++) {
			const t = clock * 0.65 + hash(i, seed);
			const r = Math.round(3 - 12 * Math.abs(t % 1 - 0.5));
			if (r < 0) continue;
			const u = x + i * 18 + Math.round(hash(i, Math.floor(t)) * 14);
			const v = y + DECK + 32 + Math.round(hash(i, seed + 1) * 34);
			dot(k, u - r, v, col("rambutan-50"), 2 * r + 1, 1);
			if (r > 1) dot(k, u, v - r + 1, col("durian-100"), 1, 2 * r - 1);
		}
	};
}

const summer: Trim = {
	bay: {
		turf: inks("pandan-800", "pandan-700", "pandan-600", "pandan-500", "pandan-400", "pandan-300", "pandan-300+durian-300"),
		sea: ["blueberry-200", "blueberry-300+pandan-200", "blueberry-400+pandan-300", "blueberry-500+pandan-400", "blueberry-600", "blueberry-700"],
		water: ["rambutan-50", "blueberry-600", "pandan-100+blueberry-100", "pandan-300+blueberry-300", "durian-100"],
	},
	almond: () => inks("pandan-900", "pandan-800", "pandan-600", "pandan-500", "pandan-400", "pandan-300", "pandan-300+durian-200"),
	live: { home: shore(330, 3), "pandan 0": shore(200, 4), "pandan 1": shore(226, 5), "pandan 2": shore(220, 6) },
};
export default summer;
