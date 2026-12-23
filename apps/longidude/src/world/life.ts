/** Everything in the scene with a mind of its own: what jumps, what flies, the whale, and whatever a finger wakes up. */
import type { LandName } from "../game/lands.ts";
import { SIDE, UP } from "./art.ts";
import { bobbing, fruit } from "./fruit.ts";
import { clamp, col, type Ctx, dot, hash, mix } from "./ink.ts";
import { AT_HOME, clear, DIVE, GRAVITY, HABITS, type Jumper, launchOf, leaping, surfacing, TALL, WHALE, whale, WIDE } from "./jumpers.ts";
import { type Mark, touched } from "./marks.ts";
import { pack } from "./matter.ts";
import type { Noise } from "./notes.ts";
import type { Place, Stage } from "./place.ts";
import { LASTS, react } from "./pokes.ts";
import { DECK } from "./rigging.ts";
import { type Guest, guestOf } from "./secrets.ts";
import { LONG, pour, under } from "./shower.ts";
import type { Over } from "./sky.ts";

/** The picture as it stands. `line` is the raft's waterline, `shore` the islands' and `at` how far along the view begins. */
export interface View {
	w: number; deep: number; line: number; shore: number; horizon: number; head: number;
	at: number; way: 1 | -1; clock: number; calm: boolean;
	/** Where the view begins, counted east whichever way the raft is going. */
	slide: number;
	/** Which columns the raft takes up, or null while the rafts are at the jetty. */
	raft: readonly [number, number] | null;
	/** The water's own colors, for what it throws up. */
	water: readonly number[];
}
/** What it can do to the rest of the scene. Places are in the picture's own pixels. */
export interface Touches {
	push(x: number, y: number, much: number, wide?: number): void;
	play(noises: Noise[]): void;
	/** A loose pixel, in front of the raft or beyond the islands. */
	put(x: number, y: number, ink: number, beyond?: boolean): void;
	light(x: number, y: number, r: number, power: number, ink: string): void;
	/** Sparks round a spot. */
	burst(x: number, y: number, cloth: string): void;
}
interface Standing extends Place { x: number; foot: Uint8Array; turned: boolean }
/** `x` is along the voyage and `up` is over its own water, which is `base` rows below the raft's. */
interface Leap { who: Jumper; x: number; up: number; vx: number; vy: number; base: number; times: number; again: number }
interface Drop { x: number; y: number; vx: number; vy: number; floor: number; ink: number }
interface Fallen { name: LandName; x: number; up: number; vx: number; vy: number; hops: number; afloat: boolean }

/** How far under the raft's waterline things jump, and how far when a long word leaves no room beside it. */
const [BESIDE, BELOW] = [16, 46];
/** Seconds it takes a player to have stopped typing. */
const PAUSE = 0.45;
const FLOCK = 7;
const SHOWER = ["blueberry-100", "blueberry-600", "blueberry-500", "blueberry-400"].map((name) => pack(col(name)));

function bird(k: Ctx, x: number, y: number, flap: number) {
	const wing = flap === 1 ? -2 : flap === 2 ? 1 : flap === 3 ? -1 : 0;
	const ink = col("longan-900");
	for (const side of [-1, 1]) { dot(k, x + side * 2 - (side < 0 ? 1 : 0), y - 1 + (wing > 0 ? 1 : 0), ink, 2, 1); dot(k, x + side * 4 - (side < 0 ? 1 : 0), y - 1 + wing, ink, 2, 1); }
	dot(k, x - 1, y, ink, 3, 1);
}

