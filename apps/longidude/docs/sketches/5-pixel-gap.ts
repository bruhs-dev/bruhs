// Sketch 5: Longidude in pixels, with something at stake. A long word has to reach the next island. A short word has to
// fit on the raft. Day 1's six questions, read by the game's own checker. Throwaway: the look and the loop are what's on trial.
import { letters, size } from "../../src/game/letters.ts";
import type { Question } from "../../src/game/question.ts";
import { read } from "../../src/game/read.ts";
import { Sound } from "../../src/world/sound.ts";
import { bruh, type Face } from "./5-bruh.ts";
import { clamp, col, type Ctx, dot, hash, mix, sheet } from "./5-ink.ts";
import { type Island, island, SIDE, STOPS, UP, WIDE } from "./5-islands.ts";
import { Weather } from "./5-weather.ts";

declare const ROUNDS: { question: Question; sizes: number[]; tip: string; ranked: string[] }[];
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------------- letters, five by seven, thickened by a pixel */
const FONT: Record<string, string> = {
	"%": "18190204081303", "+": "0004041F040400", "#": "0A0A1F0A1F0A0A", " ": "00000000000000",
	A: "0E11111F111111", B: "1E11111E11111E", C: "0E11101010110E", D: "1E11111111111E", E: "1F10101E10101F", F: "1F10101E101010", G: "0E11101711110F",
	H: "1111111F111111", I: "0E04040404040E", J: "0702020202120C", K: "11121418141211", L: "1010101010101F", M: "111B1515111111", N: "11191513111111",
	O: "0E11111111110E", P: "1E11111E101010", Q: "0E11111115120D", R: "1E11111E141211", S: "0F10100E01011E", T: "1F040404040404", U: "1111111111110E",
	V: "11111111110A04", W: "11111115151B11", X: "11110A040A1111", Y: "11110A04040404", Z: "1F01020408101F",
	0: "0E11131519110E", 1: "040C040404040E", 2: "0E11010204081F", 3: "1F02040201110E", 4: "02060A121F0202", 5: "1F101E0101110E", 6: "0608101E11110E", 7: "1F010204080808", 8: "0E11110E11110E", 9: "0E11110F01020C",
};
function glyph(g: Ctx, mark: string, x: number, y: number, c: string) {
	const rows = FONT[mark] ?? FONT[mark.normalize("NFD")[0] ?? ""] ?? FONT["0"]!;
	for (let r = 0; r < 7; r++) {
		const bits = Number.parseInt(rows.slice(r * 2, r * 2 + 2), 16);
		for (let b = 0; b < 5; b++) if (bits & (16 >> b)) dot(g, x + b, y + r, c, 2, 1);
	}
}

/* ---------------------------------------------------------------- the world */
const B = 14;
const WOODS = ["lychee", "durian", "dragonfruit", "pandan", "persimmon", "mangosteen"];
interface Block { x: number; y: number; vy: number; mark: string; wood: string; state: "hover" | "fall" | "sink" | "ride"; on: Raft; delay: number; floor: number; tilt: number; bob: number; age: number }
interface Spot extends Island { x: number; w: number; /** Flags passed so far. */ passed: number }
interface Raft { x: number; w: number }
interface Bit { x: number; y: number; vx: number; vy: number; age: number; life: number; c: string; size: number }

const spots: Spot[] = [];
const blocks: Block[] = [];
const bits: Bit[] = [];
const rings: { x: number; age: number }[] = [];
/** The raft being loaded or sailed is the last one. The others stay where they landed. */
const rafts: Raft[] = [];
const me = { x: -34, y: 0, face: "calm" as Face | "look", turn: 0, squash: 0 };
let camera = -60;
let aim: number | null = null;
let clock = 0;
let hour = 0;
/** The hour drawn, which catches up slowly. */
let shown = 0;
let [W, H, px, headroom, footroom] = [260, 290, 1.5, 60, 80];
const sound = new Sound();

/** Height of the walking line above the water. */
const DECK = 11;
const place = (x: number) => {
	const at = spots.length;
	spots.push({ x, passed: 0, ...island(STOPS[at % STOPS.length]!, at + 3, WOODS[(at * 5 + 3) % 6]!) });
};
place(-WIDE.home);

