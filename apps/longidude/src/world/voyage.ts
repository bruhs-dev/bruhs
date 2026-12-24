import { type LandName, ORDER, STARTS as BORDERS, type Way } from "../game/lands.ts";
import { spread } from "../game/letters.ts";
import { gradeOf, rate } from "../game/rules.ts";
import { DOWN, SIDE, UP } from "./art.ts";
import { bruh, type Face, R } from "./bruh.ts";
import { bellied, berth, jetty, LEAP, leap, moor, type Moored, named, over, type Stage as Berth, standing } from "./dock.ts";
import { clamp, col, type Ctx, dot, hash, mix, sheet } from "./ink.ts";
import { finish, home, type Land, LANDS, type Place, type Stage } from "./lands.ts";
import { Heap, Kind, Matter, pack, type World } from "./matter.ts";
import { adrift, type Art, B, buoy, DECK, flag, float, lampPost, type Letter, mainsail, mast, sailed, SEAT, signed, tiled } from "./rigging.ts";
import { bobbing } from "./fruit.ts";
import { Life, type View } from "./life.ts";
import { Ripples } from "./ripples.ts";
import { type Light, Screen } from "./screen.ts";
import { type Hat, wear, WHALES } from "./secrets.ts";
import { floats, pixel } from "./size.ts";
import { trim, type Trim } from "./trim.ts";
import { Skies } from "./sky.ts";
import { Sound } from "./sound.ts";

/** What the game hears back from the scene. */
export interface Hooks {
	/** The raft is this many points along. Said as it goes. */
	at(points: number): void;
	/** It has crossed into another land. */
	entered(land: LandName): void;
	/** It has got where the answer takes it. */
	arrived(): void;
	/** The Bruh has landed on the raft it was sent to, and the picture is about to change to the voyage's own. */
	leaving?(): void;
	/** Whether it can be seen: false once the browser has taken the graphics chip away and kept it, true when it's back. */
	seen?(on: boolean): void;
}
/** The scene. The game tells it what happened, and it never holds the game up. */
export interface Voyage {
	readonly sound: Sound;
	/** Sets out one way, with the raft this many points along and nothing on it. `course` is what a perfect voyage comes
	 * to that day. */
	lay(way: Way, points: number, course: number): void;
	/** Puts a hat on the Bruh, or takes it off. The jetty is drawn again if a holiday has come or gone. */
	wear(hat: Hat | null): void;
	/** Goes to the jetty in Pandan Bay, with a raft for each way and how far along its voyage is. */
	dock(rafts: Record<Way, Berth>): void;
	/** Fills the sails of one moored raft, or of neither. */
	blow(way: Way | null): void;
	/** Presses a moored raft under. */
	dip(way: Way): void;
	/** Sends the Bruh from the jetty onto a raft. When it lands, that raft is laid as in `lay` and its question is asked. */
	board(way: Way, points: number, course: number, turn: number): void;
	/** Ends the jump now, if there is one. */
	land(): void;
	/** Puts the picture as it is now onto another canvas, the same size and in the same place. */
	copy(onto: HTMLCanvasElement): void;
	/** A question begins, and the last word goes to pieces. `turn` counts the questions, for the letters' colors. */
	ask(turn: number): void;
	type(text: string): void;
	/** What was typed isn't an answer. */
	refuse(): void;
	/** An answer, and what it's worth. `arrived` follows when the raft gets there. */
	sail(name: string, points: number): void;
	/** Gets the raft there sooner. */
	hurry(): void;
	/** A question ended with no answer. */
	pass(): void;
	/** The voyage is over. */
	cheer(): void;
	/** Loads the raft with a blank letter in each color and draws it once, for a picture that gives no words away. */
	pose(fruits: string[]): void;
	/** `head` is how far down the text at the top reaches. All in CSS pixels. */
	fit(box: { width: number; height: number; head: number; below?: number }): void;
	/** How far down the raft floats, in CSS pixels. */
	waterline(): number;
	destroy(): void;
}

/** Half way round the world in the scene's own pixels, and thirty degrees of it. It's as far however many questions there are. */
const HALF = 6000;
const THIRTY = HALF / 6;
/** Where each land begins. */
const STARTS = BORDERS.map((degrees) => Math.round((degrees * HALF) / 180));
/** Which land is this far along. A border is where points put it, give or take a rounding. */
const legAt = (x: number) => Math.max(0, STARTS.findLastIndex((start) => x >= start - 0.01));
const WOODS = ["lychee", "durian", "dragonfruit", "pandan", "persimmon", "mangosteen"];
const MOST = 44;
const TALL = 34;
/** Seconds one land takes to turn into the next. */
const TURN = 0.9;
/** Milliseconds the scene keeps its full pace after something happens. After that only the sea moves. */
const AWAKE = 3000;
/** Milliseconds the graphics chip can be gone before the game carries on without a picture. */
const AWAY = 1000;

interface Block extends Letter {
	x: number;
	y: number;
	vy: number;
	state: "fall" | "ride";
	i: number;
	born: number;
	hit: number;
	/** Belongs to the question before, and is about to go to pieces. */
	old: boolean;
	/** How fast its sail is filling, and when the wind gets to it. */
	pv: number;
	open: number;
}
interface Spot extends Place {
	x: number;
	heap: Heap;
	/** Which of its columns stand in the water, where foam gathers. */
	foot: Uint8Array;
	/** Drawn the other way round from the rest of its voyage. Pandan Bay is, going west, so it's the bay the jetty is in. */
	turned: boolean;
}
/** Motion written as a script. Each yields until its next beat: a time to wait, or something to come true. */
type Beat = number | (() => boolean);
type Script = Generator<Beat, void, unknown>;
/** How a loose pixel is drawn: in front of the raft or behind it, and lit by the scene or by itself. The last is behind the islands as well. */
const [NEAR, NEAR_LIT, BEHIND, BEHIND_LIT, THIN, BEYOND] = [255, 200, 150, 100, 50, 20];
/** Quick off the mark, long to settle. */
const ease = (t: number) => (t < 0.3 ? (t / 0.3) ** 2 * 0.3 : 0.3 + 0.7 * (1 - (1 - (t - 0.3) / 0.7) ** 2));

const tops = new WeakMap<HTMLCanvasElement, { top: Float32Array; foot: Uint8Array }>();
/** A place, and the highest thing in each of its columns, where whatever falls comes to rest. */
function settle(x: number, place: Place, turned = false): Spot {
	const wide = place.w + SIDE * 2;
	const heap = new Heap(wide);
	let shape = tops.get(place.art);
	if (!shape) {
		const [top, foot] = [new Float32Array(wide).fill(-1), new Uint8Array(wide)];
		const { data } = place.art.getContext("2d")!.getImageData(0, 0, wide, UP + DOWN);
		for (let i = 0; i < wide; i++) for (let y = 0; y < UP + DOWN; y++) if (data[(y * wide + i) * 4 + 3]) { top[i] = Math.max(-1, UP - y + DECK); break; }
		for (let i = 0; i < wide; i++) foot[i] = Number([8, 10, 12].some((y) => data[((UP + y) * wide + i) * 4 + 3]));
		tops.set(place.art, (shape = { top, foot }));
	}
	heap.base.set(turned ? shape.top.toReversed() : shape.top);
	return { x, ...place, heap, foot: turned ? shape.foot.toReversed() : shape.foot, turned };
}

/** A land's places and where they are, evenly spread from one point along the voyage to another. */
function along({ places }: Land, start: number, end: number): [number, Place][] {
	const step = (end - start) / Math.max(1, Math.round((end - start) / 300));
	const all: [number, Place][] = [];
	for (let n = 0; start + n * step < end - 20; n++) {
		const place = places[n % places.length]!();
		all.push([Math.round(start + n * step + (step - place.w) / 2), place]);
	}
	return all;
}
/** Where the first island may begin going west. The hut and its hill come before it. */
const WESTWARD = 300;

