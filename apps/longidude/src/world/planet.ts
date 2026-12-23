/** The world with every land standing on it. */
import { WAYS, type LandName, type Way } from "../game/lands.ts";
import { type Far, RING, found, standing, wrap } from "../game/planet.ts";
import { bayer, clamp, col, hash, sheet } from "./ink.ts";
import { LANDS } from "./lands.ts";
import { pack } from "./matter.ts";
import { BASE, mini, SIZE, tinyRaft } from "./minis.ts";

/** How far out the sea is and how high the sky goes, in the planet's own pixels. */
export const [RADIUS, HIGH] = [66, 46];
/** All of it, from sky to sky. */
export const ACROSS = (RADIUS + HIGH + 2) * 2;

/** The land's edge on the water, light and then dark. */
const SHORE: Record<LandName, [string, string]> = {
	pandan: ["durian-200", "persimmon-300"],
	durian: ["durian-300", "durian-500"],
	dragonfruit: ["pandan-500", "pandan-700"],
	blueberry: ["rambutan-50", "blueberry-300"],
	persimmon: ["persimmon-500", "persimmon-700"],
	lychee: ["longan-700", "lychee-900"],
	rambutan: ["durian-100", "persimmon-200"],
	longan: ["persimmon-600+durian-600", "longan-700"],
	jackfruit: ["pandan-500", "pandan-800"],
	coconut: ["persimmon-300+rambutan-500", "rambutan-700"],
	starfruit: ["mangosteen-300+blueberry-300", "mangosteen-600"],
	mangosteen: ["mangosteen-500", "mangosteen-700"],
};
const ink = (name: string) => pack(col(name));
const read = (art: HTMLCanvasElement) => new Uint32Array(art.getContext("2d")!.getImageData(0, 0, art.width, art.height).data.buffer);
const DARK = ["mangosteen-900", "mangosteen-950", "mangosteen-950", "longan-950+mangosteen-950"].map(ink);
const [SHADE, RIM, STAR] = [ink("mangosteen-800"), ink("mangosteen-600"), ink("mangosteen-300")];
const TRAIL: Record<Way, number> = { east: ink("persimmon-400"), west: ink("dragonfruit-400") };
const STOPS = RING.map((stop) => {
	const { look } = LANDS[stop.land];
	return { stop, art: read(mini(stop.land)), sky: look.sky.map(ink), sea: look.sea.map(ink), foam: ink(look.water[0]!), shore: SHORE[stop.land].map(ink) };
});
/** Which land each half degree belongs to, from -180. */
const OWNER = Uint8Array.from({ length: 720 }, (_, i) => RING.indexOf(standing(i / 2 - 179.75)));
/** Which bits of sea have a glint on them, by angle and by how far out. */
const GLINT = Uint8Array.from({ length: 80 * 40 }, (_, i) => (hash((i % 80) - 40, Math.floor(i / 80)) > 0.93 ? 1 : 0));
const RAFT = 24;
const rafts = Object.fromEntries(WAYS.map((way) => {
	const [art, g] = sheet(RAFT, RAFT, true);
	tinyRaft(g, RAFT / 2, RAFT - 2, way === "east" ? "persimmon" : "dragonfruit");
	return [way, read(art)];
})) as Record<Way, Uint32Array>;

export interface Lay {
	width: number;
	height: number;
	/** Its middle. */
	x: number;
	y: number;
	/** The sea's edge. The rest shrinks with it. */
	radius?: number;
	/** Without them it is only the planet, on nothing. */
	stars?: boolean;
	raft?: boolean;
}
/** Where the raft is moored: as far as it has ever got. */
export const moored = (far: Far): number => (far.east >= far.west ? far.east : -far.west);

/**
 * Every pixel looks up how far round the world it is and how high, so a land stands on the ground whichever way it's
 * turned. Both are worked out once for a size.
 */
export class Planet {
	readonly #g: CanvasRenderingContext2D;
	#lay: Lay = { width: 0, height: 0, x: 0, y: 0 };
	/** Each pixel of the planet and its sky: where it is, its angle, how high it is, and its place in the dither. */
	#at = new Uint32Array(0);
	#angle = new Float32Array(0);
	#up = new Float32Array(0);
	#grain = new Float32Array(0);
	#stars: number[] = [];
	#image = new ImageData(1, 1);
	#out = new Uint32Array(1);

	constructor(canvas: HTMLCanvasElement) {
		this.#g = canvas.getContext("2d")!;
	}

