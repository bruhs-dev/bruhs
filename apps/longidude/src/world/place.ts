/** What a land is made of, and the parts the lands share. */
import type { LandName } from "../game/lands.ts";
import { DOWN, ground, patch, SIDE, UP } from "./art.ts";
import { col, type Ctx, dot, hash, sheet } from "./ink.ts";

export interface Look { sky: string[]; sea: string[]; water: string[]; cloud: string[]; sun: string[]; /** How high the sun or moon stands, from 0 to 1. */ high: number; stars: number }
/** What a place does while it's looked at: draws what moves, and says where its lights and its spray are. `x` is its
 * left edge and `y` its walking line. */
export interface Stage { k: Ctx; x: number; y: number; clock: number; light: (x: number, y: number, r: number, power: number, ink: string) => void; spray: (x: number, y: number, kind: "mist" | "smoke" | "ember" | "steam", often: number) => void }
export interface Place { art: HTMLCanvasElement; w: number; live?: (stage: Stage) => void }
export interface Air { /** Rain falls in streaks, always `rate` of them over a hundred pixels. The rest settles or wanders. */ kind: "drift" | "grain" | "mote" | "rain"; inks: string[]; /** How many a second over a hundred pixels. */ rate: number; /** Pixels a second. */ wind: number; fall: number; life: number; rise?: number }
export type Afloat = "lily" | "barrel" | "lantern" | "floe" | "log" | "crust" | "jelly" | "turtle" | "leaf" | "lotus" | "plank" | "star";
export interface Land { name: string; fruit: LandName; look: Look; /** What the land's light does to its colors. */ ambient: [number, number, number]; dark: number; far: () => [HTMLCanvasElement, HTMLCanvasElement]; places: (() => Place)[]; air: Air[]; afloat: Afloat; aurora?: string[]; birds?: boolean; /** Lightning, now and then. */ storm?: boolean }

/** Draws something the first time it is needed, and keeps it. */
export function once<T>(draw: () => T): () => T {
	let kept: T | undefined;
	return () => (kept ??= draw());
}

type Base = Parameters<typeof ground>[4] & { seed: number; open?: boolean };
/** Something to sail past, `w` wide, on its own strip of ground. */
export function make(w: number, paint: (g: Ctx, at: (x: number) => number) => void, base: Base, live?: Place["live"]): Place {
	const [art, g] = sheet(w + SIDE * 2, UP + DOWN);
	paint(g, (x) => x + SIDE);
	ground(g, w, base.seed, base.open ?? false, base);
	return live ? { art, w, live } : { art, w };
}
/** Water coming down in ropes that stretch as they fall. */
export function falls({ k, spray, clock }: Stage, x: number, top: number, foot: number, wide: number) {
	for (let i = 0; i < wide; i++) {
		const rope = hash(i, 4);
		const sway = Math.round(Math.sin(clock * 2 + i) * 0.4);
		for (let y = top; y < foot; y++) {
			const down = y - top;
			const v = patch(i / 1.6, (down - clock * (95 + rope * 34)) / (7 + down * 0.05), 8);
			const rim = i === 0 || i === wide - 1;
			if (rim && v > 0.5) continue;
			dot(k, x + i + sway, y, col(down < 2 ? "blueberry-50" : v > 0.66 ? "rambutan-50" : v > 0.46 ? "blueberry-100" : v > 0.26 ? "blueberry-300" : "blueberry-400"));
		}
	}
	for (let i = 0; i < 4; i++) spray(x + hash(i, Math.floor(clock * 8)) * wide, foot - 1, "mist", 11);
}
export const windows = (s: Stage, spots: [number, number][]) => { for (const [x, y] of spots) s.light(s.x + x, s.y + y, 20, 0.45, col("durian-400")); };