const drawn = new Map<number, HTMLCanvasElement>();
function raftArt(w: number) {
	const kept = drawn.get(w);
	if (kept) return kept;
	const [c, g] = sheet(w, 10);
	drawn.set(w, c);
	for (let x = 0; x < w; x++) {
		for (let y = 0; y < 5; y++) dot(g, x, y, col(y === 0 ? "persimmon-300" : y < 3 ? (hash(x >> 3, y) > 0.8 ? "persimmon-600" : "persimmon-500") : "persimmon-700"));
		if (x % 14 === 0) dot(g, x, 0, col("persimmon-800"), 1, 5);
	}
	for (let x = 2; x < w - 6; x += 12) {
		dot(g, x, 5, col("persimmon-800"), 8, 4);
		dot(g, x + 1, 6, col("persimmon-600"), 5, 1);
	}
	for (const x of [24, w - 5]) dot(g, x, -1, col("durian-300"), 2, 9);
	return c;
}

const wave = (x: number) => Math.round(Math.sin(clock * 1.7 + x * 0.045) * 1.2);

function splash(x: number, big: number) {
	for (let i = 0; i < big * 9; i++) bits.push({ x: x + (Math.random() - 0.5) * 10 * big, y: 0, vx: (Math.random() - 0.5) * 60 * big, vy: -40 - Math.random() * 55 * big, age: 0, life: 1.2, c: col(["blueberry-50", "blueberry-200", "blueberry-300"][i % 3]!), size: Math.random() > 0.6 ? 2 : 1 });
	rings.push({ x, age: 0 });
}
function sparkle(x: number, y: number, n = 14) {
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		bits.push({ x, y, vx: Math.cos(a) * (35 + (i % 3) * 18), vy: Math.sin(a) * (35 + (i % 3) * 18) - 25, age: 0, life: 0.7 + (i % 4) * 0.12, c: col(`${WOODS[i % 6]}-300`), size: 2 });
	}
}

/* ---- motion written as scripts: each yields until its next beat */
type Script = Generator<number | (() => boolean), void, unknown>;
const running: { script: Script; until: number | (() => boolean) }[] = [];
const run = (script: Script) => running.push({ script, until: 0 });
const pace = calm ? 0.15 : 1;
let late = 0;
function* hop(x: number, y: number, high: number, time: number): Script {
	const from = { x: me.x, y: me.y };
	// Quick hops in a run skip the crouch. Time a frame overshot is carried on, so a slow phone runs as fast as a quick one.
	const quick = time <= 0.13;
	time *= pace;
	if (!quick) {
		me.squash = 0.2;
		yield 0.05 * pace;
	}
	const t0 = clock - late;
	late = 0;
	while (clock - t0 < time) {
		const t = (clock - t0) / time;
		me.x = mix(from.x, x, t);
		me.y = mix(from.y, y, t) + Math.sin(t * Math.PI) * high;
		me.squash = -0.07 * Math.cos(t * Math.PI) ** 2;
		yield 0;
	}
	[me.x, me.y, me.squash] = [x, y, quick ? 0.1 : 0.24];
	late = quick ? Math.min(clock - t0 - time, 0.08) : 0;
	if (!quick) yield 0.05 * pace;
	me.squash = 0;
}