export function launch(canvas: HTMLCanvasElement, hooks: Hooks, still = false): Voyage {
	const asked = matchMedia("(prefers-reduced-motion: reduce)");
	/** Nothing moves by itself, and whatever an answer does is over almost at once. */
	let calm = !still && asked.matches;
	const pace = () => (calm ? 0.15 : 1);
	let way: 1 | -1 = 1;
	/** Waiting on the player, taking an answer, or under way. */
	let phase: "rest" | "ask" | "sail" = "rest";
	const away = () => phase === "sail";
	let turn = 0;
	const blocks: Block[] = [];
	const raft = {
		x: 0,
		w: SEAT + 4,
		speed: 0,
		sail: 0,
		puff: 0,
		snap: 0,
		cloth: "rambutan",
		/** How far off the water, when it skips. */
		lift: 0,
		/** How hard the wind blows on the letters, from 0 to 1. */
		wind: 0,
	};
	/** Going west every letter is weight, and the raft sits lower for each. It never goes under. */
	const draft = () => (way < 0 ? Math.min(8, blocks.filter((b) => b.state === "ride").length * 0.8) : 0);
	/** How high a letter stands: a sail going east, a block going west. */
	const height = (b: Block) => (way > 0 ? Math.round(b.tall) : B);
	/** The raft is a chain of floats: the first carries the Bruh and the mast, then one for each letter. A knock on one
	 * travels down the rest. */
	const chain = { n: 1, y: new Float32Array(MOST), v: new Float32Array(MOST) };
	const me = { up: 0, vy: 0, face: "calm" as Face | "look", turn: 0, squash: 0, vs: 0, lean: 0 };
	let spots: Spot[] = [];
	let skies = new Skies(ORDER.east.map((name) => LANDS[name]));
	const ripples = new Ripples();
	const matter = new Matter();
	const pile = new Heap(SEAT + MOST * B);
	let camera = -90;
	/** The view stays where it is until then, while the picture before it comes apart in front. */
	let holds = 0;
	let kick = 0;
	let aim: number | null = null;
	let clock = 0;
	let slow = 0;
	let flash = 0;
	let tag = "";
	let [W, H, px, headroom] = [260, 290, 1.5, 60];
	/** Rows down to the bottom of the frame. The sea is laid out over these, however much more of it is drawn below. */
	let deep = 290;
	/** Rows of the picture: the raft's waterline, the islands' and the horizon. */
	let [S, F, horizon] = [200, 180, 150];
	const sound = new Sound();
	/** How far a point sails. */
	let point = 1;
	const deck = (n: number) => SEAT + n * B;
	/** Letters read left to right whichever way the raft is going. */
	const seat = (i: number, n: number) => SEAT + (way > 0 ? i : n - 1 - i) * B;
	/** How many floats the letters take, with the bare ones between words. */
	const long = () => Math.max(0, ...blocks.map((b) => b.i + 1));
	/** Which land is all around, counted from the first. It changes over once the raft has crossed a border, and never stops
	 * half way, so wherever an answer leaves the raft there's one sky over it and not two. */
	let around = 0;
	const turnTo = (dt: number) => {
		const to = legAt(raft.x);
		around = calm || Math.abs(to - around) < 0.01 ? to : around + Math.sign(to - around) * Math.min(Math.abs(to - around), (dt / TURN) * Math.max(1, Math.abs(to - around)));
	};

	/** The rafts at the jetty, while the day hasn't been set out on. */
	let moored: Record<Way, Moored> | null = null;
	let airing: Way | null = null;
	/** The Bruh is in the air, `t` of the way there. What's typed meanwhile is for when it lands. */
	let jump: { way: Way; t: number; points: number; course: number; turn: number; text: string; down: boolean } | null = null;

	const kept: Partial<Record<Way, Skies>> = {};
	const skiesOf = (to: Way) => (kept[to] ??= new Skies(ORDER[to].map((name) => LANDS[name])));
	/** Draws what the other way is made of, a piece at a time, so setting out on it doesn't stop to. */
	function* prepare(to: Way): Generator<undefined, void> {
		for (const name of ORDER[to]) {
			LANDS[name].far();
			yield;
			for (const place of LANDS[name].places) { settle(0, place()); yield; }
		}
		const other = skiesOf(to);
		yield;
		other.fit(W, horizon);
		other.stand(0);
	}
	let coming: Generator<undefined, void> | null = null;

	function lay(east: boolean, from: number, course: number) {
		point = HALF / course;
		way = east ? 1 : -1;
		phase = "rest";
		clearTimeout(falling);
		[moored, jump] = [null, null];
		const to: Way = east ? "east" : "west";
		const order = ORDER[to].map((name) => LANDS[name]);
		skies = skiesOf(to);
		coming = prepare(east ? "west" : "east");
		for (const spot of spots) spot.regrow();
		life.clear();
		rung.clear();
		whaling = !still && Math.random() < 1 / WHALES;
		dressed = trim();
		// The jetty's bay is one place whichever way the raft leaves it, so what's behind the raft is what was there before.
		const first = home();
		const [here, behind] = east ? [130, WESTWARD] : [WESTWARD, 130];
		spots = [settle(east ? 26 - first.w : over(26 - first.w, first.w, W), first, !east)];
		for (const [x, place] of along(LANDS.pandan, behind, STARTS[1]!)) spots.push(settle(over(x, place.w, W), place, !east));
		for (const [i, land] of order.entries()) for (const [x, place] of along(land, i ? STARTS[i]! : here, STARTS[i + 1] ?? HALF)) spots.push(settle(x, place, !east && !i));
		spots.push(settle(HALF + 60, finish()));
		running.length = 0;
		blocks.length = 0;
		pile.clear();
		matter.n = 0;
		chain.n = 1;
		chain.y.fill(0);
		chain.v.fill(0);
		[aim, tag, slow, flash, hurried, holds] = [null, "", 0, 0, false, 0];
		Object.assign(me, { up: 0, vy: 0, face: "calm" });
		Object.assign(raft, { x: from * point, w: deck(0), speed: 0, sail: 0, puff: 0, snap: 0, lift: 0, wind: 0, cloth: "rambutan" });
		camera = raft.x - Math.min(W * 0.3, 150);
		skies.fit(W, horizon);
		// Things move before they're next drawn, and a splash takes its colors from the sky.
		around = legAt(raft.x);
		skies.stand(around);
		warm();
	}
	function dock(rafts: Record<Way, Berth>) {
		lay(true, 0, HALF);
		moored = { east: { stage: rafts.east, wind: 0.25, y: 0, v: 0 }, west: { stage: rafts.west, wind: 0.25, y: -3, v: 0 } };
		[airing, camera] = [null, rest()];
	}
	/** The Bruh is down. Its raft is the voyage's from here on, in the same place on the screen, and its name is the last word. */
	function aboard() {
		if (!jump || !moored || jump.down) return;
		const { points, course, text, turn: to, way: going } = jump;
		const was = moored[going];
		[jump.t, jump.down] = [1, true];
		hooks.leaving?.();
		lay(going === "east", points, course);
		camera = raft.x - berth("east", W).seat;
		holds = calm ? 0 : clock + 0.65;
		chain.n = 5;
		chain.y.fill(was.y);
		chain.v.fill(was.v);
		raft.w = deck(4);
		for (const [i, letter] of named(going, was, clock).entries()) blocks.push({ ...letter, x: raft.x + seat(i, 4), y: DECK, vy: 0, state: "ride", i, born: -9, hit: -9, old: true, pv: 0, open: Number.POSITIVE_INFINITY });
		if (going === "west") {
			Object.assign(raft, { sail: 1, puff: bellied(was.wind, clock), cloth: "dragonfruit" });
			run(furl(0.35));
		}
		chain.v[0]! -= calm ? 0 : 70;
		me.vs = calm ? 0 : 5;
		splash(raft.x + 12, 1.1);
		sound.play([{ kind: "splash" }]);
		ask(to);
		if (text) type(text);
	}
	function ask(next: number) {
		turn = next;
		[phase, tag, aim, me.face] = ["ask", "", null, "look"];
		for (const b of blocks) b.old = true;
		run(scatter());
		life.ask(clock, whaling);
		whaling = false;
		wake();
	}
	let warming = 0;
	/** Lands the Bruh even if the scene has stopped being drawn. */
	let falling = 0;
	/** Draws the skies still to come, one at a time, while the player is thinking. */
	function warm() {
		clearTimeout(warming);
		if (still) return;
		if (skies.ahead(around)) warming = window.setTimeout(warm, 60);
		else if (coming && phase !== "sail") {
			if (coming.next().done) coming = null;
			warming = window.setTimeout(warm, 30);
		}
	}

	const running: { script: Script; until: Beat }[] = [];
	const run = (script: Script) => running.push({ script, until: 0 });
	const swell = (x: number) => (calm ? 0 : Math.sin(clock * 1.7 + x * 0.045) * 1.3 + Math.sin(clock * 1.1 - x * 0.02) * 0.7);
	/** Pushes the water at a spot along the voyage, on the raft's line, the islands' line or somewhere between. */
	const push = (x: number, much: number, wide = 1, y = S) => ripples.push(X(x), y, much, wide);
	function splash(x: number, big: number, lean = 0) {
		push(x, 0.7 * big, Math.round(1 + big));
		if (calm) return;
		const inks = [skies.now.water[0]!, skies.now.sea[1]!, skies.now.sea[2]!].map(pack);
		for (let i = 0; i < 16 * big; i++) {
			const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.5;
			const v = 40 + Math.random() * 90 * Math.min(1.6, 0.6 + big * 0.5);
			matter.add(Kind.drop, x + (Math.random() - 0.5) * 9 * big, 1, Math.cos(a) * v + lean, -Math.sin(a) * v, inks[i % 3]!, 2, 0, Math.random() > 0.82 ? 2 : 1);
		}
	}
	function sparkle(x: number, up: number, n: number, cloth: string) {
		if (calm) return;
		const inks = [`${cloth}-300`, `${cloth}-200`, "rambutan-50", `${cloth}-400`].map((name) => pack(col(name)));
		for (let i = 0; i < n; i++) {
			const a = (i / n) * Math.PI * 2 + Math.random() * 0.3;
			const v = 50 + Math.random() * 85;
			matter.add(Kind.spark, x, up, Math.cos(a) * v, Math.sin(a) * v + 34, inks[i % 4]!, 0.5 + Math.random() * 0.7, 0, i % 5 ? 1 : 2);
		}
	}
	function hop(high: number) {
		if (calm) return;
		me.vs = -5;
		me.vy = Math.sqrt(2 * 420 * high);
		me.up = 0.1;
	}
	/** A letter turns back into the pixels it was made of. */
	function crumble(b: Block, lean = 0) {
		blocks.splice(blocks.indexOf(b), 1);
		if (calm) return;
		const { data: art, w, h } = look(b);
		const dark = pack(col("longan-950"));
		for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
			const ink = art[y * w + x]!;
			if (!ink || (ink === dark && (x + y) % 3)) continue;
			const out = way > 0 ? x : B - 1 - x;
			matter.add(Kind.grain, b.x + out, b.y + h - y, (Math.random() - 0.5) * 46 + (out - B / 2) * 3 + lean, 20 + Math.random() * 60 + (B - Math.min(B, y)) * 2, ink, 7, 0);
		}
	}

	/** The last word goes to pieces, one letter after another, and leaves the raft clear for the next. */
	function* scatter(): Script {
		for (const b of blocks.filter((x) => x.old)) {
			if (blocks.includes(b)) crumble(b, 22);
			sound.play([{ kind: "knock", step: 9 - (b.i % 9) }]);
			yield 0.022 * pace();
		}
		if (phase === "ask") reach(long());
	}
	/** Lets floats out behind the last letter, or takes them in. New ones come up from under the water. */
	function reach(n: number) {
		for (let i = chain.n; i < n + 1; i++) { [chain.y[i], chain.v[i]] = [calm ? 0 : -11, calm ? 0 : 60]; push(raft.x + SEAT + i * B - 7, 0.35); }
		if (n + 1 < chain.n) push(raft.x + SEAT + n * B, 0.3, 2);
		chain.n = n + 1;
		raft.w = deck(n);
	}
	function type(text: string) {
		if (jump) {
			jump.text = text;
			return;
		}
		const marks = spread(text).filter(({ at }) => at < MOST - 2);
		const n = (marks.at(-1)?.at ?? -1) + 1;
		for (const b of blocks.filter((x) => x.old)) crumble(b, 22);
		const word = [...blocks];
		word.slice(marks.length).forEach((b) => crumble(b));
		marks.forEach(({ mark, at }, i) => {
			const b = word[i];
			if (b) { b.i = at; if (b.mark !== mark) Object.assign(b, { mark, born: clock }); }
			else blocks.push({ x: raft.x + seat(at, n), y: way > 0 ? DECK : 52, vy: 0, mark, wood: WOODS[turn % 6]!, state: way > 0 ? "ride" : "fall", i: at, born: clock, hit: 0, old: false, puff: 0, pv: 0, open: Number.POSITIVE_INFINITY, tall: TALL, dyed: false });
			// A new sail goes up on its float. A new weight is still on its way down.
			if (!b && way > 0) sound.play([{ kind: "knock", step: at }]);
		});
		reach(n);
		const end = raft.x + raft.w;
		aim = end > raft.x + W * 0.7 - 20 ? end - W + 20 : null;
	}
	/** The raft goes as far as an answer is worth. The letters do the work: sails going east, weight going west. */
	function* sail(points: number): Script {
		const word = blocks.filter((b) => !b.old);
		const rating = rate(points);
		const grade = gradeOf(points);
		const fair = points / 100;
		raft.cloth = "rambutan";
		aim = null;
		yield () => word.every((b) => b.state === "ride");
		const n = long();
		for (const b of word) b.x = raft.x + seat(b.i, n);
		yield 0.12 * pace();
		me.face = "strain";
		me.vs = 4;
		sound.play([{ kind: "creak" }]);
		const start = raft.x;
		const go = points * point;
		if (way > 0) {
			// The wind gets to one sail after another. Each fills with a snap and gives the raft a shove.
			raft.wind = 0.35 + fair * 0.65;
			const gap = Math.min(0.085, 0.8 / word.length) * pace();
			const shove = Math.min(26, go * 0.12);
			const t0 = clock;
			for (const [i, b] of word.entries()) b.open = t0 + i * gap;
			let done = 0;
			while (done < word.length || clock < t0 + word.length * gap) {
				for (; done < word.length && clock >= word[done]!.open; done++) {
					word[done]!.pv = 26;
					chain.v[word[done]!.i + 1]! -= 26;
					chain.v[0]! -= 9;
					kick -= calm ? 0 : 1.1;
					me.vs += 0.8;
					sound.play([{ kind: "knock", step: done + 4 }]);
					if (!calm && done % 2 === 0) matter.add(Kind.float, raft.x - 2, 0, -14, Math.random() * 6, pack(skies.now.water[0]!), 0.8);
				}
				move(raft.x + (start + (shove * done) / word.length - raft.x) * Math.min(1, step * 16), word);
				yield 0;
			}
		} else {
			// One pull on the sail, and the weight decides the rest.
			const up = clock;
			while (raft.sail < 1) {
				raft.sail = clamp((clock - up) / (0.16 * pace())) ** 0.7;
				yield 0;
			}
			raft.snap = 1;
			kick = calm ? 0 : -7;
			chain.v[0]! -= 34;
			splash(raft.x + 2, 0.8, -40);
			yield 0.1 * pace();
		}
		me.face = "look";
		const [from, rest, t0] = [raft.x, start + go - raft.x, clock];
		// A light raft skips like a stone, each skip shorter and lower than the one before. A heavy one plows.
		const skips = way < 0 && !calm && grade > 0 ? Math.round(1 + fair * 6) : 0;
		const share = Array.from({ length: skips }, (_, i) => 0.8 ** i);
		const whole = share.reduce((a, b) => a + b, 0);
		let hit = 0;
		const time = (0.5 + 2 * fair ** 0.8) * (calm ? 0.3 : 1);
		let leg = legAt(from);
		let rung = Math.floor(from / THIRTY);
		for (let t = 0; t < 1; ) {
			t = clamp((clock - t0) / time);
			const eased = ease(t);
			const x = from + rest * eased;
			move(x, word);
			tag = `+${Math.round(clamp((x - start) / Math.max(1, go)) * points)}`;
			if (skips) {
				let [n, before] = [0, 0];
				while (n < skips - 1 && eased * whole > before + share[n]!) before += share[n++]!;
				const u = clamp((eased * whole - before) / share[n]!);
				raft.lift = t < 1 ? 4 * u * (1 - u) * (10 + 26 * fair) * share[n]! : 0;
				if (n > hit) {
					hit = n;
					splash(raft.x + raft.w * 0.5, 1.5, raft.speed * 0.25);
					push(raft.x + raft.w * 0.5, 1, 4);
					for (let i = 0; i < chain.n; i++) chain.v[i]! -= 46 * share[n]!;
					me.vs = 4;
					sound.play([{ kind: "splash" }, { kind: "knock", step: 14 - n * 2 }]);
				}
			} else if (way < 0 && !calm) for (let i = 0; i < 2; i++) matter.add(Kind.drop, raft.x + raft.w, 2, 20 + raft.speed * 0.5 + Math.random() * 60, 30 + Math.random() * 70, pack(skies.now.water[i]!), 1.2);
			hooks.at(x / point);
			if (legAt(x) !== leg) {
				leg = legAt(x);
				hooks.entered(ORDER[way > 0 ? "east" : "west"][leg] as LandName);
				sound.play([{ kind: "knock", step: 6 + leg * 2 }]);
			}
			const mark = Math.floor(x / THIRTY);
			if (mark > rung) {
				rung = mark;
				sparkle(mark * THIRTY, 32, 18, "durian");
				splash(mark * THIRTY, 0.7);
				sound.play([{ kind: "pop" }]);
			}
			yield 0;
		}
		[raft.speed, raft.lift, raft.wind] = [0, 0, 0.12];
		raft.cloth = rating.fruit;
		if (way > 0) run(dye(word, rating.fruit));
		me.face = grade > 0 ? "joy" : "calm";
		sound.play([{ kind: "land", well: grade }]);
		// How much of a fuss to make. It starts at a sailboat.
		const well = Math.max(0, grade - 1);
		kick = calm ? 0 : 3 + well * 2;
		splash(raft.x + raft.w, 0.6 + well * 0.35, 30);
		chain.v[chain.n - 1]! -= 40;
		if (well) {
			// The world holds its breath for a moment, then it all goes off.
			slow = calm ? 0 : 0.05 + well * 0.025;
			flash = calm ? 0 : well === 3 ? 0.6 : 0;
			sparkle(raft.x + SEAT + 10, 60, 24 + well * 26, rating.fruit);
			hop(8 + well * 7);
		}
		if (well === 3) run(shower());
		phase = "rest";
		hooks.arrived();
		warm();
		awake = performance.now() + AWAKE;
		yield* furl(1.1);
	}
	/** Takes the big sail in after a while, unless the next answer is already hoisting it again. */
	function* furl(after: number): Script {
		const from = clock;
		yield after;
		while (raft.sail > 0 && !away()) {
			raft.sail = 1 - clamp((clock - from - after) / 0.3);
			yield 0;
		}
	}
	/** Moves the raft and the letters on it. */
	function move(x: number, word: Block[]) {
		raft.speed = (x - raft.x) / Math.max(0.008, step);
		for (const b of word) b.x += x - raft.x;
		raft.x = x;
	}
	/** The rating's color runs down the row of sails. */
	function* dye(word: Block[], cloth: string): Script {
		for (const b of word) { Object.assign(b, { wood: cloth, dyed: true }); b.pv += 9; yield 0.028 * pace(); }
	}
	/** Gold comes down on a perfect word, and stays where it lands. */
	function* shower(): Script {
		const inks = ["durian-300", "durian-200", "durian-400", "durian-100"].map((name) => pack(col(name)));
		for (let i = 0; i < 34; i++) {
			for (let n = 0; n < Math.min(70, raft.w / 3.4); n++) matter.add(Kind.grain, raft.x - 6 + Math.random() * (Math.min(raft.w, W) + 12), 120 + Math.random() * 50, (Math.random() - 0.5) * 30, -20 - Math.random() * 30, inks[n % 4]!, 6);
			if (i % 9 === 0) sparkle(raft.x + Math.random() * raft.w, 70 + Math.random() * 40, 34, i % 2 ? "dragonfruit" : "durian");
			yield 0.035;
		}
	}
	function* fireworks(): Script {
		for (let i = 0; i < 3; i++) {
			sparkle(raft.x + 20 + i * 24, 70 + (i % 2) * 20, 40, WOODS[i]!);
			hop(12);
			yield 0.32;
		}
	}

	let screen = new Screen(canvas);
	let lost = false;
	let [back, G] = sheet(1, 1);
	let [land, K] = sheet(1, 1);
	let [front, L] = sheet(1, 1);
	let loose = new Uint32Array(1);
	let bytes = new Uint8Array(4);
	/** `below` is how much more sea to draw under the frame, for when the picture is moved up in it. */
	function fit({ width, height, head, below = 0 }: { width: number; height: number; head: number; below?: number }) {
		if (width < 1 || height < 1) return;
		const ratio = still ? 1 : devicePixelRatio || 1;
		px = pixel(width, height, ratio);
		const [w, tall] = [Math.ceil(width / px), Math.ceil(height / px)];
		const h = tall + Math.ceil(below / px);
		headroom = head / px;
		const s = floats(height, head, px);
		if (w === W && h === H && s === S && canvas.width === W) return;
		const same = w === W;
		[W, H, S, deep] = [w, h, s, tall];
		F = S - 24;
		horizon = S - 50;
		canvas.width = W;
		canvas.height = H;
		canvas.style.width = `${W * px}px`;
		canvas.style.height = `${H * px}px`;
		[back, G] = sheet(W, H);
		[land, K] = sheet(W, H);
		[front, L] = sheet(W, H);
		loose = new Uint32Array(W * H);
		bytes = new Uint8Array(loose.buffer);
		ripples.fit(W, horizon, tall);
		skies.fit(W, horizon);
		if (phase !== "sail" && !same) camera = rest();
		warm();
		// A canvas is blank once its size changes, until it's next drawn on.
		if (!lost && canvas.isConnected) draw();
		wake();
	}
	/** From along the voyage to across the screen. Going west, everything is laid out the other way round. */
	const X = (x: number, w = 0) => Math.round(way > 0 ? x - at : W - (x - at) - w);
	let at = 0;
	/** Where the view begins, counted east whichever way the raft is going. What's far off, in the sky or adrift goes by this, so it's the same on leaving the jetty either way. */
	const slide = () => (way > 0 ? at : over(at, W, W));
	/** Draws with left and right swapped when going west, so things face the way they're going. */
	function facing(k: Ctx, draw: () => void) {
		k.save();
		if (way < 0) k.setTransform(-1, 0, 0, 1, W, 0);
		draw();
		k.restore();
	}

	function put(x: number, y: number, ink: number, how: number, big = 1) {
		for (let j = 0; j < big; j++) for (let i = 0; i < big; i++) {
			const [a, b] = [x + i, y - j];
			if (a >= 0 && a < W && b >= 0 && b < H) loose[b * W + a] = ((ink & 0xffffff) | (how << 24)) >>> 0;
		}
	}


	/** Which float a letter stands on. */
	const seg = (b: Block) => clamp(Math.round((b.x - raft.x - SEAT) / B) + 1, 0, MOST - 1);
	const bob = (b: Block) => (b.state === "ride" ? ride(seg(b)) : 0);
	const ride = (i: number) => Math.round(chain.y[clamp(i, 0, chain.n - 1)]! + raft.lift);
	/** A letter as it looks now, and its pixels. */
	const look = (b: Block): Art => (way > 0 ? sailed(b) : tiled(b));

	/** Lightning: when the last of it struck, when the next will, and where. Seldom, and far enough apart to be easy on the eyes. */
	const bolt = { at: -9, next: 3, x: 0, seed: 0 };
	let hat: Hat | null = null;
	/** What a holiday had put on things when the scene was last laid out. */
	let dressed: Trim | null = null;
	/** When each buoy was last knocked. */
	const rung = new Map<number, number>();
	/** Whether this voyage is one of the few with a whale in it. */
	let whaling = false;
	const life = new Life({
		push: (x, y, much, wide = 1) => ripples.push(x, y, much, wide),
		play: (noises) => sound.play(noises),
		put: (x, y, ink, beyond) => put(x, y, ink, beyond ? BEYOND : NEAR),
		light: (x, y, r, power, ink) => lights.push({ x, y, r, power, ink }),
		burst: (x, y, cloth) => sparkle(way > 0 ? x + at : W - x + at, S - y, 16, cloth),
	});
	const view = (): View => ({ w: W, deep, line: S, shore: F, horizon, head: headroom, at, slide: slide(), way, clock, calm, raft: moored ? null : [X(raft.x, raft.w), X(raft.x, raft.w) + raft.w], water: [skies.now.water[0]!, skies.now.sea[1]!, skies.now.water[1]!].map(pack) });

	/** How far over a buoy that has been knocked leans. */
	const rocking = (n: number) => { const t = clock - (rung.get(n) ?? -9); return t < 3 && !calm ? Math.sin(t * 13) * 5 * Math.exp(-t * 1.5) : 0; };
	const topped = (x: number, feet: number, squash: number) => { if (hat) wear(L, hat, x, Math.round(feet - R * 2 * (1 - squash)), calm ? 0 : Math.sin(clock * 2.2) * 0.8 + clamp(raft.speed / 160, 0, 3)); };
	let lights: Light[] = [];
	function draw() {
		at = Math.round(camera + kick);
		const time = calm ? 0 : clock;
		skies.stand(around);
		sound.around(ORDER[way > 0 ? "east" : "west"], around);
		const { now: sky } = skies;
		const here = skies.lands[Math.round(around)]!;
		skies.draw(G, time, at, slide(), way, headroom, STARTS, around);
		if (time - bolt.at < 0.22 && time > bolt.at) for (let y = 0, x = bolt.x * W; y < horizon - 6; y++) {
			x += (hash(y >> 2, bolt.seed) - 0.5) * 3.4;
			dot(G, x - 1, y, col("blueberry-300"), 3, 1);
			dot(G, x, y, col("rambutan-50"), y < horizon * 0.6 ? 2 : 1, 1);
			// A branch or two goes its own way.
			if (y % 34 === 20) for (let i = 0, a = x; i < 22; i++) { a += (hash(y, bolt.seed) > 0.5 ? 1 : -1) * (0.5 + hash(i >> 2, y) * 0.9); dot(G, a, y + i, col("blueberry-200")); }
		}
		trim()?.sky?.(G, { w: W, head: headroom, horizon, clock, still: calm, fruit: here.fruit, dark: sky.dark });
		lights = [];
		loose.fill(0);
		const seen = view();
		/* the islands */
		K.clearRect(0, 0, W, H);
		const near = spots.filter((s) => s.x - at < W + SIDE && s.x + s.w - at > -SIDE);
		const glowing = (flip: boolean, spare = false): Stage["light"] => (x, y, r, power, ink) => lights.push({ x: flip && way < 0 ? W - x : x, y, r, power: power * mix(0.3, 1, clamp(sky.dark * 1.4)), ink, spare });
		facing(K, () => {
			for (const s of near) {
				const sx = Math.round(s.x - at);
				/** From where it is on the place's own sheet to where it is once turned. */
				const lands = (x: number) => (s.turned ? 2 * sx + s.w - x : x);
				const glow = glowing(true);
				K.save();
				if (s.turned) K.transform(-1, 0, 0, 1, 2 * sx + s.w, 0);
				K.drawImage(s.art, 0, 0, s.w + SIDE * 2, UP + DOWN, sx - SIDE, F - DECK - UP, s.w + SIDE * 2, UP + DOWN);
				const stage: Stage = { k: K, x: sx, y: F - DECK, clock: time, light: (x, y, ...how) => glow(lands(x), y, ...how), spray: (from, y, kind, often) => {
					if (calm || Math.random() > often * step) return;
					const x = lands(from);
					const [a, up] = [x + at + (Math.random() - 0.5) * 8, F - y];
					if (kind === "smoke") matter.add(Kind.smoke, a, up, 3, 17 + Math.random() * 6, pack(col(sky.dark > 0.6 ? "longan-500" : "rambutan-100")), 4.4, 1, 3);
					else if (kind === "mist") { matter.add(Kind.drop, a, up, (Math.random() - 0.5) * 60, 30 + Math.random() * 42, pack(col("rambutan-50")), 1, 1); if (Math.random() > 0.8) ripples.push(way > 0 ? x : W - x, F + 3, 0.12, 2); }
					else if (kind === "dust") matter.add(Kind.drop, a, up, (Math.random() - 0.5) * 26, 0, pack(col(Math.random() > 0.5 ? "rambutan-300" : "rambutan-500")), 1.2, 1);
					else if (kind === "spore") matter.add(Kind.mote, a, up, (Math.random() - 0.5) * 20, 14 + Math.random() * 18, pack(col(Math.random() > 0.5 ? "pandan-200" : "blueberry-200")), 2.4, 1);
					else if (kind === "glint") matter.add(Kind.spark, a, up, (Math.random() - 0.5) * 60, 40 + Math.random() * 50, pack(col(Math.random() > 0.5 ? "rambutan-50" : "blueberry-200")), 0.9, 1);
					else matter.add(Kind.spark, a, up, (Math.random() - 0.5) * 50, 50 + Math.random() * 65, pack(col(Math.random() > 0.5 ? "durian-300" : "persimmon-400")), 1.4, 1);
				} };
				s.live?.(stage);
				life.place(stage, s, clock);
				const shine = glowing(true, true);
				for (const b of s.bulbs()) {
					const [bx, by] = [sx - SIDE + b.x, F - DECK - UP + b.y];
					// The pixel it's on, which isn't quite where `lands` puts an edge.
					const on = s.turned ? 2 * sx + s.w - 1 - bx : bx;
					const x = way < 0 ? W - 1 - on : on;
					if (x < -20 || x > W + 20) continue;
					// They take turns to dim, a third of them at a time.
					const dim = !calm && !b.bare && (b.n + Math.floor(time * 1.4)) % 3 === 0;
					if (sky.dark > 0.2 && (b.bare || b.n % 4 === 0)) shine(lands(bx), by, b.bare ? 26 : 17, dim ? 0.3 : 0.5, col(`${b.ink}-400`));
					if (b.bare) continue;
					dot(K, bx - 1, by, col(`${b.ink}-${dim ? 500 : 400}`), 3, 3);
					put(x, by - 1, pack(col("pandan-950")), BEHIND);
					for (let j = 0; j < 4; j++) for (let i = -1; i < 2; i++) if (j < 3 || !i) put(x + i, by + j, pack(col(`${b.ink}-${dim ? (i + j < 1 ? 500 : 700) : i + j < 0 ? 100 : i + j < 2 ? 300 : 500}`)), BEHIND_LIT);
				}
				K.restore();
			}
		});
		for (let n = 1; n <= 6; n++) if (Math.abs(n * THIRTY - at - W / 2) < W / 2 + 30) {
			const [x, y, sign] = [X(n * THIRTY), F + 6 + Math.round(swell(n * THIRTY)), `${n * 30}°`];
			buoy(K, x, y, sign, clock, rocking(n));
			// Its sign stands in front of any lights on the land behind it.
			const half = Math.ceil((sign.length * 7 + 5) / 2) + 6;
			for (let j = y - 38; j < y; j++) for (let i = Math.max(0, x - half); i < Math.min(W, x + half); i++) if (j >= 0) loose[j * W + i] = 0;
		}
		life.behind(K, seen, here.birds ?? false);
		/* the raft, the word and the Bruh */
		L.clearRect(0, 0, W, H);
		const foot = S - DECK - ride(0);
		const rx = Math.round(raft.x - at);
		if (moored) {
			jetty(L, W, S, S - F - 5);
			for (const to of ["west", "east"] as const) moor(L, to, W, S, moored[to], clock, calm);
			// It turns to the raft it's going to, and ends up just where it sits on it.
			const [west, middle] = [jump?.way === "west", Math.floor(W / 2)];
			const { x, up, squash } = leap(jump?.t ?? 0, west ? W - 1 - middle : middle, berth("east", W).seat + 12);
			L.save();
			if (west) L.setTransform(-1, 0, 0, 1, W, 0);
			const blink = hash(Math.floor(clock * 6)) > 0.955;
			bruh(L, col, Math.round(x), Math.round(S - DECK - up - me.up - (jump ? moored[jump.way].y * jump.t : 0)), { face: jump && jump.t > 0.3 ? "joy" : blink ? "shut" : "calm", squash: jump ? squash : me.squash + (me.up ? 0 : Math.sin(clock * 2.6) * 0.022), turn: 0 });
			topped(Math.round(x), Math.round(S - DECK - up - me.up - (jump ? moored[jump.way].y * jump.t : 0)), jump ? squash : me.squash);
			L.restore();
		} else for (let i = chain.n - 1; i > 0; i--) L.drawImage(float(B), X(raft.x + SEAT + (i - 1) * B, B), S - DECK - ride(i));
		if (!moored) facing(L, () => {
			L.drawImage(float(SEAT), rx, foot);
			if (way > 0) flag(L, rx + SEAT - 5, foot, raft, clock, calm);
			else mainsail(L, rx + SEAT - 6, foot, raft, clock, calm);
			if (sky.dark > 0.3) lampPost(L, rx + 1, foot);
			const face: Face = me.face === "look" ? "calm" : me.face;
			bruh(L, col, rx + 12 - Math.round(me.lean), Math.round(foot - me.up), { face: hash(Math.floor(clock * 6)) > 0.955 && face === "calm" ? "shut" : face, squash: me.squash + (me.up ? 0 : Math.sin(clock * 2.6) * 0.022), turn: me.turn });
			topped(rx + 12 - Math.round(me.lean), Math.round(foot - me.up), me.squash);
		});
		if (sky.dark > 0.3) lights.push({ x: X(raft.x + 1), y: foot - 19, r: 40, power: sky.dark * 0.26 + Math.sin(clock * 9) * 0.02, ink: col("durian-400") });
		// What's under the waterline is under water, so a heavy raft shows less of itself.
		L.clearRect(0, S + 4, W, 24);
		if (way > 0) for (const b of blocks) L.drawImage(mast(Math.round(b.tall)), X(b.x, B), S - Math.round(b.y) - Math.round(b.tall) - bob(b));
		for (const b of blocks) {
			const formed = calm || clock - b.born >= 0.17;
			const tile = way > 0 ? sailed(b, formed) : tiled(b);
			const { art, w, h } = tile;
			const [bx, by] = [X(b.x, B), S - Math.round(b.y) - h - bob(b)];
			const age = calm ? 1 : (clock - b.born) / 0.17;
			if (age >= 1) {
				// A tile that has just landed is squashed flat for a moment.
				const flat_ = calm ? 0 : Math.round(clamp(1 - (clock - b.hit) / 0.09) * 4);
				L.drawImage(art, bx, by + flat_, w, h - flat_);
				continue;
			}
			// Pixels fly in and make the tile.
			const far = (1 - clamp(age)) ** 1.6;
			const { data } = tile;
			for (let i = 0; i < data.length; i++) if (data[i]) {
				const [ox, oy] = [i % w, Math.floor(i / w)];
				const spin = hash(i, b.i) * 6.28;
				put(Math.round(bx + ox + Math.cos(spin) * far * 24), Math.round(by + oy + Math.sin(spin) * far * 18 + far * 14), data[i]!, NEAR);
			}
		}
		/* what drifts past in front */
		for (let n = 0, gap = 210; n < 7; n++) {
			const run = Math.floor((slide() * 1.25) / gap) + n - 1;
			const sx = Math.round(run * gap - slide() * 1.25 + hash(run, 3) * 120 + (calm ? 0 : Math.sin(clock * 0.4 + run) * 4));
			if (sx < -30 || sx > W + 30) continue;
			const y = S + 20 + Math.round(hash(run, 5) * 18);
			const rides = y + Math.round(clamp(ripples.at(sx, y) * -4, -3, 3) + swell(sx));
			// Every other thing is some of the land's own fruit.
			if (y < H - 10 && run % 2) bobbing(L, here.fruit, sx, rides, Math.abs(run), clock);
			else if (y < H - 10 && run % 4 === 0 && trim()?.afloat) trim()?.afloat?.(L, sx, rides, run / 4, time);
			else if (y < H - 10) adrift(L, here.afloat, sx, rides, run, clock, glowing(false));
		}
		life.front(L, seen, sky.dark);
		/* loose pixels: what has settled, then what's in the air */
		for (const s of near) for (let i = 0; i < s.heap.n; i++) for (let k = 0; k < s.heap.tall[i]!; k++) put(X(s.x - SIDE + i, 1), F - s.heap.base[i]! - k - 1, s.heap.ink(i, k), BEHIND);
		// What has settled moves with whatever it settled on.
		const under = new Map(blocks.map((b) => [seg(b), bob(b)]));
		for (let i = 0; i < pile.n; i++) if (pile.tall[i]) {
			const on = i < SEAT ? 0 : Math.floor((i - SEAT) / B) + 1;
			const lift = pile.base[i]! + (under.get(on) ?? ride(on));
			// It also lies over the top edge of what it's on, or pale snow would be lost against a pale sky.
			const deep = pile.tall[i]!;
			for (let k = -Math.min(2, deep); k < deep; k++) put(X(raft.x + i, 1), Math.round(S - lift - k - 1), pile.ink(i, Math.max(0, k)), NEAR);
		}
		for (let i = 0; i < matter.n; i++) {
			const [kind, plane, age, life] = [matter.kind[i]!, matter.plane[i]!, matter.age[i]!, matter.life[i]!];
			const [x, y] = [X(matter.x[i]!, 1), Math.round((plane ? F : S) - matter.y[i]!)];
			if (kind === Kind.smoke) {
				const t = age / life;
				const r = matter.big[i]! + t * 6;
				for (let dy = -Math.ceil(r); dy <= r; dy++) for (let dx = -Math.ceil(r); dx <= r; dx++) if (dx * dx + dy * dy <= r * r && ((x + dx) * 5 + (y + dy) * 3) % 16 / 16 > t * 1.15 - 0.15) put(x + dx, y + dy, matter.ink[i]!, THIN);
				continue;
			}
			if (kind === Kind.float && life - age < 0.5 && hash(i, Math.floor(clock * 12)) > 0.5) continue;
			if (kind === Kind.mote && Math.sin(clock * 3 + i) < -0.3) continue;
			const own = kind === Kind.spark || kind === Kind.mote;
			put(x, y, matter.ink[i]!, plane ? (own ? BEHIND_LIT : BEHIND) : own ? NEAR_LIT : NEAR, matter.big[i]!);
		}
		/* foam where the water meets things */
		const foam = pack(sky.water[0]!);
		const lap = Math.floor(time * 3);
		const wash = (x: number, w: number, y: number, how: number) => { for (let i = -3; i < w + 3; i++) if (hash((x + i) >> 2, lap) > 0.34) put(x + i, y + (hash((x + i) >> 2, lap >> 1) > 0.5 ? 1 : 0), foam, how); };
		for (const s of near) for (let i = 0; i < s.foot.length; i++) {
			if (!s.foot[i]) continue;
			const from = i;
			while (s.foot[i + 1]) i++;
			wash(X(s.x - SIDE + from, i - from + 1), i - from + 1, F + 3, BEHIND);
		}
		if (moored) for (const { from, to } of [berth("west", W), berth("east", W)]) wash(from, to - from, S + 3, NEAR);
		else if (raft.lift < 2) wash(X(raft.x, raft.w), raft.w, S + 3, NEAR);
		for (const air of here.air) if (air.kind === "rain") for (let i = 0; i < (air.rate * W) / 100; i++) {
			const [fast, near_] = [air.fall * (0.8 + hash(i, 1) * 0.5), i % 3 === 0];
			const tall = near_ ? deep : F + 14;
			const run = time * (fast / tall) + hash(i, 7);
			const y = (run % 1) * (tall + 20) - 10;
			const x = (((hash(i, Math.floor(run)) * W + (y * air.wind) / air.fall - at * (near_ ? 1 : 0.6)) % W) + W) % W;
			const ink = pack(col(air.inks[i % air.inks.length]!));
			for (let k = 0; k < (near_ ? 9 : 6); k++) put(Math.round((way > 0 ? x : W - x) - (k * way * air.wind) / air.fall), Math.round(y) - k, ink, near_ ? THIN : BEHIND);
		}
		/* wind, when there's raft.speed */
		if (raft.speed > 150 && !calm) for (let i = 0; i < 12; i++) {
			const run = (clock * (1.4 + hash(i) * 0.8) + hash(i, 5)) % 1;
			const long = Math.round(14 + hash(i, 2) * 34);
			const x = Math.round(way > 0 ? W - run * (W + long) : run * (W + long) - long);
			const y = Math.round(headroom + hash(i, Math.floor(clock * 1.4 + hash(i, 5))) * (S - headroom - 8));
			for (let k = 0; k < long; k++) if (k > long * 0.3 || k % 2) put(way > 0 ? x + k : x + long - k, y, foam, BEHIND);
		}
		if (tag && phase === "sail") {
			const wide = (tag.length * 7 - 1) * 2;
			const x = Math.round(clamp(X(raft.x + 12) - wide / 2, 8, W - wide - 10));
			const [tx, ty] = [way > 0 ? Math.max(8, x - 14) : Math.min(W - wide - 10, x + 14), Math.round(S - DECK - me.up - 48)];
			// Loose pixels have no reflection, which is right for a sign that isn't there.
			const { w, data } = signed(tag);
			for (let i = 0; i < data.length; i++) put(tx - 6 + (i % w), ty - 5 + Math.floor(i / w), data[i]!, NEAR_LIT);
		}
		screen.draw(W, H, back, land, front, bytes, ripples, { horizon, deep, foot: F, line: S, time, slide: slide(), sunX: skies.sun, side: way > 0 || around < 0.5 ? -1 : 1, sea: sky.sea, water: sky.water, sun: sky.sun[0]!, ambient: sky.ambient, lights, flash });
	}

	const world: World = {
		wind: 0,
		from: 0,
		to: 0,
		under: (x, plane) => {
			if (!plane && moored) return null;
			if (!plane) { const i = Math.floor(x - raft.x); return i < 0 || i >= pile.n ? null : { heap: pile, i }; }
			for (const s of spots) { const i = Math.floor(x - s.x + SIDE); if (i >= 0 && i < s.heap.n) return { heap: s.heap, i }; }
			return null;
		},
		wave: (x) => Math.round(swell(x) * 0.5),
		ripple: (x, plane, much) => push(x, much, 1, plane ? F + 3 : S + 3),
	};
	/** Where things can come to rest on the raft: the boards, the Bruh's head and the tops of the letters. */
	const seat_ = new Float32Array(pile.n);
	function rebase() {
		for (let i = 0; i < pile.n; i++) {
			let top = i < raft.w ? DECK : -1;
			const dx = Math.abs(i - 12 + me.lean);
			if (dx < R - 1) top = DECK + me.up + R * (1 - me.squash) + Math.sqrt(R * R - dx * dx) * (1 - me.squash);
			seat_[i] = Math.round(top);
		}
		for (const b of blocks) for (let i = 0, from = Math.round(b.x - raft.x); i < B; i++) if (from + i >= 0 && from + i < pile.n) seat_[from + i] = Math.round(b.y) + height(b);
		for (let i = 0; i < pile.n; i++) {
			const [was, is] = [pile.base[i]!, seat_[i]!];
			// Whatever it was resting on has gone, so it falls.
			if (is < was - 3) while (pile.tall[i]) matter.add(Kind.grain, raft.x + i, was + pile.tall[i]!, (Math.random() - 0.5) * 16, 0, pile.take(i), 6);
			pile.base[i] = is;
		}
	}
	let owed = 0;
	let beat = 0;
	function simulate(dt: number) {
		const here = skies.lands[Math.round(around)]!;
		if (here.storm && !calm && clock > bolt.next) {
			Object.assign(bolt, { at: clock, next: clock + 5 + Math.random() * 7, x: 0.12 + Math.random() * 0.76, seed: Math.floor(Math.random() * 999) });
			flash = Math.max(flash, 0.24);
			sound.play([{ kind: "thunder" }]);
		}
		const all = trim()?.air?.[here.fruit] ?? here.air;
		world.wind = all[0]!.wind;
		world.from = camera - 80;
		world.to = camera + W + 80;
		if (!calm) for (const air of all) {
			if (air.kind === "rain") {
				// Where it lands. What's still falling is only drawn.
				if (Math.random() < dt * 24) { const [x, y] = [Math.random() * W, S - 20 + Math.random() * (deep - S + 20)]; ripples.push(x, y, 0.16, 1); }
				continue;
			}
			let n = (air.rate * W * dt) / 100;
			for (n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0); n > 0; n--) {
				const plane = Math.random() > 0.66 ? 1 : 0;
				const ink = pack(col(air.inks[Math.floor(Math.random() * air.inks.length)]!));
				if (air.kind === "mote") matter.add(Kind.mote, camera + Math.random() * W, Math.random() * 60, air.wind, air.rise ?? 0, ink, air.life * (0.6 + Math.random() * 0.6), plane, Math.random() > 0.75 ? 2 : 1);
				// Some comes in on the wind from the side, the rest from above.
				else matter.add(Kind.drift, camera - air.wind * 2 + Math.random() * (W + Math.abs(air.wind) * 2 + raft.speed * 1.5), air.low ? 6 + Math.random() * air.low : 50 + Math.random() * (S - 50), air.wind, -air.fall, ink, air.life, plane, air.big);
			}
		}
		matter.step(dt, clock, world);
		owed = Math.min(owed + dt, 0.05);
		while (owed > 1 / 60) {
			owed -= 1 / 60;
			beat += 1;
			/* the raft's floats */
			const { y, v, n } = chain;
			const sunk = draft();
			for (let i = 0; i < n; i++) {
				const x = raft.x + (i ? SEAT + (i - 0.5) * B : SEAT / 2);
				const sit = swell(x) + clamp(-ripples.at(X(x), S + 2) * 2.2, -2.5, 2.5) - (i ? 0 : raft.sail * raft.puff * 0.8) - sunk;
				const pull = (i ? y[i - 1]! - y[i]! : 0) + (i < n - 1 ? y[i + 1]! - y[i]! : 0);
				v[i] = (v[i]! + ((sit - y[i]!) * 95 + pull * 150) / 60) * 0.93;
			}
			for (let i = 0; i < n; i++) y[i] = clamp(y[i]! + v[i]! / 60, -13, 6);
			if (moored) for (const to of ["west", "east"] as const) {
				const each = moored[to];
				const { from, seat: near } = berth(to, W);
				// Weights sit lower than sails, as they do under way.
				each.v = (each.v + ((swell(from + camera) + clamp(-ripples.at(near + 13, S + 2) * 2.2, -2.5, 2.5) - (to === "west" ? 3 : 0) - each.y) * 95) / 60) * 0.93;
				each.y = clamp(each.y + each.v / 60, -9, 4);
			}
			if (!calm && beat % 40 === 0) push(raft.x + Math.random() * raft.w, 0.1, 2, S + 3);
			if (raft.speed > 30 && raft.lift < 2) {
				// A bow wave ahead, a wake behind, and wind that strips the letters.
				push(raft.x + raft.w, clamp(raft.speed / 420, 0, 0.5), 1, S + 3);
				push(raft.x - 2, -clamp(raft.speed / 700, 0, 0.28), 1, S + 5);
				if (!calm) {
					const foam = pack(skies.now.water[0]!);
					if (Math.random() < raft.speed / 300) matter.add(Kind.drop, raft.x + raft.w, 2, raft.speed * 0.7 + Math.random() * 50, 24 + Math.random() * 46 + raft.speed * 0.05, foam, 1.2);
					if (Math.random() < raft.speed / 260) matter.add(Kind.float, raft.x - Math.random() * 6, 0, raft.speed * 0.2, Math.random() * 9 - 2, foam, 0.7 + Math.random() * 0.8);
					for (let k = 0; k < raft.speed / 45; k++) { const i = Math.floor(Math.random() * Math.min(pile.n, raft.w)); if (pile.tall[i]) matter.add(Kind.drift, raft.x + i, pile.top(i) + 1, raft.speed * 0.3, 12 + Math.random() * 26, pile.take(i), 6 + Math.random() * 3); }
				}
			}
			if (!calm) ripples.step();
			for (let k = 0; k < 2; k++) {
				pile.settle(beat * 2 + k, (i, ink, side) => matter.add(Kind.grain, raft.x + i + side, pile.top(i) + 1, side * 14, 0, ink, 5));
				for (const s of spots) if (s.x < world.to && s.x + s.w > world.from) s.heap.settle(beat * 2 + k, (i, ink, side) => matter.add(Kind.grain, s.x - SIDE + i + side, s.heap.top(i) + 1, side * 10, 0, ink, 4, 1));
			}
		}
		rebase();
		/* the Bruh */
		if (me.up > 0) {
			me.vy -= 420 * dt;
			me.up += me.vy * dt;
			if (me.up <= 0) {
				[me.up, me.vs] = [0, clamp(-me.vy / 26, 0, 6)];
				if (!moored) {
					chain.v[0]! -= clamp(-me.vy / 2.4, 0, 60);
					push(raft.x + 8, 0.5, 2);
				}
			}
		}
		me.vs += (-me.squash * 260 - me.vs * 13) * dt;
		me.squash = clamp(me.squash + me.vs * dt, -0.24, 0.32);
		me.lean += (clamp(raft.speed / 120, 0, 3) - me.lean) * Math.min(1, dt * 7);
		/* the sail fills, overshoots and settles */
		raft.snap *= 1 - Math.min(1, dt * 7);
		raft.puff += (raft.sail * (0.28 + clamp(raft.speed / 340) * 0.75 + raft.snap * 0.5) + Math.sin(clock * 2.2) * 0.05 - raft.puff) * Math.min(1, dt * 10);
		if (moored) for (const to of ["west", "east"] as const) moored[to].wind += (((jump?.way ?? airing) === to ? 1 : 0.25) - moored[to].wind) * Math.min(1, dt * 7);
		/* each letter's sail, once the wind has got to it */
		if (way > 0) for (const b of blocks) {
			const want = clock < b.open ? 0.7 + Math.sin(clock * 2 + b.i * 0.7) * 0.5 : raft.wind * (4.6 + clamp(raft.speed / 300) * 2.2) + Math.sin(clock * 7 + b.i * 0.9) * 0.5 * raft.wind + 0.6;
			b.pv += ((want - b.puff) * 210 - b.pv * 13) * dt;
			b.puff += b.pv * dt;
			// A row of sails stands highest in the middle, like a tall ship.
			if (!b.old) b.tall += (standing(b.i, chain.n - 1) - b.tall) * Math.min(1, dt * 14);
		}
		life.step(dt, view(), here.fruit, phase !== "sail" && !still);
	}

	let last = performance.now();
	let step = 0.016;
	let frame = 0;
	let awake = 0;
	let hurried = false;
	/** Something has happened, so the scene runs at its full pace for a while. */
	function wake() {
		awake = performance.now() + AWAKE;
		if (frame || still) return;
		last = performance.now();
		frame = requestAnimationFrame(tick);
	}
	/** Where the view settles. The raft sits a third of the way in, and a long one is moved along to fit. */
	const rest = () => moored ? raft.x - berth("east", W).seat : raft.x - Math.min(W * 0.3, 150) + clamp(raft.w - W * 0.62, 0, W * 0.22);
	function tick(time: number) {
		frame = 0;
		const busy = phase === "sail" || time < awake || (phase === "ask" && !calm);
		// With reduced motion a scene with nothing going on is a still picture.
		if (calm && !busy) return;
		frame = requestAnimationFrame(tick);
		if (lost || time - last < (busy ? 12 : 30)) return;
		const real = Math.min(0.5, (time - last) / 1000);
		last = time;
		slow -= real;
		advance(Math.min(0.08, real * (phase === "sail" && hurried ? 3 : 1)) * (slow > 0 ? 0.06 : 1), real);
		draw();
	}
	function advance(dt: number, real: number) {
		step = dt;
		clock += dt;
		flash = Math.max(0, flash - real * 3.2);
		me.turn += ((me.face === "look" ? 0.7 : 0) - me.turn) * Math.min(1, dt * 9);
		const n = long();
		for (const r of [...running]) {
			if (typeof r.until === "number" ? clock < r.until : !r.until()) continue;
			const next = r.script.next();
			if (next.done) running.splice(running.indexOf(r), 1);
			else r.until = typeof next.value === "number" ? clock + next.value : next.value;
		}
		for (const b of blocks) {
			if (phase === "ask" && !b.old) b.x += (raft.x + seat(b.i, n) - b.x) * Math.min(1, dt * 22);
			if (b.state === "ride") continue;
			b.vy -= 900 * dt;
			b.y += b.vy * dt;
			if (b.y > DECK) continue;
			Object.assign(b, { y: DECK, state: "ride", hit: clock });
			chain.v[seg(b)]! -= 80;
			chain.v[0]! -= 18;
			me.vs += 1.2;
			push(b.x + B / 2, 0.45, 2);
			if (!calm) for (let i = 0; i < 5; i++) matter.add(Kind.drop, b.x + Math.random() * B, 1, (Math.random() - 0.5) * 60, 30 + Math.random() * 40, pack(skies.now.water[0]!), 1);
			sound.play([{ kind: "knock", step: b.i }]);
		}
		if (jump) {
			jump.t += (dt * 1000) / LEAP;
			if (jump.t >= 1) aboard();
		}
		turnTo(dt);
		simulate(dt);
		// With speed the raft runs ahead a little, and settles back when it stops.
		const target = clock < holds && phase !== "sail" ? camera : (aim ?? rest());
		const was = Math.round(camera + kick);
		kick *= 1 - Math.min(1, dt * 9);
		const least = raft.x - W * 0.42;
		if (phase === "sail" && raft.speed > 0) camera = camera < least ? least : camera + (target - camera) * Math.min(1, dt * 6);
		else camera += (target - camera) * Math.min(1, dt * (calm ? 60 : 5));
		ripples.slide((Math.round(camera + kick) - was) * way);
	}

	// Touch the water and it ripples. Touch the Bruh and it hops. Most of what else there is does something too. Touch anywhere under way and it gets there sooner.
	const touch = (event: PointerEvent) => {
		event.preventDefault();
		sound.start();
		wake();
		if (phase === "sail") hurried = true;
		const box = canvas.getBoundingClientRect();
		const [x, y] = [(event.clientX - box.x) / px, (event.clientY - box.y) / px];
		const along = way > 0 ? x + at : W - x + at;
		if (jump) return;
		if (Math.abs(moored ? x - W / 2 : along - raft.x - 12) < 16 && Math.abs(y - S + 22) < 20) {
			sound.play([{ kind: "hop" }]);
			return hop(13);
		}
		if (phase !== "sail") {
			for (let n = 1; n <= 6; n++) if (Math.abs(X(n * THIRTY) - x) < 15 && y > F - 34 && y < F + 10) {
				rung.set(n, clock);
				ripples.push(X(n * THIRTY), F + 7, 0.9, 3);
				return sound.play([{ kind: "bell", step: n - 1 }]);
			}
			const near = spots.filter((s) => s.x - at < W + SIDE && s.x + s.w - at > -SIDE);
			if (life.touch(x, y, view(), near, skies.cloud(x, y), skies.lands[Math.round(around)]!.birds ?? false)) return;
		}
		if (y < horizon) return;
		ripples.push(x, y, 1.4, 1);
		const inks = [skies.now.water[0]!, skies.now.sea[1]!].map(pack);
		if (!calm) for (let i = 0; i < 12; i++) matter.add(Kind.drop, along, S - y + 1, (Math.random() - 0.5) * 70, 30 + Math.random() * 70, inks[i % 2]!, 0.5);
		sound.play([{ kind: "plip", across: clamp(x / W), near: clamp((y - horizon) / (deep - horizon)) }]);
	};
	// A finger only counts as a press once it's lifted, and a browser won't make a sound before that.
	const lifted = () => sound.start();
	const settled = () => {
		calm = !still && asked.matches;
		wake();
	};
	// A phone may take the graphics chip away while the page is in the background, and gives it back afterwards.
	let missing = 0;
	const miss = () => {
		// It's only given back to a page that's being looked at.
		if (document.hidden) missing = window.setTimeout(miss, AWAY);
		else hooks.seen?.(false);
	};
	const drop = (event: Event) => {
		event.preventDefault();
		lost = true;
		clearTimeout(missing);
		missing = window.setTimeout(miss, AWAY);
	};
	const restore = () => {
		clearTimeout(missing);
		try {
			screen = new Screen(canvas);
		} catch (error) {
			console.error(error);
			hooks.seen?.(false);
			return;
		}
		lost = false;
		hooks.seen?.(true);
		wake();
	};
	canvas.addEventListener("pointerdown", touch);
	canvas.addEventListener("pointerup", lifted);
	canvas.addEventListener("webglcontextlost", drop);
	canvas.addEventListener("webglcontextrestored", restore);
	asked.addEventListener("change", settled);
	lay(true, 0, HALF);

	return {
		sound,
		lay(to, points, course) {
			lay(to === "east", points, course);
			wake();
		},
		copy(onto) {
			[onto.width, onto.height, onto.style.width, onto.style.height] = [W, H, canvas.style.width, canvas.style.height];
			// Straight after it's drawn, while the graphics chip still has it.
			draw();
			onto.getContext("2d")?.drawImage(canvas, 0, 0);
		},
		wear(on) {
			hat = on;
			if (moored && !jump && dressed !== trim()) dock({ east: moored.east.stage, west: moored.west.stage });
			wake();
		},
		dock(rafts) {
			dock(rafts);
			wake();
		},
		blow(to) {
			airing = to;
			if (moored) wake();
		},
		dip(to) {
			if (moored) moored[to].v -= calm ? 0 : 60;
			wake();
		},
		board(to, points, course, next) {
			if (jump) return;
			if (!moored) dock({ east: "new", west: "new" });
			jump = { way: to, t: 0, points, course, turn: next, text: "", down: false };
			[me.up, me.vy] = [0, 0];
			if (calm) return aboard();
			falling = window.setTimeout(aboard, LEAP + 400);
			sound.play([{ kind: "hop" }]);
			wake();
		},
		land: aboard,
		ask,
		type(text) {
			me.face = "look";
			type(text);
			if (!jump) life.hear(text, clock);
			wake();
		},
		refuse() {
			aboard();
			for (const b of blocks.filter((x) => !x.old)) crumble(b);
			reach(0);
			[aim, me.face, kick] = [null, "fear", calm ? 0 : -4];
			sound.play([{ kind: "splash" }]);
			wake();
		},
		sail(name, points) {
			aboard();
			type(name);
			[phase, hurried] = ["sail", false];
			life.leave();
			run(sail(points));
			wake();
		},
		hurry() {
			hurried = true;
		},
		pass() {
			aboard();
			type("");
			[phase, me.face] = ["rest", "calm"];
			warm();
			wake();
		},
		cheer() {
			[phase, tag, me.face] = ["rest", "", "joy"];
			sound.play([{ kind: "end", leg: legAt(raft.x) }]);
			run(fireworks());
			wake();
		},
		pose(fruits) {
			reach(fruits.length);
			for (const [i, wood] of fruits.entries()) blocks.push({ x: raft.x + seat(i, fruits.length), y: DECK, vy: 0, mark: "", wood, state: "ride", i, born: -9, hit: -9, old: false, puff: 0, pv: 0, open: 0, tall: TALL, dyed: true });
			[raft.wind, me.face, me.turn] = [0.8, "joy", 0];
			// Long enough for the sails to fill and the weather to come in.
			for (let i = 0; i < 90; i++) advance(1 / 30, 1 / 30);
			camera = rest();
			draw();
		},
		fit,
		waterline: () => S * px,
		destroy() {
			cancelAnimationFrame(frame);
			clearTimeout(warming);
			clearTimeout(falling);
			clearTimeout(missing);
			frame = -1;
			sound.destroy();
			canvas.removeEventListener("pointerdown", touch);
			canvas.removeEventListener("pointerup", lifted);
			canvas.removeEventListener("webglcontextlost", drop);
			canvas.removeEventListener("webglcontextrestored", restore);
			asked.removeEventListener("change", settled);
		},
	};
}
