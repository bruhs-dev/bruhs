// The sky, the far shore and the sea. The light runs from dawn through noon to dusk by swapping palettes in sixteen
// steps, the way old games did, so the picture never fades through a see-through layer.
import { bayer, blend, clamp, clumps, col, type Ctx, dot, hash, sheet } from "./5-ink.ts";

const KEYS = {
	sky: [
		["mangosteen-950", "mangosteen-900", "mangosteen-800", "mangosteen-700", "mangosteen-600+dragonfruit-400", "dragonfruit-300+persimmon-400", "persimmon-300", "durian-200"],
		["blueberry-800", "blueberry-700", "blueberry-600", "blueberry-500", "blueberry-400", "blueberry-300", "blueberry-200", "blueberry-50"],
		["mangosteen-950", "mangosteen-950+mangosteen-900", "mangosteen-900", "mangosteen-800", "dragonfruit-700+mangosteen-600", "lychee-400+dragonfruit-500", "persimmon-400", "durian-400"],
	],
	sea: [
		["persimmon-200+dragonfruit-200", "dragonfruit-300+mangosteen-400", "mangosteen-400+blueberry-500", "blueberry-600", "blueberry-700", "blueberry-800"],
		["blueberry-200", "blueberry-300", "blueberry-400", "blueberry-500", "blueberry-600", "blueberry-700"],
		["persimmon-300", "lychee-400+dragonfruit-400", "dragonfruit-700+mangosteen-500", "mangosteen-700", "mangosteen-800", "mangosteen-900"],
	],
	// crest, crest shade, shallows, shallows edge, line of the horizon
	water: [
		["dragonfruit-100", "blueberry-700", "blueberry-300+pandan-200", "blueberry-500+pandan-400", "durian-100"],
		["blueberry-50", "blueberry-600", "blueberry-200+pandan-200", "blueberry-400+pandan-300", "blueberry-50"],
		["dragonfruit-300+persimmon-300", "mangosteen-900", "mangosteen-500+blueberry-500", "mangosteen-600+blueberry-700", "durian-200"],
	],
	// lit, body, shade
	peaks: [["mangosteen-200+dragonfruit-200", "mangosteen-400", "mangosteen-500"], ["blueberry-100", "blueberry-300", "blueberry-400+mangosteen-300"], ["lychee-400+mangosteen-500", "mangosteen-700", "mangosteen-800"]],
	shore: [["mangosteen-400", "mangosteen-600", "mangosteen-700"], ["pandan-300+blueberry-300", "pandan-500+blueberry-500", "pandan-600+blueberry-600"], ["dragonfruit-700+mangosteen-600", "mangosteen-800", "mangosteen-900"]],
	cloud: [
		["dragonfruit-400+mangosteen-500", "dragonfruit-300", "persimmon-200", "durian-100", "rambutan-50"],
		["blueberry-300", "blueberry-200", "blueberry-100", "blueberry-50", "rambutan-50"],
		["mangosteen-700", "dragonfruit-500+mangosteen-600", "lychee-400", "persimmon-300", "durian-300"],
	],
	bank: [["dragonfruit-300+persimmon-300", "persimmon-300+dragonfruit-200", "persimmon-200"], ["blueberry-200", "blueberry-100", "blueberry-50"], ["lychee-400+dragonfruit-500", "lychee-400", "persimmon-400+lychee-300"]],
	sun: [["durian-200", "durian-50"], ["durian-100", "rambutan-50"], ["persimmon-300", "durian-200"]],
} satisfies Record<string, string[][]>;
type Key = keyof typeof KEYS;
const at = (key: Key, t: number) => {
	const [i, f] = t < 0.5 ? [0, t * 2] : [1, t * 2 - 1];
	return KEYS[key][i]!.map((name, n) => blend(col(name), col(KEYS[key][i + 1]![n]!), f));
};
const pack = (hex: string) => 0xff000000 | (Number.parseInt(hex.slice(5, 7), 16) << 16) | (Number.parseInt(hex.slice(3, 5), 16) << 8) | Number.parseInt(hex.slice(1, 3), 16);

