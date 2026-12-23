/** What the start screen is made of besides the sea: a raft for each way that spells it out, and a crate of fruit. */
import type { Way } from "../game/lands.ts";
import { fruit } from "./fruit.ts";
import { bayer, clamp, col, dot, hash, sheet } from "./ink.ts";
import { pack } from "./matter.ts";
import { B, float, mast, sailed, tiled } from "./rigging.ts";

/** The raft's picture, and the row its waterline is on. */
export const WORD = { w: 66, h: 78, line: 60 };
export const CRATE = 34;

/** The same sail in the orange of the way east, which is two steps deeper than a dyed one. */
const deeper = new WeakMap<HTMLCanvasElement, HTMLCanvasElement>();
function orange(art: HTMLCanvasElement) {
	let made = deeper.get(art);
	if (made) return made;
	const [c, k] = sheet(art.width, art.height);
	const image = art.getContext("2d")!.getImageData(0, 0, art.width, art.height);
	const px = new Uint32Array(image.data.buffer);
	const swap = new Map(([[100, 300], [200, 400], [300, 400], [400, 500], [500, 600]] as const).map(([a, b]) => [pack(col(`persimmon-${a}`)), pack(col(`persimmon-${b}`))]));
	for (let i = 0; i < px.length; i++) px[i] = swap.get(px[i]!) ?? px[i]!;
	k.putImageData(image, 0, 0);
	deeper.set(art, (made = c));
	return made;
}

export interface Wind {
	/** How full the sails are, from 0 to 1. */
	wind: number;
	/** How far a press has pushed it under. */
	sink: number;
	/** The voyage is over, so its sails are down. */
	furled: boolean;
}
/** West is weights under one sail and east is a sail for each letter, as they are in the game. */
export function word(k: CanvasRenderingContext2D, way: Way, clock: number, { wind, sink, furled }: Wind): void {
	const { w: W, h: H, line: S } = WORD;
	const east = way === "east";
	k.clearRect(0, 0, W, H);
	const x0 = east ? 5 : 7;
	const ride = (i: number) => Math.round(Math.sin(clock * 1.7 + i * 0.7) * 1.2 - (east ? sink : 3 + sink * 3));
	const letters = [...way.toUpperCase()];
	const tall = (i: number) => (furled ? 34 : 40) + [0, 5, 5, 0][i]!;
	if (!east) {
		const top = S - 57 - ride(1);
		dot(k, x0 + 27, top, col("persimmon-950"), 4, 46); dot(k, x0 + 27, top, col("persimmon-600"), 2, 46); dot(k, x0 + 27, top - 2, col("durian-400"), 4, 3);
		// It's going left, so the cloth fills to the left.
		for (let y = 0; y < (furled ? 4 : 25); y++) {
			const wide = furled ? 29 : Math.round(29 + Math.sin((y / 25) * Math.PI * 0.94 + 0.1) * (3 + wind * 6) + Math.sin(clock * 3 - y * 0.4) * 0.6);
			for (let i = 0; i < wide; i++) {
				const u = i / wide;
				const shade = Math.round(furled ? clamp(y + (i % 7 === 0 ? 2 : 0), 0, 4) : clamp(u * 3.2 + Math.sin(u * 9 + y * 0.1) * 0.5 + (y > 22 ? 1 : 0), 0, 4));
				dot(k, x0 + 42 - i, top + 5 + y, col((furled ? i % 7 > 3 : Math.floor((y + 2) / 6) % 2) ? `dragonfruit-${[300, 400, 400, 500, 600][shade]}` : `rambutan-${[50, 50, 100, 200, 300][shade]}`));
			}
			dot(k, x0 + 42 - wide, top + 5 + y, col("longan-950"));
		}
		dot(k, x0 + 11, top + 3, col("persimmon-950"), 34, 4); dot(k, x0 + 12, top + 4, col("persimmon-400"), 32, 1);
	}
	for (let i = 3; i >= 0; i--) k.drawImage(float(B), x0 + i * B, S - 11 - ride(i));
	if (east) for (const i of letters.keys()) {
		k.drawImage(mast(tall(i)), x0 + i * B, S - 11 - tall(i) - ride(i));
		if (furled) { const y = S - 7 - tall(i) - ride(i); dot(k, x0 + i * B + 1, y, col("longan-950"), 12, 5); dot(k, x0 + i * B + 2, y + 1, col("persimmon-300"), 10, 1); dot(k, x0 + i * B + 2, y + 2, col("persimmon-500"), 10, 2); }
	}
	for (const [i, mark] of letters.entries()) {
		const [x, y] = [x0 + i * B, S - 11 - ride(i)];
		if (east && !furled) {
			const { art, h } = sailed({ mark, wood: "persimmon", puff: clamp(0.8 + wind * 5.4 + Math.sin(clock * 2 + i * 0.7) * 0.6, 0, 7), tall: tall(i), dyed: true }, true);
			k.drawImage(orange(art), x, y - h);
		} else {
			const { art } = tiled({ mark, wood: east ? "persimmon" : "dragonfruit", puff: 0, tall: 0, dyed: true });
			k.drawImage(east ? orange(art) : art, x, y - B);
		}
	}
	// Under the line it's water: the same picture upside down, broken up, and some foam.
	k.clearRect(0, S + 3, W, H);
	const { data } = k.getImageData(0, 0, W, S + 3);
	// bruhs-theme-ignore: a reflection is the picture's own colors, darker
	const under = (at: number) => `rgb(${data[at]! * 0.72} ${data[at + 1]! * 0.78} ${data[at + 2]! * 0.95})`;
	for (let d = 0; d < 13; d++) for (let x = 0; x < W; x++) {
		const at = ((S + 1 - d * 2) * W + clamp(x + Math.round(Math.sin(clock * 2 + d)), 0, W - 1)) * 4;
		if (data[at + 3] && bayer(x, d) > 0.35 + d / 20 && d % 3 !== 2) dot(k, x, S + 4 + d, under(at));
	}
	for (let x = x0 - 4; x < x0 + 60; x++) if (hash(x >> 2, Math.floor(clock * 3)) > 0.35) dot(k, x, S + 3 + (hash(x >> 2, Math.floor(clock * 1.5)) > 0.5 ? 1 : 0), col("blueberry-50"));
}

/** Some of the fruit brought home. It opens the past days. */
export function crate(k: CanvasRenderingContext2D): void {
	k.clearRect(0, 0, CRATE, CRATE);
	for (const [name, x, y] of [["durian", 2, 2], ["dragonfruit", 19, 3], ["persimmon", 11, 0], ["rambutan", 6, 7], ["coconut", 21, 8], ["blueberry", 14, 9]] as const) k.drawImage(fruit(name), x, y);
	dot(k, 0, 14, col("persimmon-950"), 34, 19);
	for (const y of [15, 21, 27]) { dot(k, 1, y, col("persimmon-500"), 32, 5); dot(k, 1, y, col("persimmon-300"), 32, 1); dot(k, 1, y + 4, col("persimmon-700"), 32, 1); }
	for (const x of [2, 28]) { dot(k, x, 14, col("persimmon-600"), 4, 19); dot(k, x, 14, col("persimmon-400"), 1, 19); dot(k, x + 1, 17, col("longan-950")); dot(k, x + 1, 29, col("longan-950")); }
}
