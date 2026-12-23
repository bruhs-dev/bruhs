/** A day's crate, as it stands on the shelf of past days: a box for each way, joined in the middle. */
import type { LandName, Way } from "../game/lands.ts";
import { fruit } from "./fruit.ts";
import { col, type Ctx, dot } from "./ink.ts";

/** The whole crate, and the row its front begins on. `global.css` has the same sizes. */
export const DAY = { w: 40, h: 34, front: 16 };
const BOX = DAY.w / 2;
const WOOD: Record<Way, string> = { west: "dragonfruit", east: "persimmon" };

export interface Load {
	way: Way;
	/** Some of the voyage has been sailed. Until then its box is a darker wood. */
	begun: boolean;
	/** The land a finished voyage came to. Its fruit is in the box. */
	land: LandName | null;
}

export function dayCrate(k: Ctx, loads: readonly Load[]): void {
	const { w, h, front } = DAY;
	k.clearRect(0, 0, w, h);
	for (const [at, { way, begun, land }] of loads.entries()) {
		const x = at * BOX;
		const [lit, face, shade] = (begun ? [200, 400, 600] : [600, 700, 900]).map((step) => col(`${WOOD[way]}-${step}`)) as [string, string, string];
		const ink = col("longan-950");
		// Its back and the shadow in it, then what's in it, then its sides and front.
		dot(k, x, front - 6, ink, BOX, h - front + 6);
		dot(k, x + 1, front - 5, shade, BOX - 2, 5);
		dot(k, x + 2, front - 3, col(`${WOOD[way]}-950`), BOX - 4, 3);
		if (land) {
			// Big fruit sinks in a little. The small ones are on top, or there would be nothing to see.
			const art = fruit(land);
			k.drawImage(art, x + Math.round((BOX - art.width) / 2), front + 1 - Math.min(art.height, 12));
		}
		dot(k, x + 1, front, face, BOX - 2, h - front - 1);
		dot(k, x + 1, front, lit, BOX - 2, 1);
		dot(k, x + 1, h - 3, shade, BOX - 2, 2);
		// Two boards, and a nail in each corner.
		for (const [nx, ny] of [[2, 2], [BOX - 3, 2], [2, 13], [BOX - 3, 13]] as const) dot(k, x + nx, front + ny, shade);
	}
}