/** Bands of flat color, broken where they meet. */
export function bands(w: number, h: number, ramp: string[], lean: number) {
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
/** Mountains that repeat every `w`: the side facing the light is bright, the other in shade, in broken facets. */
function peaks(w: number, h: number, seed: number, [lit, body, shade]: string[]) {
	const [c, k] = sheet(w, h);
	const tops: [number, number, number][] = [];
	for (let i = 0; i < 9; i++) tops.push([((i + hash(i, seed) * 0.7) / 9) * w, h * (0.35 + hash(seed, i) * 0.62), 0.55 + hash(i + 3, seed) * 0.35]);
	for (let x = 0; x < w; x++) {
		let [best, from] = [0, 0];
		for (const [px, tall, steep] of tops) {
			const dx = ((x - px + w * 1.5) % w) - w / 2;
			const here = tall - Math.abs(dx) * steep + Math.round(hash(x >> 1, seed + px) * 1.6);
			if (here > best) [best, from] = [here, dx];
		}
		for (let up = 0; up < best; up++) {
			const y = h - 1 - up;
			const depth = best - up;
			const ridge = from + Math.round((hash(up >> 1, seed + 9) - 0.5) * (2 + depth * 0.35));
			const c1 = ridge < 0 ? (depth < 3 + hash(x >> 2, up >> 2) * 7 ? lit : body) : ridge < 3 && depth > 4 ? body : shade;
			dot(k, x, y, up < 3 && bayer(x, y) > up / 3 ? body! : c1!);
		}
	}
	return c;
}
/** Low islets nearer than the mountains, with trees along the top. */
function islets(w: number, h: number, seed: number, [lit, body, shade]: string[]) {
	const [c, k] = sheet(w, h);
	for (let i = 0; i < 4; i++) {
		const cx = ((i + 0.3 + hash(i, seed) * 0.4) / 4) * w;
		const half = 40 + hash(seed, i) * 46;
		for (let x = Math.round(-half); x <= half; x++) {
			const swell = Math.sqrt(1 - (x / half) ** 2);
			const tree = swell > 0.35 ? Math.abs(Math.sin((x + i * 5) * 0.42)) * 3 + hash(x >> 1, i + seed) * 2 : 0;
			const top = Math.round(swell * h * 0.55 + tree);
			for (let up = 0; up < top; up++) dot(k, cx + x, h - 1 - up, up === 0 ? lit! : up > top - 2 && Math.cos((x + i * 5) * 0.42) > -0.2 ? lit! : x > half * 0.3 ? shade! : body!);
		}
	}
	return c;
}
/** A long low bank of cloud that sits behind the mountains. */
export function bank(w: number, h: number, [shade, body, lit]: string[]) {
	const [c, k] = sheet(w, h);
	for (let x = 0; x < w; x++) {
		let top = h * 0.3;
		for (let i = 0; i < 16; i++) {
			const r = 18 + hash(i, 21) ** 2 * 34;
			const dx = ((x - (i + hash(i, 5)) * (w / 16) + w * 1.5) % w) - w / 2;
			if (Math.abs(dx) < r) top = Math.max(top, h * 0.18 + Math.sqrt(r * r - dx * dx) * 0.85);
		}
		for (let up = 0; up < top; up++) {
			const [y, deep] = [h - 1 - up, top - up];
			dot(k, x, y, deep < 3 + bayer(x, y) * 4 ? lit! : deep < 10 + bayer(x, y) * 7 ? body! : shade!);
		}
	}
	return c;
}

export const PUFFS = [0, 1, 2, 3, 4].map((i) => {
	const w = 70 + Math.floor(hash(i + 2) * 44);
	const balls: [number, number, number][] = [];
	for (let n = 0; n < 6; n++) balls.push([11 + ((w - 22) * n) / 5, 25 - hash(i + 2, n) * 6, 7 + Math.sin((n / 5) * Math.PI) * 9 + hash(n, i + 2) * 3]);
	return { w, balls, x: i * 130 + hash(i) * 40, y: hash(i, 4) };
});

export class Weather {
	#w = 0;
	#h = 0;
	#horizon = 0;
	#step = -1;
	#sky!: HTMLCanvasElement;
	#sea!: HTMLCanvasElement;
	#peaks!: HTMLCanvasElement;
	#shore!: HTMLCanvasElement;
	#bank!: HTMLCanvasElement;
	#clouds: HTMLCanvasElement[] = [];
	#sun: string[] = [];
	#disc!: HTMLCanvasElement;
	#water: string[] = [];
	#shoals = new Map<number, HTMLCanvasElement>();
	/** How dark it is, from 0 to 1. */
	night = 0;
	#depth = "";
	#mask!: HTMLCanvasElement;
	#mirror = sheet(1, 1);

	fit(w: number, h: number, horizon: number) {
		[this.#w, this.#h, this.#horizon, this.#step] = [w, h, horizon, -1];
	}
	light(t: number) {
		const step = Math.round(clamp(t) * 16);
		if (step === this.#step) return;
		this.#step = step;
		const k = step / 16;
		this.night = clamp(Math.abs(k - 0.5) * 2.4 - 0.7) * (k > 0.5 ? 1 : 0.8);
		this.#sky = bands(this.#w, this.#horizon, at("sky", k), 0.9);
		this.#sea = bands(this.#w, this.#h - this.#horizon, at("sea", k), 0.62);
		this.#peaks = peaks(700, 64, 3, at("peaks", k));
		this.#shore = islets(760, 24, 5, at("shore", k));
		this.#bank = bank(640, 62, at("bank", k));
		this.#clouds = PUFFS.map(({ w, balls }, i) => clumps(w, 34, balls, at("cloud", k), { flat: 29, rough: 0.05, seed: i + 2, grain: 3 }));
		this.#sun = at("sun", k);
		const [disc, d] = sheet(50, 50);
		for (let y = 0; y < 50; y++) for (let x = 0; x < 50; x++) {
			const far = Math.hypot(x - 24.5, y - 24.5);
			if (far < 20 || (far < 25 && (x + y) % 2 === 0)) dot(d, x, y, this.#sun[far < 18 ? 1 : 0]!);
		}
		this.#disc = disc;
		this.#water = at("water", k);
		this.#shoals.clear();
		this.#depth = at("sea", k)[4]!;
	}
	#sunAt(): [number, number] {
		const k = this.#step / 16;
		return [Math.round(this.#w * 0.72), this.#horizon - 17 - Math.round(Math.max(0, Math.sin(k * Math.PI)) * 40)];
	}
	#loop(g: Ctx, art: HTMLCanvasElement, scroll: number, y: number) {
		for (let x = -Math.round(((scroll % art.width) + art.width) % art.width); x < this.#w; x += art.width) g.drawImage(art, x, y);
	}
	sky(g: Ctx, clock: number, camera: number, headroom: number) {
		const [w, horizon] = [this.#w, this.#horizon];
		g.drawImage(this.#sky, 0, 0);
		for (let i = 0; i < 60 * this.night; i++) {
			if (hash(i, Math.floor(clock * 0.8 + i)) < 0.16) continue;
			const [x, y] = [hash(i, 1) * w, hash(i, 2) ** 1.4 * horizon * 0.6];
			const c = col(i % 5 ? "mangosteen-300" : "rambutan-50");
			dot(g, x, y, c);
			if (i % 11 === 0) { dot(g, x - 1, y, col("mangosteen-500"), 3, 1); dot(g, x, y - 1, col("mangosteen-500"), 1, 3); dot(g, x, y, c); }
		}
		const [sx, sy] = this.#sunAt();
		g.drawImage(this.#disc, 0, 0, 50, Math.min(50, horizon - sy + 25), sx - 25, sy - 25, 50, Math.min(50, horizon - sy + 25));
		this.#loop(g, this.#bank, camera * 0.03 - clock * 0.4, horizon - 62);
		for (const [i, puff] of PUFFS.entries()) {
			const x = ((((puff.x - camera * 0.06 + clock * (1.2 + i * 0.3)) % 650) + 650) % 650) - 120;
			g.drawImage(this.#clouds[i]!, Math.round(x), Math.round(headroom + 2 + puff.y * Math.max(4, horizon - headroom - 84)));
		}
		this.#loop(g, this.#peaks, camera * 0.1, horizon - 64);
		this.#loop(g, this.#shore, camera * 0.2, horizon - 23);
	}
	sea(g: Ctx, clock: number, camera: number, shoals: { x: number; w: number }[], line: number) {
		const [w, h, horizon] = [this.#w, this.#h, this.#horizon];
		const [crest, under, , , edge] = this.#water as [string, string, string, string, string];
		// The water moves in steps of a sixth of a second, a drawn frame at a time.
		const beat = Math.floor(clock * 6) / 6;
		g.drawImage(this.#sea, 0, horizon);
		dot(g, 0, horizon, edge, w, 1);
		for (const { x, w: wide } of shoals) {
			const art = this.#shoal(wide);
			if (x + wide + 20 > camera && x - 20 < camera + w) g.drawImage(art, Math.round(x - camera) - 18, line - 5);
		}
		for (let row = 0, y = horizon + 3; y < h; row++, y += 3 + row * 0.6) {
			const near = (y - horizon) / (h - horizon);
			const scroll = camera * (0.2 + (0.8 * (y - horizon)) / (line - horizon)) - Math.sin(beat * 0.5 + row) * 3;
			const step = 17 + near * 52;
			for (let k = Math.floor(scroll / step) - 1; k * step < scroll + w; k++) {
				const age = (beat * (0.16 + hash(row, k) * 0.1) + hash(k, row + 7)) % 1;
				const swell = Math.sin(age * Math.PI);
				if (swell < (near < 0.2 ? 0.72 : 0.3)) continue;
				const long = Math.round((3 + near * 17) * swell);
				const x = Math.round((k + hash(k, row) * 0.8) * step - scroll - long / 2);
				const top = Math.round(y);
				// A crest: a bright back that drops a pixel at each end, over its own shadow.
				if (long > 5) {
					dot(g, x + 2, top + 1, under, long - 3, 1);
					dot(g, x + 2, top, crest, long - 4, 1);
					dot(g, x, top + 1, crest, 2, 1);
					dot(g, x + long - 2, top + 1, crest, 2, 1);
				} else dot(g, x, top, crest, long, 1);
			}
		}
		const [sx] = this.#sunAt();
		for (let y = horizon + 1; y < Math.min(h, line + 46); y += 2) {
			const near = (y - horizon) / 80;
			const wide = 5 + near * 22;
			if (hash(y, Math.floor(clock * 4)) > 0.24) dot(g, sx - wide / 2 + Math.sin(beat * 2.4 + y * 0.7) * (1 + near * 4), y, this.#sun[near < 0.4 ? 1 : 0]!, Math.round(wide * (0.5 + hash(y) * 0.5)), 1);
		}
	}
	/** Pale water over the sand round an island. */
	#shoal(w: number) {
		const had = this.#shoals.get(w);
		if (had) return had;
		const [c, k] = sheet(w + 36, 24);
		for (let y = 0; y < 24; y++) for (let x = 0; x < c.width; x++) {
			const dx = Math.max(0, Math.abs(x + 0.5 - c.width / 2) - w / 2) / 18;
			const d = Math.hypot(dx, (y - 6) / (y < 6 ? 6 : 17)) + (hash(x >> 2, y >> 1) - 0.5) * 0.12;
			if (d < 0.5 + (bayer(x, y) - 0.5) * 0.3) dot(k, x, y, this.#water[2]!);
			else if (d < 0.86 + (bayer(x, y) - 0.5) * 0.36) dot(k, x, y, this.#water[3]!);
		}
		this.#shoals.set(w, c);
		return c;
	}
	/** The front of the picture upside down in the water: each color sunk halfway into the sea's, thinning with depth. */
	mirror(g: Ctx, front: HTMLCanvasElement, line: number, clock: number) {
		const deep = Math.min(40, this.#h - line - 3, line);
		if (deep < 1) return;
		if (this.#mirror[0].width !== this.#w || this.#mirror[0].height !== deep) {
			this.#mirror = sheet(this.#w, deep);
			const [mask, m] = sheet(this.#w, deep);
			for (let y = 0; y < deep; y++) for (let x = 0; x < this.#w; x++) if (bayer(x, y) > 1.12 - y / deep) dot(m, x, y, "#000");
			this.#mask = mask;
		}
		const [art, k] = this.#mirror;
		const beat = Math.floor(clock * 8) / 8;
		k.globalCompositeOperation = "source-over";
		k.clearRect(0, 0, this.#w, deep);
		for (let y = 0; y < deep; y++) k.drawImage(front, 0, line + 1 - y, this.#w, 1, -Math.round(Math.sin(beat * 2.2 + y * 0.55) * (0.4 + y * 0.075)), y, this.#w, 1);
		k.globalCompositeOperation = "source-atop";
		k.globalAlpha = 0.58;
		k.fillStyle = this.#depth;
		k.fillRect(0, 0, this.#w, deep);
		k.globalAlpha = 1;
		k.globalCompositeOperation = "destination-out";
		k.drawImage(this.#mask, 0, 0);
		g.drawImage(art, 0, line + 3);
	}
}
