// Sketch 7: sketch 6's voyage, with a world made of pixels that behave. The sea is a surface that ripples, letters are
// built from loose pixels and crumble back into them, weather settles on whatever it lands on, and lamps light the scene.
import { letters, size } from "../../src/game/letters.ts";
import type { Question } from "../../src/game/question.ts";
import { read } from "../../src/game/read.ts";
import { Sound } from "../../src/world/sound.ts";
import { bruh, type Face, R } from "./5-bruh.ts";
import { clamp, col, type Ctx, dot, hash, mix, sheet } from "./5-ink.ts";
import { DOWN, SIDE, UP } from "./5-islands.ts";
import { EAST, WEST } from "./6-lands.ts";
import { glyph } from "./6-letters.ts";
import { type Afloat, finish, home, LANDS, type Place, type Stage } from "./7-lands.ts";
import { Heap, Kind, Matter, pack, type World } from "./7-matter.ts";
import { Ripples } from "./7-ripples.ts";
import { type Light, Screen } from "./7-screen.ts";
import { Skies } from "./7-sky.ts";

interface Round { question: Question; sizes: number[]; ranked: string[] }
declare const GAMES: { long: Round[]; short: Round[] };
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SECONDS = 30;

/* ---------------------------------------------------------------- the game */
type Kind = "perfect" | "excellent" | "great" | "ok" | "weak";
const RATINGS: { kind: Kind; name: string; least: number; cloth: string }[] = [
	{ kind: "perfect", name: "Perfect", least: 100, cloth: "durian" },
	{ kind: "excellent", name: "Excellent", least: 80, cloth: "dragonfruit" },
	{ kind: "great", name: "Great", least: 60, cloth: "blueberry" },
	{ kind: "ok", name: "OK", least: 40, cloth: "pandan" },
	{ kind: "weak", name: "Weak", least: 0, cloth: "rambutan" },
];
const rate = (points: number) => RATINGS.find(({ least }) => points >= least)!;
interface Rank { name: string; better: number; of: number; points: number; letters: number }
let way: 1 | -1 = 1;
let rounds: Round[] = GAMES.long;
let index = 0;
let phase: "start" | "ask" | "show" | "told" | "over" = "start";
let said: (Rank | null)[] = [];
let total = 0;
let left = SECONDS;
const now = () => rounds[index]!;
/** Points are the share of our list an answer beats or matches. Only an answer nothing beats gets 100. */
function rankOf(name: string): Rank {
	const { sizes, question } = now();
	const mine = size(name);
	const better = sizes.filter((s) => (question.long ? s > mine : s < mine)).length;
	return { name, better, of: sizes.length, points: better ? clamp(Math.round(100 - (100 * better) / sizes.length), 1, 99) : 100, letters: mine };
}

/* ---------------------------------------------------------------- the world */
/** How far a point sails. */
const POINT = 10;
const STARTS = [0, 60, 150, 240, 330, 420, 510].map((points) => points * POINT);
const DEGREES = 180 / 600;
const B = 14;
const SEAT = 27;
const DECK = 11;
const WOODS = ["lychee", "durian", "dragonfruit", "pandan", "persimmon", "mangosteen"];
interface Block { x: number; y: number; vy: number; mark: string; wood: string; state: "fall" | "ride"; i: number; born: number; hit: number; /** Belongs to the question before, and is about to go to pieces. */ old: boolean; /** Going east a letter is a sail: how full it is, and when the wind gets to it. */ puff: number; pv: number; open: number; tall: number; dyed: boolean }
interface Spot extends Place { x: number; heap: Heap }

const MOST = 36;
const blocks: Block[] = [];
const raft = { x: 0, w: SEAT + 4, sail: 0, puff: 0, snap: 0, cloth: "rambutan", /** How far off the water, when it skips. */ lift: 0, /** How hard the wind blows on the letters, from 0 to 1. */ wind: 0 };
/** Going west every letter is weight, and the raft sits lower for each. It never goes under. */
const draft = () => (way < 0 ? Math.min(8, blocks.filter((b) => b.state === "ride").length * 0.8) : 0);
const TALL = 34;
/** How high a letter stands: a sail going east, a block going west. */
const height = (b: Block) => (way > 0 ? Math.round(b.tall) : B);
/** The raft is a chain of floats: the first carries the Bruh and the mast, then one for each letter. A knock on one
 * travels down the rest. */
const chain = { n: 1, y: new Float32Array(MOST), v: new Float32Array(MOST) };
const me = { up: 0, vy: 0, face: "calm" as Face | "look", turn: 0, squash: 0, vs: 0, lean: 0 };
let spots: Spot[] = [];
let skies = new Skies(EAST.map((name) => LANDS[name]));
const ripples = new Ripples();
const matter = new Matter();
const pile = new Heap(SEAT + MOST * B);
let camera = -90;
let kick = 0;
let aim: number | null = null;
let speed = 0;
let clock = 0;
let slow = 0;
let flash = 0;
let tag = "";
let [W, H, px, headroom, footroom] = [260, 290, 1.5, 60, 80];
let [S, F, horizon] = [200, 180, 150];
const sound = new Sound();
const deck = (n: number) => SEAT + n * B;
/** Letters read left to right whichever way the raft is going. */
const seat = (i: number, n: number) => SEAT + (way > 0 ? i : n - 1 - i) * B;
/** Where the voyage stands, in lands, moving on over the last stretch before each border. */
const stand = (x: number) => {
	const at = STARTS.findLastIndex((start) => x >= start);
	const next = STARTS[at + 1];
	return Math.max(0, at) + (next ? clamp((x - next + 250) / 250) : 0);
};
const landAt = (x: number) => skies.lands[Math.max(0, STARTS.findLastIndex((start) => x >= start))]!;

const tops = new Map<HTMLCanvasElement, Float32Array>();
/** A place, and the highest thing in each of its columns, where whatever falls comes to rest. */
function settle(x: number, place: Place): Spot {
	const wide = place.w + SIDE * 2;
	const heap = new Heap(wide);
	let top = tops.get(place.art);
	if (!top) {
		top = new Float32Array(wide).fill(-1);
		const { data } = place.art.getContext("2d")!.getImageData(0, 0, wide, UP + DOWN);
		for (let i = 0; i < wide; i++) for (let y = 0; y < UP + DOWN; y++) if (data[(y * wide + i) * 4 + 3]) { top[i] = Math.max(-1, UP - y + DECK); break; }
		tops.set(place.art, top);
	}
	heap.base.set(top);
	return { x, ...place, heap };
}
function lay(east: boolean) {
	way = east ? 1 : -1;
	rounds = east ? GAMES.long : GAMES.short;
	const lands = (east ? EAST : WEST).map((name) => LANDS[name]);
	skies = new Skies(lands);
	const first = home();
	spots = [settle(-first.w + 26, first)];
	for (const [i, { places }] of lands.entries()) {
		const [from, to] = [STARTS[i]! + (i ? 0 : 130), STARTS[i + 1] ?? 6000];
		const step = (to - from) / Math.max(1, Math.round((to - from) / 300));
		for (let n = 0; from + n * step < to - 20; n++) {
			const place = places[n % places.length]!();
			spots.push(settle(from + n * step + (step - place.w) / 2, place));
		}
	}
	const last = finish();
	spots.push(settle(6060, last));
	[index, total, said, left] = [0, 0, rounds.map(() => null), SECONDS];
	blocks.length = 0;
	pile.clear();
	matter.n = 0;
	chain.n = 1;
	// A number after # starts that many points along, to look at a land without sailing to it.
	const from_ = clamp(Number(location.hash.slice(1)) || 0, 0, 600) * POINT;
	Object.assign(raft, { x: from_, w: deck(0), sail: 0, puff: 0, lift: 0, wind: 0 });
	camera = from_ - Math.min(W * 0.3, 150);
	skies.fit(W, horizon);
	warm();
}
/** Draws the palettes still to come, one at a time, while the player is thinking. */
let warming = 0;
function warm() {
	clearTimeout(warming);
	if (skies.ahead(stand(raft.x))) warming = window.setTimeout(warm, 60);
}

