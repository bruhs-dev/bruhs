/** Valentine's Day. Hearts on strings and pink lights on whatever a land has, heart balloons in the sky, and letters in the sea. */
import { bruhGeometry } from "@bruhs/theme/logo";
import { foam } from "../fruit.ts";
import { line } from "../art.ts";
import { col, type Ctx, dot, hash } from "../ink.ts";
import { bulb, type Trim } from "../trim.ts";
import { adrift, bunch, drawn, heart, rising, snowBruh, strand, swags, under, wire, wound } from "./kit.ts";

const LIGHTS = ["dragonfruit", "rambutan", "lychee", "dragonfruit"];
const WOODS = ["lychee", "dragonfruit", "lychee"];

const hearts = (g: Ctx, from: readonly [number, number], to: readonly [number, number], sag: number, gap = 11, n = 0, r = 3) => strand(g, from, to, sag, gap, (x, y, i) => heart(g, x, y + 2, r, WOODS[i % 3]), n);
/** A balloon in the shape of a heart. `x` and `y` are its middle. */
function puffed(k: Ctx, x: number, y: number, tie: readonly [number, number], wood: string): void {
	const long = tie[1] - y - 8;
	for (let i = 0; i <= long; i++) { const t = i / Math.max(1, long); dot(k, x + (tie[0] - x) * t + Math.sin(t * Math.PI) * 2, y + 8 + i, col("rambutan-200")); }
	heart(k, x, y, 7, wood);
	dot(k, x - 4, y - 4, col("rambutan-50"), 2, 2);
}
/** A sealed letter, seen from the back. */
const letter = () => drawn("letter", 21, 16, (g) => {
	dot(g, 0, 0, col("lychee-900"), 21, 16); dot(g, 1, 1, col("rambutan-100"), 19, 14);
	for (let i = 0; i < 10; i++) { dot(g, 1 + i, 1 + i * 0.8, col("rambutan-400")); dot(g, 19 - i, 1 + i * 0.8, col("rambutan-400")); dot(g, 1 + i, 0 + i * 0.8, col("rambutan-50")); dot(g, 19 - i, i * 0.8, col("rambutan-50")); }
	dot(g, 1, 14, col("rambutan-300"), 19, 1); dot(g, 19, 2, col("rambutan-300"), 1, 12);
	heart(g, 10, 7, 3);
});
/** A rose, by the middle of its flower. */
function rose(g: Ctx, x: number, y: number, n: number): void {
	const wood = n % 3 === 1 ? "dragonfruit" : "lychee";
	dot(g, x - 2, y - 1, col(`${wood}-700`), 5, 4); dot(g, x - 1, y - 2, col(`${wood}-600`), 3, 6); dot(g, x - 2, y - 1, col(`${wood}-500`), 3, 2); dot(g, x - 1, y - 2, col(`${wood}-400`), 2, 1); dot(g, x, y, col(`${wood}-900`), 2, 1);
}
/** A rose bush, `half` wide either side. */
function roses(g: Ctx, x: number, base: number, half: number, tall: number, seed: number): void {
	for (let dx = -half; dx <= half; dx++) { const high = tall * Math.sqrt(1 - (dx / (half + 1)) ** 2) * (0.85 + hash(dx >> 1, seed) * 0.25); for (let up = 0; up < high; up++) dot(g, x + dx, base - 1 - up, col(high - up < 2 ? "pandan-500" : hash((dx + 40) >> 1, up >> 1) > 0.55 ? "pandan-700" : "pandan-800")); }
	const many = Math.max(3, Math.round((half * tall) / 26));
	for (let i = 0; i < many; i++) { const u = ((i + 0.5) / many) * 2 - 1; rose(g, Math.round(x + u * (half - 2)), Math.round(base - 3 - hash(i, seed) * (tall * Math.sqrt(1 - u * u) - 4)), i + seed); }
}
/** Roses all round, in the shape of a heart, with nothing in the middle. */
function ring(g: Ctx, x: number, y: number, r: number): void {
	const many = Math.round(r * 2.1);
	for (let i = 0; i < many; i++) {
		const a = (i / many) * Math.PI * 2;
		const [hx, hy] = [(16 * Math.sin(a) ** 3) / 16, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16];
		const [px, py] = [Math.round(x + hx * r), Math.round(y + hy * r)];
		dot(g, px - 3, py + 1, col("pandan-700"), 3, 2); dot(g, px + 2, py - 2, col("pandan-600"), 2, 2);
		rose(g, px, py, i);
	}
}
/** One cut into bark or rock, `r` wide either side. */
function carved(g: Ctx, x: number, y: number, r: number, dark: string, pale: string): void {
	for (let i = 0; i < r * 14; i++) { const a = (i / (r * 14)) * Math.PI * 2; const [hx, hy] = [Math.sin(a) ** 3, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16]; dot(g, x + hx * r, y + hy * r + 1, col(pale)); }
	for (let i = 0; i < r * 14; i++) { const a = (i / (r * 14)) * Math.PI * 2; const [hx, hy] = [Math.sin(a) ** 3, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16]; dot(g, x + hx * r, y + hy * r, col(dark)); }
}
/** Hearts going up out of something, each a little bigger than the last until it's gone. */
function puffs(k: Ctx, x: number, y: number, clock: number, high: number): void {
	for (let i = 0; i < 5; i++) { const t = (clock * 0.16 + i / 5 + 0.06) % 1; heart(k, Math.round(x + Math.sin(t * 7 + i * 2) * (4 + t * 12)), Math.round(y - t * high), t < 0.25 ? 3 : t < 0.55 ? 5 : t < 0.9 ? 8 : 3, WOODS[i % 3]); }
}