export class Life {
	readonly #to: Touches;
	#leap: Leap | null = null;
	#next = 3;
	#whale: { t: number; x: number; blow: number } | null = null;
	#drops: Drop[] = [];
	#fallen: Fallen[] = [];
	#woken: { mark: Mark; x: number; since: number }[] = [];
	#clouds: { over: Over; age: number }[] = [];
	/** `top` is the cloud it came out of, which it isn't seen in front of, and `near` how close it is, from 0 to 1. */
	#rain: { x: number; y: number; top: number; floor: number; near: number }[] = [];
	#birds = [0, 1, 2].map((i) => ({ x: i * 130, y: hash(i, 3), s: 9 + i * 4 }));
	/** When the birds were last frightened, and when a flock was last called. */
	#fled = -99;
	#flock = -99;
	/** Who has been asked for, and when they come. */
	#asked: { guest: Guest; at: number } | null = null;
	#queue: Jumper[] = [];
	#came = new Set<Guest>();
	#lucky = Number.POSITIVE_INFINITY;
	constructor(to: Touches) { this.#to = to; }

	/** A voyage begins, and nothing that happened on the last one goes with it. */
	clear() {
		[this.#leap, this.#whale, this.#asked, this.#next, this.#lucky] = [null, null, null, 3, Number.POSITIVE_INFINITY];
		this.#fled = this.#flock = -99;
		for (const list of [this.#drops, this.#fallen, this.#woken, this.#clouds, this.#rain, this.#queue]) list.length = 0;
		this.#came.clear();
	}
	/** A question begins. Anyone can be asked for once more, and `whale` is whether this is the voyage that has one. */
	ask(clock: number, whale: boolean) {
		this.#came.clear();
		this.#asked = null;
		if (whale) this.#lucky = clock + 4 + Math.random() * 5;
	}
	/** Someone may answer to what has been typed, once the typing stops. */
	hear(text: string, clock: number) {
		const guest = guestOf(text);
		this.#asked = guest && !this.#came.has(guest) ? { guest, at: clock + PAUSE } : null;
	}
	/** The raft has set off, so nobody else comes. */
	leave() { this.#asked = null; }

	#splash(x: number, y: number, big: number, water: readonly number[]) {
		this.#to.push(x, y, 0.5 * big, Math.round(1 + big));
		for (let i = 0; i < 12 * big; i++) {
			const a = (Math.random() - 0.5) * 1.7;
			const v = 45 + Math.random() * 60 * Math.min(1.5, big);
			this.#drops.push({ x: x + (Math.random() - 0.5) * 9 * big, y: y - 1, vx: Math.sin(a) * v, vy: -Math.cos(a) * v, floor: y, ink: water[i % water.length]! });
		}
	}
	/** Along the voyage to across the picture, which is its own way back. */
	#across(x: number, { at, way, w }: View) { return way > 0 ? x - at : w - x + at; }
	#along(x: number, { at, way, w }: View) { return way > 0 ? x + at : w - x + at; }
	#jump(who: Jumper, view: View, again = 0) {
		const { high, span } = HABITS[who];
		const beside = view.raft && clear(view.w, view.raft[0], view.raft[1], span, Math.random());
		const [base, low] = beside === null ? [Math.min(BELOW, view.deep - view.line - 8), true] : [BESIDE, false];
		const { vy, vx } = launchOf({ high: low ? Math.min(high, base - TALL / 2 - 8) : high, span });
		const from = beside ?? WIDE + Math.random() * Math.max(1, view.w - span - WIDE * 2);
		const x = view.way > 0 ? from : from + span;
		this.#leap = { who, x: this.#along(x, view), up: 0, vx, vy, base, times: 0, again };
		this.#splash(x, view.line + base, 0.7, view.water);
	}
	#surface(view: View) {
		this.#whale = { t: 0, x: this.#along(view.w * (0.4 + Math.random() * 0.2), view), blow: 0 };
		this.#to.play([{ kind: "whale" }]);
	}

	/** `home` is the land all around, and `quiet` whether the raft is lying still. */
	step(dt: number, view: View, home: LandName, quiet: boolean) {
		const { clock, calm } = view;
		this.#woken = this.#woken.filter(({ mark, since }) => clock - since < LASTS[mark.kind]);
		if (this.#asked && clock > this.#asked.at) {
			const { guest } = this.#asked;
			this.#asked = null;
			this.#came.add(guest);
			if (calm) return;
			if (guest === "whale") { if (!this.#whale) this.#surface(view); }
			else if (guest === "birds") { this.#flock = clock; this.#to.play([{ kind: "chirp" }]); }
			else this.#queue.push(guest);
		}
		if (calm) return;
		if (quiet && clock > this.#lucky && !this.#whale) { this.#lucky = Number.POSITIVE_INFINITY; this.#surface(view); }
		/* what jumps */
		if (quiet && !this.#leap && !this.#whale) {
			this.#next -= dt;
			const guest = this.#queue.shift();
			if (guest) this.#jump(guest, view, 1);
			else if (this.#next < 0) this.#jump(AT_HOME[home], view);
		}
		const leap = this.#leap;
		if (leap) {
			leap.vy -= GRAVITY * dt;
			leap.x += leap.vx * dt;
			leap.up += leap.vy * dt;
			if (leap.up < 0 && leap.vy < 0) {
				this.#splash(this.#across(leap.x, view), view.line + leap.base, 1, view.water);
				[this.#leap, this.#next] = [null, 5 + Math.random() * 6];
				if (leap.again) this.#queue.push(leap.who);
			}
		}
		/* the whale */
		if (this.#whale) {
			const one = this.#whale;
			const before = one.t;
			one.t += dt;
			one.blow -= dt;
			const [x, water] = [this.#across(one.x, view), this.#water(view)];
			if (before < 1.5 && one.t >= 1.5) { one.blow = 1.4; this.#to.play([{ kind: "spout" }]); }
			const { back, tail } = surfacing(one.t);
			if (one.blow > 0 && back > 0.6) for (let i = 0; i < 3; i++) this.#drops.push({ x: x + 6 * view.way + Math.random() * 2, y: water - back * 30, vx: (Math.random() - 0.5) * 44, vy: -95 - Math.random() * 50, floor: water - 8, ink: view.water[i % view.water.length]! });
			if ((back > 0.05 && back < 0.95) || (tail > 0.05 && tail < 0.95)) this.#to.push(x + (Math.random() - 0.5) * WHALE * 1.6, water, 0.25, 3);
			if (before < 5.9 && one.t >= 5.9) this.#splash(x - WHALE * 0.7 * view.way, water, 1.8, view.water);
			if (one.t > DIVE) [this.#whale, this.#next] = [null, 5];
		}
		/* loose water */
		for (const drop of this.#drops) { drop.vy += GRAVITY * dt; drop.x += drop.vx * dt; drop.y += drop.vy * dt; }
		this.#drops = this.#drops.filter((drop) => drop.vy < 0 || drop.y < drop.floor);
		for (const cloud of this.#clouds) {
			cloud.age += dt;
			const { over } = cloud;
			// It falls on the water beyond the islands, as the cloud is. Every bit of the cloud rains as hard, so a big one has more to give.
			const due = pour(cloud.age) * over.w * 3.6 * dt;
			for (let n = Math.floor(due) + (Math.random() < due % 1 ? 1 : 0); n > 0; n--) {
				const i = Math.floor(Math.random() * over.w);
				const foot = under(over)[i]!;
				if (foot < 0) continue;
				const [top, near] = [over.y + foot, Math.random()];
				this.#rain.push({ x: over.x + i, y: top + Math.random() * 4, top, floor: mix(view.horizon + 3, view.shore, near), near });
			}
		}
		for (const drop of this.#rain) { drop.y += (180 + drop.near * 110) * dt; if (drop.y > drop.floor) this.#to.push(drop.x, drop.floor, 0.16); }
		this.#rain = this.#rain.filter((drop) => drop.y <= drop.floor);
		this.#clouds = this.#clouds.filter(({ age }) => age < LONG);
		/* fruit on its way down: it bounces on the grass, rolls off the edge and floats */
		for (const each of this.#fallen) {
			if (each.afloat) { each.x += Math.sin(clock * 0.7 + each.vy) * dt * 2; continue; }
			each.vy -= GRAVITY * 1.2 * dt;
			each.x += each.vx * dt;
			each.up += each.vy * dt;
			if (each.hops > 0 && each.vy < 0 && each.up < DECK) {
				each.hops--;
				Object.assign(each, { up: DECK, vy: Math.min(80, -each.vy * 0.45), vx: each.vx || (hash(each.x) - 0.5) * 34 });
				this.#to.play([{ kind: "knock", step: 3 + each.hops * 2 }]);
			} else if (each.up < 0) {
				each.afloat = true;
				this.#splash(this.#across(each.x, view), view.shore + 3, 0.5, view.water);
				this.#to.play([{ kind: "plip", across: clamp(this.#across(each.x, view) / view.w), near: 0.3 }]);
			}
		}
	}
	/** Where the whale lies: as low as the picture lets it, so it's in front of the raft and not in its way. */
	#water({ line, deep }: View) { return Math.min(line + BELOW, deep - 6); }

	/** What's going on in one place. `stage` has its left edge and its walking line, as it was drawn. */
	place(stage: Stage, spot: Standing, clock: number) {
		for (const { mark, x, since } of this.#woken) if (x === spot.x) react({ ...stage, x: stage.x - SIDE, y: stage.y - UP }, mark, clock - since);
	}
	/** Behind the raft. */
	behind(k: Ctx, view: View, birds: boolean) {
		const { w, shore, clock, calm, way, head } = view;
		for (const [i, each] of this.#fallen.entries()) {
			const x = Math.round(this.#across(each.x, view));
			if (x < -20 || x > w + 20) continue;
			if (each.afloat) bobbing(k, each.name, x, shore + 5, i * 4 + 1, clock);
			else { const art = fruit(each.name); k.drawImage(art, Math.round(x - art.width / 2), Math.round(shore - each.up - art.height)); }
		}
		if (calm) return;
		for (const { x, y, top, near } of this.#rain) for (let i = 0, long = Math.round(4 + near * 6); i < long; i++) if (Math.round(y) - i >= top) this.#to.put(x, Math.round(y) - i, SHOWER[Math.floor((i / long) * SHOWER.length)]!, true);
		if (birds) for (const [i, b] of this.#birds.entries()) {
			const [x, y, off] = this.#bird(b, i, view);
			bird(k, x, y, Math.floor(clock * (off > 0.05 ? 13 : 6) + i) % (off > 0.05 ? 4 : 8));
		}
		// A flock that was asked for comes over in a V.
		const t = (clock - this.#flock) / FLOCK;
		if (t < 1) for (let i = 0; i < 9; i++) {
			const back = Math.ceil(i / 2);
			const x = (t * (w + 120) - 20 - back * 11) * way + (way < 0 ? w : 0);
			bird(k, Math.round(x), Math.round(head + 34 + back * (i % 2 ? 6 : -4) + Math.sin(clock * 1.4 + i) * 2), Math.floor(clock * 8 + i * 1.7) % 6);
		}
	}
	/** Where a bird is, and how frightened it is. */
	#bird(b: { x: number; y: number; s: number }, i: number, { w, slide, clock, head }: View): [number, number, number] {
		const off = Math.sin(clamp((clock - this.#fled) / 8) * Math.PI);
		const x = ((((b.x + clock * b.s - slide * 0.3) % (w + 160)) + w + 160) % (w + 160)) - 40;
		return [Math.round(x + off * (i - 1) * 60), Math.round(head + 24 + b.y * 40 + Math.sin(clock * 0.8 + i * 2) * 5 - off * 150), off];
	}
	/** In front of the raft. */
	front(k: Ctx, view: View, dark: number) {
		const { way, line, clock } = view;
		if (this.#whale) whale(k, Math.round(this.#across(this.#whale.x, view)), this.#water(view), way, this.#whale.t);
		const leap = this.#leap;
		if (leap) {
			const [x, water] = [this.#across(leap.x, view), line + leap.base];
			const { glow } = HABITS[leap.who];
			leaping(k, leap.who, Math.round(x), water + TALL / 3 - leap.up, way, leap.who === "jelly" ? 0 : (leap.vy / Math.max(60, leap.vx)) * 0.45, water);
			if (glow) this.#to.light(x, water - leap.up, 34, 0.3 + dark * 0.6, col(glow));
			if (leap.who === "ember") for (let i = 0; i < 4; i++) dot(k, x - way * (12 + i * 4) + (hash(i, Math.floor(clock * 20)) - 0.5) * 5, water - leap.up + i * 2 + (hash(Math.floor(clock * 20), i) - 0.5) * 6, col(i % 2 ? "durian-300" : "persimmon-400"), 2 - (i >> 1), 2 - (i >> 1));
		}
		for (const drop of this.#drops) this.#to.put(Math.round(drop.x), Math.round(drop.y), drop.ink);
	}

	/** A finger on the picture. True when something there answered, so the water doesn't. */
	touch(x: number, y: number, view: View, spots: readonly Standing[], cloud: Over | null, birds: boolean): boolean {
		const { calm, clock, line, shore } = view;
		const leap = this.#leap;
		if (leap) {
			const [lx, ly] = [this.#across(leap.x, view), line + leap.base - leap.up];
			if (Math.hypot(lx - x, ly - y) < 22) {
				// Up it goes again, a little higher each time, for as long as anyone can keep it there.
				leap.times++;
				leap.vy = launchOf({ high: Math.min(leap.base > BESIDE ? 26 : 74, HABITS[leap.who].high * (0.9 + leap.times * 0.15)), span: 1 }).vy;
				const edge = view.w - WIDE / 2;
				leap.vx = lx * view.way > (view.way > 0 ? edge - 40 : -WIDE / 2 - 40) ? 0 : leap.vx * 0.6;
				this.#to.burst(lx, ly, "durian");
				this.#to.play([{ kind: "knock", step: 4 + Math.min(12, leap.times) }]);
				return true;
			}
		}
		const deep = this.#whale;
		if (deep && Math.abs(this.#across(deep.x, view) - x) < WHALE && y > this.#water(view) - 34 && y < this.#water(view) + 4) {
			if (surfacing(deep.t).back > 0.6) { deep.blow = 0.7; this.#to.play([{ kind: "spout" }]); }
			return true;
		}
		const along = this.#along(x, view);
		for (const spot of spots) {
			if (along < spot.x - SIDE || along > spot.x + spot.w + SIDE) continue;
			/** Between a place's own sheet and how it stands, which is the same sum both ways. */
			const turn = (on: number) => (spot.turned ? spot.w + SIDE * 2 - on : on);
			const mark = touched(spot.marks(), turn(along - spot.x + SIDE), y - (shore - DECK - UP));
			if (!mark) continue;
			if (mark.kind === "fruit") {
				if (calm) return false;
				spot.pick(mark.n);
				const stands = spot.foot[clamp(Math.round(turn(mark.x)), 0, spot.foot.length - 1)];
				this.#fallen.push({ name: mark.name, x: spot.x + turn(mark.x) - SIDE, up: DECK + UP - mark.y, vx: 0, vy: 20, hops: stands ? 2 : 0, afloat: false });
				this.#to.play([{ kind: "pop" }]);
				return true;
			}
			// A swinging beam and a thrown fire are more than anyone who asked for less motion wants.
			if (calm && (mark.kind === "lamp" || mark.kind === "crater")) return false;
			if (this.#woken.some((each) => each.x === spot.x && each.mark.kind === mark.kind && each.mark.x === mark.x)) return true;
			this.#woken.push({ mark, x: spot.x, since: clock });
			this.#to.play([mark.kind === "door" ? { kind: "latch" } : mark.kind === "head" ? { kind: "stone" } : mark.kind === "crater" ? { kind: "thunder" } : mark.kind === "lamp" ? { kind: "bell", step: 5 } : mark.hard ? { kind: "bell", step: 11 + (Math.round(mark.x) % 4) } : { kind: "pop" }]);
			return true;
		}
		if (calm || y > view.horizon) return false;
		if (birds && this.#birds.some((b, i) => { const [bx, by] = this.#bird(b, i, view); return Math.hypot(bx - x, by - y) < 14; })) {
			this.#fled = clock;
			this.#to.play([{ kind: "chirp" }]);
			return true;
		}
		if (!cloud) return false;
		// One that's raining already goes on for longer.
		const raining = this.#clouds.find(({ over }) => over === cloud);
		if (raining) raining.age = Math.min(raining.age, 0.45);
		else this.#clouds.push({ over: cloud, age: 0 });
		this.#to.play([{ kind: "plip", across: clamp(x / view.w), near: 0 }]);
		return true;
	}
}
