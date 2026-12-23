/** Every place in west's lands, still, on its own sky and sea. For looking at the art while it's drawn. */
import "./8-dress.ts";
import { fallen, hang } from "../../src/world/fruit.ts";
import type { LandName } from "../../src/game/lands.ts";
import { col, dot, inks } from "../../src/world/ink.ts";
import { LANDS } from "../../src/world/lands.ts";
import { adrift } from "../../src/world/rigging.ts";

const want = (globalThis as unknown as { WANT: LandName[] }).WANT;
const S = 2;
function canvas(w: number, h: number, s = S) {
	const c = document.createElement("canvas");
	[c.width, c.height] = [w, h];
	c.style.cssText = `display:block;width:${w * s}px;height:${h * s}px;image-rendering:pixelated;margin-bottom:6px`;
	document.body.append(c);
	return c.getContext("2d")!;
}
if (want.length > 1) {
	const g = canvas(want.length * 40, 56, 3);
	g.fillStyle = "#8fb6c8"; g.fillRect(0, 0, 999, 99);
	want.forEach((n, i) => { hang(g, n, i * 40 + 11, 6); fallen(g, n, i * 40 + 29, 26, true); });
	want.forEach((n, i) => adrift(g, LANDS[n].afloat, i * 40 + 20, 48, 1, 1, () => {}));
}
for (const n of want) {
	const land = LANDS[n];
	const places = land.places.map((p) => p());
	const W = 728 / S;
	let g = canvas(W, 226);
	let x = 4;
	let row = 0;
	const back = () => {
		land.look.sky.map((c) => col(c)).forEach((c, i) => { g.fillStyle = c; g.fillRect(0, (i * 192) / 8, W, 25); });
		const [far, near] = land.far();
		g.drawImage(far, -60 - row * 60, 96); g.drawImage(near, -90 - row * 50, 96);
		inks(...land.look.sea).forEach((c, i) => { g.fillStyle = c; g.fillRect(0, 192 + i * 6, W, 6); });
	};
	back();
	for (const p of places) {
		if (x + p.w > W) { row++; g = canvas(W, 226); back(); x = 4; }
		const y = 10;
		g.drawImage(p.art, x - 14, y);
		p.live?.({ k: g, x, y: y + 186, clock: 1, light: () => {}, spray: () => {} });
		// The Bruh, for size.
		dot(g, x + 6, y + 186 - 20, "#f4f4f4", 20, 20);
		x += p.w + 6;
	}
}