const valentine: Trim = {
	sky: (g, sky) => rising(sky, 62, (x, y, near, n) => {
		if (near > 0.55) { for (let i = 0; i < 9; i++) dot(g, x + Math.sin(i * 0.7) * 1.2, y + 4 + i, col("rambutan-200")); heart(g, x, y, 5, WOODS[n % 3]); dot(g, x - 3, y - 3, col("rambutan-50"), 1, 2); }
		else heart(g, x, y, near > 0.25 ? 3 : 2, WOODS[n % 3]);
	}),
	tree(g, crown, seed, scale) { swags(g, crown, seed, scale, LIGHTS); for (const [i, [x, y]] of under(crown, 22).entries()) { dot(g, x, y - 3, col("longan-950"), 1, 4); heart(g, x, y + 3, scale > 1.25 ? 4 : 3, WOODS[(i + seed) % 3]); } },
	palm: (g, at, base, tall, seed) => wound(g, at, 6, base, 10, tall - 8, LIGHTS, seed),
	branches(g, tips, seed) { for (const [i, [x, y]] of tips.entries()) { const next = tips[i + 1]; if (next) hearts(g, [x, y - 1], [next[0], next[1] - 1], 4, 15, i + seed); } },
	pine(g, x, base, tall) {
		for (let i = 0; i < 4; i++) { const up = (tall / 4) * i + 9; const reach = Math.round((1 - (up - 6) / tall) * tall * 0.3 + 4); if (reach > 3) wire(g, [x - reach, base - up - 2], [x + reach, base - up + 1], 3, LIGHTS, 6, i * 2 + tall); }
		heart(g, x, base - tall - 8, tall > 60 ? 6 : 4);
	},
	hut: (g, { x, base, half, wall }) => hearts(g, [x - half - 1, base - wall + 2], [x + half + 1, base - wall + 2], 3),
	door: (g, x, y, r) => heart(g, x, y, r - 5),
	fence: (g, x, base, long) => hearts(g, [x, base - 11], [x + long, base - 11], 2, 9),
	house(g, x, base, half, peak) { for (const side of [-1, 1]) wire(g, [x, peak], [x + side * (half + 4), base - 12], 5, LIGHTS, 8, side + 1); heart(g, x, peak - 5, 5); bulb(g, x, peak - 5, 0, "dragonfruit", true); },
	cactus(g, x, base, tall) { for (const [i, up] of [0.25, 0.5, 0.75].entries()) heart(g, x + 3, base - tall * up, 3, WOODS[i]); rose(g, x + 3, base - tall - 5, 1); rose(g, x - 7, base - tall * 0.78 - 2, 0); rose(g, x + 13, base - tall * 0.62 - 2, 0); },
	pyramid(g, x, half, tall) {
		for (const side of [-1, 1]) wire(g, [x + side * 11, line - tall - 1], [x + side * half, line - 4], -2, LIGHTS, 9, side + 1);
		heart(g, x, line - tall - 26, 10); bulb(g, x, line - tall - 26, 0, "dragonfruit", true);
		dot(g, x - 1, line - tall - 18, col("persimmon-800"), 2, 3);
	},
	igloo(g, x, base, r) {
		for (let i = 0; i < 9; i++) { const a = Math.PI * (i / 8); bulb(g, x - r + 12 - Math.cos(a) * 14, base - 2 - Math.sin(a) * 17, i, LIGHTS[i % LIGHTS.length]!); }
		heart(g, x + Math.round(r * 0.42), base - Math.round(r * 0.5), 5);
	},
	// It's blushing.
	idol(g, x, _base, half, _tall, cy, turn) {
		const { base: disc, faces } = bruhGeometry;
		const { leftEye, rightEye, mouth } = faces[turn];
		const k = half / disc.r;
		const [rx, ry] = [Math.max(2, Math.round(half * 0.15)), Math.max(1, Math.round(half * 0.09))];
		const y = Math.round(cy + ((leftEye.y + mouth.y) / 2 - disc.cy) * k);
		for (const eye of [leftEye.x - 34, rightEye.x + 34]) {
			const cx = Math.round(x + (eye - disc.cx) * k);
			for (let dy = -ry; dy <= ry; dy++) for (let dx = -rx; dx <= rx; dx++) if ((dx / rx) ** 2 + (dy / ry) ** 2 <= 1.1 && Math.abs(cx + dx - x) < half - 1) dot(g, cx + dx, y + dy, col(dy < 0 ? "dragonfruit-300" : "dragonfruit-400"));
		}
	},
	walk: (g, at, long) => { const many = Math.round(long / 25); for (let i = 0; i < many; i++) { const [a, b] = [at(i / many), at((i + 1) / many)]; hearts(g, [a[0], a[1] - 9], [b[0], b[1] - 9], 3, 9, i, 2); } },
	wreck(g, mast, base) {
		hearts(g, [mast(114), base - 114], [mast(34) - 46, base - 36], 3);
		hearts(g, [mast(114), base - 114], [mast(34) + 48, base - 56], 3, 11, 2);
		// Its sail has been mended.
		heart(g, mast(80) - 3, base - 80, 9);
	},
	// Hearts all the way up the lighthouse.
	stripe(up, x) { const row = Math.floor(up / 17); const [u, v] = [(((x + (row % 2) * 8 + 80) % 16) - 7.5) / 6.4, ((up % 17) - 7.5) / 6.6]; const a = u * u + v * v - 1; return a * a * a - u * u * v * v * v <= 0; },
	cap: "dragonfruit",
	lantern(k, x, y, n) { heart(k, x, y + 6, 6, WOODS[n % 3]); dot(k, x - 3, y + 3, col("rambutan-50"), 1, 2); },
	pole: (up, i) => (Math.floor((up + i * 1.5 + 60) / 5) % 2 ? ["dragonfruit-400", "dragonfruit-500", "dragonfruit-700"] : ["rambutan-50", "rambutan-100", "rambutan-300"])[i]!,
	jetty: (k, left, right, top) => hearts(k, [left, top + 2], [right, top + 2], 2, 10),
	afloat: (k, x, y, n, clock) => adrift(k, letter(), x, y, n, clock, foam),
	places: {
		home(g, at) {
			heart(g, at(277), line - 129, 9); bulb(g, at(277), line - 129, 0, "dragonfruit", true);
			carved(g, at(279), line - 26, 5, "persimmon-950", "persimmon-500");
			roses(g, at(205), line + 2, 9, 12, 2); roses(g, at(262), line + 2, 8, 11, 5); roses(g, at(301), line + 2, 11, 13, 4);
		},
		// Two of them, and only one heart.
		"blueberry 1"(g, at) {
			const tops = [snowBruh(g, at(156), line + 2, 9, "lychee"), snowBruh(g, at(186), line + 2, 9, "dragonfruit")];
			heart(g, at(171), Math.min(...tops) - 5, 5);
		},
		"blueberry 0"(g, at) { roses(g, at(48), line + 2, 11, 13, 1); roses(g, at(140), line + 2, 9, 11, 3); },
		"persimmon 0": (g, at) => ring(g, at(130), line - 32, 20),
		"lychee 2"(g, at) { for (const [x, tall] of [[56, 50], [100, 70], [156, 44]] as const) wound(g, (up) => at(x) + 2 + Math.sin(up / 14) * 3, 6, line - 16, 6, tall - 4, LIGHTS, x); },
		"longan 0": (g, at) => carved(g, at(75), line - 35, 6, "longan-950", "persimmon-400"),
		"longan 1": (g, at) => carved(g, at(92), line - 34, 9, "longan-950", "persimmon-400"),
		"coconut 1"(g, at) { roses(g, at(236), line + 2, 8, 11, 6); },
		"coconut 2"(g, at) { heart(g, at(64), line - 62, 13); },
		finish(g, at) { heart(g, at(210), line - 104, 7); bulb(g, at(210), line - 104, 0, "dragonfruit", true); roses(g, at(232), line + 1, 9, 12, 3); },
	},
	live: {
		home: ({ k, x, y, clock }) => bunch(k, x + 326, y, clock, WOODS, 0, puffed),
		"lychee 1": ({ k, x, y, clock }) => puffs(k, x + 134, y - 138, clock || 3, 70),
		"rambutan 2": ({ k, x, y, clock }) => bunch(k, x + 196, y - 6, clock, WOODS, 1, puffed),
		"starfruit 1": ({ k, x, y, clock }) => bunch(k, x + 192, y - 78, clock, WOODS, 1, puffed),
		"mangosteen 1": ({ k, x, y, clock }) => bunch(k, x + 196, y, clock, WOODS, 2, puffed),
	},
};
export default valentine;