/* ---------------------------------------------------------------- where an answer ranks */
interface Rank { name: string; better: number; of: number; /** How much of the list it beats or matches, from 1 to 100. Only a word nothing beats gets 100. */ points: number; letters: number }
const said: (Rank | null)[] = ROUNDS.map(() => null);
function rankOf(name: string): Rank {
	const { sizes, question } = now();
	const mine = size(name);
	const better = sizes.filter((s) => (question.long ? s > mine : s < mine)).length;
	return { name, better, of: sizes.length, points: better ? clamp(Math.round(100 - (100 * better) / sizes.length), 1, 99) : 100, letters: mine };
}
/** A flag for each quarter of the list beaten. The last one passed is the rating. */
const FLAGS = [
	{ points: 25, cloth: "persimmon", rating: "OK" },
	{ points: 50, cloth: "pandan", rating: "Good" },
	{ points: 75, cloth: "dragonfruit", rating: "Great" },
	{ points: 100, cloth: "durian", rating: "Perfect" },
];
const passed = (points: number) => FLAGS.filter((flag) => points >= flag.points).length;
const flagAt = (spot: Spot, i: number) => spot.x + 20 + ((Math.min(spot.w, 232) - 48) * (i + 1)) / FLAGS.length;
/** How far along an island a score reaches, from the shore at 0 to the last flag at 100. */
const reach = (spot: Spot, points: number) => mix(spot.x + 20, flagAt(spot, FLAGS.length - 1) + 5, points / 100);
/** What floats over the Bruh while he runs. */
let tag = "";
function writing(k: Ctx, text: string, x: number, y: number, c: string, grow = 1) {
	const [art, a] = sheet(text.length * 7 + 1, 7);
	[...text].forEach((mark, i) => glyph(a, mark, i * 7, 0, c));
	k.imageSmoothingEnabled = false;
	k.drawImage(art, Math.round(x), Math.round(y), art.width * grow, 7 * grow);
}
/** Runs along an island in short hops. */
function* along(to: number, each?: (x: number) => void): Script {
	const far = to - me.x;
	const hops = Math.max(1, Math.ceil(Math.abs(far) / 17));
	for (let i = 0; i < hops; i++) {
		const x = me.x + (to - me.x) / (hops - i);
		yield* hop(x, DECK, 5, 0.1);
		each?.(x);
	}
}

/* ---------------------------------------------------------------- the round */
let index = 0;
let phase: "ask" | "show" | "told" | "over" = "ask";
let total = 0;
/** On the new island, so the camera can settle on all of it. */
let ashore = true;
/** The Bruh is still getting into place. A quick answer waits for it. */
let arriving = false;
const right = () => spots.at(-1)!.x + spots.at(-1)!.w;
const now = () => ROUNDS[index]!;
/** The raft: a stretch of deck for the Bruh, then a place for each letter. It grows as the word does. */
const SEAT = 26;
const deck = (n: number) => SEAT + n * B + 4;

function ready() {
	phase = "ask";
	ashore = false;
	aim = null;
	const x = right();
	const raft = { x: x + 3, w: deck(0) };
	rafts.push(raft);
	arriving = true;
	run(
		(function* () {
			tag = "";
			yield* along(x - 15);
			yield* hop(raft.x + 12, DECK, 12, 0.35);
			sound.play([{ kind: "creak" }]);
			rings.push({ x: raft.x + 13, age: 0 });
			me.face = "look";
			arriving = false;
		})(),
	);
	paint();
}

function type(text: string) {
	const raft = rafts.at(-1)!;
	const marks = letters(text).slice(0, 34);
	const hovering = blocks.filter((b) => b.state === "hover");
	hovering.slice(marks.length).forEach((b) => blocks.splice(blocks.indexOf(b), 1));
	marks.forEach((mark, i) => {
		const b = hovering[i];
		if (b) b.mark = mark;
		else blocks.push({ x: raft.x + SEAT + i * B, y: 34, vy: 0, mark, wood: WOODS[index % 6]!, state: "hover", on: raft, delay: 0, floor: DECK, tilt: 0, bob: i, age: 0 });
	});
	raft.w = deck(marks.length);
	me.face = "look";
	const end = raft.x + raft.w;
	aim = end > view().x + W - 24 ? end - W + 24 : null;
	paint();
}

