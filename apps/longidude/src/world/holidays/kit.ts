/** What holidays are decorated with: lights on wires, wreaths, bows and the like. */
import { clamp, col, type Ctx, dot, hash } from "../ink.ts";
import { bulb } from "../trim.ts";

type Spot = readonly [number, number];
export type Inks = readonly string[];

/** A wire hung from one spot to another, with a light every `gap` pixels. */
export function wire(g: Ctx, [x0, y0]: Spot, [x1, y1]: Spot, sag: number, inks: Inks, gap = 7, from = 0): void {
	const long = Math.hypot(x1 - x0, y1 - y0);
	const many = Math.max(1, Math.round(long / gap));
	const at = (t: number): Spot => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag];
	for (let i = 0; i <= long; i++) dot(g, ...at(i / long), col("pandan-950"));
	for (let i = 0; i <= many; i++) { const [x, y] = at(i / many); bulb(g, x, y + 1, i + from, inks[(i + from) % inks.length]!); }
}
/** Little flags on a string from one spot to another. */
export function pennants(g: Ctx, [x0, y0]: Spot, [x1, y1]: Spot, sag: number, inks: Inks, from = 0): void {
	const long = Math.hypot(x1 - x0, y1 - y0);
	const at = (t: number): Spot => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag];
	const many = Math.max(1, Math.floor(long / 7));
	for (let i = 0; i < many; i++) {
		const [x, y] = at((i + 0.5) / many);
		const ink = inks[(i + from) % inks.length]!;
		for (const [dy, half] of [2, 2, 1, 1, 0].entries()) { dot(g, x - half, y + 1 + dy, col(`${ink}-${dy ? 500 : 300}`), half * 2 + 1, 1); if (half) dot(g, x + half, y + 1 + dy, col(`${ink}-700`)); }
	}
	for (let i = 0; i <= long; i++) dot(g, ...at(i / long), col("longan-950"));
}
/** The same from one end of a line to the other, in `many` loops. */
export function loops(g: Ctx, [x0, y0]: Spot, [x1, y1]: Spot, many: number, sag: number, inks: Inks, gap = 7, from = 0): void {
	const at = (i: number): Spot => [x0 + ((x1 - x0) * i) / many, y0 + ((y1 - y0) * i) / many];
	for (let i = 0; i < many; i++) wire(g, at(i), at(i + 1), sag, inks, gap, from + i * 2);
}
/** Wires across the crown of a tree, each as wide as the crown is there. */
export function swags(g: Ctx, crown: readonly (readonly [number, number, number])[], seed: number, scale: number, inks: Inks): void {
	const [top, foot] = [Math.min(...crown.map(([, y, r]) => y - r)), Math.max(...crown.map(([, y, r]) => y + r))];
	const many = foot - top > 44 ? 3 : 2;
	for (let i = 0; i < many; i++) {
		const y = top + (foot - top) * ((i + 0.62) / (many + 0.35));
		const across = crown.filter(([, by, r]) => Math.abs(by - y) < r * 0.9).map(([x, by, r]) => { const half = Math.sqrt(r * r - (by - y) ** 2); return [x - half, x + half] as const; });
		if (!across.length) continue;
		const [a, b] = [Math.min(...across.map(([left]) => left)) + 3, Math.max(...across.map(([, right]) => right)) - 3];
		const tilt = (i % 2 ? 1 : -1) * 3 * scale;
		if (b - a >= 12) wire(g, [a, y - tilt], [b, y + tilt], 5 * scale, inks, 8, i * 2 + seed);
	}
}
/** Lights wound round something upright. `at` gives its middle at each height. */
export function wound(g: Ctx, at: (up: number) => number, wide: number, base: number, from: number, to: number, inks: Inks, seed = 0): void {
	for (let up = from, n = seed; up < to; up += 9, n++) {
		const x = at(up);
		for (let i = 0; i <= wide; i++) dot(g, x - wide / 2 + i, base - up - (i / wide) * 4, col("pandan-950"));
		bulb(g, x - wide / 2 + 1, base - up, n, inks[n % inks.length]!);
		if (wide > 5) bulb(g, x + wide / 2 - 1, base - up - 4, n + 2, inks[(n + 2) % inks.length]!);
	}
}
/** The top of a tree. `y` is the row under it. */
export function star(g: Ctx, x: number, y: number, big = false): void {
	const rows: readonly (readonly [wide: number, legs?: number])[] = big ? [[1], [1], [3], [3], [13], [11], [9], [7], [7], [9], [3, 4], [2, 5]] : [[1], [1], [7], [5], [3], [5], [1, 2]];
	const tall = rows.length;
	for (const [dy, [w, legs]] of rows.entries()) { const half = legs ?? w >> 1; dot(g, x - half - 1, y - tall + dy, col("persimmon-700"), half * 2 + 3, 1); dot(g, x - half, y - tall + dy - 1, col("persimmon-700"), half * 2 + 1, 1); }
	for (const [dy, [w, legs]] of rows.entries()) {
		const row = (from: number, wide: number) => dot(g, x + from, y - tall + dy, col(dy < tall / 2 ? "durian-300" : "durian-500"), wide, 1);
		if (legs) { row(-legs, w); row(legs - w + 1, w); } else row(-(w >> 1), w);
	}
	dot(g, x, y - tall + (big ? 4 : 2), col("rambutan-50"), 1, big ? 4 : 2);
	bulb(g, x, y - (tall >> 1), 0, "durian", true);
}
export function bow(g: Ctx, x: number, y: number, wood = "lychee", s = 1): void {
	const d = (dx: number, dy: number, step: number, w: number, h: number) => dot(g, x + dx * s, y + dy * s, col(`${wood}-${step}`), w * s, h * s);
	d(-4, -1, 600, 3, 4); d(2, -1, 700, 3, 4); d(-4, -1, 400, 2, 1); d(2, -1, 500, 2, 1);
	d(-1, 0, 400, 3, 3); d(-3, 3, 600, 2, 3); d(2, 3, 700, 2, 3);
}
export function wreath(g: Ctx, x: number, y: number, r: number, wood = "lychee"): void {
	const thick = r > 12 ? 0.6 : 0.48;
	for (let dy = -r - 1; dy <= r + 1; dy++) for (let dx = -r - 1; dx <= r + 1; dx++) {
		// Its edge is needles, more ragged the bigger it is.
		const d = Math.hypot(dx, dy) + (r > 12 ? (hash(dx + 40, dy + 50) - 0.5) * 2 : 0);
		if (d > r + 0.3 || d < r * thick) continue;
		const grain = r > 12 ? hash((dx + 60) >> 1, (dy + 60) >> 1) : hash(dx + 20, dy + 30);
		const light = -dx - dy + (grain - 0.5) * r;
		dot(g, x + dx, y + dy, col(d > r - 0.8 && dx + dy > 0 ? "pandan-950" : light > r * 0.5 ? "pandan-500" : light > -r * 0.5 ? "pandan-700" : "pandan-800"));
	}
	const berries = r > 12 ? 11 : 5;
	const big = r > 12 ? 2 : 1;
	for (let i = 0; i < berries; i++) { const a = 0.4 + (i / berries) * Math.PI * 2; dot(g, x + Math.cos(a) * r * 0.79, y + Math.sin(a) * r * 0.79, col(i % 2 ? `${wood}-400` : `${wood}-500`), big, big); }
	bow(g, x, y + r - (r > 12 ? 5 : 1), wood, r > 12 ? 2 : 1);
}
/** Greenery in loops along a rail, with a bow where each begins. */
export function garland(g: Ctx, x: number, y: number, long: number, loop: number, bows = true): void {
	for (let i = 0; i <= long; i++) {
		const sag = Math.sin(((i % loop) / loop) * Math.PI) * 4;
		dot(g, x + i, y + sag, col(i % 3 ? "pandan-600" : "pandan-500"));
		dot(g, x + i, y + sag + 1, col(i % 4 === 1 ? "pandan-900" : "pandan-700"), 1, 2);
		if (i % 5 === 3) dot(g, x + i, y + sag + 1, col("lychee-500"));
	}
	if (bows) for (let i = 0; i <= long; i += loop) bow(g, x + i, y);
}
/** A present, `x` from its left side. */
export function gift(g: Ctx, x: number, base: number, w: number, h: number, [paper, ribbon]: readonly [string, string]): void {
	const [left, top] = [Math.round(x), Math.round(base - h)];
	dot(g, left, top, col("longan-950"), w, h);
	dot(g, left + 1, top + 1, col(`${paper}-500`), w - 2, h - 2);
	dot(g, left + w - 3, top + 1, col(`${paper}-700`), 2, h - 2);
	dot(g, left + 1, top + 1, col(`${paper}-300`), w - 2, 1);
	dot(g, left + 1, top + 3, col(`${paper}-700`), w - 2, 1);
	const m = left + (w >> 1) - 1;
	dot(g, m, top + 1, col(`${ribbon}-300`), 2, h - 2); dot(g, m + 1, top + 1, col(`${ribbon}-500`), 1, h - 2);
	dot(g, m - 3, top - 3, col(`${ribbon}-400`), 3, 3); dot(g, m + 2, top - 3, col(`${ribbon}-500`), 3, 3);
	dot(g, m - 2, top - 2, col(`${ribbon}-700`)); dot(g, m + 3, top - 2, col(`${ribbon}-700`));
	dot(g, m, top - 2, col(`${ribbon}-300`), 2, 2);
}
/** Something square in the water, as low as the fruit is and with the same foam where the sea closes over its foot. It leans as it bobs. */
export function adrift(k: Ctx, art: HTMLCanvasElement, x: number, y: number, n: number, clock: number, foam: (k: Ctx, left: number, y: number, w: number, n: number, clock: number) => void): void {
	const show = Math.round(art.height * 0.72) + Math.round(Math.sin(clock * 1.6 + n) * 0.8);
	const left = Math.round(x - art.width / 2);
	const lean = Math.sin(clock * 0.9 + n * 2) * 0.09 + (n % 2 ? 0.13 : -0.13);
	for (let i = 0; i < art.width; i++) { const tall = clamp(show + Math.round((i - art.width / 2) * lean), 1, art.height); k.drawImage(art, i, 0, 1, tall, left + i, Math.round(y + 3 - tall), 1, tall); }
	foam(k, left, y, art.width, n, clock);
}