	fit(lay: Lay): void {
		this.#lay = lay;
		const { width, height, x: cx, y: cy, radius = RADIUS, stars = false } = lay;
		const { canvas } = this.#g;
		[canvas.width, canvas.height] = [width, height];
		this.#image = new ImageData(width, height);
		this.#out = new Uint32Array(this.#image.data.buffer);
		this.#stars = [];
		const scale = radius / RADIUS;
		const [at, angle, up, grain]: number[][] = [[], [], [], []];
		for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
			const [dx, dy] = [x + 0.5 - cx, y + 0.5 - cy];
			const high = (Math.hypot(dx, dy) - radius) / scale;
			if (stars && high > 2 && hash(x, y) > 0.9965) this.#stars.push(y * width + x);
			if (high > HIGH) continue;
			at!.push(y * width + x);
			angle!.push((Math.atan2(dx, -dy) * 180) / Math.PI);
			up!.push(high);
			grain!.push(bayer(x, y));
		}
		this.#at = Uint32Array.from(at!);
		this.#angle = Float32Array.from(angle!);
		this.#up = Float32Array.from(up!);
		this.#grain = Float32Array.from(grain!);
	}

	/** `turn` is what's at the top, in degrees. */
	draw(turn: number, clock: number, far: Far): void {
		const { raft = false } = this.#lay;
		const out = this.#out;
		out.fill(0);
		for (const i of this.#stars) if (hash(i, 9) > 0.3 || Math.sin(clock * 2 + i) > 0) out[i] = STAR;
		const seen = STOPS.map(({ stop }) => found(stop, far));
		const berth = moored(far);
		const boat = rafts[far.east >= far.west ? "east" : "west"];
		const bob = Math.round(Math.sin(clock * 1.8));
		for (let n = 0; n < this.#at.length; n++) {
			const [i, up, b] = [this.#at[n]!, this.#up[n]!, this.#grain[n]!];
			const deg = wrap(this.#angle[n]! + turn);
			const own = OWNER[Math.min(719, Math.floor((deg + 180) * 2))]!;
			const { stop, art, sky, sea, foam, shore } = STOPS[own]!;
			const lit = seen[own];
			// Sideways from the middle of the land, in pixels of its art.
			const du = wrap(deg - stop.at) * 1.29;
			if (raft && up > -12 && up < 20) {
				const [x, y] = [Math.floor(wrap(deg - berth) * 1.22 + RAFT / 2), Math.floor(RAFT - 7 - up - bob)];
				const p = x >= 0 && y >= 0 && x < RAFT && y < RAFT ? boat[y * RAFT + x]! : 0;
				if (p) { out[i] = p; continue; }
			}
			if (up >= -1) {
				const [x, y] = [Math.floor(du + SIZE / 2), Math.floor(BASE - 1 - up)];
				const p = x >= 0 && y >= 0 && x < SIZE && y < SIZE ? art[y * SIZE + x]! : 0;
				if (p) {
					// One nobody has reached is only a shape.
					out[i] = lit ? p : y > 0 && art[(y - 1) * SIZE + x] ? SHADE : RIM;
					continue;
				}
				if (up >= 0) {
					if (lit) {
						// Air thins out as it goes up, sooner at a land's edges.
						const t = up / HIGH;
						if (t + clamp((Math.abs(du) - 13) / 9) * 0.25 <= 0.5 + b * 0.5) out[i] = sky[Math.max(0, sky.length - 1 - Math.floor(t * (sky.length - 1) * 0.95 + b))]!;
					} else if (up < 2 && b > up / 2) out[i] = DARK[0]!;
					continue;
				}
			}
			if (up > -5 && Math.abs(du) < 16 + Math.sin(du * 0.6 + stop.at) * 1.2 - Math.max(0, -up - 2) * 1.5) { out[i] = lit ? shore[up > -3 ? 0 : 1]! : up > -2 ? RIM : SHADE; continue; }
			// How far each way has been, along the sea.
			const away = Math.abs(deg);
			if (up < -9 && up > -12 && away > 1) {
				const way: Way = deg > 0 ? "east" : "west";
				if (away <= far[way] && away % 5 < 3) { out[i] = TRAIL[way]; continue; }
				if (away % 5 < 1.2) { out[i] = SHADE; continue; }
			}
			const deep = clamp(-up / RADIUS);
			if (!lit) out[i] = DARK[Math.min(3, Math.floor(deep * 4 + b))]!;
			else if (up < -4 && Math.floor(up) % 3 === 0 && GLINT[(Math.floor((deg + Math.sin(clock * 0.5 + up) * 1.5) / 5) + 40) + 80 * Math.floor(-up / 3)]) out[i] = foam;
			else out[i] = deep * 1.7 > 0.5 + b * 0.7 ? DARK[deep * 1.3 > 0.7 + b * 0.3 ? 3 : 2]! : sea[Math.min(sea.length - 1, Math.floor(deep * (sea.length - 1) * 1.7 + b))]!;
		}
		this.#g.putImageData(this.#image, 0, 0);
	}
}
