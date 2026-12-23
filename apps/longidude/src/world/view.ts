import type { LandName } from "../game/lands.ts";
import { DOWN, SIDE, UP } from "./art.ts";
import { bayer, col, dot, sheet } from "./ink.ts";
import { LANDS } from "./lands.ts";
import { Skies } from "./sky.ts";

/** A small still view of a land, for the map. */
export function view(canvas: HTMLCanvasElement, name: LandName, w: number, h: number): void {
	const land = LANDS[name];
	const horizon = Math.round(h * 0.7);
	const skies = new Skies([land]);
	skies.fit(w, horizon);
	skies.stand(0);
	const [art, g] = sheet(w, h);
	// The far shores are centered when the view is half way through the land.
	skies.draw(g, 0, 450 - w / 2, 1, 0, [0], 0);
	const { sea } = skies.now;
	for (let y = horizon; y < h; y++) for (let x = 0; x < w; x++) dot(g, x, y, sea[Math.min(sea.length - 1, Math.floor(((y - horizon) / (h - horizon)) * 3.4 + bayer(x, y)))] ?? col("blueberry-500"));
	const place = land.places[1]?.();
	if (place) g.drawImage(place.art, Math.round((w - place.w) / 2 - SIDE), horizon + 6 - UP, place.w + SIDE * 2, UP + DOWN);
	[canvas.width, canvas.height] = [w, h];
	canvas.getContext("2d")?.drawImage(art, 0, 0);
}
