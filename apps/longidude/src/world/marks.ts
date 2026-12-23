/** What in a place can be touched. The things that draw themselves say so as they're drawn, so a hut brings its own door. */
import type { LandName } from "../game/lands.ts";
import type { Ctx } from "./ink.ts";

/** `x` and `y` are the middle of it on the place's own sheet, and `r` is how near a finger has to be. */
interface At { x: number; y: number; r: number }
export type Mark = At & (
	/** `n` counts the fruit as they're drawn, so the place can be drawn again without this one. */
	| { kind: "fruit"; name: LandName; n: number }
	/** A doorway `tall` high, and half as wide as `half` says at each height. */
	| { kind: "door"; foot: number; tall: number; half: (up: number) => number; ink: string }
	/** A stone face: where its eyes are cut, how long they are and how thick. */
	| { kind: "head"; eyes: readonly { x: number; y: number; w: number }[]; thick: number }
	| { kind: "lamp" }
	| { kind: "crater" }
	| { kind: "glow"; ink: string; hard: boolean }
);

let now: { g: Ctx; marks: Mark[]; gone: ReadonlySet<number>; fruit: number } | null = null;
/** Draws a place and gives back what can be touched in it. The fruit in `gone` has been picked and isn't drawn. */
export function marking(g: Ctx, paint: () => void, gone: ReadonlySet<number> = new Set()): Mark[] {
	const before = now;
	const mine = { g, marks: [] as Mark[], gone, fruit: 0 };
	now = mine;
	try { paint(); } finally { now = before; }
	return mine.marks;
}
export const mark = (g: Ctx, made: Mark): void => { if (now?.g === g) now.marks.push(made); };
/** Counts a fruit. False when it has been picked. */
export function hung(g: Ctx, name: LandName, x: number, y: number): boolean {
	if (now?.g !== g) return true;
	const n = now.fruit++;
	if (now.gone.has(n)) return false;
	now.marks.push({ kind: "fruit", name, n, x, y, r: 6 });
	return true;
}
/** What's under a finger: the nearest thing that's near enough. */
export function touched(marks: readonly Mark[], x: number, y: number, slack = 4): Mark | null {
	let [best, near]: [Mark | null, number] = [null, 1];
	for (const each of marks) {
		const d = Math.hypot(each.x - x, each.y - y) / (each.r + slack);
		if (d < near) [best, near] = [each, d];
	}
	return best;
}
