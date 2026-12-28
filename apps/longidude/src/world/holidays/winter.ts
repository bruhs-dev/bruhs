/** Winter in Pandan Bay. A dusting on the sea almonds and snow banked against the hut. */
import { line, patch } from "../art.ts";
import { col, type Ctx, dot, inks } from "../ink.ts";
import { SNOW } from "../props.ts";
import type { Trim } from "../trim.ts";

function bank(g: Ctx, x: number, half: number, high: number) {
	for (let dx = -half; dx <= half; dx++) {
		const h = Math.round(high * (1 - (dx / half) ** 2) * (0.65 + patch(dx / 9, 0, x) * 0.6));
		if (!h) continue;
		dot(g, x + dx, line - h, col("blueberry-200"), 1, h);
		dot(g, x + dx, line - h, col(dx > half / 2 ? "blueberry-50" : "rambutan-50"), 1, Math.ceil(h * 0.65));
	}
}

function frost(g: Ctx, x: number) {
	const eaves = line - 43;
	// Follow the slope of the thatch, leaving its round window clear.
	for (let dx = -47; dx < 47; dx++) {
		const rise = Math.round(49 * Math.min(1, (47 - Math.abs(dx)) / 41) ** (1 / 1.15));
		const depth = Math.round(5 + patch(dx / 7, 2, 3) * 7);
		const y = eaves - rise - 1;
		dot(g, x + dx, y, col("blueberry-300"), 1, depth + 2);
		dot(g, x + dx, y, col(dx > 6 ? "blueberry-100" : "rambutan-50"), 1, depth);
		const ice = Math.round(2 + patch(dx / 4, 0, 8) * 4);
		dot(g, x + dx, eaves - 2, col("blueberry-200"), 1, ice + 1);
		dot(g, x + dx, eaves - 3, col("rambutan-50"), 1, ice);
	}
	for (const dx of [-39, -36, -18, 7, 28, 32, 41]) {
		dot(g, x + dx, eaves + 1, col("blueberry-100"), 2, 5);
		dot(g, x + dx, eaves + 2, col("rambutan-50"), 1, 5 + (dx & 3));
	}
	dot(g, x + 11, line - 16, col("rambutan-50"), 18, 2);
}

const winter: Trim = {
	bay: {
		turf: SNOW,
		sea: ["blueberry-100", "blueberry-200", "blueberry-300", "blueberry-400+rambutan-400", "blueberry-700+rambutan-600", "blueberry-800"],
		water: ["rambutan-50", "blueberry-700", "blueberry-100", "blueberry-300", "blueberry-50"],
	},
	almond: () => inks("blueberry-950", "pandan-900+blueberry-800", "pandan-700+blueberry-700", "pandan-600+blueberry-400", "blueberry-200", "blueberry-50", "rambutan-50"),
	air: { pandan: [{ kind: "drift", inks: ["rambutan-50", "blueberry-50", "blueberry-100"], rate: 6, wind: 8, fall: 14, life: 16, big: 2 }] },
	places: {
		home(g, at) {
			frost(g, at(174));
			bank(g, at(211), 24, 7);
			bank(g, at(284), 33, 9);
		},
		"pandan 0": (g, at) => bank(g, at(76), 22, 6),
		"pandan 1": (g, at) => bank(g, at(156), 34, 8),
		"pandan 2": (g, at) => bank(g, at(88), 29, 9),
	},
};
export default winter;
