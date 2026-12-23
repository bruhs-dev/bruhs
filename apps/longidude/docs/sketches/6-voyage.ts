// Sketch 6: Longidude as a voyage, scored the way Wonderhop is. Two games a day: the longest words sail east, the
// shortest sail west. A hundred points is thirty degrees, and the world changes on the way. Throwaway: the loop and the
// look are what's on trial.
import { letters, size } from "../../src/game/letters.ts";
import type { Question } from "../../src/game/question.ts";
import { read } from "../../src/game/read.ts";
import { Sound } from "../../src/world/sound.ts";
import { bruh, type Face } from "./5-bruh.ts";
import { clamp, col, type Ctx, dot, hash, mix, sheet } from "./5-ink.ts";
import { DOWN, SIDE, UP } from "./5-islands.ts";
import { EAST, finish, home, LANDS, type Place, WEST } from "./6-lands.ts";
import { glyph } from "./6-letters.ts";
import { Skies } from "./6-weather.ts";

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
interface Block { x: number; y: number; vy: number; mark: string; wood: string; state: "hover" | "fall" | "sink" | "ride"; delay: number; i: number }
interface Bit { x: number; y: number; vx: number; vy: number; age: number; life: number; c: string; size: number }
interface Spot extends Place { x: number }

const blocks: Block[] = [];
const bits: Bit[] = [];
const raft = { x: 0, w: SEAT + 4, long: SEAT + 4, sail: 0, cloth: "rambutan" };
const me = { up: 0, face: "calm" as Face | "look", turn: 0, squash: 0 };
let spots: Spot[] = [];
let skies = new Skies(EAST.map((name) => LANDS[name]));
let camera = -90;
let aim: number | null = null;
let speed = 0;
let clock = 0;
let tag = "";
let [W, H, px, headroom, footroom] = [260, 290, 1.5, 60, 80];
let [S, F, horizon] = [200, 180, 150];
const sound = new Sound();
const deck = (n: number) => SEAT + n * B + 4;
/** Letters read left to right whichever way the raft is going. */
const seat = (i: number, n: number) => SEAT + (way > 0 ? i : n - 1 - i) * B;
/** Where the voyage stands, in lands, moving on over the last stretch before each border. */
const stand = (x: number) => {
	const at = STARTS.findLastIndex((start) => x >= start);
	const next = STARTS[at + 1];
	return Math.max(0, at) + (next ? clamp((x - next + 190) / 190) : 0);
};
const landAt = (x: number) => skies.lands[Math.max(0, STARTS.findLastIndex((start) => x >= start))]!;

function lay(east: boolean) {
	way = east ? 1 : -1;
	rounds = east ? GAMES.long : GAMES.short;
	const lands = (east ? EAST : WEST).map((name) => LANDS[name]);
	skies = new Skies(lands);
	const first = home();
	spots = [{ x: -first.w + 26, ...first }];
	for (const [i, { places }] of lands.entries()) {
		const [from, to] = [STARTS[i]! + (i ? 0 : 130), STARTS[i + 1] ?? 6000];
		const step = (to - from) / Math.max(1, Math.round((to - from) / 300));
		for (let n = 0; from + n * step < to - 20; n++) {
			const place = places[n % places.length]!();
			spots.push({ x: from + n * step + (step - place.w) / 2, ...place });
		}
	}
	const last = finish();
	spots.push({ x: 6060, ...last });
	[index, total, said, left] = [0, 0, rounds.map(() => null), SECONDS];
	blocks.length = 0;
	Object.assign(raft, { x: 0, w: deck(0), long: deck(0), sail: 0 });
	camera = -W * 0.3;
	skies.fit(W, H, horizon);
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
const wave = (x: number) => Math.round(Math.sin(clock * 1.7 + x * 0.045) * 1.2);

function splash(x: number, big: number) {
	for (let i = 0; i < big * 9; i++) bits.push({ x: x + (Math.random() - 0.5) * 10 * big, y: 0, vx: (Math.random() - 0.5) * 60 * big, vy: -40 - Math.random() * 55 * big, age: 0, life: 1.2, c: col(["blueberry-50", "blueberry-200", "blueberry-300"][i % 3]!), size: Math.random() > 0.6 ? 2 : 1 });
}
function sparkle(x: number, y: number, n: number, cloth: string) {
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		bits.push({ x, y, vx: Math.cos(a) * (45 + (i % 3) * 26), vy: Math.sin(a) * (45 + (i % 3) * 26) - 25, age: 0, life: 0.7 + (i % 4) * 0.14, c: col(`${i % 4 ? cloth : "rambutan"}-${i % 2 ? 300 : 100}`), size: 2 });
	}
}
function* jump(high: number, time: number): Script {
	me.squash = 0.2;
	yield 0.06 * pace;
	const t0 = clock;
	while (clock - t0 < time * pace) {
		me.up = Math.sin(((clock - t0) / (time * pace)) * Math.PI) * high;
		me.squash = -0.07;
		yield 0;
	}
	me.up = 0;
	me.squash = 0.2;
	yield 0.06 * pace;
	me.squash = 0;
}

