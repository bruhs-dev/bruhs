/** What the start screen has under the sea: a crate of fruit, and the lantern that burns for a streak. */
import { fruit } from "./fruit.ts";
import { col, dot } from "./ink.ts";

export const CRATE = 34;
/** The lantern's picture. `Start.tsx` has the same size. */
export const LANTERN = { w: 18, h: 26 };

/** Some of the fruit brought home. It opens the past days. */
export function crate(k: CanvasRenderingContext2D): void {
	k.clearRect(0, 0, CRATE, CRATE);
	for (const [name, x, y] of [["durian", 2, 2], ["dragonfruit", 19, 3], ["persimmon", 11, 0], ["rambutan", 6, 7], ["coconut", 21, 8], ["blueberry", 14, 9]] as const) k.drawImage(fruit(name), x, y);
	dot(k, 0, 14, col("persimmon-950"), 34, 19);
	for (const y of [15, 21, 27]) { dot(k, 1, y, col("persimmon-500"), 32, 5); dot(k, 1, y, col("persimmon-300"), 32, 1); dot(k, 1, y + 4, col("persimmon-700"), 32, 1); }
	for (const x of [2, 28]) { dot(k, x, 14, col("persimmon-600"), 4, 19); dot(k, x, 14, col("persimmon-400"), 1, 19); dot(k, x + 1, 17, col("longan-950")); dot(k, x + 1, 29, col("longan-950")); }
}

/** The flame, a row at a time from its tip: how far in it starts, how wide it is, and how wide its bright middle is. */
const FLAME = [[4, 1, 0], [3, 2, 0], [3, 3, 1], [2, 4, 2], [1, 6, 2], [1, 6, 4], [1, 6, 4], [2, 4, 2]] as const;
/** The streak's lantern. It's lit once a voyage has been finished today, and has only a wick in it until then. */
export function lantern(k: CanvasRenderingContext2D, lit: boolean, clock: number): void {
	const { w, h } = LANTERN;
	k.clearRect(0, 0, w, h);
	const ink = col("longan-950");
	const [light, face, shade] = lit ? ["durian-200", "persimmon-400", "persimmon-700"].map(col) as [string, string, string] : ["rambutan-400", "rambutan-600", "rambutan-800"].map(col) as [string, string, string];
	// The ring it hangs by, then its cap.
	dot(k, 6, 0, ink, 6, 1); dot(k, 5, 1, ink, 8, 4); dot(k, 7, 1, face, 4, 1); dot(k, 6, 2, face, 1, 3); dot(k, 11, 2, face, 1, 3); k.clearRect(8, 3, 2, 1);
	dot(k, 3, 4, ink, 12, 4); dot(k, 1, 6, ink, 16, 3); dot(k, 4, 5, face, 10, 1); dot(k, 4, 5, light, 6, 1); dot(k, 2, 7, face, 14, 1);
	// The glass between two bars, and the foot.
	dot(k, 2, 9, ink, 14, 13);
	dot(k, 3, 9, face, 1, 13); dot(k, 14, 9, shade, 1, 13);
	dot(k, 5, 9, col(lit ? "persimmon-800" : "longan-800"), 8, 13);
	dot(k, 1, 21, ink, 16, 5); dot(k, 2, 22, face, 14, 1); dot(k, 2, 23, shade, 14, 2);
	dot(k, 8, 19, ink, 2, 2);
	if (!lit) { dot(k, 6, 10, col("longan-600"), 1, 5); dot(k, 7, 10, col("longan-600"), 1, 2); return; }
	for (const [y, [from, wide, core]] of FLAME.entries()) {
		// The top of it leans one way and then the other.
		const lean = y < 4 ? Math.round(Math.sin(clock * 7 - y * 0.5) * 0.9) : 0;
		const x = 5 + from + lean;
		dot(k, x, 11 + y, col(y < 2 ? "persimmon-400" : "durian-400"), wide);
		if (core) dot(k, x + ((wide - core) >> 1), 11 + y, col("durian-100"), core);
	}
}
