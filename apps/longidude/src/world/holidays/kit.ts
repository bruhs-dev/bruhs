/** What holidays are decorated with: lights on wires, wreaths, bows and the like. */
import { bruhGeometry } from "@bruhs/theme/logo";
import { clamp, col, type Ctx, dot, hash, sheet } from "../ink.ts";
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
/** Art that's drawn the first time it's wanted, by its name. */
const kept = new Map<string, HTMLCanvasElement>();
export function drawn(name: string, w: number, h: number, paint: (g: Ctx) => void): HTMLCanvasElement {
	let art = kept.get(name);
	if (!art) { const [made, g] = sheet(w, h); paint(g); kept.set(name, (art = made)); }
	return art;
}
/** The logo's face, cut into something round. `x` and `y` are its middle and `r` how big it is. */
export function bruhFace(g: Ctx, x: number, y: number, r: number, ink: string, lips = ink, thick = Math.max(1, Math.round(r * 0.1)), turn: "left" | "original" | "right" = "original"): void {
	const { base: disc, faces } = bruhGeometry;
	const k = r / disc.r;
	const cut = (at: { x: number; y: number }, wide: number, c: string) => dot(g, x + (at.x - disc.cx) * k - wide / 2, y + (at.y - disc.cy) * k, col(c), Math.round(wide), thick);
	cut(faces[turn].leftEye, r * 0.42, ink);
	cut(faces[turn].rightEye, r * 0.42, ink);
	cut(faces[turn].mouth, r * 0.72, lips);
}
/** A knitted scarf round something `half` wide either side of `x`, with one end hanging down. */
export function scarf(g: Ctx, x: number, y: number, half: number, wood = "lychee"): void {
	const deep = Math.max(4, Math.round(half * 0.3));
	const stripe = Math.max(3, Math.round(half * 0.2));
	const knit = (px: number, py: number, run: number, light: number) => {
		const shade = light > 0.75 ? 0 : light > 0.35 ? 1 : light > 0.1 ? 2 : 3;
		dot(g, px, py, col(Math.floor((run + 900) / stripe) % 3 ? [`${wood}-400`, `${wood}-500`, `${wood}-600`, `${wood}-800`][shade]! : ["rambutan-50", "rambutan-100", "rambutan-200", "rambutan-400"][shade]!));
	};
	const [end, wide, long] = [x + half * 0.42, Math.max(4, Math.round(half * 0.34)), half * 1.05];
	for (let d = 0; d < long; d++) for (let i = 0; i < wide; i++) knit(end + i + d * 0.06, y + d, d, i === 0 ? 0.9 : i > wide - 2 ? 0.05 : 0.5);
	for (let i = 0; i < wide; i += 2) dot(g, end + i + half * 0.06, y + long, col(`${wood}-500`), 1, Math.max(2, Math.round(half * 0.09)));
	const reach = half + 1;
	for (let dx = -reach; dx <= reach; dx++) {
		const u = dx / reach;
		const drop = Math.round(Math.sqrt(1 - u * u * 0.96) * half * 0.16);
		for (let d = 0; d < deep; d++) knit(x + dx, y - deep + drop + d, dx + d * 0.7, d === 0 ? 0.9 : d > deep - 2 || u > 0.93 ? 0.05 : clamp(0.62 - u * 0.4));
	}
}
/** A Bruh rolled out of snow, with the logo's own face and a scarf. It gives back the row its head begins on, for a hat. */
export function snowBruh(g: Ctx, x: number, base: number, r: number, wood: string): number {
	const ball = (y: number, half: number) => {
		for (let dy = -half; dy <= half; dy++) for (let dx = -half; dx <= half; dx++) {
			const d = Math.hypot(dx + 0.5, dy + 0.5) / half;
			if (d > 1) continue;
			const light = 0.55 - (dx / half) * 0.35 - (dy / half) * 0.45;
			dot(g, x + dx, y + dy, col(d > 0.93 && dx + dy > 0 ? "blueberry-400" : light > 0.35 ? "rambutan-50" : light > 0.08 ? "blueberry-100" : light > -0.12 ? "blueberry-200" : "blueberry-300"));
		}
	};
	const low = Math.round(r * 1.25);
	ball(base - low + 3, low);
	const cy = base - low * 2 + 6 - Math.round(r * 0.7);
	for (const side of [-1, 1]) for (let i = 0; i < r * 1.1; i++) dot(g, x + side * (low * 0.8 + i), base - low * 1.2 - i * 0.7, col("persimmon-900"), 2, 1);
	ball(cy, r);
	bruhFace(g, x, cy, r, "longan-950", "persimmon-500");
	scarf(g, x, cy + r + 1, Math.round(r * 0.8), wood);
	for (const i of [0, 1]) dot(g, x - 1, base - low + 4 + i * 6, col("longan-950"), 2, 2);
	return cy - r;
}
/** A round balloon on a string. `x` and `y` are the middle of it. */
export function balloon(k: Ctx, x: number, y: number, tie: readonly [number, number], wood: string): void {
	const long = tie[1] - y - 7;
	for (let i = 0; i <= long; i++) { const t = i / Math.max(1, long); dot(k, x + (tie[0] - x) * t + Math.sin(t * Math.PI) * 2, y + 7 + i, col("rambutan-200")); }
	for (let dy = -6; dy <= 6; dy++) for (let dx = -5; dx <= 5; dx++) {
		const d = Math.hypot(dx / 5, dy / 6);
		if (d > 1.04) continue;
		const light = -dx * 0.7 - dy;
		dot(k, x + dx, y + dy, col(`${wood}-${d > 0.86 && dx + dy > 1 ? 800 : light > 2.5 ? 300 : light > -3 ? 500 : 600}`));
	}
	dot(k, x - 2, y - 4, col("rambutan-50"), 2, 2); dot(k, x - 1, y + 7, col(`${wood}-700`), 3, 1);
}
/** Three balloons tied to one spot. `one` draws each. */
export function bunch(k: Ctx, x: number, y: number, clock: number, woods: Inks, n = 0, one = balloon): void {
	for (const [i, [dx, up]] of ([[-8, 33], [7, 37], [0, 47]] as const).entries()) one(k, Math.round(x + dx + Math.sin(clock * 0.9 + i * 2 + n) * 1.6), Math.round(y - up + Math.sin(clock * 1.3 + i + n)), [x, y], woods[(i + n) % woods.length]!);
}
/** Rows of a drawing, each letter of them an ink. A dot is nothing. */
export function pixels(g: Ctx, x: number, y: number, rows: readonly string[], inks: Record<string, string>): void {
	for (const [dy, row] of rows.entries()) for (let i = 0; i < row.length; i++) { const ink = inks[row[i]!]; if (ink) dot(g, x + i, y + dy, col(ink)); }
}
/** A heart, by its middle. `r` is how far it reaches to either side. */
export function heart(g: Ctx, x: number, y: number, r: number, wood = "lychee"): void {
	const small = r <= 2 ? ["##.##", "#####", "#####", ".###.", "..#.."] : r === 3 ? [".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."] : null;
	const put = (dx: number, dy: number, light: number, rim: boolean) => dot(g, x + dx, y + dy, col(`${wood}-${rim ? 800 : light > 0.62 ? 300 : light > -0.8 ? 500 : 600}`));
	if (small) {
		for (const [dy, row] of small.entries()) for (let i = 0; i < row.length; i++) if (row[i] === "#") put(i - r, dy - 2, dy === 1 && i === 1 ? 1 : i > row.length * 0.6 ? -1 : 0, false);
		return;
	}
	const inside = (dx: number, dy: number) => { const [u, v] = [(dx / r) * 1.14, 0.22 - (dy / r) * 1.12]; const a = u * u + v * v - 1; return a * a * a - u * u * v * v * v <= 0; };
	for (let dy = -r - 1; dy <= r + 2; dy++) for (let dx = -r - 1; dx <= r + 1; dx++) if (inside(dx, dy)) put(dx, dy, -(dx + dy) / r + (Math.hypot(dx / r + 0.45, dy / r + 0.42) < 0.2 ? 0.7 : 0), !inside(dx + 1, dy) || !inside(dx, dy + 1));
}
/** Small things hung along a string from one spot to another. */
export function strand(g: Ctx, [x0, y0]: Spot, [x1, y1]: Spot, sag: number, gap: number, hang: (x: number, y: number, n: number) => void, from = 0): void {
	const long = Math.hypot(x1 - x0, y1 - y0);
	const at = (t: number): Spot => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag];
	for (let i = 0; i <= long; i++) dot(g, ...at(i / long), col("longan-950"));
	const many = Math.max(1, Math.round(long / gap));
	for (let i = 0; i < many; i++) { const [x, y] = at((i + 0.5) / many); hang(Math.round(x), Math.round(y) + 1, i + from); }
}
/** Spots to hang things from under the leaves of a tree, each at least `gap` from the next. */
export function under(crown: readonly (readonly [number, number, number])[], gap: number): Spot[] {
	const spots: Spot[] = [];
	for (const [x, y, r] of crown.toSorted((a, b) => b[1] - a[1])) if (!spots.some(([a, b]) => Math.hypot(a - x, b - y - r * 0.6) < gap)) spots.push([Math.round(x), Math.round(y + r * 0.6)]);
	return spots;
}
/** Things going slowly up the sky, smaller the higher they are. `near` is 1 at the bottom and 0 at the top. */
export function rising(sky: { w: number; head: number; horizon: number; clock: number; still: boolean }, apart: number, draw: (x: number, y: number, near: number, n: number) => void): void {
	const { w, head, horizon, clock, still } = sky;
	const top = Math.max(6, Math.min(head + 12, horizon - 90));
	const many = Math.max(4, Math.round(w / apart));
	for (let i = 0; i < many; i++) {
		const all = (still ? 0 : clock) / (30 + hash(i, 2) * 16) + hash(i, 9) + i / many;
		const [turn, t] = [Math.floor(all), all % 1];
		draw(Math.round(w * ((i + 0.1 + hash(i, turn + 3) * 0.8) / many) + Math.sin(t * 9 + i) * 4), Math.round(horizon - (horizon - top) * t), 1 - t, i);
	}
}
/** A tangerine with a leaf on it, standing on `base`. */
export function tangerine(g: Ctx, x: number, base: number, r: number): void {
	const ry = Math.max(2, Math.round(r * 0.86));
	const y = base - ry;
	for (let dy = -ry; dy <= ry; dy++) for (let dx = -r; dx <= r; dx++) {
		const d = Math.hypot(dx / (r + 0.3), dy / (ry + 0.3));
		if (d > 1) continue;
		const light = -(dx + dy * 1.2) / r;
		const pore = r > 6 && hash((dx + 30) >> 1, (dy + 30) >> 1) > 0.9;
		dot(g, x + dx, y + dy, col(`persimmon-${d > 0.84 && dx + dy > 0 ? 800 : light > 0.7 ? 300 : light > -0.2 ? (pore ? 500 : 400) : light > -0.9 ? 500 : 600}`));
	}
	const s = Math.max(1, Math.round(r / 5));
	dot(g, x - (s >> 1), y - ry - s * 2, col("persimmon-900"), s, s * 2 + 1);
	const long = Math.max(3, Math.round(r * 0.9));
	for (let i = 0; i < long; i++) { const half = Math.sin(((i + 0.6) / long) * Math.PI) * Math.max(1, r * 0.22); for (let d = -Math.round(half); d <= half; d++) dot(g, x + s + i, y - ry - s * 1.5 - i * 0.35 + d, col(d < 0 ? "pandan-400" : d === 0 && r > 5 ? "pandan-600" : "pandan-700")); }
}