/** Sails to the next island, which stays out of sight until now so that nothing gives away how long is long enough. */
function* sail(word: Block[]): Script {
	const raft = rafts.at(-1)!;
	const edge = Math.max(raft.x + raft.w, camera + W);
	place(edge + SIDE + 40);
	const goal = spots.at(-1)!;
	sound.play([{ kind: "creak" }]);
	yield 0.15 * pace;
	const [from, t0] = [raft.x, clock];
	const go = goal.x - raft.w - from;
	const time = clamp(go / 170, 1.1, 1.7) * pace;
	let puff = 0;
	while (raft.x < from + go) {
		const t = clamp((clock - t0) / time);
		const by = from + go * (t * t * (3 - 2 * t)) - raft.x;
		raft.x += by;
		me.x += by;
		for (const b of word) b.x += by;
		if (t === 1) break;
		if (clock > puff) {
			puff = clock + 0.12;
			bits.push({ x: raft.x - 2, y: 0, vx: -18, vy: -14, age: 0, life: 0.5, c: col("blueberry-100"), size: 2 });
		}
		yield 0;
	}
	rings.push({ x: goal.x, age: 0 });
	// Over the letters one at a time, so a long word feels long.
	for (const [i, b] of word.entries()) {
		yield* hop(b.x + 7, DECK + B, 6, Math.min(0.08, 1.1 / word.length));
		sound.play([{ kind: "knock", step: i }]);
	}
	yield* hop(goal.x + 20, DECK, 14, 0.34);
	ashore = true;
}

function* lay(name: string): Script {
	yield () => !arriving;
	const { question } = now();
	const word = blocks.filter((b) => b.state === "hover");
	me.face = "look";
	aim = null;
	for (const [i, b] of word.entries()) {
		b.state = "fall";
		b.delay = clock + i * Math.min(0.05, 0.6 / word.length) * pace;
	}
	yield () => word.every((b) => b.state === "ride");
	yield* sail(word);
	const goal = spots.at(-1)!;
	const rank = rankOf(name);
	// Now the ranking: each flag he passes lights up, and he stops where the answer stands.
	const stop = reach(goal, rank.points);
	const start = me.x;
	yield* along(stop, (x) => {
		while (goal.passed < passed(rank.points) && x >= flagAt(goal, goal.passed) - 1) {
			sparkle(flagAt(goal, goal.passed) + 10, -DECK - 30, 8);
			sound.play([{ kind: "knock", step: 6 + goal.passed * 3 }]);
			goal.passed += 1;
		}
		tag = `+${Math.round(mix(0, rank.points, clamp((x - start) / Math.max(1, stop - start))))}`;
	});
	tag = `+${rank.points}`;
	if (goal.passed) sparkle(me.x, -DECK - 20, rank.better ? 14 : 26);
	sound.play([{ kind: "pop" }]);
	me.face = goal.passed ? "joy" : "calm";
	const { better, of } = rank;
	const way = question.long ? "longer" : "shorter";
	const stands = better === 0 ? `Nothing on our list is ${way}.` : `${better.toLocaleString("en")} of ${of.toLocaleString("en")} are ${way}.`;
	const rating = goal.passed ? `${FLAGS[goal.passed - 1]!.rating}!` : question.long ? "A short one." : "A long one.";
	told(rank, `${rating} ${stands}`, goal.passed ? "good" : "");
}

/** Skipping still gets him there, on a bare raft, for nothing. */
function* skip(): Script {
	yield () => !arriving;
	yield* sail([]);
	tag = "+0";
	me.face = "calm";
	const { tip } = now();
	told(null, `${tip} would have scored ${rankOf(tip).points}.`, "");
}
function told(rank: Rank | null, text: string, kind: string) {
	said[index] = rank;
	total += rank?.points ?? 0;
	hour += 1 / ROUNDS.length;
	phase = "told";
	say(text, kind);
	paint();
}

