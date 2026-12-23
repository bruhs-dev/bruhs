/**
 * How many CSS pixels one of the scene's takes. A bigger window gets bigger pixels, not a bigger view, so the raft is never
 * lost in it. They're whole screen pixels, so none comes out wider than its neighbour. `ratio` is the screen's own.
 */
export function pixel(width: number, height: number, ratio: number): number {
	const size = Math.max(width > 560 ? 2 : 1.5, Math.min(width / 620, height / 330));
	return Math.max(1, Math.round(size * ratio)) / ratio;
}

/** How much bigger the words and buttons are drawn, to keep up with the scene. */
export const grown = (px: number): number => Math.max(1, px / 2);
