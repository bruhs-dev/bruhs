/** The least the scene is ever across, in its own pixels: both rafts and the jetty between them. */
const ACROSS = 204;
/**
 * How many CSS pixels one of the scene's takes. A bigger window gets bigger pixels, not a bigger view, so the raft is never
 * lost in it. They're whole screen pixels, so none comes out wider than its neighbour. `ratio` is the screen's own.
 */
export function pixel(width: number, height: number, ratio: number): number {
	const size = Math.max(width > 560 ? 2 : 1.5, Math.min(width / 620, height / 330));
	return Math.max(1, Math.min(Math.round(size * ratio), Math.floor((width * ratio) / ACROSS))) / ratio;
}

/** How much bigger the words and buttons are drawn, to keep up with the scene. */
export const grown = (px: number): number => Math.max(1, px / 2);

/** The part at the bottom that the answer box covers, in CSS pixels. */
const FOOT = 74;
/** How far above the bottom the raft sits, in CSS pixels, where there's room: the answer box, and some water over it. */
const BERTH = 190;
/** How far down the raft floats in a frame this tall, in the scene's own pixels. `head` is how far down the text at the top reaches. */
export function floats(height: number, head: number, px: number): number {
	const big = grown(px);
	const tall = Math.ceil(height / px);
	return Math.round(Math.max(tall - (BERTH * big) / px, Math.min(head / px + 74, tall - (FOOT * big) / px - 14)));
}

/** The frame the picture was last drawn for, and how tall the frame has been since. A keyboard only takes away from that. */
export interface Drawn {
	width: number;
	tall: number;
	height: number;
}
/**
 * How tall a frame to draw the picture for. A keyboard covers the bottom of it, so the same picture moves up, and drawing it
 * again for what's left would make it jump. `typing` is whether the answer box has a keyboard to bring up.
 */
export function drawnFor(was: Drawn, width: number, height: number, ratio: number, typing: boolean): number {
	const keyboard = typing || was.height < was.tall;
	return keyboard && width === was.width && height < was.tall && pixel(width, height, ratio) === pixel(width, was.tall, ratio) ? was.tall : height;
}