/* ---------------------------------------------------------------- the words around it */
let open = false;
const pip = (i: number) => (said[i] ? ["weak", "ok", "good", "great", "perfect"][passed(said[i].points)]! : "skipped");
/** The three best answers, then the player's own among the names people know. */
function ranking() {
	const { ranked, question, sizes } = now();
	const mine = said[index];
	const better = (name: string) => sizes.filter((s) => (question.long ? s > size(name) : s < size(name))).length;
	const rows: { name: string; mine?: boolean; cut?: boolean }[] = ranked.slice(0, 3).map((name) => ({ name }));
	if (mine) {
		const others = ranked.filter((name) => name !== mine.name);
		const ahead = others.filter((name) => (question.long ? size(name) > mine.letters : size(name) < mine.letters)).slice(-2);
		const behind = others.filter((name) => (question.long ? size(name) <= mine.letters : size(name) >= mine.letters));
		const near = [...ahead.map((name) => ({ name })), { name: mine.name, mine: true }, ...behind.slice(0, ahead.length ? 2 : 4).map((name) => ({ name }))];
		const top = rows.filter(({ name }) => !near.some((row) => row.name === name) && better(name) <= better(near[0]!.name));
		rows.splice(0, rows.length, ...top, ...near.map((row, i) => ({ ...row, cut: i === 0 && top.length > 0 && better(row.name) > top.length })));
	}
	return rows.map((row) => ({ ...row, place: `#${better(row.name) + 1}`, letters: size(row.name) }));
}
function list() {
	const day = phase === "over";
	const items = day
		? ROUNDS.map((r, i) => ({ cells: [said[i]?.name ?? "Skipped", said[i] ? `${said[i]!.points}` : "0"] }))
		: ranking().map((row) => ({ mine: row.mine, cut: row.cut, cells: [row.place, row.name, `${row.letters} letters`] }));
	$("rows").replaceChildren(...items.map((item) => {
		const li = document.createElement("li");
		if ("mine" in item && item.mine) li.dataset.mine = "";
		if ("cut" in item && item.cut) li.dataset.cut = "";
		li.append(...item.cells.map((cell) => Object.assign(document.createElement("span"), { textContent: cell })));
		return li;
	}));
	if (day) $("list").dataset.day = "";
	else delete $("list").dataset.day;
}
let tone = "";
const say = (text: string, kind = "") => {
	$("note").textContent = text;
	tone = kind;
};
function paint() {
	const { question } = now();
	const typed = blocks.filter((b) => b.state === "hover").length;
	const field = $<HTMLInputElement>("answer");
	const best = said.filter((rank) => rank).sort((a, b) => b!.points - a!.points || b!.of - a!.of)[0];
	$("title").textContent = phase === "over" ? `${total} of ${ROUNDS.length * 100}` : question.title;
	$("rule").textContent = phase === "over" ? (best ? `Your best was ${best.name}.` : "") : index === 0 ? "Your word is your raft." : "";
	$("rule").hidden = !$("rule").textContent;
	$("count").textContent = phase === "ask" && typed ? `${typed} ${typed === 1 ? "letter" : "letters"}` : "";
	$("score").textContent = phase === "over" ? "" : String(total);
	$("pips").innerHTML = ROUNDS.map((_, i) => `<i ${i < index || phase === "told" && i === index || phase === "over" ? `data-is="${pip(i)}"` : i === index ? `data-is="now"` : ""}></i>`).join("");
	$("note").dataset.kind = tone;
	$("note").hidden = !$("note").textContent;
	document.body.dataset.phase = phase;
	const done = phase === "told" || phase === "over";
	if (!done) open = false;
	$("more").hidden = !done;
	$("more").textContent = open ? "Hide list" : phase === "over" ? "Your words" : "Ranking";
	$("more").setAttribute("aria-expanded", String(open));
	$("list").hidden = !open;
	if (open) list();
	$("go").textContent = phase === "ask" || phase === "show" ? "Set sail" : phase === "over" ? "Play it again" : index === ROUNDS.length - 1 ? "Finish" : "Next";
	field.placeholder = question.one.length > 9 ? "Your answer" : `Name ${/^[aeiou]/i.test(question.one) ? "an" : "a"} ${question.one}`;
	fit();
}
$("form").addEventListener("submit", (event) => {
	event.preventDefault();
	sound.start();
	const field = $<HTMLInputElement>("answer");
	if (phase === "over") return location.reload();
	if (phase === "show") return;
	if (phase === "told") {
		say("");
		if (index === ROUNDS.length - 1) {
			phase = "over";
			tag = "";
			open = innerHeight > 600;
			me.face = "joy";
			sound.play([{ kind: "end" }]);
			for (let i = 0; i < 4; i++) setTimeout(() => sparkle(me.x + (i - 1.5) * 34, -70 - (i % 2) * 24, 18), i * 240);
			return paint();
		}
		index += 1;
		ready();
		field.focus({ preventScroll: true });
		return;
	}
	const got = read(now().question, field.value);
	if (got.kind === "empty") return;
	if (got.kind === "say") {
		say(got.text);
		if (got.sinks) {
			for (const b of blocks.filter((x) => x.state === "hover")) {
				b.state = "sink";
				b.vy = -20;
			}
			rafts.at(-1)!.w = deck(0);
			aim = null;
			splash(rafts.at(-1)!.x + SEAT + 30, 1.6);
			sound.play([{ kind: "splash" }]);
			field.value = "";
			me.face = "fear";
		}
		return paint();
	}
	type(got.name);
	phase = "show";
	field.value = "";
	say("");
	paint();
	run(lay(got.name));
});
$("answer").addEventListener("input", () => {
	const field = $<HTMLInputElement>("answer");
	if (phase !== "ask") return void (field.value = "");
	say("");
	type(field.value);
});
$("stuck").addEventListener("click", () => {
	if (phase !== "ask") return;
	type("");
	phase = "show";
	say("");
	paint();
	run(skip());
});
$("sound").addEventListener("click", () => {
	sound.on = !sound.on;
	sound.start();
	$("sound").textContent = sound.on ? "Turn sound off" : "Turn sound on";
});
$("more").addEventListener("click", () => {
	open = !open;
	paint();
});
for (const id of ["go", "stuck", "sound", "more"]) $(id).addEventListener("pointerdown", (event) => event.preventDefault());

