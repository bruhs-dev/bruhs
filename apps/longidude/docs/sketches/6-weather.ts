// Sky, far shore and sea for a voyage. Each land has its own colors, and between two lands the palette is swapped in
// four steps. Every step is drawn ahead of time, so nothing has to be worked out while the raft is moving.
import { bands, bank, PUFFS } from "./5-weather.ts";
import { bayer, blend, clamp, clumps, col, type Ctx, dot, hash, mix, sheet } from "./5-ink.ts";
import { FARS, type Land, type Look } from "./6-lands.ts";

const STEPS = 4;
interface Set { sky: HTMLCanvasElement; sea: HTMLCanvasElement; bank: HTMLCanvasElement; clouds: HTMLCanvasElement[]; disc: HTMLCanvasElement; sun: string[]; water: string[]; depth: string; high: number; stars: number; shoals: Map<number, HTMLCanvasElement> }

export class Skies {
	#w = 0;
	#h = 0;
	#horizon = 0;
	#sets = new Map<number, Set>();
	#now!: Set;
	#fars: HTMLCanvasElement[];
	#masks = new Map<number, { mask: HTMLCanvasElement; art: HTMLCanvasElement; k: Ctx }>();
	readonly lands: Land[];
	constructor(lands: Land[]) {
		this.lands = lands;
		this.#fars = lands.map((land) => land.far());
	}
	fit(w: number, h: number, horizon: number) {
		if (w === this.#w && h === this.#h && horizon === this.#horizon) return;
		[this.#w, this.#h, this.#horizon] = [w, h, horizon];
		this.#sets.clear();
		this.#masks.clear();
	}
	/** Draws one more palette step ahead of time. Returns false when there's nothing left to do. */
	ahead(from: number) {
		for (let step = Math.round(from * STEPS); step <= (this.lands.length - 1) * STEPS; step++) if (!this.#sets.has(step)) {
			this.#sets.set(step, this.#make(step));
			return true;
		}
		return false;
	}
	/** Where the voyage stands, counted in lands: 1.5 is halfway from the second land to the third. */
	stand(at: number) {
		const step = Math.round(clamp(at, 0, this.lands.length - 1) * STEPS);
		let set = this.#sets.get(step);
		if (!set) this.#sets.set(step, (set = this.#make(step)));
		this.#now = set;
	}
	#make(step: number): Set {
		const [i, t] = [Math.floor(step / STEPS), (step % STEPS) / STEPS];
		const [a, b] = [this.lands[i]!.look, this.lands[Math.min(i + 1, this.lands.length - 1)]!.look];
		const ramp = (key: { [K in keyof Look]: Look[K] extends string[] ? K : never }[keyof Look]) => a[key].map((name, n) => blend(col(name), col(b[key][n]!), t));
		const [sea, sun] = [ramp("sea"), ramp("sun")];
		const [disc, d] = sheet(50, 50);
		for (let y = 0; y < 50; y++) for (let x = 0; x < 50; x++) {
			const r = Math.hypot(x - 24.5, y - 24.5);
			if (r < 20 || (r < 25 && (x + y) % 2 === 0)) dot(d, x, y, sun[r < 18 ? 1 : 0]!);
		}
		const cloud = ramp("cloud");
		return {
			sky: bands(this.#w, this.#horizon, ramp("sky"), 0.9), sea: bands(this.#w, this.#h - this.#horizon, sea, 0.5), bank: bank(640, 62, ramp("bank")),
			clouds: PUFFS.map(({ w, balls }, n) => clumps(w, 34, balls, cloud, { flat: 29, rough: 0.05, seed: n + 2, grain: 3 })),
			disc, sun, water: ramp("water"), depth: sea[4]!, high: mix(a.high, b.high, t), stars: mix(a.stars, b.stars, t), shoals: new Map(),
		};
	}
	#sunAt(way: number): [number, number] {
		return [Math.round(this.#w * (way > 0 ? 0.72 : 0.28)), this.#horizon - 12 - Math.round(this.#now.high * Math.min(70, this.#horizon * 0.34))];
	}
	/** `camera` counts up the way the raft is going, and `way` is 1 for east or -1 for west. */
	sky(g: Ctx, clock: number, camera: number, way: number, headroom: number, starts: number[]) {
		const [w, horizon, now] = [this.#w, this.#horizon, this.#now];
		g.drawImage(now.sky, 0, 0);
		for (let i = 0; i < 90 * now.stars; i++) {
			if (hash(i, Math.floor(clock * 0.8 + i)) < 0.14) continue;
			const [x, y] = [hash(i, 1) * w, hash(i, 2) ** 1.3 * horizon * 0.72];
			const c = col(i % 5 ? "mangosteen-300" : "rambutan-50");
			if (i % 11 === 0) { dot(g, x - 1, y, col("mangosteen-500"), 3, 1); dot(g, x, y - 1, col("mangosteen-500"), 1, 3); }
			dot(g, x, y, c);
		}
		const [sx, sy] = this.#sunAt(way);
		const show = Math.min(50, horizon - sy + 25);
		g.drawImage(now.disc, 0, 0, 50, show, sx - 25, sy - 25, 50, show);
		const slide = camera * way;
		for (let x = -(((Math.round(slide * 0.03 - clock * 0.4) % 640) + 640) % 640); x < w; x += 640) g.drawImage(now.bank, x, horizon - 62);
		for (const [i, puff] of PUFFS.entries()) {
			const x = ((((puff.x - slide * 0.06 + clock * (1.2 + i * 0.3)) % 650) + 650) % 650) - 120;
			g.drawImage(now.clouds[i]!, Math.round(x), Math.round(headroom + 2 + puff.y * Math.max(4, horizon - headroom - 84)));
		}
		// Each land's far shore, centered when the raft is in the middle of it.
		for (const [i, art] of this.#fars.entries()) {
			const middle = (starts[i]! + (starts[i + 1] ?? starts[i]! + 900)) / 2;
			const x = Math.round(w / 2 + (middle - camera - w / 2) * 0.42 * way - FARS.w / 2);
			if (x < w && x > -FARS.w) g.drawImage(art, x, horizon - FARS.h + 1);
		}
	}
	/** Shoals are given where they fall on the screen. */
	sea(g: Ctx, clock: number, slide: number, way: number, shoals: { x: number; w: number }[], foot: number, line: number) {
		const [w, h, horizon, now] = [this.#w, this.#h, this.#horizon, this.#now];
		const [crest, under, , , edge] = now.water as [string, string, string, string, string];
		const beat = Math.floor(clock * 6) / 6;
		g.drawImage(now.sea, 0, horizon);
		dot(g, 0, horizon, edge, w, 1);
		for (const { x, w: wide } of shoals) g.drawImage(this.#shoal(wide), x - 18, foot - 5);
		for (let row = 0, y = horizon + 3; y < h; row++, y += 3 + row * 0.6) {
			const near = (y - horizon) / (h - horizon);
			const scroll = slide * (0.42 + (0.58 * (y - horizon)) / (line - horizon)) - Math.sin(beat * 0.5 + row) * 3;
			const step = 17 + near * 52;
			for (let k = Math.floor(scroll / step) - 1; k * step < scroll + w; k++) {
				const age = (beat * (0.16 + hash(row, k) * 0.1) + hash(k, row + 7)) % 1;
				const swell = Math.sin(age * Math.PI);
				if (swell < (near < 0.2 ? 0.72 : 0.3)) continue;
				const long = Math.round((3 + near * 17) * swell);
				const x = Math.round((k + hash(k, row) * 0.8) * step - scroll - long / 2);
				const top = Math.round(y);
				if (long > 5) {
					dot(g, x + 2, top + 1, under, long - 3, 1);
					dot(g, x + 2, top, crest, long - 4, 1);
					dot(g, x, top + 1, crest, 2, 1);
					dot(g, x + long - 2, top + 1, crest, 2, 1);
				} else dot(g, x, top, crest, long, 1);
			}
		}
		const [sx] = this.#sunAt(way);
		for (let y = horizon + 1; y < Math.min(h, line + 46); y += 2) {
			const near = (y - horizon) / 80;
			const wide = 5 + near * 22;
			if (hash(y, Math.floor(clock * 4)) > 0.24) dot(g, sx - wide / 2 + Math.sin(beat * 2.4 + y * 0.7) * (1 + near * 4), y, now.sun[near < 0.4 ? 1 : 0]!, Math.round(wide * (0.5 + hash(y) * 0.5)), 1);
		}
	}
	get crest() { return this.#now.water[0]!; }
	#shoal(w: number) {
		const had = this.#now.shoals.get(w);
		if (had) return had;
		const [c, k] = sheet(w + 36, 24);
		for (let y = 0; y < 24; y++) for (let x = 0; x < c.width; x++) {
			const dx = Math.max(0, Math.abs(x + 0.5 - c.width / 2) - w / 2) / 18;
			const d = Math.hypot(dx, (y - 6) / (y < 6 ? 6 : 17)) + (hash(x >> 2, y >> 1) - 0.5) * 0.12;
			if (d < 0.5 + (bayer(x, y) - 0.5) * 0.3) dot(k, x, y, this.#now.water[2]!);
			else if (d < 0.86 + (bayer(x, y) - 0.5) * 0.36) dot(k, x, y, this.#now.water[3]!);
		}
		this.#now.shoals.set(w, c);
		return c;
	}
	/** What stands above `line`, upside down in the water below it, sunk halfway into the sea's color and thinning out. */
	mirror(g: Ctx, front: HTMLCanvasElement, line: number, most: number, clock: number) {
		const deep = Math.min(most, this.#h - line - 3, line);
		if (deep < 1) return;
		let kept = this.#masks.get(deep);
		if (!kept) {
			const [art, k] = sheet(this.#w, deep);
			const [mask, m] = sheet(this.#w, deep);
			for (let y = 0; y < deep; y++) for (let x = 0; x < this.#w; x++) if (bayer(x, y) > 1.12 - y / deep) dot(m, x, y, "#000");
			this.#masks.set(deep, (kept = { mask, art, k }));
		}
		const { mask, art, k } = kept;
		const beat = Math.floor(clock * 8) / 8;
		k.globalCompositeOperation = "source-over";
		k.clearRect(0, 0, this.#w, deep);
		for (let y = 0; y < deep; y++) k.drawImage(front, 0, line + 1 - y, this.#w, 1, -Math.round(Math.sin(beat * 2.2 + y * 0.55) * (0.4 + y * 0.075)), y, this.#w, 1);
		k.globalCompositeOperation = "source-atop";
		k.globalAlpha = 0.58;
		k.fillStyle = this.#now.depth;
		k.fillRect(0, 0, this.#w, deep);
		k.globalAlpha = 1;
		k.globalCompositeOperation = "destination-out";
		k.drawImage(mask, 0, 0);
		g.drawImage(art, 0, line + 3);
	}
}
