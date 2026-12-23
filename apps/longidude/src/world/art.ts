/** The parts the lands are drawn from. Light always comes from the upper left, shading is in clean patches rather than speckle, and edges turned away from the light get a dark line. */
import { bayer, clamp, col, type Ctx, dot, hash, inks, mix, sheet } from "./ink.ts";

/** How far a place reaches above and below its walking line, and past each side. */
export const [UP, DOWN, SIDE] = [186, 14, 14];
export const GRASS = inks("pandan-900", "pandan-800", "pandan-700", "pandan-600", "pandan-500", "pandan-400", "pandan-300");
export const STONE = inks("mangosteen-950", "longan-800+mangosteen-900", "rambutan-900", "rambutan-700", "rambutan-500", "rambutan-400", "rambutan-200");
export const SAND = inks("persimmon-600+persimmon-400", "persimmon-300", "persimmon-200", "durian-200");
export const line = UP;

const smooth = (t: number) => t * t * (3 - 2 * t);
/** Slow noise from 0 to 1, for patches with whole shapes instead of grain. */
export function patch(x: number, y: number, seed: number) {
	const [i, j] = [Math.floor(x), Math.floor(y)];
	const [u, v] = [smooth(x - i), smooth(y - j)];
	const at = (a: number, b: number) => hash(i + a + seed * 17, j + b + seed * 31);
	return mix(mix(at(0, 0), at(1, 0), u), mix(at(0, 1), at(1, 1), u), v);
}
const flat = (ramp: readonly string[], light: number) => ramp[Math.round(clamp(light) * (ramp.length - 1))]!;
/** Darkens edges that face down or right, so a shape stands off what's behind it. */
function edge(g: Ctx, ink: string) {
	const { width: w, height: h } = g.canvas;
	const { data } = g.getImageData(0, 0, w, h);
	const full = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && data[(y * w + x) * 4 + 3]! > 0;
	for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (full(x, y) && (!full(x + 1, y) || !full(x, y + 1))) dot(g, x, y, ink);
}
const LEAF = [[1, 0, 3], [0, 1, 5], [0, 2, 4]] as const;
/** Leaves in clumps: each ball is laid over with small leaf marks, bright on top and dark beneath. */
export function leaves(w: number, h: number, balls: [number, number, number][], ramp: string[], seed: number, step = 4) {
	const [c, g] = sheet(w, h);
	for (const [n, [bx, by, r]] of balls.entries()) {
		for (let y = -r; y <= r; y++) { const half = Math.sqrt(r * r - y * y) - 1; if (half > 0) dot(g, bx - half, by + y, ramp[y > r * 0.35 ? 0 : 1]!, Math.round(half * 2), 1); }
		for (let y = -r, row = 0; y <= r; y += step - 1, row++) for (let x = -r + (row % 2) * (step / 2); x <= r; x += step) {
			const [px, py] = [x + (hash(row, x + seed + n) - 0.5) * 2.4, y + (hash(x, row + seed) - 0.5) * 2];
			const d = Math.hypot(px, py) / r;
			if (d > 0.97) continue;
			const light = 0.5 - (py / r) * 0.52 - (px / r) * 0.3 + (hash(row + n * 9, x + seed * 3) - 0.5) * 0.16;
			const at = Math.round(clamp(light) * (ramp.length - 2)) + 1;
			for (const [dx, dy, long] of LEAF) dot(g, bx + px - 2 + dx, by + py - 1 + dy, ramp[Math.max(0, at - (dy === 2 ? 2 : dy === 1 ? 1 : 0))]!, long, 1);
		}
	}
	edge(g, ramp[0]!);
	return c;
}
export function bush(g: Ctx, x: number, base: number, r: number, seed: number, ramp = GRASS) {
	const [w, h] = [r * 5, Math.round(r * 2.3)];
	const art = leaves(w, h, [[r * 1.1, r * 1.5, r * 0.8], [r * 3.8, r * 1.5, r * 0.8], [r * 1.9, r * 1.2, r], [r * 3, r * 1.1, r * 0.95]], ramp, seed, 3.5);
	g.drawImage(art, 0, 0, w, r * 2, Math.round(x - w / 2), base - r * 2, w, r * 2);
}
/** A rise in the ground. `sandy` ones are smooth, with a sharp crest and lines the wind left. */
export function hill(g: Ctx, cx: number, half: number, tall: number, seed: number, ramp = GRASS, sandy = false) {
	const top = (x: number) => { const u = x / half; return Math.round(tall * (1 - u * u) ** 0.8 + (sandy ? 0 : Math.sin(x * 0.21 + seed) * 1.4)); };
	for (let x = -half; x <= half; x++) {
		const [u, high] = [x / half, top(x)];
		// Where the crest turns from the light, wandering as it comes down.
		for (let up = 0; up < high; up++) {
			const deep = high - up;
			const crest = -0.06 + Math.sin(deep * 0.09 + seed) * 0.16 + (deep / tall) * 0.3;
			let light = u < crest ? 0.74 - (deep / (tall + 14)) * 0.34 : 0.36 - (u - crest) * 0.26;
			if (sandy) { const wind = (deep + Math.sin(x * 0.07 + seed) * 4 + x * 0.12) % 7; if (wind < 1 && wind >= 0 && patch(x / 16, up / 5, seed) > 0.45) light -= 0.15; }
			else light += (patch(x / 11, up / 5, seed) - 0.5) * 0.34;
			dot(g, cx + x, line - 1 - up, deep <= (u < crest ? 2 : 1) ? ramp.at(u < crest ? -1 : -3)! : flat(ramp, light));
		}
	}
	if (sandy) return;
	// Tufts, one tone up or down from where they grow.
	for (let i = 0; i < half * tall * 0.035; i++) {
		const x = Math.round((hash(i, seed) * 2 - 1) * half * 0.94);
		const up = Math.floor(hash(seed, i) * (top(x) - 5));
		if (up < 1) continue;
		const c = ramp[x < 0 ? (i % 3 ? 5 : 6) : i % 3 ? 3 : 1]!;
		dot(g, cx + x, line - 1 - up, c, 1, 2);
		dot(g, cx + x + 1, line - up, c);
		dot(g, cx + x + 2, line - 2 - up, c, 1, 2);
	}
	for (let x = -half + 2; x < half - 1; x++) if (hash(x, seed + 5) > 0.55) dot(g, cx + x, line - 1 - top(x) - (hash(x, seed) > 0.7 ? 1 : 0), ramp[x < 0 ? 6 : 4]!, 1, 2);
}
/** A rock built of flat faces. Each face has one tone, a bright upper left edge and a dark lower right one. */
export function rock(g: Ctx, cx: number, half: number, tall: number, seed: number, cap: string[] | null = GRASS, stone = STONE, big = 1) {
	const [gw, gh] = [15 * big, 19 * big];
	const faces: [number, number, number][] = [];
	for (let y = -gh; y < tall + gh; y += gh) for (let x = -half - gw; x <= half + gw; x += gw) faces.push([x + (hash(x, y + seed) - 0.5) * gw * 0.9, y + (hash(y, x + seed) - 0.5) * gh * 0.8, hash(x + seed, y * 3 + 1)]);
	const top = (x: number) => { const u = Math.abs(x / half); return Math.round(tall * (1 - u ** 2.6) - (patch((x + half) / 9, 0, seed) - 0.3) * Math.min(13, tall * 0.2)); };
	const face = (x: number, up: number) => {
		let [near, pick] = [1e9, 0];
		for (const [i, f] of faces.entries()) { const d = Math.abs(f[0] - x + (f[1] - up) * 0.25) + Math.abs(f[1] - up) * 0.72; if (d < near) [near, pick] = [d, i]; }
		return pick;
	};
	for (let x = -half; x <= half; x++) {
		const high = top(x);
		const drip = cap ? 3 + Math.round(patch(x / 5, 1, seed + 3) * (4 + big * 3)) : 0;
		for (let up = 0; up < high; up++) {
			const deep = high - up;
			const mine = face(x, up);
			const [fx, fy, fr] = faces[mine]!;
			let light = 0.5 - (fx / half) * 0.3 + (fy / tall) * 0.14 + (fr - 0.5) * 0.3;
			if (face(x - 1, up + 1) !== mine) light += 0.17;
			else if (face(x + 1, up - 1) !== mine) light -= 0.22;
			if (up < 5) light -= 0.12;
			if (x + 1 > half || top(x + 1) < up) light = Math.min(light, 0.1);
			let c = flat(stone, light);
			if (cap && Math.abs(x / half) < 0.86 && deep <= drip) c = deep < 2 ? cap[6]! : deep < drip - 1 ? cap[x < half * 0.15 ? 5 : 4]! : cap[x < half * 0.15 ? 3 : 2]!;
			else if (cap && Math.abs(x / half) < 0.86 && deep === drip + 1) c = flat(stone, light - 0.3);
			dot(g, cx + x, line - 1 - up, c);
		}
	}
}
/* ---------------------------------------------------------------- far away */
export const FAR = { w: 560, h: 96 };
export interface Range { seed: number; many: number; tall: number; steep: number; /** Shoulders like dunes instead of straight sides. */ round?: boolean; snow?: number; crater?: number; floor?: number }
/** Mountains or dunes with a ridge that wanders down from every peak, lit on one side and shaded on the other. */
export function range({ seed, many, tall, steep, round = false, snow = 0, crater = 0, floor = 0 }: Range, [lit, body, shade, haze]: string[], glow?: string) {
	const [c, g] = sheet(FAR.w, FAR.h);
	const peaks = Array.from({ length: many }, (_, i) => ({ x: ((i + 0.25 + hash(i, seed) * 0.5) / many) * FAR.w, high: tall * (0.5 + hash(seed, i) * 0.5), steep: steep * (0.8 + hash(i + 3, seed) * 0.4) })).sort((a, b) => b.high - a.high);
	for (const p of peaks) p.high *= clamp(Math.min(p.x, FAR.w - p.x) / 130) ** 0.6;
	const reach = (p: (typeof peaks)[number], x: number) => {
		const d = x - p.x;
		if (round) { const width = p.high / p.steep; return p.high * Math.exp(-((d / (d < 0 ? width * 1.25 : width * 0.7)) ** 2)); }
		return Math.min(p.high - crater, p.high - Math.abs(d) * p.steep) + (patch(x / 5, p.x, seed) - 0.5) * 5;
	};
	for (let x = 0; x < FAR.w; x++) {
		const shore = floor * clamp(Math.min(x, FAR.w - 1 - x) / 60) * (0.7 + patch(x / 20, 3, seed) * 0.5);
		// Lower ones stand in front, so the last to reach this height wins.
		for (const p of peaks) {
			const high = Math.round(reach(p, x));
			for (let up = 0; up < high; up++) {
				const down = p.high - up;
				const ridge = p.x + (round ? Math.sin(down * 0.075 + p.x) * down * 0.34 : (patch(down / 7, p.x, seed) - 0.42) * (6 + down * 0.55) + down * 0.08);
				const sunny = x < ridge;
				const spur = round ? 0 : patch((x + (sunny ? down : -down) * 0.7) / 9, down / 17, seed + 2);
				let ink = sunny ? (spur > 0.62 ? body! : lit!) : spur > 0.64 ? body! : shade!;
				if (snow && down < snow * (0.75 + patch(x / 4, p.x, seed + 5) * 0.8)) ink = sunny ? col("rambutan-50") : col("blueberry-200");
				if (up < 12 && bayer(x, up) > up / 12) ink = haze!;
				dot(g, x, FAR.h - 1 - up, ink);
			}
			if (glow && crater && Math.abs(x - p.x) < crater / p.steep && high > 20) dot(g, x, FAR.h - high, glow, 1, 2);
		}
		for (let up = 0; up < shore; up++) dot(g, x, FAR.h - 1 - up, up > shore - 2 ? lit! : haze!);
	}
	return c;
}
/** A town along the water, with a light in some of the windows. */
export function skyline(seed: number, [lit, body, shade, haze]: string[], light: string, tiers: number) {
	const [c, g] = sheet(FAR.w, FAR.h);
	for (let i = 0, x = 24; x < FAR.w - 50; i++) {
		const wide = 16 + Math.floor(hash(i, seed) * 14);
		const near = clamp(Math.min(x, FAR.w - x) / 110);
		const many = 1 + Math.floor(hash(seed, i) * tiers * near);
		let [y, half] = [FAR.h, wide / 2];
		for (let t = 0; t < many; t++) {
			const tall = t ? 7 : 10;
			dot(g, x + wide / 2 - half + 2, y - tall, body!, Math.round(half * 2 - 4), tall);
			dot(g, x + wide / 2 + half * 0.3, y - tall, shade!, Math.round(half * 0.7 - 2), tall);
			for (let k = 0; k < half * 2 - 8; k += 4) if (hash(i * 7 + t, k) > 0.5) dot(g, x + wide / 2 - half + 4 + k, y - tall + 3, light, 1, 2);
			y -= tall;
			for (let up = 0; up < 5; up++) { const w = half + 2 - up * (t === many - 1 ? half / 5 : 1.4); dot(g, x + wide / 2 - w, y - up, up === 0 ? lit! : shade!, Math.round(w * 2), 1); dot(g, x + wide / 2 - w, y - up, lit!, 2, 1); }
			for (const s of [-1, 1]) dot(g, x + wide / 2 + s * (half + 2) - (s < 0 ? 1 : 0), y - 2, lit!, 1, 2);
			y -= 4;
			half *= 0.76;
		}
		dot(g, x + wide / 2, y - 5, lit!, 1, 5);
		x += wide + Math.floor(hash(i, seed + 2) * 12) - 2;
	}
	for (let x = 0; x < FAR.w; x++) for (let up = 0; up < 6; up++) if (bayer(x, up) > up / 6 && clamp(Math.min(x, FAR.w - x) / 40) > bayer(x + 1, up)) dot(g, x, FAR.h - 1 - up, haze!);
	return c;
}
/** Flat-topped rocks standing apart, in bands. */
export function slabs(seed: number, [lit, body, shade, haze]: string[], tall: number) {
	const [c, g] = sheet(FAR.w, FAR.h);
	for (let i = 0, x = 30; x < FAR.w - 60; i++) {
		const wide = 22 + Math.floor(hash(i, seed) * 34);
		const high = tall * (0.4 + hash(seed, i) * 0.6) * clamp(Math.min(x, FAR.w - x) / 100);
		for (let dx = -8; dx < wide + 8; dx++) {
			const inside = Math.min(dx, wide - 1 - dx);
			const top = inside >= 0 ? high - (inside < 2 ? 4 : 0) - Math.round(patch(dx / 6, i, seed) * 3) : high * 0.42 + inside * (high * 0.05);
			const turn = wide * (0.55 + (patch(i, 1, seed) - 0.5) * 0.3);
			for (let up = 0; up < top; up++) {
				const band = patch(0, (up + patch(dx / 14, 0, i) * 4) / 5, seed + i);
				const sunny = dx < turn + Math.sin(up * 0.3 + i) * 2;
				const ink = up < 10 && bayer(x + dx, up) > up / 10 ? haze! : top - up < 2 ? lit! : sunny ? (band > 0.6 ? body! : lit!) : band > 0.66 ? body! : shade!;
				dot(g, x + dx, FAR.h - 1 - up, ink);
			}
		}
		x += wide + 10 + Math.floor(hash(i, seed + 4) * 34);
	}
	return c;
}