/* ---------------------------------------------------------------- drawing */
const canvas = $<HTMLCanvasElement>("scene") as unknown as HTMLCanvasElement;
const g = canvas.getContext("2d")!;
let [layer, L] = sheet(1, 1);
const weather = new Weather();
let S = 200;
let horizon = 160;

function fit() {
	const frame = canvas.parentElement!;
	const [cw, ch] = [frame.clientWidth, frame.clientHeight];
	const ratio = devicePixelRatio || 1;
	const step = cw > 900 ? 3 : cw > 560 ? 2 : 1.5;
	px = Math.max(1, Math.round(step * ratio)) / ratio;
	const [w, h] = [Math.ceil(cw / px), Math.ceil(ch / px)];
	headroom = $("head").offsetHeight / px;
	footroom = $("foot").offsetHeight / px;
	const s = Math.round(Math.max(headroom + 58, Math.min(h - footroom - 16, h * 0.7)));
	if (w === W && h === H && s === S && canvas.width === W) return;
	[W, H, S] = [w, h, s];
	horizon = S - 34;
	canvas.width = W;
	canvas.height = H;
	canvas.style.width = `${W * px}px`;
	canvas.style.height = `${H * px}px`;
	[layer, L] = sheet(W, H + 40);
	weather.fit(W, H, horizon);
}

function view() {
	const goal = spots.at(-1)!;
	// Once ashore the whole island is in view, with as much of the word behind it as fits.
	const land = goal.x - Math.max(16, Math.min((W - goal.w) * 0.6, W * 0.4));
	if (ashore) return { x: land };
	const raft = rafts.at(-1)!;
	if (phase === "ask") return { x: raft.x - Math.max(50, (W - 200) / 2) };
	const x = me.x - Math.max(44, (W - raft.w) * 0.4);
	return { x: goal.x > raft.x ? Math.min(x, land) : x };
}

function drawBlock(k: Ctx, b: Block, sx: number, sy: number) {
	const c = (n: number) => col(`${b.wood}-${n}`);
	dot(k, sx, sy, col("longan-950"), B, B);
	dot(k, sx + 1, sy + 1, c(300), B - 2, B - 2);
	dot(k, sx + 1, sy + 1, c(100), B - 2, 1);
	dot(k, sx + 1, sy + 1, c(100), 1, B - 3);
	dot(k, sx + 1, sy + B - 3, c(500), B - 2, 2);
	dot(k, sx + B - 2, sy + 2, c(500), 1, B - 4);
	glyph(k, b.mark, sx + 4, sy + 3, col("longan-950"));
}

