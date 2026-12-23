/** The clouds over each land. They are all heaped from puffs. How many, how flat and how high is what tells one sky from another. */
import { patch } from "./art.ts";
import { clamp, dot, hash, mix, sheet } from "./ink.ts";

/**
 * heaps: fair weather. puffs: small ones in a row on the trade wind. streaks: thin and dry. banks: long and flat, for the
 * evening. lens: smooth stacks, as mountains make. ash: smoke leaning away from a fire. rags: scraps across the moon. mist:
 * low over the water. storm: one dark ceiling. towers: heaped up high.
 */
export type CloudKind = "heaps" | "puffs" | "streaks" | "banks" | "lens" | "ash" | "rags" | "mist" | "storm" | "towers";
interface Habit {
	many: number;
	w: readonly [number, number];
	h: readonly [number, number];
	/** How much wider than tall a puff is. */
	flat: number;
	/** Where they hang, from 0 under the words at the top to 1 over the far shore. */
	y: readonly [number, number];
	/** Rows of puffs from the bottom up: how far they reach in from the ends, how high and how big. There are as many in each
	 * as it takes for them to run together. */
	rows: readonly (readonly [inset: number, up: number, r: number])[];
	/** Cut off level underneath. */
	level?: boolean;
	/** How far it leans over as it goes up. */
	lean?: number;
}
export const HABITS: Record<CloudKind, Habit> = {
	heaps: { many: 6, w: [64, 138], h: [30, 48], flat: 1, y: [0, 0.95], rows: [[0.08, 0.12, 0.17], [0.22, 0.34, 0.23], [0.36, 0.56, 0.22]], level: true },
	puffs: { many: 11, w: [24, 50], h: [15, 24], flat: 1.1, y: [0.3, 0.75], rows: [[0.14, 0.18, 0.24], [0.32, 0.44, 0.3]], level: true },
	streaks: { many: 7, w: [90, 190], h: [11, 17], flat: 5.5, y: [0, 0.9], rows: [[0.18, 0.35, 0.2], [0.32, 0.6, 0.18]] },
	banks: { many: 5, w: [120, 190], h: [24, 34], flat: 1.9, y: [0.15, 0.9], rows: [[0.09, 0.12, 0.18], [0.24, 0.36, 0.25], [0.4, 0.58, 0.2]], level: true },
	lens: { many: 5, w: [80, 140], h: [20, 28], flat: 4.2, y: [0.1, 0.85], rows: [[0.5, 0.26, 0.24], [0.46, 0.5, 0.2], [0.5, 0.7, 0.15]] },
	ash: { many: 6, w: [70, 120], h: [50, 72], flat: 1.15, y: [-0.35, 0.4], rows: [[0.5, 0.1, 0.08], [0.46, 0.24, 0.11], [0.42, 0.4, 0.14], [0.36, 0.58, 0.17], [0.32, 0.76, 0.18]], lean: 0.5 },
	rags: { many: 9, w: [46, 120], h: [9, 14], flat: 4.6, y: [0.1, 1], rows: [[0.2, 0.4, 0.22], [0.46, 0.62, 0.2]] },
	mist: { many: 6, w: [110, 200], h: [16, 24], flat: 3.4, y: [0.75, 1.25], rows: [[0.14, 0.2, 0.2], [0.34, 0.5, 0.22]], level: true },
	storm: { many: 7, w: [170, 240], h: [50, 66], flat: 1.7, y: [-0.4, 0.05], rows: [[0.08, 0.2, 0.17], [0.08, 0.46, 0.2], [0.12, 0.72, 0.2]] },
	towers: { many: 6, w: [54, 92], h: [66, 92], flat: 1, y: [-0.3, 0.45], rows: [[0.14, 0.1, 0.11], [0.2, 0.26, 0.16], [0.28, 0.44, 0.18], [0.36, 0.62, 0.17], [0.44, 0.78, 0.14]], level: true },
};
export interface Cloud { art: HTMLCanvasElement; x: number; y: number }
/** How wide the sky is before the same clouds come round again. */
export const ROUND = 760;

/** Every tone is the whole cloud again, a little smaller and nearer the light, so edges stay scalloped. */
function puffed(w: number, h: number, seed: number, { rows, flat, level = false, lean = 0 }: Habit, ramp: readonly string[]) {
	const floor = level ? h - 3 : h;
	const puffs = rows.flatMap(([inset, up, r], n) => {
		const many = 1 + Math.ceil(((1 - 2 * inset) * w) / (h * r * flat * 0.95));
		return Array.from({ length: many }, (_, i): [number, number, number] => {
		const u = many === 1 ? 0.5 : i / (many - 1);
		const slip = (hash(seed, 9 + n) - 0.5) * 0.14 * (n ? 1 : 0) + lean * (up - 0.45);
		const across = many === 1 ? inset + slip : mix(inset, 1 - inset, u) + slip;
		return [w * across + (hash(i, seed + n) - 0.5) * 5, floor - h * (up + Math.sin(u * Math.PI) * 0.08 + (hash(i + 5, seed + n) - 0.5) * r * 0.5), h * r * (0.78 + Math.sin(u * Math.PI) * 0.22 + hash(seed + n, i) * 0.3)];
		});
	});
	// Puffs reach past the size that was asked for, and a cloud cut off by its own sheet looks sawn.
	const [left, top] = [Math.floor(Math.min(...puffs.map(([a, , r]) => a - r * flat))) - 1, Math.floor(Math.min(...puffs.map(([, b, r]) => b - r))) - 1];
	const [right, foot] = [Math.ceil(Math.max(...puffs.map(([a, , r]) => a + r * flat))) + 1, level ? floor + 1 : Math.ceil(Math.max(...puffs.map(([, b, r]) => b + r))) + 1];
	const [c, g] = sheet(right - left, foot - top);
	const near = clamp((h * Math.max(...rows.map((row) => row[2]))) / 6, 0.35, 1);
	const steps = ([[0, 0, 1], [1, 2, 0.97], [2, 5, 0.9], [3.5, 8, 0.84], [5, 12, 0.76]] as const).slice(0, ramp.length);
	for (let y = top; y < foot; y++) for (let x = left; x < right; x++) {
		let tone = -1;
		for (const [n, [dx, dy, s]] of steps.entries()) if (puffs.some(([a, b, r]) => Math.hypot((x - a) / flat + dx * 0.7 * near, y - b + dy * 0.62 * near) <= r * s)) tone = n;
		if (tone >= 0) dot(g, x - left, y - top, ramp[tone]!);
	}
	return c;
}
/** A land's clouds, spread round the sky. */
export function cloudsOf(kind: CloudKind, seed: number, ramp: readonly string[]): Cloud[] {
	const habit = HABITS[kind];
	return Array.from({ length: habit.many }, (_, i) => {
		const of = ([least, most]: readonly [number, number], k: number) => mix(least, most, hash(i + 2, seed + k));
		// Taken in turn from high to low, so two that are side by side are never level.
		const level = ((i * 0.618) % 1) * 0.7 + hash(i, seed + 4) * 0.3;
		return { art: puffed(Math.round(of(habit.w, 0)), Math.round(of(habit.h, 9)), i + seed, habit, ramp), x: ((i + (hash(i, seed) - 0.5) * 0.7) / habit.many) * ROUND, y: mix(habit.y[0], habit.y[1], level) };
	});
}
/** Slow noise low down, for thin cloud along the horizon. */
export const wisp = (x: number, y: number, wide: number) => patch(((x + 640) % 640) / wide, y / 4.6, 3);
