/** The sky, its clouds and the far shores. The palette moves from one land's to the next in steps, each drawn ahead of time so there's nothing to work out while the raft is moving. */
import { bayer, blend, clamp, col, type Ctx, dot, hash, mix, sheet } from "./ink.ts";
import { FAR, patch } from "./art.ts";
import { over } from "./dock.ts";
import { type Cloud, cloudsOf, ROUND, wisp } from "./clouds.ts";
import type { Land, Look } from "./lands.ts";
import { trim } from "./trim.ts";
import { pack } from "./matter.ts";

const STEPS = 5;
/** Far shores part of the way gone, which both ways round can share. */
const thinned = new WeakMap<HTMLCanvasElement, HTMLCanvasElement[]>();
/** What's left of a picture part of the way gone: its pixels go in the order of the grid they're dithered on. */
function thin(art: HTMLCanvasElement, strong: number) {
	if (strong >= 6) return art;
	const kept = thinned.get(art) ?? [];
	thinned.set(art, kept);
	if (kept[strong]) return kept[strong];
	const [grid, g] = sheet(4, 4);
	for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) if (bayer(x, y) <= strong / 6) dot(g, x, y, col("longan-950"));
	const [c, k] = sheet(art.width, art.height);
	k.fillStyle = k.createPattern(grid, "repeat")!;
	k.fillRect(0, 0, c.width, c.height);
	k.globalCompositeOperation = "source-in";
	k.drawImage(art, 0, 0);
	return (kept[strong] = c);
}
const skies = new Map<Land["fruit"], Cloud[]>();
/** A land's own clouds, drawn once however often it's sailed past. */
const cloudsOver = (land: Land) => {
	let over = skies.get(land.fruit);
	if (!over) skies.set(land.fruit, (over = cloudsOf(land.look.clouds, land.name.length, land.look.cloud.map(col))));
	return over;
};
/** A cloud where it is on the screen. It stays the same one as it drifts, so whoever holds on to it can follow it. */
export interface Over { x: number; y: number; w: number; h: number; art: HTMLCanvasElement }
interface Set { sky: HTMLCanvasElement; clouds: Cloud[]; wisps: HTMLCanvasElement; disc: HTMLCanvasElement; sun: string[]; sea: string[]; water: string[]; high: number; stars: number; ambient: [number, number, number]; dark: number }

/** Bands of color from top to bottom, with a dithered edge between each and the next. */
function bands(w: number, h: number, ramp: string[], lean: number) {
	const [c, k] = sheet(w, h);
	const image = k.createImageData(c.width, c.height);
	const out = new Uint32Array(image.data.buffer);
	const ink = ramp.map(pack);
	for (let y = 0; y < c.height; y++) {
		const v = (y / h) ** lean * (ink.length - 1);
		const [i, f] = [Math.floor(v), v % 1];
		const soft = clamp((f - 0.5) / 0.36 + 0.5);
		for (let x = 0; x < c.width; x++) out[y * c.width + x] = ink[Math.min(ink.length - 1, i + (soft > bayer(x, y) ? 1 : 0))]!;
	}
	k.putImageData(image, 0, 0);
	return c;
}