/* ---------------------------------------------------------------- a round */
function ask() {
	phase = "ask";
	left = SECONDS;
	[tag, aim, me.face] = ["", null, "look"];
	for (const b of blocks) if (b.state === "ride") Object.assign(b, { state: "sink", vy: 60 + b.i * 6 });
	if (blocks.length) splash(raft.x + SEAT + 20, 1);
	raft.long = deck(0);
	paint();
	$("answer").focus({ preventScroll: true });
}
function type(text: string) {
	const marks = letters(text).slice(0, 34);
	const hovering = blocks.filter((b) => b.state === "hover");
	hovering.slice(marks.length).forEach((b) => blocks.splice(blocks.indexOf(b), 1));
	marks.forEach((mark, i) => {
		const b = hovering[i];
		if (b) b.mark = mark;
		else blocks.push({ x: raft.x + seat(i, marks.length), y: 36, vy: 0, mark, wood: WOODS[index % 6]!, state: "hover", delay: 0, i });
	});
	raft.long = deck(marks.length);
	const end = raft.x + raft.long;
	aim = end > raft.x + W * 0.7 - 20 ? end - W + 20 : null;
	paint();
}
function* sail(name: string): Script {
	const word = blocks.filter((b) => b.state === "hover");
	const rank = rankOf(name);
	const rating = rate(rank.points);
	raft.cloth = "rambutan";
	aim = null;
	for (const [i, b] of word.entries()) Object.assign(b, { state: "fall", x: raft.x + seat(i, word.length), delay: clock + i * Math.min(0.045, 0.5 / word.length) * pace });
	yield () => word.every((b) => b.state === "ride");
	me.face = "strain";
	sound.play([{ kind: "creak" }]);
	const up = clock;
	while (raft.sail < 1) {
		raft.sail = clamp((clock - up) / (0.22 * pace));
		yield 0;
	}
	me.face = "look";
	const [from, go, t0] = [raft.x, rank.points * POINT, clock];
	const time = (0.5 + 2 * (rank.points / 100) ** 0.8) * (calm ? 0.3 : 1);
	let land = landAt(from);
	let puff = 0;
	for (let t = 0; t < 1; ) {
		t = clamp((clock - t0) / time);
		const eased = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
		const x = from + go * eased;
		speed = (x - raft.x) / Math.max(0.008, step);
		for (const b of word) b.x += x - raft.x;
		raft.x = x;
		tag = `+${Math.round(rank.points * eased)}`;
		$("where").textContent = where();
		if (landAt(x) !== land) {
			land = landAt(x);
			herald(land.name);
			sound.play([{ kind: "knock", step: 6 + STARTS.findLastIndex((start) => x >= start) * 2 }]);
		}
		if (clock > puff && speed > 60) {
			puff = clock + 0.03;
			bits.push({ x: raft.x - 2 - Math.random() * 6, y: 1, vx: speed * 0.25, vy: -20 - Math.random() * 30 - speed * 0.05, age: 0, life: 0.4, c: skies.crest, size: Math.random() > 0.5 ? 2 : 1 });
		}
		yield 0;
	}
	speed = 0;
	raft.cloth = rating.cloth;
	me.face = rank.points >= 40 ? "joy" : "calm";
	sound.play([{ kind: "pop" }]);
	if (rank.points >= 60) sparkle(raft.x + SEAT, -46, rank.points === 100 ? 34 : 16, rating.cloth);
	if (rank.points >= 80) run(jump(rank.points === 100 ? 18 : 11, 0.36));
	tell(rank, "");
	const furl = clock;
	yield 0.9;
	while (raft.sail > 0) {
		raft.sail = 1 - clamp((clock - furl - 0.9) / 0.3);
		yield 0;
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
	for (let i = 0; i < 3; i++) setTimeout(() => sparkle(raft.x + 20 + i * 24, -60 - (i % 2) * 20, 18, WOODS[i]!), i * 220);
	paint();
}
const say = (text: string) => { $("note").textContent = text; $("note").hidden = !text; };
function paint() {
	const { question } = now();
	document.body.dataset.phase = phase;
	$("title").textContent = phase === "start" ? "Longidude" : phase === "over" ? landAt(raft.x).name : question.title;
	$("where").textContent = phase === "start" ? "Your word is your raft. The better it is, the further you sail." : phase === "over" ? "" : where();
	$("where").hidden = phase === "over";
	$("score").textContent = phase === "start" || phase === "over" ? "" : String(total);
	$("pips").replaceChildren(...rounds.map((_, i) => {
		const pip = document.createElement("i");
		const done = i < index || phase === "told" || phase === "over";
		if (i <= index && done) pip.dataset.kind = said[i] ? rate(said[i]!.points).kind : "none";
		else if (i === index) pip.dataset.kind = "now";
		return pip;
	}));
	const typed = blocks.filter((b) => b.state === "hover").length;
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
			for (const b of blocks.filter((x) => x.state === "hover")) Object.assign(b, { state: "sink", vy: 20 });
			raft.long = deck(0);
			aim = null;
			splash(raft.x + SEAT + 30, 1.4);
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

/* ---------------------------------------------------------------- drawing */
const canvas = $<HTMLElement>("scene") as unknown as HTMLCanvasElement;
const g = canvas.getContext("2d")!;
let [back, K] = sheet(1, 1);
let [front, L] = sheet(1, 1);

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
	[back, K] = sheet(W, H);
	[front, L] = sheet(W, H);
	skies.fit(W, H, horizon);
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
const drawn = new Map<number, HTMLCanvasElement>();
function planks(w: number) {
	const kept = drawn.get(w);
	if (kept) return kept;
	const [c, k] = sheet(w, 10);
	drawn.set(w, c);
	for (let x = 0; x < w; x++) {
		for (let y = 0; y < 5; y++) dot(k, x, y, col(y === 0 ? "persimmon-300" : y < 3 ? (hash(x >> 3, y) > 0.8 ? "persimmon-600" : "persimmon-500") : "persimmon-700"));
		if (x % 14 === 0) dot(k, x, 0, col("persimmon-800"), 1, 5);
	}
	for (let x = 2; x < w - 6; x += 12) {
		dot(k, x, 5, col("persimmon-800"), 8, 4);
		dot(k, x + 1, 6, col("persimmon-600"), 5, 1);
	}
	return c;
}
function drawSail(x: number, foot: number) {
	const top = foot - 70;
	dot(L, x, top, col("persimmon-900"), 3, 70);
	dot(L, x, top, col("persimmon-600"), 1, 70);
	const flap = calm ? 0 : Math.floor(clock * 5) % 2;
	dot(L, x - 9, top - 1, col(`${raft.cloth}-400`), 9, 5);
	dot(L, x - 12, top + flap, col(`${raft.cloth}-400`), 4, 4);
	const tall = Math.round(mix(5, 38, raft.sail));
	for (let y = 0; y < tall; y++) {
		const v = y / Math.max(1, tall);
		const belly = raft.sail * (Math.sin(v * Math.PI) * 9 + clamp(speed / 260) * 5 * Math.sin(v * Math.PI));
		const wide = Math.round(mix(22, 27, v) * mix(0.9, 1, raft.sail) + belly);
		const stripe = Math.floor(y / 8) % 2 === 1;
		const c = stripe ? `${raft.cloth === "rambutan" ? "persimmon" : raft.cloth}` : "rambutan";
		dot(L, x + 3, top + 5 + y, col("longan-950"), wide + 2, 1);
		dot(L, x + 3, top + 5 + y, col(stripe ? `${c}-400` : "rambutan-100"), wide, 1);
		dot(L, x + 3 + Math.round(wide * 0.72), top + 5 + y, col(stripe ? `${c}-500` : "rambutan-200"), Math.round(wide * 0.28), 1);
	}
	dot(L, x - 1, top + 4, col("persimmon-700"), 27, 2);
}
function drawBlock(b: Block, sx: number, sy: number) {
	const c = (n: number) => col(`${b.wood}-${n}`);
	dot(L, sx, sy, col("longan-950"), B, B);
	dot(L, sx + 1, sy + 1, c(300), B - 2, B - 2);
	dot(L, sx + 1, sy + 1, c(100), B - 2, 1);
	dot(L, sx + 1, sy + 1, c(100), 1, B - 3);
	dot(L, sx + 1, sy + B - 3, c(500), B - 2, 2);
	dot(L, sx + B - 2, sy + 2, c(500), 1, B - 4);
	glyph(L, b.mark, sx + 4, sy + 3, col("longan-950"));
}
function writing(k: Ctx, text: string, x: number, y: number, c: string, grow = 1) {
	const [art, a] = sheet(text.length * 7 + 1, 7);
	[...text].forEach((mark, i) => glyph(a, mark, i * 7, 0, c));
	k.imageSmoothingEnabled = false;
	k.drawImage(art, Math.round(x), Math.round(y), art.width * grow, 7 * grow);
}
/** A buoy every hundred points, with how far round the world it is. */
function buoy(x: number, foot: number, text: string) {
	const y = foot + wave(x);
	const w = text.length * 7 + 5;
	dot(K, x - 5, y - 9, col("lychee-800"), 11, 9);
	dot(K, x - 5, y - 9, col("lychee-500"), 8, 9);
	dot(K, x - 5, y - 6, col("rambutan-50"), 11, 3);
	dot(K, x, y - 24, col("longan-950"), 2, 15);
	dot(K, x - (w >> 1), y - 35, col("longan-950"), w + 2, 13);
	dot(K, x - (w >> 1) + 1, y - 34, col("durian-200"), w, 11);
	writing(K, text, x - (w >> 1) + 4, y - 32, col("longan-950"));
}

function draw() {
	at = Math.round(camera);
	const time = calm ? 0 : clock;
	skies.stand(stand(raft.x));
	skies.sky(g, clock, camera, way, headroom, STARTS);
	const near = spots.filter((s) => s.x - at < W + SIDE && s.x + s.w - at > -SIDE);
	skies.sea(g, time, camera * way, way, near.map((s) => ({ x: X(s.x, s.w), w: s.w })), F, S);
	/* the islands, and their own reflection */
	K.clearRect(0, 0, W, H);
	facing(K, () => {
		for (const s of near) {
			K.drawImage(s.art, 0, 0, s.w + SIDE * 2, UP + DOWN, Math.round(s.x - at) - SIDE, F - DECK - UP, s.w + SIDE * 2, UP + DOWN);
			s.live?.(K, Math.round(s.x - at), F - DECK, time, 1);
		}
	});
	for (let n = 1; n <= 6; n++) if (Math.abs(n * 100 * POINT - at - W / 2) < W / 2 + 30) buoy(X(n * 100 * POINT), F + 6, `${n * 30}°`);
	skies.mirror(g, back, F, 24, time);
	g.drawImage(back, 0, 0, W, F + 7, 0, 0, W, F + 7);
	const foam = (x: number, w: number, y: number) => {
		for (let i = -3; i < w + 3; i++) if (hash(Math.floor((x + i) / 3), Math.floor(clock * 2)) > 0.32) dot(g, x + i, y + (hash(Math.floor((x + i) / 3)) > 0.5 ? 1 : 0), skies.crest);
	};
	for (const s of near) foam(X(s.x, s.w), s.w, F + 2);
	/* the raft, the word and the Bruh */
	L.clearRect(0, 0, W, H);
	const bob = wave(raft.x * 0.1);
	const foot = S - DECK + bob;
	const rx = Math.round(raft.x - at);
	facing(L, () => {
		L.drawImage(planks(Math.round(raft.w)), rx, foot);
		drawSail(rx + SEAT - 4, foot);
		const breathe = me.squash === 0 ? Math.round(Math.sin(clock * 2.6) * 0.6) * 0.035 : 0;
		const face: Face = me.face === "look" ? "calm" : me.face;
		bruh(L, col, rx + 12, Math.round(foot - me.up), { face: hash(Math.floor(clock * 6)) > 0.955 && face === "calm" ? "shut" : face, squash: me.squash + breathe, wet: false, turn: me.turn });
	});
	for (const b of blocks) drawBlock(b, X(b.x, B), Math.round(S - b.y - B + (b.state === "sink" ? 0 : bob) - (b.state === "hover" ? Math.round(Math.sin(clock * 3 + b.i * 0.6) * 1.5) : 0)));
	skies.mirror(g, front, S, 40, time);
	g.drawImage(front, 0, 0, W, S + 3, 0, 0, W, S + 3);
	foam(X(raft.x, Math.round(raft.w)), Math.round(raft.w), S + 2);
	/* wind, when there's speed */
	if (speed > 150 && !calm) for (let i = 0; i < 12; i++) {
		const run = (clock * (1.4 + hash(i) * 0.8) + hash(i, 5)) % 1;
		const long = 14 + hash(i, 2) * 30;
		const x = way > 0 ? W - run * (W + long) : run * (W + long) - long;
		dot(g, x, headroom + hash(i, Math.floor(clock * 1.4 + hash(i, 5))) * (S - headroom - 8), skies.crest, Math.round(long), 1);
	}
	for (const b of bits) dot(g, X(b.x), S + b.y, b.c, b.size, b.size);
	if (tag && phase === "show") {
		const wide = (tag.length * 7 - 1) * 2;
		const x = Math.round(clamp(X(raft.x + 12) - wide / 2, 8, W - wide - 10));
		const y = S - DECK - me.up - 46;
		const [tx, ty] = [way > 0 ? Math.max(8, x - 14) : Math.min(W - wide - 10, x + 14), y];
		dot(g, tx - 6, ty - 5, col("durian-200"), wide + 13, 25);
		dot(g, tx - 4, ty - 3, col("longan-950"), wide + 9, 21);
		writing(g, tag, tx, ty, col("durian-200"), 2);
	}
}

/* ---------------------------------------------------------------- time */
let last = performance.now();
let step = 0.016;
let bar = -1;
function tick(time: number) {
	// The clock on a question keeps real time however slowly the picture moves, but waits while the page is hidden.
	const real = Math.min(0.5, (time - last) / 1000);
	const dt = (step = Math.min(0.08, real));
	last = time;
	clock += dt;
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
	raft.w += (raft.long - raft.w) * Math.min(1, dt * 16);
	const n = blocks.filter((b) => b.state === "hover").length;
	for (const r of [...running]) {
		if (typeof r.until === "number" ? clock < r.until : !r.until()) continue;
		const beat = r.script.next();
		if (beat.done) running.splice(running.indexOf(r), 1);
		else r.until = typeof beat.value === "number" ? clock + beat.value : beat.value;
	}
	for (const b of [...blocks]) {
		if (b.state === "hover") {
			b.y += (28 - b.y) * Math.min(1, dt * 16);
			b.x += (raft.x + seat(b.i, n) - b.x) * Math.min(1, dt * 22);
		}
		if (b.state === "fall" && clock >= b.delay) {
			b.vy -= 620 * dt;
			b.y += b.vy * dt;
			if (b.y <= DECK) {
				[b.y, b.state] = [DECK, "ride"];
				sound.play([{ kind: "knock", step: b.i }]);
			}
		}
		if (b.state === "sink") {
			b.vy -= (b.y > -8 ? 420 : 30) * dt;
			b.y += Math.max(b.vy, b.y > -8 ? -160 : -24) * dt;
			if (b.y < -30) blocks.splice(blocks.indexOf(b), 1);
		}
	}
	for (const b of [...bits]) {
		b.age += dt;
		b.vy += 190 * dt;
		b.x += b.vx * dt;
		b.y += b.vy * dt;
		if (b.age > b.life || b.y > 6) bits.splice(bits.indexOf(b), 1);
	}
	// The raft sits a third of the way in. With speed it runs ahead a little, and settles back when it stops.
	const rest = raft.x - Math.min(W * 0.3, 150) + clamp(raft.w - W * 0.62, 0, W * 0.22);
	const target = aim ?? rest;
	camera = phase === "show" && speed > 0 ? Math.max(camera, raft.x - W * 0.42) + (target - camera) * Math.min(1, dt * 6) * (camera < raft.x - W * 0.42 ? 0 : 1) : camera + (target - camera) * Math.min(1, dt * (calm ? 60 : 5));
	draw();
	requestAnimationFrame(tick);
}
const room = () => {
	const v = window.visualViewport;
	if (v && v.scale <= 1.01) $("game").style.height = v.height < innerHeight - 60 ? `${v.height}px` : "";
};
window.visualViewport?.addEventListener("resize", room);
lay(true);
phase = "start";
paint();
new ResizeObserver(fit).observe(canvas.parentElement!);
void document.fonts.ready.then(fit);
requestAnimationFrame(tick);