function draw() {
	shown += (hour - shown) * 0.02;
	const at = Math.round(camera);
	weather.light(shown);
	weather.sky(g, clock, camera, headroom);
	/* three gulls */
	for (let i = 0; i < 3; i++) {
		const x = ((clock * 9 + i * 13) % (W + 90)) - 40;
		const y = headroom + 20 + i * 5 + Math.sin(clock + i) * 3;
		const flap = Math.sin(clock * 7 + i * 2) > 0 ? 1 : 0;
		dot(g, x, y, col("mangosteen-950"), 2, 1);
		dot(g, x - 3, y - flap, col("mangosteen-950"), 3, 1);
		dot(g, x + 2, y - flap, col("mangosteen-950"), 3, 1);
	}
	weather.sea(g, calm ? 0 : clock, camera, spots, S);
	/* everything at the front, drawn once more upside down in the water */
	L.clearRect(0, 0, W, H + 40);
	const X = (x: number) => Math.round(x - at);
	for (const s of spots) {
		if (s.x - at > W || s.x + s.w - at < -20) continue;
		L.drawImage(s.art, X(s.x) - SIDE, S - DECK - UP);
		s.live?.(L, X(s.x), S - DECK, calm ? 0 : clock, weather.night);
	}
	for (const s of spots.slice(1)) for (const [i, flag] of FLAGS.entries()) {
		const x = X(flagAt(s, i));
		if (x < -40 || x > W) continue;
		const lit = i < s.passed;
		const foot = S - DECK;
		const c = (n: number) => col(lit ? `${flag.cloth}-${n}` : `rambutan-${n}`);
		const flap = calm ? 0 : Math.floor(clock * 5 + i) % 2;
		dot(L, x - 1, foot - 35, col("longan-950"), 4, 35);
		dot(L, x, foot - 34, col("persimmon-400"), 2, 34);
		dot(L, x + 2, foot - 34, col("longan-950"), 25, 13);
		dot(L, x + 2, foot - 33, c(lit ? 300 : 300), 24, 11);
		dot(L, x + 2, foot - 33, c(100), 24, 1);
		dot(L, x + 2, foot - 23, c(500), 24, 1);
		if (flap) dot(L, x + 26, foot - 34, col("longan-950"), 1, 13);
		writing(L, String(flag.points), x + (flag.points > 99 ? 4 : 7), foot - 31, col("longan-950"));
	}
	for (const r of rafts) if (X(r.x) < W && X(r.x + r.w) > 0) L.drawImage(raftArt(r.w), X(r.x), S - DECK + wave(r.x));
	for (const b of blocks) {
		const lift = b.state === "hover" ? Math.round(Math.sin(clock * 3 + b.bob * 0.6) * 1.5) + 4 : b.state === "ride" ? -wave(b.on.x) : 0;
		drawBlock(L, b, X(b.x), Math.round(S - b.y - B - lift));
	}
	/* the Bruh */
	const under = rafts.at(-1)!;
	const deckBob = me.x > under.x && me.x < under.x + under.w && me.y >= DECK ? wave(under.x) : 0;
	const breathe = me.squash === 0 ? Math.round(Math.sin(clock * 2.6) * 0.6) * 0.035 : 0;
	const feet = S - me.y + deckBob;
	const blink = hash(Math.floor(clock * 6)) > 0.955;
	const face: Face = me.face === "look" ? "calm" : me.face;
	bruh(L, col, X(me.x), Math.round(feet), { face: blink && face === "calm" ? "shut" : face, squash: me.squash + breathe, wet: false, turn: me.turn });
	weather.mirror(g, layer, S, calm ? 0 : clock);
	g.drawImage(layer, 0, 0, W, S + 3, 0, 0, W, S + 3);
	/* foam where things meet the water */
	const foam = (x: number, w: number) => {
		if (x - at > W || x + w - at < 0) return;
		for (let i = -3; i < w + 3; i += 1) if (hash(Math.floor((x + i) / 3), Math.floor(clock * 2)) > 0.32) dot(g, X(x + i), S + 2 + (hash(Math.floor((x + i) / 3)) > 0.5 ? 1 : 0), col("blueberry-50"));
	};
	for (const s of spots) foam(s.x, s.w);
	for (const r of rafts) foam(r.x, r.w);
	for (const r of rings) {
		const w = 6 + r.age * 46;
		for (const s of [-1, 1]) dot(g, X(r.x) + s * w, S + 4 + r.age * 3, col("blueberry-100"), Math.max(1, Math.round(6 * (1 - r.age))), 1);
	}
	/* sparks and splashes, kept off the numbers so a stray pixel never turns one number into another */
	const flags = spots.slice(1).flatMap((s) => FLAGS.map((_, i) => X(flagAt(s, i))));
	for (const b of bits) {
		const [x, y] = [X(b.x), S + b.y];
		const above = S - DECK - y;
		if (above > 20 && above < 36 && flags.some((f) => x > f && x < f + 27)) continue;
		dot(g, x, y, b.c, b.size, b.size);
	}
	if (tag && !open) {
		const wide = (tag.length * 7 - 1) * 2;
		const x = Math.round(clamp(X(me.x) - wide / 2, 8, W - wide - 10));
		const y = S - me.y - 66;
		dot(g, x - 6, y - 5, col("durian-200"), wide + 13, 25);
		dot(g, x - 4, y - 3, col("longan-950"), wide + 9, 21);
		writing(g, tag, x, y, col("durian-200"), 2);
	}
}