/* ---- motion written as scripts: each yields until its next beat */
type Script = Generator<number | (() => boolean), void, unknown>;
const running: { script: Script; until: number | (() => boolean) }[] = [];
const run = (script: Script) => running.push({ script, until: 0 });
const pace = calm ? 0.15 : 1;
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

/* ---------------------------------------------------------------- a round */
function ask() {
	phase = "ask";
	left = SECONDS;
	[tag, aim, me.face] = ["", null, "look"];
	for (const b of blocks) b.old = true;
	run(scatter());
	paint();
	$("answer").focus({ preventScroll: true });
}
/** The last word goes to pieces, one letter after another, and leaves the raft clear for the next. */
function* scatter(): Script {
	for (const b of blocks.filter((x) => x.old)) {
		if (blocks.includes(b)) crumble(b, 22);
		sound.play([{ kind: "knock", step: 9 - (b.i % 9) }]);
		yield 0.022 * pace;
	}
	if (phase === "ask") reach(blocks.length);
}
/** Lets floats out behind the last letter, or takes them in. New ones come up from under the water. */
function reach(n: number) {
	for (let i = chain.n; i < n + 1; i++) { [chain.y[i], chain.v[i]] = [calm ? 0 : -11, calm ? 0 : 60]; push(raft.x + SEAT + i * B - 7, 0.35); }
	if (n + 1 < chain.n) push(raft.x + SEAT + n * B, 0.3, 2);
	chain.n = n + 1;
	raft.w = deck(n);
}
function type(text: string) {
	const marks = letters(text).slice(0, 34);
	for (const b of blocks.filter((x) => x.old)) crumble(b, 22);
	const word = [...blocks];
	word.slice(marks.length).forEach((b) => crumble(b));
	marks.forEach((mark, i) => {
		const b = word[i];
		if (b) { if (b.mark !== mark) Object.assign(b, { mark, born: clock }); }
		else blocks.push({ x: raft.x + seat(i, marks.length), y: way > 0 ? DECK : 52, vy: 0, mark, wood: WOODS[index % 6]!, state: way > 0 ? "ride" : "fall", i, born: clock, hit: 0, old: false, puff: 0, pv: 0, open: Number.POSITIVE_INFINITY, tall: TALL, dyed: false });
		// A new sail goes up on its float. A new weight is still on its way down.
		if (!b && way > 0) sound.play([{ kind: "knock", step: i }]);
	});
	reach(marks.length);
	const end = raft.x + raft.w;
	aim = end > raft.x + W * 0.7 - 20 ? end - W + 20 : null;
	paint();
}
function* sail(name: string): Script {
	const word = blocks.filter((b) => !b.old);
	const rank = rankOf(name);
	const rating = rate(rank.points);
	const fair = rank.points / 100;
	raft.cloth = "rambutan";
	aim = null;
	yield () => word.every((b) => b.state === "ride");
	for (const [i, b] of word.entries()) b.x = raft.x + seat(i, word.length);
	yield 0.12 * pace;
	me.face = "strain";
	me.vs = 4;
	sound.play([{ kind: "creak" }]);
	const start = raft.x;
	const go = rank.points * POINT;
	if (way > 0) {
		// The wind gets to one sail after another. Each fills with a snap and gives the raft a shove.
		raft.wind = 0.35 + fair * 0.65;
		const gap = Math.min(0.085, 0.8 / word.length) * pace;
		const shove = Math.min(26, go * 0.12);
		const t0 = clock;
		for (const [i, b] of word.entries()) b.open = t0 + i * gap;
		let done = 0;
		while (done < word.length || clock < t0 + word.length * gap) {
			for (; done < word.length && clock >= word[done]!.open; done++) {
				word[done]!.pv = 26;
				chain.v[done + 1]! -= 26;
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
			raft.sail = clamp((clock - up) / (0.16 * pace)) ** 0.7;
			yield 0;
		}
		raft.snap = 1;
		kick = calm ? 0 : -7;
		chain.v[0]! -= 34;
		splash(raft.x + 2, 0.8, -40);
		yield 0.1 * pace;
	}
	me.face = "look";
	const [from, rest, t0] = [raft.x, start + go - raft.x, clock];
	// A light raft skips like a stone, each skip shorter and lower than the one before. A heavy one plows.
	const skips = way < 0 && !calm && rank.points >= 40 ? Math.round(1 + fair * 6) : 0;
	const share = Array.from({ length: skips }, (_, i) => 0.8 ** i);
	const whole = share.reduce((a, b) => a + b, 0);
	let hit = 0;
	const time = (0.5 + 2 * (rank.points / 100) ** 0.8) * (calm ? 0.3 : 1);
	let land = landAt(from);
	let rung = Math.floor(from / (100 * POINT));
	for (let t = 0; t < 1; ) {
		t = clamp((clock - t0) / time);
		const eased = ease(t);
		const x = from + rest * eased;
		move(x, word);
		tag = `+${Math.round(clamp((x - start) / Math.max(1, go)) * rank.points)}`;
		if (skips) {
			let [n, before] = [0, 0];
			while (n < skips - 1 && eased * whole > before + share[n]!) before += share[n++]!;
			const u = clamp((eased * whole - before) / share[n]!);
			raft.lift = t < 1 ? 4 * u * (1 - u) * (10 + 26 * fair) * share[n]! : 0;
			if (n > hit) {
				hit = n;
				splash(raft.x + raft.w * 0.5, 1.5, speed * 0.25);
				push(raft.x + raft.w * 0.5, 1, 4);
				for (let i = 0; i < chain.n; i++) chain.v[i]! -= 46 * share[n]!;
				me.vs = 4;
				sound.play([{ kind: "splash" }, { kind: "knock", step: 14 - n * 2 }]);
			}
		} else if (way < 0 && !calm) for (let i = 0; i < 2; i++) matter.add(Kind.drop, raft.x + raft.w, 2, 20 + speed * 0.5 + Math.random() * 60, 30 + Math.random() * 70, pack(skies.now.water[i]!), 1.2);
		$("where").textContent = where();
		if (landAt(x) !== land) {
			land = landAt(x);
			herald(land.name);
			sound.play([{ kind: "knock", step: 6 + STARTS.findLastIndex((start) => x >= start) * 2 }]);
		}
		const mark = Math.floor(x / (100 * POINT));
		if (mark > rung) {
			rung = mark;
			sparkle(mark * 100 * POINT, 32, 18, "durian");
			splash(mark * 100 * POINT, 0.7);
			sound.play([{ kind: "pop" }]);
		}
		yield 0;
	}
	[speed, raft.lift, raft.wind] = [0, 0, 0.12];
	raft.cloth = rating.cloth;
	if (way > 0) run(dye(word, rating.cloth));
	me.face = rank.points >= 40 ? "joy" : "calm";
	sound.play([{ kind: "pop" }]);
	const well = rank.points >= 100 ? 3 : rank.points >= 80 ? 2 : rank.points >= 60 ? 1 : 0;
	kick = calm ? 0 : 3 + well * 2;
	splash(raft.x + raft.w, 0.6 + well * 0.35, 30);
	chain.v[chain.n - 1]! -= 40;
	if (well) {
		// The world holds its breath for a moment, then it all goes off.
		slow = calm ? 0 : 0.05 + well * 0.025;
		flash = calm ? 0 : well === 3 ? 0.6 : 0;
		sparkle(raft.x + SEAT + 10, 60, 24 + well * 26, rating.cloth);
		hop(8 + well * 7);
	}
	if (well === 3) run(shower());
	tell(rank, "");
	const furl = clock;
	yield 1.1;
	while (raft.sail > 0) {
		raft.sail = 1 - clamp((clock - furl - 1.1) / 0.3);
		yield 0;
	}
}
/** Moves the raft and the letters on it. */
function move(x: number, word: Block[]) {
	speed = (x - raft.x) / Math.max(0.008, step);
	for (const b of word) b.x += x - raft.x;
	raft.x = x;
}
/** The rating's color runs down the row of sails. */
function* dye(word: Block[], cloth: string): Script {
	for (const b of word) { Object.assign(b, { wood: cloth, dyed: true }); b.pv += 9; yield 0.028 * pace; }
}
/** Quick off the mark, long to settle. */
const ease = (t: number) => (t < 0.3 ? (t / 0.3) ** 2 * 0.3 : 0.3 + 0.7 * (1 - (1 - (t - 0.3) / 0.7) ** 2.0)) ;
/** Gold comes down on a perfect word, and stays where it lands. */
function* shower(): Script {
	const inks = ["durian-300", "durian-200", "durian-400", "durian-100"].map((name) => pack(col(name)));
	for (let i = 0; i < 34; i++) {
		for (let n = 0; n < Math.min(70, raft.w / 3.4); n++) matter.add(Kind.grain, raft.x - 6 + Math.random() * (Math.min(raft.w, W) + 12), 120 + Math.random() * 50, (Math.random() - 0.5) * 30, -20 - Math.random() * 30, inks[n % 4]!, 6);
		if (i % 9 === 0) sparkle(raft.x + Math.random() * raft.w, 70 + Math.random() * 40, 34, i % 2 ? "dragonfruit" : "durian");
		yield 0.035;
	}
}
/** An answer that never came. The raft stays where it is. */
function pass(late: boolean) {
	type("");
	me.face = "calm";
	tell(null, late ? "Time's up" : "Skipped");
}
function tell(rank: Rank | null, instead: string) {
	said[index] = rank;
	total += rank?.points ?? 0;
	phase = "told";
	card(rank, instead);
	paint();
	$("go").focus({ preventScroll: true });
	warm();
}
const where = () => {
	const degrees = Math.round((raft.x / POINT) * DEGREES);
	return `${landAt(raft.x).name}, ${degrees}°${degrees ? (way > 0 ? " east" : " west") : ""}`;
};
let heralding = 0;
function herald(name: string) {
	const sign = $("herald");
	sign.textContent = name;
	sign.classList.remove("on");
	void sign.offsetWidth;
	sign.classList.add("on");
	clearTimeout(heralding);
	heralding = window.setTimeout(() => sign.classList.remove("on"), 1500);
}

/* ---------------------------------------------------------------- the card */
const line = (...cells: string[]) => {
	const li = document.createElement("li");
	li.append(...cells.map((cell) => Object.assign(document.createElement("span"), { textContent: cell })));
	return li;
};
function card(rank: Rank | null, instead: string) {
	const { ranked, question } = now();
	const longer = question.long ? "longer" : "shorter";
	const kind = rank ? rate(rank.points) : null;
	$("card").dataset.kind = kind?.kind ?? "none";
	$("rating").textContent = kind?.name ?? instead;
	$("points").textContent = `+${rank?.points ?? 0}`;
	$("stands").textContent = !rank ? "Here are some answers and their letters." : `${rank.letters} letters. ${rank.better === 0 ? `Nothing on our list is ${longer}.` : `${rank.better.toLocaleString("en")} of ${rank.of.toLocaleString("en")} ${rank.better === 1 ? "is" : "are"} ${longer}.`}`;
	// One answer for each rating, taking the player's own where it belongs.
	const all = ranked.map(rankOf).sort((a, b) => b.points - a.points);
	$("rows").replaceChildren(...RATINGS.flatMap(({ kind: k, name, least }, i) => {
		const mine = kind?.kind === k ? rank : null;
		const most = i ? RATINGS[i - 1]!.least : 101;
		const fits = all.filter(({ points }) => points >= least && points < most);
		const row = mine ?? fits[Math.floor(hash(index, i + (question.long ? 0 : 9)) * Math.min(fits.length, 6))];
		if (!row) return [];
		const li = line(name, row.name, String(row.letters));
		li.dataset.kind = k;
		if (mine) li.dataset.mine = "";
		return [li];
	}));
}
function end() {
	phase = "over";
	tag = "";
	const best = said.filter((rank) => rank).sort((a, b) => b!.points - a!.points)[0];
	$("card").dataset.kind = "over";
	$("rating").textContent = `${total} of ${rounds.length * 100}`;
	$("points").textContent = "";
	$("stands").textContent = best ? `You sailed ${Math.round(total * DEGREES)}° ${way > 0 ? "east" : "west"}. Your best word was ${best.name}.` : "You never left the bay.";
	$("rows").replaceChildren(...said.map((rank) => {
		const li = line(rank ? rate(rank.points).name : "None", rank?.name ?? "No answer", rank ? `+${rank.points}` : "+0");
		li.dataset.kind = rank ? rate(rank.points).kind : "none";
		return li;
	}));
	me.face = "joy";
	sound.play([{ kind: "end" }]);
	for (let i = 0; i < 3; i++) setTimeout(() => { sparkle(raft.x + 20 + i * 24, 70 + (i % 2) * 20, 40, WOODS[i]!); hop(12); }, i * 320);
	paint();
}
const say = (text: string) => { $("note").textContent = text; $("note").hidden = !text; };
function paint() {
	const { question } = now();
	document.body.dataset.phase = phase;
	$("title").textContent = phase === "start" ? "Longidude" : phase === "over" ? landAt(raft.x).name : question.title;
	$("where").textContent = phase === "start" ? "Going east, every letter is a sail. Going west, every letter is weight." : phase === "over" ? "" : where();
	$("where").hidden = phase === "over";
	$("score").textContent = phase === "start" || phase === "over" ? "" : String(total);
	$("pips").replaceChildren(...rounds.map((_, i) => {
		const pip = document.createElement("i");
		const done = i < index || phase === "told" || phase === "over";
		if (i <= index && done) pip.dataset.kind = said[i] ? rate(said[i]!.points).kind : "none";
		else if (i === index) pip.dataset.kind = "now";
		return pip;
	}));
	const typed = blocks.filter((b) => !b.old).length;
	$("count").textContent = phase === "ask" && typed ? `${typed} ${typed === 1 ? "letter" : "letters"}` : "";
	$("go").textContent = phase === "over" ? (way > 0 ? "Sail west" : "Sail east") : phase === "told" ? (index === rounds.length - 1 ? "Finish" : "Next") : "Set sail";
	$<HTMLInputElement>("answer").placeholder = question.one.length > 9 ? "Your answer" : `Name ${/^[aeiou]/i.test(question.one) ? "an" : "a"} ${question.one}`;
	fit();
}
function begin(east: boolean) {
	sound.start();
	lay(east);
	herald("Pandan Bay");
	ask();
}
function answer(late = false) {
	const field = $<HTMLInputElement>("answer");
	const got = read(now().question, field.value);
	if (got.kind === "empty" || (late && got.kind === "say")) {
		if (late) { field.value = ""; say(""); pass(true); }
		return;
	}
	if (got.kind === "say") {
		say(got.text);
		if (got.sinks) {
			for (const b of blocks.filter((x) => !x.old)) crumble(b);
			reach(0);
			aim = null;
			kick = calm ? 0 : -4;
			sound.play([{ kind: "splash" }]);
			field.value = "";
			me.face = "fear";
		}
		return paint();
	}
	type(got.name);
	field.value = "";
	field.blur();
	phase = "show";
	say("");
	paint();
	run(sail(got.name));
}
$("form").addEventListener("submit", (event) => {
	event.preventDefault();
	sound.start();
	if (phase === "ask") return answer();
	if (phase === "over") return begin(way < 0);
	if (phase !== "told") return;
	if (index === rounds.length - 1) return end();
	index += 1;
	ask();
});
$("answer").addEventListener("input", () => {
	if (phase !== "ask") return;
	say("");
	me.face = "look";
	type($<HTMLInputElement>("answer").value);
});
$("skip").addEventListener("click", () => {
	if (phase !== "ask") return;
	$<HTMLInputElement>("answer").value = "";
	say("");
	pass(false);
});
$("east").addEventListener("click", () => begin(true));
$("west").addEventListener("click", () => begin(false));
$("again").addEventListener("click", () => begin(way > 0));
$("sound").addEventListener("click", () => {
	sound.on = !sound.on;
	sound.start();
	$("sound").textContent = sound.on ? "Turn sound off" : "Turn sound on";
});
for (const id of ["go", "skip", "sound"]) $(id).addEventListener("pointerdown", (event) => event.preventDefault());

/* ---------------------------------------------------------------- the picture */
const canvas = $<HTMLElement>("scene") as unknown as HTMLCanvasElement;
const screen_ = new Screen(canvas);
let [back, G] = sheet(1, 1);
let [land, K] = sheet(1, 1);
let [front, L] = sheet(1, 1);
let loose = new Uint32Array(1);
let bytes = new Uint8Array(4);

function fit() {
	const frame = canvas.parentElement!;
	const [cw, ch] = [frame.clientWidth, frame.clientHeight];
	$("game").toggleAttribute("data-short", ch < 560);
	const ratio = devicePixelRatio || 1;
	const scale = cw > 560 ? 2 : 1.5;
	px = Math.max(1, Math.round(scale * ratio)) / ratio;
	const [w, h] = [Math.ceil(cw / px), Math.ceil(ch / px)];
	headroom = $("head").offsetHeight / px;
	footroom = 74 / px;
	const s = Math.round(clamp(h * 0.55, Math.min(headroom + 74, h - footroom - 14), h - footroom - 14));
	if (w === W && h === H && s === S && canvas.width === W) return;
	[W, H, S] = [w, h, s];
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
	ripples.fit(W, horizon, H);
	skies.fit(W, horizon);
	warm();
}
/** From along the voyage to across the screen. Going west, everything is laid out the other way round. */
const X = (x: number, w = 0) => Math.round(way > 0 ? x - at : W - (x - at) - w);
let at = 0;
/** Draws with left and right swapped when going west, so things face the way they're going. */
function facing(k: Ctx, draw: () => void) {
	k.save();
	if (way < 0) k.setTransform(-1, 0, 0, 1, W, 0);
	draw();
	k.restore();
}
/* How a loose pixel is drawn: before or behind the raft, and lit by the scene or by itself. */
const [NEAR, NEAR_LIT, BEHIND, BEHIND_LIT, THIN] = [255, 200, 150, 100, 50];
function put(x: number, y: number, ink: number, how: number, big = 1) {
	for (let j = 0; j < big; j++) for (let i = 0; i < big; i++) {
		const [a, b] = [x + i, y - j];
		if (a >= 0 && a < W && b >= 0 && b < H) loose[b * W + a] = ((ink & 0xffffff) | (how << 24)) >>> 0;
	}
}

interface Art { art: HTMLCanvasElement; data: Uint32Array; w: number; h: number }
const tiles = new Map<string, Art>();
function tiled(b: Block): Art {
	const key = b.wood + b.mark;
	const kept = tiles.get(key);
	if (kept) return kept;
	const [art, k] = sheet(B, B);
	const c = (n: number) => col(`${b.wood}-${n}`);
	const ink = col("longan-950");
	dot(k, 1, 0, ink, B - 2, B);
	dot(k, 0, 1, ink, B, B - 2);
	dot(k, 1, 1, c(300), B - 2, B - 2);
	dot(k, 1, 1, c(100), B - 2, 1);
	dot(k, 1, 1, c(200), 1, B - 4);
	dot(k, 1, B - 4, c(500), B - 2, 1);
	dot(k, 1, B - 3, c(600), B - 2, 2);
	dot(k, B - 2, 2, c(400), 1, B - 6);
	dot(k, 2, 2, col("rambutan-50"), 2, 1);
	dot(k, 2, 3, col("rambutan-50"), 1, 1);
	glyph(k, b.mark, 5, 3, c(200));
	glyph(k, b.mark, 4, 2, ink);
	const made = { art, w: B, h: B, data: new Uint32Array(k.getImageData(0, 0, B, B).data.buffer) };
	tiles.set(key, made);
	return made;
}

/** One float: a log's cut end under a board, with rope round it. */
const floats = new Map<number, HTMLCanvasElement>();
function float(w: number) {
	const kept = floats.get(w);
	if (kept) return kept;
	const [c, k] = sheet(w, 16);
	floats.set(w, c);
	const p = (n: number) => col(`persimmon-${n}`);
	for (let x = 1; x < w; x += 13) {
		dot(k, x + 1, 4, p(950), 10, 11);
		dot(k, x, 5, p(950), 12, 9);
		dot(k, x + 1, 5, p(500), 10, 9);
		dot(k, x + 2, 5, p(300), 6, 1);
		dot(k, x + 1, 6, p(300), 1, 4);
		dot(k, x + 3, 7, p(700), 6, 5);
		dot(k, x + 4, 8, p(400), 4, 3);
		dot(k, x + 5, 9, p(800), 2, 1);
		dot(k, x + 2, 13, p(800), 9, 1);
	}
	dot(k, 0, 0, p(950), w, 5);
	dot(k, 0, 0, p(300), w - 1, 1);
	dot(k, 0, 1, p(400), w - 1, 2);
	dot(k, 0, 3, p(600), w - 1, 1);
	for (let x = 3; x < w - 2; x += 5) dot(k, x, 2, p(500), 3, 1);
	for (let x = 2; x < w; x += 13) { dot(k, x, 0, col("durian-200"), 2, 4); dot(k, x + 1, 1, col("durian-400"), 1, 3); }
	return c;
}
/** Which float a letter stands on. */
const seg = (b: Block) => clamp(Math.round((b.x - raft.x - SEAT) / B) + 1, 0, MOST - 1);
const bob = (b: Block) => (b.state === "ride" ? ride(seg(b)) : 0);
const ride = (i: number) => Math.round(chain.y[clamp(i, 0, chain.n - 1)]! + raft.lift);
/** A letter as it looks now, and its pixels. */
const look = (b: Block): Art => (way > 0 ? sailed(b) : tiled(b));
/** A small square sail on its own mast with a letter on it, seen side on. It bellies out as it fills. The cloth can be
 * had without its mast, because a full sail hangs in front of the next one's. */
function sailed(b: Block, cloth = false): Art {
	const [full, tall] = [Math.round(clamp(b.puff, 0, 7)), Math.round(b.tall)];
	const key = `${b.wood}${b.mark}${full}${tall}${b.dyed}${cloth}`;
	const kept = tiles.get(key);
	if (kept) return kept;
	const w = 22;
	const [art, k] = sheet(w, tall);
	const ink = col("longan-950");
	if (!cloth) k.drawImage(mast(tall), 0, 0);
	const rows = tall - 9;
	const belly = (y: number) => full * Math.sin(Math.PI * (0.06 + 0.88 * (y / rows)));
	const plain = b.dyed ? [100, 200, 300, 400, 500].map((n) => `${b.wood}-${n}`) : ["rambutan-50", "rambutan-50", "rambutan-100", "rambutan-200", "rambutan-300"];
	const hem = [300, 400, 400, 500, 600].map((n) => `${b.wood}-${n}`);
	for (let y = 0; y < rows; y++) {
		const from = Math.round(2 + belly(y) * 0.7);
		// Cut a little wider at the foot than at the yard.
		const wide = 10 + Math.round((y / rows) * 2 + belly(y) * 0.2);
		const ramp = y < 3 || y > rows - 5 ? hem : plain;
		for (let x = 0; x < wide; x++) {
			const u = x / wide;
			// Slack cloth hangs in creases. Full cloth is one smooth curve, brightest where it faces the light.
			const crease = full < 3 && Math.sin(x * 1.5 + y * 0.16) > 0.72 ? 1 : 0;
			dot(k, from + x, y + 3, col(ramp[Math.round(clamp((u > 0.84 ? 2.6 : u > 0.62 ? 1.3 : 0.4) + crease + (y === rows - 1 ? 1.4 : 0) + (y === 0 ? 1 : 0), 0, 4))]!));
		}
		dot(k, from + wide, y + 3, ink);
		dot(k, from - 1, y + 3, ink);
	}
	dot(k, 2, rows + 3, ink, 12, 1);
	dot(k, 0, 0, ink, 14, 4);
	dot(k, 1, 1, col("persimmon-500"), 12, 2);
	dot(k, 1, 1, col("persimmon-300"), 12, 1);
	const middle = Math.round(rows / 2);
	glyph(k, b.mark, Math.round(2 + belly(middle) * 0.7) + 3, middle, ink);
	const made = { art, w, h: tall, data: new Uint32Array(k.getImageData(0, 0, w, tall).data.buffer) };
	tiles.set(key, made);
	return made;
}
const masts = new Map<number, HTMLCanvasElement>();
function mast(tall: number) {
	const kept = masts.get(tall);
	if (kept) return kept;
	const [art, k] = sheet(6, tall);
	dot(k, 4, 1, col("persimmon-950"), 4, tall);
	dot(k, 4, 1, col("persimmon-600"), 1, tall);
	dot(k, 3, 1, col("persimmon-400"), 1, tall);
	masts.set(tall, art);
	return art;
}
/** Going east the letters do the sailing, so the Bruh only flies a flag. */
function drawFlag(x: number, foot: number) {
	dot(L, x, foot - 46, col("persimmon-950"), 3, 46);
	dot(L, x, foot - 46, col("persimmon-600"), 2, 46);
	dot(L, x, foot - 46, col("persimmon-400"), 1, 46);
	dot(L, x - 1, foot - 49, col("durian-400"), 5, 3);
	dot(L, x, foot - 49, col("durian-200"), 2, 1);
	const cloth = raft.cloth === "rambutan" ? "persimmon" : raft.cloth;
	for (let i = 0; i < 20; i++) {
		const wag = calm ? 0 : Math.sin(clock * (5 + speed * 0.02) - i * 0.42);
		const y = foot - 45 + Math.round(wag * Math.min(2, i / 6));
		const high = i > 16 ? 8 - (i - 16) * 2 : 11;
		dot(L, x - 1 - i, y + ((11 - high) >> 1), col(`${cloth}-${wag > 0.5 ? 500 : wag < -0.4 ? 300 : 400}`), 1, high);
	}
}
function drawSail(x: number, foot: number) {
	const tall = 72;
	const top = foot - tall;
	const lean = Math.round(raft.puff * 1.6);
	const mast = (up: number) => x + Math.round((up / tall) ** 2 * lean);
	for (let up = 0; up < tall; up++) { dot(L, mast(up), foot - up, col("persimmon-950"), 4, 1); dot(L, mast(up), foot - up, col(up % 9 === 0 ? "persimmon-800" : "persimmon-600"), 3, 1); dot(L, mast(up), foot - up, col("persimmon-400")); }
	const tip = mast(tall);
	// A pennant that streams with the wind over the deck.
	for (let i = 0; i < 17; i++) {
		const sway = calm ? 0 : Math.round(Math.sin(clock * (6 + speed * 0.02) - i * 0.5) * Math.min(2, i / 5));
		const high = Math.max(1, Math.round(6 - i * 0.34));
		dot(L, tip - 1 - i, top - 1 + sway + (6 - high) / 2, col(`${raft.cloth}-${i % 6 > 3 ? 500 : 400}`), 1, high);
	}
	dot(L, tip - 1, top - 4, col("durian-400"), 5, 3);
	dot(L, tip, top - 4, col("durian-200"), 2, 1);
	const cloth = raft.cloth === "rambutan" ? "persimmon" : raft.cloth;
	const drop = Math.round(mix(6, 46, raft.sail));
	for (let y = 0; y < drop; y++) {
		const v = y / Math.max(1, drop);
		const swellOut = Math.sin(v * Math.PI * 0.94 + 0.1);
		const shake = calm ? 0 : Math.sin(clock * 11 - v * 7) * (0.5 + clamp(speed / 260) * 0.8) * raft.sail;
		const wide = Math.max(6, Math.round(mix(25, 30, v) * mix(0.9, 1, raft.sail) + swellOut * (raft.puff * 15 + 2) * raft.sail + shake));
		const sx = mast(tall - y - 6) + 4;
		const dyed = Math.floor((y + 2) / 9) % 2 === 1;
		const ramp = dyed ? [300, 400, 400, 500, 600].map((n) => `${cloth}-${n}`) : ["rambutan-50", "rambutan-50", "rambutan-100", "rambutan-200", "rambutan-300"];
		for (let i = 0; i < wide; i++) {
			const u = i / wide;
			// Folds run down from the yard. The far edge rolls away from the light.
			const fold = Math.sin(u * 9 + v * 2.4 - raft.puff * 2) * 0.55;
			const tone = clamp(u * 3.4 + fold + (y > drop - 3 ? 1 : 0) + (raft.sail < 0.5 ? (y % 3 === 0 ? 1.4 : 0) : 0), 0, 4);
			dot(L, sx + i, top + 6 + y, col(ramp[Math.round(tone)]!));
		}
		dot(L, sx + wide, top + 6 + y, col("longan-950"));
	}
	dot(L, mast(tall - 6) - 2, top + 4, col("persimmon-950"), 34, 4);
	dot(L, mast(tall - 6) - 2, top + 4, col("persimmon-500"), 33, 2);
	dot(L, mast(tall - 6) - 2, top + 4, col("persimmon-300"), 33, 1);
	// Ropes from the yard to the deck.
	const hang = mast(tall - 6) + 28;
	if (raft.sail > 0.3) for (let i = 0; i < 26; i++) { const t = i / 26; if (i % 2 === 0) dot(L, hang + t * (SEAT - 4 - hang + x) * 0.2, top + 6 + drop + t * (tall - 8 - drop), col("persimmon-800")); }
}
const lampPost = (x: number, foot: number) => {
	dot(L, x, foot - 17, col("longan-950"), 1, 17);
	dot(L, x - 2, foot - 23, col("longan-950"), 5, 7);
	dot(L, x - 1, foot - 22, col("durian-200"), 3, 5);
	dot(L, x, foot - 21, col("durian-50"), 1, 3);
};
function writing(k: Ctx, text: string, x: number, y: number, c: string, grow = 1) {
	const [art, a] = sheet(text.length * 7 + 1, 7);
	[...text].forEach((mark, i) => glyph(a, mark, i * 7, 0, c));
	k.imageSmoothingEnabled = false;
	k.drawImage(art, Math.round(x), Math.round(y), art.width * grow, 7 * grow);
}
let sign_ = { text: "", w: 0, h: 0, data: new Uint32Array(0) };
function signed(text: string) {
	if (sign_.text === text) return sign_;
	const [w, h] = [(text.length * 7 - 1) * 2 + 13, 25];
	const [, k] = sheet(w, h);
	dot(k, 0, 0, col("durian-200"), w, h);
	dot(k, 2, 2, col("longan-950"), w - 4, h - 4);
	writing(k, text, 6, 5, col("durian-200"), 2);
	return (sign_ = { text, w, h, data: new Uint32Array(k.getImageData(0, 0, w, h).data.buffer) });
}
/** A buoy every hundred points, with how far round the world it is. */
function buoy(k: Ctx, x: number, foot: number, text: string) {
	const y = foot + Math.round(swell(x));
	const tip = Math.round(Math.sin(clock * 1.2 + x) * 1.2);
	const w = text.length * 7 + 5;
	for (let up = 0; up < 11; up++) { const half = up < 7 ? 7 : 7 - (up - 6) * 1.3; const white = up > 3 && up < 7; dot(k, x - half, y - up, col(white ? "rambutan-50" : "lychee-500"), Math.round(half * 1.3), 1); dot(k, x - half + Math.round(half * 1.3), y - up, col(white ? "rambutan-300" : "lychee-700"), Math.round(half * 0.7), 1); }
	dot(k, x - 1, y - 24, col("longan-950"), 3, 14);
	dot(k, x - (w >> 1) + tip, y - 36, col("longan-950"), w + 2, 14);
	dot(k, x - (w >> 1) + 1 + tip, y - 35, col("durian-300"), w, 12);
	dot(k, x - (w >> 1) + 1 + tip, y - 35, col("durian-100"), w, 1);
	dot(k, x - (w >> 1) + 1 + tip, y - 25, col("durian-500"), w, 2);
	writing(k, text, x - (w >> 1) + 4 + tip, y - 33, col("longan-950"));
}
/** Things adrift nearer than the raft. They ride whatever the water is doing. */
function adrift(what: Afloat, x: number, y: number, n: number, light: Stage["light"]) {
	const d = (dx: number, dy: number, c: string, w = 1, h = 1) => dot(L, x + dx, y + dy, col(c), w, h);
	if (what === "lily") {
		d(-9, 0, "pandan-800", 18, 3); d(-8, -1, "pandan-500", 16, 3); d(-7, -1, "pandan-400", 9, 1); d(1, -1, "pandan-700", 3, 2);
		if (n % 2) { d(-5, -4, "dragonfruit-500", 7, 3); d(-4, -6, "dragonfruit-300", 5, 4); d(-2, -7, "dragonfruit-100", 2, 3); d(-2, -4, "durian-300", 2, 1); }
	} else if (what === "barrel") {
		d(-8, -4, "persimmon-950", 16, 9); d(-7, -5, "persimmon-500", 14, 8); d(-7, -5, "persimmon-300", 14, 1); d(-7, 0, "persimmon-700", 14, 3); d(-4, -5, "rambutan-700", 2, 8); d(3, -5, "rambutan-700", 2, 8); d(-4, -5, "rambutan-400", 2, 1); d(3, -5, "rambutan-400", 2, 1);
	} else if (what === "lantern") {
		d(-6, 0, "persimmon-900", 12, 2); d(-6, 0, "persimmon-600", 12, 1); d(-4, -8, "persimmon-500", 8, 8); d(-3, -7, "durian-200", 5, 6); d(-2, -5, "durian-50", 2, 3); d(-4, -9, "persimmon-900", 8, 1);
		light(x, y - 4, 32, 0.7 + hash(n, Math.floor(clock * 6)) * 0.12, col("persimmon-400"));
	} else if (what === "floe") {
		d(-14, 0, "blueberry-500", 28, 4); d(-15, -3, "blueberry-100", 30, 4); d(-13, -4, "rambutan-50", 25, 3); d(-10, 1, "blueberry-300", 12, 1); d(-6, -6, "rambutan-50", 9, 3); d(1, -5, "blueberry-200", 3, 2);
	} else if (what === "log") {
		d(-13, -2, "persimmon-950", 27, 6); d(-13, -3, "persimmon-700", 24, 5); d(-13, -3, "persimmon-400", 24, 1); d(9, -3, "persimmon-300", 5, 5); d(10, -2, "persimmon-600", 3, 3); d(-5, -7, "persimmon-700", 2, 4); d(-4, -8, "pandan-500", 4, 2);
	} else if (what === "crust") {
		d(-11, -1, "longan-950", 22, 4); d(-9, -3, "longan-800", 17, 4); d(-8, -3, "longan-600", 9, 1); d(-5, -1, "persimmon-500", 7, 1); d(1, -2, "durian-300", 3, 1);
		light(x, y, 26, 0.5 + Math.sin(clock * 2 + n) * 0.12, col("persimmon-500"));
	} else {
		const beat = Math.sin(clock * 2.2 + n) > 0 ? 1 : 0;
		d(-5 - beat, 0, "blueberry-300", 10 + beat * 2, 4); d(-4, -2, "blueberry-200", 8, 3); d(-3, -2, "pandan-200", 4, 1); d(-4, 4, "blueberry-500", 1, 5 - beat); d(-1, 4, "blueberry-500", 1, 7 - beat); d(3, 4, "blueberry-500", 1, 4);
		light(x, y + 1, 30, 0.6 + beat * 0.12, col("blueberry-300"));
	}
}
const birds = [0, 1, 2].map((i) => ({ x: i * 130, y: hash(i, 3), s: 9 + i * 4 }));
const fish = { t: -1, x: 0, next: 4 };

let lights: Light[] = [];
function draw() {
	at = Math.round(camera + kick);
	const time = calm ? 0 : clock;
	const where_ = stand(raft.x);
	skies.stand(where_);
	const { now: sky } = skies;
	const here = skies.lands[Math.round(clamp(where_, 0, 6))]!;
	skies.draw(G, time, at, way, headroom, STARTS, where_);
	lights = [];
	loose.fill(0);
	/* the islands */
	K.clearRect(0, 0, W, H);
	const near = spots.filter((s) => s.x - at < W + SIDE && s.x + s.w - at > -SIDE);
	const glowing = (flip: boolean): Stage["light"] => (x, y, r, power, ink) => lights.push({ x: flip && way < 0 ? W - x : x, y, r, power: power * mix(0.3, 1, clamp(sky.dark * 1.4)), ink });
	facing(K, () => {
		for (const s of near) {
			const sx = Math.round(s.x - at);
			K.drawImage(s.art, 0, 0, s.w + SIDE * 2, UP + DOWN, sx - SIDE, F - DECK - UP, s.w + SIDE * 2, UP + DOWN);
			s.live?.({ k: K, x: sx, y: F - DECK, clock: time, light: glowing(true), spray: (x, y, kind, often) => {
				if (calm || Math.random() > often * step) return;
				const [a, up] = [x + at + (Math.random() - 0.5) * 8, F - y];
				if (kind === "smoke") matter.add(Kind.smoke, a, up, 3, 17 + Math.random() * 6, pack(col(sky.dark > 0.6 ? "longan-500" : "rambutan-100")), 4.4, 1, 3);
				else if (kind === "mist") { matter.add(Kind.drop, a, up, (Math.random() - 0.5) * 60, 30 + Math.random() * 42, pack(col("rambutan-50")), 1, 1); if (Math.random() > 0.8) ripples.push(way > 0 ? x : W - x, F + 3, 0.12, 2); }
				else matter.add(Kind.spark, a, up, (Math.random() - 0.5) * 50, 50 + Math.random() * 65, pack(col(Math.random() > 0.5 ? "durian-300" : "persimmon-400")), 1.4, 1);
			} });
		}
	});
	for (let n = 1; n <= 6; n++) if (Math.abs(n * 100 * POINT - at - W / 2) < W / 2 + 30) buoy(K, X(n * 100 * POINT), F + 6, `${n * 30}°`);
	if (here.birds && !calm) for (const [i, b] of birds.entries()) {
		const x = ((((b.x + clock * b.s - at * 0.3) % (W + 160)) + W + 160) % (W + 160)) - 40;
		const [bx, by] = [Math.round(way > 0 ? x : W - x), Math.round(headroom + 24 + b.y * 40 + Math.sin(clock * 0.8 + i * 2) * 5)];
		const flap = Math.floor(clock * 6 + i) % 8;
		const wing = flap === 1 ? -2 : flap === 2 ? 1 : flap === 3 ? -1 : 0;
		for (const side of [-1, 1]) { dot(K, bx + side * 2 - (side < 0 ? 1 : 0), by - 1 + (wing > 0 ? 1 : 0), col("longan-900"), 2, 1); dot(K, bx + side * 4 - (side < 0 ? 1 : 0), by - 1 + wing, col("longan-900"), 2, 1); }
		dot(K, bx - 1, by, col("longan-900"), 3, 1);
	}
	/* the raft, the word and the Bruh */
	L.clearRect(0, 0, W, H);
	const foot = S - DECK - ride(0);
	const rx = Math.round(raft.x - at);
	for (let i = chain.n - 1; i > 0; i--) L.drawImage(float(B), X(raft.x + SEAT + (i - 1) * B, B), S - DECK - ride(i));
	facing(L, () => {
		L.drawImage(float(SEAT), rx, foot);
		if (way > 0) drawFlag(rx + SEAT - 5, foot);
		else drawSail(rx + SEAT - 6, foot);
		if (sky.dark > 0.3) lampPost(rx + 1, foot);
		const face: Face = me.face === "look" ? "calm" : me.face;
		bruh(L, col, rx + 12 - Math.round(me.lean), Math.round(foot - me.up), { face: hash(Math.floor(clock * 6)) > 0.955 && face === "calm" ? "shut" : face, squash: me.squash + (me.up ? 0 : Math.sin(clock * 2.6) * 0.022), turn: me.turn });
	});
	if (sky.dark > 0.3) lights.push({ x: X(raft.x + 1), y: foot - 19, r: 40, power: sky.dark * 0.26 + Math.sin(clock * 9) * 0.02, ink: col("durian-400") });
	// What's under the waterline is under water, so a heavy raft shows less of itself.
	L.clearRect(0, S + 4, W, 24);
	if (way > 0) for (const b of blocks) L.drawImage(mast(Math.round(b.tall)), X(b.x, B), S - Math.round(b.y) - Math.round(b.tall) - bob(b));
	for (const b of blocks) {
		const formed = calm || clock - b.born >= 0.17;
		const { art, data, w, h } = way > 0 ? sailed(b, formed) : tiled(b);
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
		for (let i = 0; i < data.length; i++) if (data[i]) {
			const [ox, oy] = [i % w, Math.floor(i / w)];
			const spin = hash(i, b.i) * 6.28;
			put(Math.round(bx + ox + Math.cos(spin) * far * 24), Math.round(by + oy + Math.sin(spin) * far * 18 + far * 14), data[i]!, NEAR);
		}
	}
	/* what drifts past in front */
	for (let n = 0, gap = 210; n < 7; n++) {
		const run = Math.floor((at * 1.25) / gap) + n - 1;
		const x = Math.round(run * gap - at * 1.25 + hash(run, 3) * 120 + (calm ? 0 : Math.sin(clock * 0.4 + run) * 4));
		if (x < -30 || x > W + 30) continue;
		const sx = way > 0 ? x : W - x;
		const y = S + 26 + Math.round(hash(run, 5) * 22);
		if (y < H - 10) adrift(here.afloat, sx, y + Math.round(clamp(ripples.at(sx, y) * -4, -3, 3) + swell(x)), run, glowing(false));
	}
	if (fish.t >= 0) {
		const t = fish.t / 0.75;
		const [fx, fy] = [X(fish.x + t * 26), Math.round(S + 16 - Math.sin(t * Math.PI) * 27)];
		const nose = Math.cos(t * Math.PI);
		for (let i = 0; i < 9; i++) { const thick = [1, 2, 4, 5, 5, 4, 2, 3, 4][i]!; const yy = fy - Math.round((4 - i) * nose * 0.7); dot(L, fx + (4 - i) * way, yy - (thick >> 1), col(i === 1 ? "longan-950" : i > 6 ? "persimmon-600" : "persimmon-400"), 1, thick); dot(L, fx + (4 - i) * way, yy + Math.max(0, (thick >> 1) - 1), col("persimmon-200")); }
	}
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
	for (const s of near) wash(X(s.x, s.w), s.w, F + 3, BEHIND);
	if (raft.lift < 2) wash(X(raft.x, raft.w), raft.w, S + 3, NEAR);
	/* wind, when there's speed */
	if (speed > 150 && !calm) for (let i = 0; i < 12; i++) {
		const run = (clock * (1.4 + hash(i) * 0.8) + hash(i, 5)) % 1;
		const long = Math.round(14 + hash(i, 2) * 34);
		const x = Math.round(way > 0 ? W - run * (W + long) : run * (W + long) - long);
		const y = Math.round(headroom + hash(i, Math.floor(clock * 1.4 + hash(i, 5))) * (S - headroom - 8));
		for (let k = 0; k < long; k++) if (k > long * 0.3 || k % 2) put(way > 0 ? x + k : x + long - k, y, foam, BEHIND);
	}
	if (tag && phase === "show") {
		const wide = (tag.length * 7 - 1) * 2;
		const x = Math.round(clamp(X(raft.x + 12) - wide / 2, 8, W - wide - 10));
		const [tx, ty] = [way > 0 ? Math.max(8, x - 14) : Math.min(W - wide - 10, x + 14), Math.round(S - DECK - me.up - 48)];
		// Loose pixels have no reflection, which is right for a sign that isn't there.
		const { w, data } = signed(tag);
		for (let i = 0; i < data.length; i++) put(tx - 6 + (i % w), ty - 5 + Math.floor(i / w), data[i]!, NEAR_LIT);
	}
	screen_.draw(W, H, back, land, front, bytes, ripples, { horizon, foot: F, line: S, time, slide: at * way, sunX: skies.sun, side: way > 0 ? -1 : 1, sea: sky.sea, water: sky.water, sun: sky.sun[0]!, ambient: sky.ambient, lights, flash });
}

/* ---------------------------------------------------------------- the world's own rules */
const world: World = {
	wind: 0,
	from: 0,
	to: 0,
	under: (x, plane) => {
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
	const here = skies.lands[Math.round(clamp(stand(raft.x), 0, 6))]!;
	world.wind = here.air[0]!.wind;
	world.from = camera - 80;
	world.to = camera + W + 80;
	if (!calm) for (const air of here.air) {
		let n = (air.rate * W * dt) / 100;
		for (n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0); n > 0; n--) {
			const plane = Math.random() > 0.66 ? 1 : 0;
			const ink = pack(col(air.inks[Math.floor(Math.random() * air.inks.length)]!));
			if (air.kind === "mote") matter.add(Kind.mote, camera + Math.random() * W, Math.random() * 60, air.wind, air.rise ?? 0, ink, air.life * (0.6 + Math.random() * 0.6), plane, Math.random() > 0.75 ? 2 : 1);
			// Some comes in on the wind from the side, the rest from above.
			else matter.add(Kind.drift, camera - air.wind * 2 + Math.random() * (W + Math.abs(air.wind) * 2 + speed * 1.5), 50 + Math.random() * (S - 50), air.wind, -air.fall, ink, air.life, plane);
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
		if (!calm && beat % 40 === 0) push(raft.x + Math.random() * raft.w, 0.1, 2, S + 3);
		if (speed > 30 && raft.lift < 2) {
			// A bow wave ahead, a wake behind, and wind that strips the letters.
			push(raft.x + raft.w, clamp(speed / 420, 0, 0.5), 1, S + 3);
			push(raft.x - 2, -clamp(speed / 700, 0, 0.28), 1, S + 5);
			if (!calm) {
				const foam = pack(skies.now.water[0]!);
				if (Math.random() < speed / 300) matter.add(Kind.drop, raft.x + raft.w, 2, speed * 0.7 + Math.random() * 50, 24 + Math.random() * 46 + speed * 0.05, foam, 1.2);
				if (Math.random() < speed / 260) matter.add(Kind.float, raft.x - Math.random() * 6, 0, speed * 0.2, Math.random() * 9 - 2, foam, 0.7 + Math.random() * 0.8);
				for (let k = 0; k < speed / 45; k++) { const i = Math.floor(Math.random() * Math.min(pile.n, raft.w)); if (pile.tall[i]) matter.add(Kind.drift, raft.x + i, pile.top(i) + 1, speed * 0.3, 12 + Math.random() * 26, pile.take(i), 6 + Math.random() * 3); }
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
			chain.v[0]! -= clamp(-me.vy / 2.4, 0, 60);
			push(raft.x + 8, 0.5, 2);
		}
	}
	me.vs += (-me.squash * 260 - me.vs * 13) * dt;
	me.squash = clamp(me.squash + me.vs * dt, -0.24, 0.32);
	me.lean += (clamp(speed / 120, 0, 3) - me.lean) * Math.min(1, dt * 7);
	/* the sail fills, overshoots and settles */
	raft.snap *= 1 - Math.min(1, dt * 7);
	raft.puff += (raft.sail * (0.28 + clamp(speed / 340) * 0.75 + raft.snap * 0.5) + Math.sin(clock * 2.2) * 0.05 - raft.puff) * Math.min(1, dt * 10);
	/* each letter's sail, once the wind has got to it */
	if (way > 0) for (const b of blocks) {
		const want = clock < b.open ? 0.7 + Math.sin(clock * 2 + b.i * 0.7) * 0.5 : raft.wind * (4.6 + clamp(speed / 300) * 2.2) + Math.sin(clock * 7 + b.i * 0.9) * 0.5 * raft.wind + 0.6;
		b.pv += ((want - b.puff) * 210 - b.pv * 13) * dt;
		b.puff += b.pv * dt;
		// A row of sails stands highest in the middle, like a tall ship.
		if (!b.old) b.tall += (28 + 17 * Math.sin((Math.PI * (b.i + 0.5)) / Math.max(3, chain.n - 1)) - b.tall) * Math.min(1, dt * 14);
	}
	/* now and then a fish */
	if (!calm && phase !== "show") {
		if (fish.t < 0) { fish.next -= dt; if (fish.next < 0) { [fish.t, fish.next] = [0, 7 + Math.random() * 9]; fish.x = camera + W * (0.12 + Math.random() * 0.7); splash(fish.x, 0.5); } }
	}
	if (fish.t >= 0) { fish.t += dt; if (fish.t > 0.75) { fish.t = -1; splash(fish.x + 26, 0.6); } }
}

/* ---------------------------------------------------------------- time */
let last = performance.now();
let step = 0.016;
let bar = -1;
function tick(time: number) {
	// The clock on a question keeps real time however slowly the picture moves, but waits while the page is hidden.
	const real = Math.min(0.5, (time - last) / 1000);
	last = time;
	slow -= real;
	const dt = (step = Math.min(0.08, real) * (slow > 0 ? 0.06 : 1));
	clock += dt;
	flash = Math.max(0, flash - real * 3.2);
	if (phase === "ask") {
		left -= real;
		const shown = Math.max(0, Math.ceil(left * 5) / 5);
		if (shown !== bar) {
			bar = shown;
			$("time").style.setProperty("--left", String(shown / SECONDS));
			$("time").dataset.low = String(left < 8);
		}
		if (left <= 0) answer(true);
	}
	me.turn += ((me.face === "look" ? 0.7 : 0) - me.turn) * Math.min(1, dt * 9);
	const n = blocks.filter((b) => !b.old).length;
	for (const r of [...running]) {
		if (typeof r.until === "number" ? clock < r.until : !r.until()) continue;
		const beat = r.script.next();
		if (beat.done) running.splice(running.indexOf(r), 1);
		else r.until = typeof beat.value === "number" ? clock + beat.value : beat.value;
	}
	for (const b of blocks) {
		if (phase === "ask" && !b.old) b.x += (raft.x + seat(b.i, n) - b.x) * Math.min(1, dt * 22);
		if (b.state === "fall") {
			b.vy -= 900 * dt;
			b.y += b.vy * dt;
			if (b.y <= DECK) {
				Object.assign(b, { y: DECK, state: "ride", hit: clock });
				chain.v[seg(b)]! -= 80;
				chain.v[0]! -= 18;
				me.vs += 1.2;
				push(b.x + B / 2, 0.45, 2);
				if (!calm) for (let i = 0; i < 5; i++) matter.add(Kind.drop, b.x + Math.random() * B, 1, (Math.random() - 0.5) * 60, 30 + Math.random() * 40, pack(skies.now.water[0]!), 1);
				sound.play([{ kind: "knock", step: b.i }]);
			}
		}
	}
	simulate(dt);
	// The raft sits a third of the way in. With speed it runs ahead a little, and settles back when it stops.
	const rest = raft.x - Math.min(W * 0.3, 150) + clamp(raft.w - W * 0.62, 0, W * 0.22);
	const target = aim ?? rest;
	const was = Math.round(camera + kick);
	kick *= 1 - Math.min(1, dt * 9);
	camera = phase === "show" && speed > 0 ? Math.max(camera, raft.x - W * 0.42) + (target - camera) * Math.min(1, dt * 6) * (camera < raft.x - W * 0.42 ? 0 : 1) : camera + (target - camera) * Math.min(1, dt * (calm ? 60 : 5));
	ripples.slide((Math.round(camera + kick) - was) * way);
	draw();
	requestAnimationFrame(tick);
}
// Touch the water and it ripples. Touch the Bruh and it hops.
canvas.addEventListener("pointerdown", (event) => {
	event.preventDefault();
	const box = canvas.getBoundingClientRect();
	const [x, y] = [(event.clientX - box.x) / px, (event.clientY - box.y) / px];
	const along = way > 0 ? x + at : W - x + at;
	if (Math.abs(along - raft.x - 12) < 16 && Math.abs(y - S + 22) < 20) { hop(13); return; }
	if (y < horizon) return;
	ripples.push(x, y, 1.4, 1);
	const inks = [skies.now.water[0]!, skies.now.sea[1]!].map(pack);
	if (!calm) for (let i = 0; i < 12; i++) matter.add(Kind.drop, along, S - y + 1, (Math.random() - 0.5) * 70, 30 + Math.random() * 70, inks[i % 2]!, 0.5);
	sound.play([{ kind: "splash" }]);
});
const room = () => {
	const v = window.visualViewport;
	if (v && v.scale <= 1.01) $("game").style.height = v.height < innerHeight - 60 ? `${v.height}px` : "";
};
window.visualViewport?.addEventListener("resize", room);
Object.assign(window, { sketch: { pile, matter } });
lay(true);
phase = "start";
paint();
new ResizeObserver(fit).observe(canvas.parentElement!);
void document.fonts.ready.then(fit);
requestAnimationFrame(tick);
