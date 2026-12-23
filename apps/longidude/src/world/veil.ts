/** Goes from one picture to another: the old one stays on top and comes apart in pixels, the way the raft is heading. */
import type { Way } from "../game/lands.ts";
import { bayer, sheet } from "./ink.ts";

/** How much of the width is coming apart at once. */
const SOFT = 0.55;
/** It comes apart in blocks of this many pixels, in a pattern that repeats every four of them. */
const BLOCK = 2;

/** Whether the block at `x` and `y` is gone, `t` of the way through, from 0 to 1. `along` is how far over the picture it is, the way the raft is heading. */
export const gone = (along: number, x: number, y: number, t: number): boolean => bayer(x, y) < (t * (1 + SOFT) - along) / SOFT;

/** Takes the picture on `veil` away over `long` milliseconds. Returns what stops it early. */
export function lift(veil: HTMLCanvasElement, way: Way, long: number): () => void {
	const g = veil.getContext("2d");
	const { width, height } = veil;
	const clear = () => { veil.width = 0; };
	if (!g || !width) return clear;
	const [strip, k] = sheet(width, BLOCK * 4);
	g.globalCompositeOperation = "destination-out";
	const start = performance.now();
	let frame = 0;
	const tick = () => {
		const t = (performance.now() - start) / long;
		if (t >= 1) return clear();
		for (let x = 0; x < width / BLOCK; x++) {
			const across = (x * BLOCK) / width;
			for (let y = 0; y < 4; y++) if (gone(way === "east" ? across : 1 - across, x, y, t)) k.fillRect(x * BLOCK, y * BLOCK, BLOCK, BLOCK);
		}
		g.fillStyle = g.createPattern(strip, "repeat-y") ?? "transparent";
		g.fillRect(0, 0, width, height);
		frame = requestAnimationFrame(tick);
	};
	frame = requestAnimationFrame(tick);
	return () => {
		cancelAnimationFrame(frame);
		clear();
	};
}
