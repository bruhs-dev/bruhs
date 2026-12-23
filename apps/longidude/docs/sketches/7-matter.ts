// Loose pixels. Each one is a thing: it falls, bounces, floats, burns or settles, and what settles piles up and slides
// the way sand does. Letters, snow, petals, spray and lava are all made of these.
import { clamp, hash } from "./5-ink.ts";

export const pack = (hex: string) => (0xff000000 | (Number.parseInt(hex.slice(5, 7), 16) << 16) | (Number.parseInt(hex.slice(3, 5), 16) << 8) | Number.parseInt(hex.slice(1, 3), 16)) >>> 0;
/** drop: water, gone when it lands. grain: bounces, then piles up or floats. drift: snow and petals. smoke: rises and
 * thins. spark: burns out. mote: a light that wanders. float: riding on the water. */
export const Kind = { drop: 0, grain: 1, drift: 2, float: 3, smoke: 4, spark: 5, mote: 6 } as const;
const MOST = 9000;
const TALLEST = 6;

/** Pixels resting on something, column by column. Too steep a step and the top one slides off. */
export class Heap {
	readonly tall: Uint8Array;
	readonly base: Float32Array;
	readonly #ink: Uint32Array;
	readonly n: number;
	constructor(n: number) {
		this.n = n;
		this.tall = new Uint8Array(n);
		this.base = new Float32Array(n);
		this.#ink = new Uint32Array(n * TALLEST);
	}
	/** Height of the top at a column, or below everything where there's nothing to rest on. */
	top(i: number) { return i < 0 || i >= this.n || this.base[i]! < 0 ? -1 : this.base[i]! + this.tall[i]!; }
	add(i: number, ink: number) {
		if (i < 0 || i >= this.n || this.base[i]! < 0) return false;
		const n = this.tall[i]!;
		if (n >= TALLEST) return false;
		this.#ink[i * TALLEST + n] = ink;
		this.tall[i] = n + 1;
		return true;
	}
	ink(i: number, k: number) { return this.#ink[i * TALLEST + k]!; }
	take(i: number) {
		const n = this.tall[i]! - 1;
		this.tall[i] = n;
		return this.#ink[i * TALLEST + n]!;
	}
	/** One pass of sliding. `off` is told about a pixel that slides off an end or down a drop. */
	settle(beat: number, off: (i: number, ink: number, way: number) => void) {
		for (let i = beat & 1; i < this.n; i += 2) {
			if (!this.tall[i]) continue;
			const here = this.top(i);
			const first = hash(i, beat) > 0.5 ? 1 : -1;
			for (const way of [first, -first]) {
				const next = this.top(i + way);
				if (here - next < 2) continue;
				// A short step slides over. A long one sends it falling.
				if (next >= 0 && here - next < 5 && this.tall[i + way]! < TALLEST) this.add(i + way, this.take(i));
				else if (hash(beat, i) > 0.6) off(i, this.take(i), way);
				break;
			}
		}
	}
	clear() { this.tall.fill(0); }
}

export interface World {
	/** Pixels a second, along the voyage. */
	wind: number;
	/** The heap under a spot in the front plane or the back one: which, and the column. Heights are above the water. */
	under: (x: number, plane: number) => { heap: Heap; i: number } | null;
	wave: (x: number, plane: number) => number;
	ripple: (x: number, plane: number, much: number) => void;
	/** Anything outside these is out of sight and forgotten. */
	from: number;
	to: number;
}

export class Matter {
	n = 0;
	readonly x = new Float32Array(MOST);
	/** Above the water is up, and positive. */
	readonly y = new Float32Array(MOST);
	readonly vx = new Float32Array(MOST);
	readonly vy = new Float32Array(MOST);
	readonly age = new Float32Array(MOST);
	readonly life = new Float32Array(MOST);
	readonly ink = new Uint32Array(MOST);
	readonly kind = new Uint8Array(MOST);
	readonly plane = new Uint8Array(MOST);
	readonly big = new Uint8Array(MOST);
	add(kind: number, x: number, y: number, vx: number, vy: number, ink: number, life = 3, plane = 0, big = 1) {
		if (this.n >= MOST) return;
		const i = this.n++;
		[this.x[i], this.y[i], this.vx[i], this.vy[i], this.age[i], this.life[i], this.ink[i], this.kind[i], this.plane[i], this.big[i]] = [x, y, vx, vy, 0, life, ink, kind, plane, big];
	}
	#drop(i: number) {
		const j = --this.n;
		if (i === j) return;
		for (const list of [this.x, this.y, this.vx, this.vy, this.age, this.life, this.ink, this.kind, this.plane, this.big]) list[i] = list[j]!;
	}
	step(dt: number, clock: number, world: World) {
		for (let i = this.n - 1; i >= 0; i--) {
			const kind = this.kind[i]!;
			const plane = this.plane[i]!;
			const age = (this.age[i] = this.age[i]! + dt);
			if (age > this.life[i]! || this.x[i]! < world.from || this.x[i]! > world.to) { this.#drop(i); continue; }
			if (kind === Kind.float) {
				this.x[i]! += (this.vx[i]! + Math.sin(clock * 1.3 + i) * 2) * dt;
				this.vx[i]! *= 1 - dt * 1.5;
				// How far down the water it lies was kept in its fall.
				this.y[i] = world.wave(this.x[i]!, plane) - this.vy[i]!;
				continue;
			}
			if (kind === Kind.smoke) {
				this.vx[i]! += (world.wind * 0.35 - this.vx[i]!) * dt * 0.9;
				this.x[i]! += (this.vx[i]! + Math.sin(clock * 2 + i * 1.7) * 5) * dt;
				this.y[i]! += this.vy[i]! * dt;
				this.vy[i]! *= 1 - dt * 0.35;
				continue;
			}
			if (kind === Kind.mote) {
				this.x[i]! += Math.sin(clock * 0.9 + i * 2.1) * 9 * dt + this.vx[i]! * dt;
				this.y[i]! += (Math.cos(clock * 0.7 + i * 1.3) * 7 + this.vy[i]!) * dt;
				if (this.y[i]! < 3) this.y[i] = 3;
				continue;
			}
			if (kind === Kind.drift) {
				const flutter = Math.sin(clock * 2.4 + i * 0.9) * 16;
				this.vx[i]! += (world.wind + flutter - this.vx[i]!) * dt * 2.2;
				this.vy[i]! += (-this.life[i]! * 1.1 - 6 - this.vy[i]!) * dt * 2;
			} else this.vy[i]! -= (kind === Kind.spark ? 120 : 330) * dt;
			this.x[i]! += this.vx[i]! * dt;
			this.y[i]! += this.vy[i]! * dt;
			if (this.vy[i]! > 0 || this.y[i]! > 210) continue;
			const spot = world.under(this.x[i]!, plane);
			const top = spot ? spot.heap.top(spot.i) : -1;
			if (spot && top >= 0 && this.y[i]! <= top && this.y[i]! > top - 14) {
				if (kind === Kind.drop) {
					if (this.vy[i]! < -90 && age > 0.05) { this.vy[i]! *= -0.22; this.vx[i]! *= 0.6; this.y[i] = top + 1; this.life[i] = age + 0.18; } else this.#drop(i);
				} else if (kind === Kind.spark) this.#drop(i);
				else if (kind === Kind.grain && this.vy[i]! < -46) { this.vy[i]! *= -0.34; this.vx[i]! = this.vx[i]! * 0.7 + (hash(i, age) - 0.5) * 24; this.y[i] = top + 1; }
				else { spot.heap.add(spot.i, this.ink[i]!); this.#drop(i); }
				continue;
			}
			if (this.y[i]! > world.wave(this.x[i]!, plane)) continue;
			// Into the sea.
			world.ripple(this.x[i]!, plane, clamp(this.vy[i]! * -0.0006, 0.02, 0.1));
			if (kind === Kind.drop || kind === Kind.spark) { this.#drop(i); continue; }
			this.kind[i] = Kind.float;
			this.vx[i]! *= 0.3;
			this.vy[i] = hash(i, clock) * (plane ? 5 : 13);
			this.age[i] = 0;
			this.life[i] = 0.8 + hash(i, age) * (kind === Kind.drift ? 1.4 : 1.8);
		}
	}
}
