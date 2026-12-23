/** The rain out of a cloud that has been touched. */
import { clamp } from "./ink.ts";

/** Seconds a shower lasts. */
export const LONG = 3.2;
/** How hard it rains `age` seconds in, from 0 to 1. */
export const pour = (age: number): number => clamp(Math.min(age / 0.45, (LONG - age) / 1.3));

/** For each column of a picture, the row just under the lowest thing in it, or -1 where there's nothing. */
export function undersides(data: Uint8ClampedArray, w: number, h: number): Int16Array {
	const under = new Int16Array(w).fill(-1);
	for (let x = 0; x < w; x++) for (let y = h - 1; y >= 0; y--) if (data[(y * w + x) * 4 + 3]) { under[x] = y + 1; break; }
	return under;
}
const known = new WeakMap<HTMLCanvasElement, Int16Array>();
/** The same for a cloud, worked out the first time it rains. */
export function under({ art }: { art: HTMLCanvasElement }): Int16Array {
	let shape = known.get(art);
	if (!shape) known.set(art, (shape = undersides(art.getContext("2d")!.getImageData(0, 0, art.width, art.height).data, art.width, art.height)));
	return shape;
}