export class Skies {
	#w = 0;
	#h = 0;
	#bay = trim()?.bay;
	#sets = new Map<number, Set>();
	#fars: (readonly [HTMLCanvasElement, HTMLCanvasElement])[];
	readonly lands: Land[];
	now!: Set;
	#over: Over[] = [];
	#drifting = new WeakMap<Cloud, Over[]>();
	/** The nearest cloud at a spot on the screen. */
	cloud(x: number, y: number) { return this.#over.findLast((each) => x > each.x && x < each.x + each.w && y > each.y && y < each.y + each.h) ?? null; }
	/** Where the sun stands on the screen. */
	sun = 0;
	constructor(lands: Land[]) {
		this.lands = lands;
		this.#fars = lands.map((land) => land.far());
	}
	fit(w: number, horizon: number) {
		// The same voyage can be laid out again at midnight, with a different sea.
		const bay = trim()?.bay;
		if (w === this.#w && horizon === this.#h && bay === this.#bay) return;
		this.#bay = bay;
		[this.#w, this.#h] = [w, horizon];
		this.#sets.clear();
	}
	/** Draws one more palette step ahead of time. Returns false when there's nothing left to do. */
	ahead(from: number) {
		const first = Math.round(from * STEPS);
		// Only the next two lands. The rest can wait until the raft is nearer.
		for (let step = first; step <= Math.min(first + STEPS * 2, (this.lands.length - 1) * STEPS); step++) if (!this.#sets.has(step)) {
			this.#sets.set(step, this.#make(step));
			return true;
		}
		// Then the far shores as they look half gone, a few at a time.
		const land = Math.floor(from);
		for (const art of this.#fars.slice(land, land + 3).flat()) for (let strong = 1; strong < 6; strong++) if (!thinned.get(art)?.[strong]) { thin(art, strong); return true; }
		for (const step of this.#sets.keys()) if (step < first - 1) this.#sets.delete(step);
		return false;
	}
	/** Where the voyage stands, counted in lands: 1.5 is halfway from the second land to the third. */
	stand(at: number) {
		const step = Math.round(clamp(at, 0, this.lands.length - 1) * STEPS);
		let set = this.#sets.get(step);
		if (!set) this.#sets.set(step, (set = this.#make(step)));
		this.now = set;
	}
	#make(step: number): Set {
		const [i, t] = [Math.floor(step / STEPS), (step % STEPS) / STEPS];
		const [one, two] = [this.lands[i]!, this.lands[Math.min(i + 1, this.lands.length - 1)]!];
		const look = (land: Land) => land.fruit === "pandan" && this.#bay ? { ...land.look, sea: this.#bay.sea, water: this.#bay.water } : land.look;
		const [a, b] = [look(one), look(two)];
		const ramp = (key: { [K in keyof Look]: Look[K] extends string[] ? K : never }[keyof Look]) => a[key].map((name, n) => blend(col(name), col(b[key][n]!), t));
		const sun = ramp("sun");
		const sky = ramp("sky");
		const [disc, d] = sheet(64, 64);
		for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
			const r = Math.hypot(x - 31.5, y - 31.5);
			if (r < 19) dot(d, x, y, sun[r < 17 ? 1 : 0]!);
			else if (r < 24 && bayer(x, y) > (r - 19) / 7 + 0.2) dot(d, x, y, sun[0]!);
			else if (r < 32 && bayer(x, y) > 0.62 + (r - 24) / 20) dot(d, x, y, sun[0]!);
		}
		const puffs = ramp("cloud");
		// Long thin cloud low down, in the sky's own next tones.
		const [wisps, k] = sheet(640, 46);
		for (let y = 0; y < 46; y++) for (let x = 0; x < 640; x++) {
			const near = clamp(Math.min(x, 639 - x) / 40);
			const v = wisp(x, y, 46) * 0.7 + wisp(x, y, 17) * 0.3 - Math.abs(y - 26) / 74 - (1 - near) * 0.4;
			if (v > 0.52) dot(k, x, y, v > 0.6 ? blend(sky[7]!, puffs[4]!, 0.5) : blend(sky[6]!, puffs[3]!, 0.4));
		}
		return {
			sky: bands(this.#w, this.#h, sky, 0.9), clouds: [[one, 1 - t], [two, t]].flatMap(([land, strong]) => { const left = Math.round((strong as number) * 6); return left ? cloudsOver(land as Land).map((each) => ({ ...each, art: thin(each.art, left) })) : []; }), wisps, disc, sun, sea: ramp("sea"), water: ramp("water"),
			high: mix(a.high, b.high, t), stars: mix(a.stars, b.stars, t), ambient: [0, 1, 2].map((n) => mix(one.ambient[n]!, two.ambient[n]!, t)) as [number, number, number], dark: mix(one.dark, two.dark, t),
		};
	}
	/** `camera` counts up the way the raft is going, `slide` counts east, and `way` is 1 for east or -1 for west. */
	draw(g: Ctx, clock: number, camera: number, slide: number, way: number, headroom: number, starts: number[], at: number) {
		const [w, horizon, now] = [this.#w, this.#h, this.now];
		g.drawImage(now.sky, 0, 0);
		for (let i = 0; i < 130 * now.stars; i++) {
			if (hash(i, Math.floor(clock * 0.8 + i)) < 0.14) continue;
			const [x, y] = [hash(i, 1) * w, hash(i, 2) ** 1.3 * horizon * 0.76];
			if (i % 13 === 0) { dot(g, x - 1, y, col("mangosteen-400"), 3, 1); dot(g, x, y - 1, col("mangosteen-400"), 1, 3); }
			dot(g, x, y, col(i % 5 ? (i % 3 ? "mangosteen-400" : "mangosteen-300") : "rambutan-50"));
		}
		const shine = Math.floor(clock / 9);
		const dart = clock - shine * 9 - 6 * hash(shine);
		if (now.stars > 0.9 && dart > 0 && dart < 0.5) for (let i = 0; i < 16; i++) dot(g, w * hash(shine, 2) + (dart * 190 - i) * way, headroom + 20 + dart * 60 - i * 0.32, col(i < 4 ? "rambutan-50" : i < 9 ? "blueberry-200" : "mangosteen-500"), 1, 1);
		// Curtains of light over the ice.
		for (const [i, { aurora }] of this.lands.entries()) if (aurora) {
			const strong = clamp(1.25 - Math.abs(at - i) * 1.4);
			if (strong > 0) for (let x = 0; x < w; x += 2) {
				const fall = (x + slide * 0.05) / 40;
				const fold = patch(fall + clock * 0.07, 1, 5);
				const tall = (18 + patch(fall * 3.1 - clock * 0.12, 4, 5) * 44) * strong;
				const foot = headroom + 20 + fold * 46 + Math.sin(fall * 1.7 + clock * 0.2) * 12;
				if (patch(fall * 0.8 - clock * 0.04, 9, 5) < 0.34) continue;
				for (let k = 0; k < tall; k += 2) { const v = k / tall; if (bayer(x >> 1, Math.round(foot - k) >> 1) > 0.18 + v * 0.8) dot(g, x, foot - k, aurora[Math.min(3, Math.floor(v * 4.6))]!, 1, 2); }
			}
		}
		// Going west the sun crosses over while the raft is in the bay, and is ahead of it from there on.
		this.sun = Math.round(w * mix(0.72, 0.28, way > 0 ? 0 : clamp((camera - over(0, w, w) / 2) / starts[1]!)));
		const sy = horizon - 12 - Math.round(now.high * Math.min(74, horizon * 0.34));
		const show = Math.min(64, horizon - sy + 32);
		g.drawImage(now.disc, 0, 0, 64, show, this.sun - 32, sy - 32, 64, show);
		for (let x = -(((Math.round(slide * 0.03 - clock * 0.4) % 640) + 640) % 640); x < w; x += 640) g.drawImage(now.wisps, x, horizon - 74);
		this.#over = [];
		for (const [i, cloud] of now.clouds.entries()) {
			const { art, x: from, y } = cloud;
			const drifting = this.#drifting.get(cloud) ?? [];
			this.#drifting.set(cloud, drifting);
			const near = 0.05 + (art.width / 138) * 0.05;
			const top = Math.round(headroom + y * Math.max(4, horizon - headroom - 96));
			// The same clouds come round again on a view wider than their loop.
			for (let n = 0, x = ((((from - slide * near + clock * (1 + (i % 6) * 0.3)) % ROUND) + ROUND) % ROUND) - 240; x < w; x += ROUND, n++) {
				g.drawImage(art, Math.round(x), top);
				this.#over.push(Object.assign((drifting[n] ??= { x: 0, y: 0, w: art.width, h: art.height, art }), { x: Math.round(x), y: top }));
			}
		}
		// Two far shores to a land, the farther one slower. Each is centered when the raft is in the middle of it.
		for (const [layer, pace] of [[0, 0.27], [1, 0.42]] as const) for (const [i, art] of this.#fars.entries()) {
			const middle = (starts[i]! + (starts[i + 1] ?? starts[i]! + 900)) / 2;
			const strong = Math.round((1 - Math.abs(at - i)) * 6);
			// The bay has its shores to the east and to the west, and leaving it one way the other's are still there.
			for (const to of i ? [way] : [1, -1]) {
				const x = Math.round(w / 2 + (middle - (to === way ? camera : over(camera, w, w)) - w / 2) * pace * to - FAR.w / 2);
				if (strong > 0 && x < w && x > -FAR.w) g.drawImage(thin(art[layer], strong), x, horizon - FAR.h + 1);
			}
		}
	}
}