/* ---------------------------------------------------------------- time */
let last = performance.now();
function tick(time: number) {
	const dt = Math.min(0.08, (time - last) / 1000);
	last = time;
	clock += dt;
	// The head turns to where it is going, by the logo's own right-facing variant.
	me.turn += ((me.face === "look" ? 0.7 : 0) - me.turn) * Math.min(1, dt * 9);
	for (const r of [...running]) {
		if (typeof r.until === "number" ? clock < r.until : !r.until()) continue;
		const step = r.script.next();
		if (step.done) running.splice(running.indexOf(r), 1);
		else r.until = typeof step.value === "number" ? clock + step.value : step.value;
	}
	for (const b of [...blocks]) {
		b.age += dt;
		b.tilt = Math.max(0, b.tilt - dt * 14);
		if (b.state === "hover") b.y += (26 - b.y) * Math.min(1, dt * 16);
		if (b.state === "fall" && clock >= b.delay) {
			b.vy -= 620 * dt;
			b.y += b.vy * dt;
			if (b.y <= b.floor) {
				b.y = b.floor;
				b.tilt = 3;
				b.state = "ride";
				sound.play([{ kind: "knock", step: b.bob }]);
			}
		}
		if (b.state === "sink") {
			b.vy -= (b.y > -8 ? 420 : 30) * dt;
			b.y += Math.max(b.vy, b.y > -8 ? -160 : -24) * dt;
			if (b.y < -40) blocks.splice(blocks.indexOf(b), 1);
		}
	}
	for (const b of [...bits]) {
		b.age += dt;
		b.vy += 190 * dt;
		b.x += b.vx * dt;
		b.y += b.vy * dt;
		if (b.age > b.life || b.y > 6) bits.splice(bits.indexOf(b), 1);
	}
	for (const r of [...rings]) if ((r.age += dt * 1.3) > 1) rings.splice(rings.indexOf(r), 1);
	const target = aim ?? view().x;
	camera += (target - camera) * Math.min(1, dt * (calm ? 60 : 4.5));
	draw();
	requestAnimationFrame(tick);
}
new ResizeObserver(fit).observe(canvas.parentElement!);
const room = () => {
	const v = window.visualViewport;
	if (v && v.scale <= 1.01) $("game").style.height = v.height < innerHeight - 60 ? `${v.height}px` : "";
};
window.visualViewport?.addEventListener("resize", room);
ready();
fit();
camera = view().x;
// Fonts change the height of the words, and so where the sea sits.
void document.fonts.ready.then(fit);
requestAnimationFrame(tick);
