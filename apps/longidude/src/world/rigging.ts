import { clamp, col, type Ctx, dot, hash, mix, sheet } from "./ink.ts";
import { glyph } from "./glyphs.ts";
import type { Afloat, Stage } from "./lands.ts";
import { trim } from "./trim.ts";

/** What the raft is made of, and what floats past it. These draw, and keep nothing but finished tiles. */

/** A letter's side, as a block. */
export const B = 14;
/** How long the first float is, where the Bruh sits. */
export const SEAT = 27;
/** How high the deck is over the water. */
export const DECK = 11;
/** What a letter looks like. */
export interface Letter { mark: string; wood: string; /** Going east a letter is a sail: how full, how tall, and whether it has the rating's color yet. */ puff: number; tall: number; dyed: boolean; /** Dyed two steps darker, so its letter stands out on the start screen. */ deep?: boolean }
export interface Rigged { /** From furled, 0, to set, 1. */ sail: number; puff: number; cloth: string; speed: number }

export interface Art { art: HTMLCanvasElement; data: Uint32Array; w: number; h: number }
/** Its pixels are only read if a letter forms from them or falls into them. Most shapes of a sail never do either. */
function finished(art: HTMLCanvasElement, k: Ctx, w: number, h: number): Art {
	let data: Uint32Array | undefined;
	return { art, w, h, get data() { return (data ??= new Uint32Array(k.getImageData(0, 0, w, h).data.buffer)); } };
}
const tiles = new Map<string, Art>();
export function tiled(b: Letter): Art {
	const key = b.wood + b.mark;
	const kept = tiles.get(key);
	if (kept) return kept;
	const [art, k] = sheet(B, B, true);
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
	if (b.mark) { glyph(k, b.mark, 5, 3, c(200)); glyph(k, b.mark, 4, 2, ink); }
	const made = finished(art, k, B, B);
	tiles.set(key, made);
	return made;
}

/** One float: a log's cut end under a board, with rope round it. */
const floats = new Map<number, HTMLCanvasElement>();
export function float(w: number) {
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
/** A small square sail on its own mast with a letter on it, seen side on. It bellies out as it fills. The cloth can be
 * had without its mast, because a full sail hangs in front of the next one's. */
export function sailed(b: Letter, cloth = false): Art {
	const [full, tall] = [Math.round(clamp(b.puff, 0, 7)), Math.round(b.tall)];
	const key = `${b.wood}${b.mark}${full}${tall}${b.dyed}${b.deep ?? false}${cloth}`;
	const kept = tiles.get(key);
	if (kept) return kept;
	const w = 22;
	const [art, k] = sheet(w, tall, true);
	const ink = col("longan-950");
	if (!cloth) k.drawImage(mast(tall), 0, 0);
	const rows = tall - 9;
	const belly = (y: number) => full * Math.sin(Math.PI * (0.06 + 0.88 * (y / rows)));
	const hem = [300, 400, 400, 500, 600].map((n) => `${b.wood}-${n}`);
	const plain = b.deep ? hem : b.dyed ? [100, 200, 300, 400, 500].map((n) => `${b.wood}-${n}`) : ["rambutan-50", "rambutan-50", "rambutan-100", "rambutan-200", "rambutan-300"];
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
	if (b.mark) glyph(k, b.mark, Math.round(2 + belly(middle) * 0.7) + 3, middle, ink);
	const made = finished(art, k, w, tall);
	tiles.set(key, made);
	return made;
}
const masts = new Map<number, HTMLCanvasElement>();
export function mast(tall: number) {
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
export function flag(L: Ctx, x: number, foot: number, raft: Rigged, clock: number, calm: boolean) {
	dot(L, x, foot - 46, col("persimmon-950"), 3, 46);
	dot(L, x, foot - 46, col("persimmon-600"), 2, 46);
	dot(L, x, foot - 46, col("persimmon-400"), 1, 46);
	const pole = trim()?.pole;
	if (pole) for (let up = 1; up <= 46; up++) for (let i = 0; i < 3; i++) dot(L, x + i, foot - up, col(pole(up, i)));
	dot(L, x - 1, foot - 49, col("durian-400"), 5, 3);
	dot(L, x, foot - 49, col("durian-200"), 2, 1);
	const cloth = raft.cloth === "rambutan" ? "persimmon" : raft.cloth;
	for (let i = 0; i < 20; i++) {
		const wag = calm ? 0 : Math.sin(clock * (5 + raft.speed * 0.02) - i * 0.42);
		const y = foot - 45 + Math.round(wag * Math.min(2, i / 6));
		const high = i > 16 ? 8 - (i - 16) * 2 : 11;
		dot(L, x - 1 - i, y + ((11 - high) >> 1), col(`${cloth}-${wag > 0.5 ? 500 : wag < -0.4 ? 300 : 400}`), 1, high);
	}
}
export function mainsail(L: Ctx, x: number, foot: number, raft: Rigged, clock: number, calm: boolean) {
	const tall = 72;
	const top = foot - tall;
	const lean = Math.round(raft.puff * 1.6);
	const mast = (up: number) => x + Math.round((up / tall) ** 2 * lean);
	const pole = trim()?.pole;
	for (let up = 0; up < tall; up++) { dot(L, mast(up), foot - up, col("persimmon-950"), 4, 1); dot(L, mast(up), foot - up, col(up % 9 === 0 ? "persimmon-800" : "persimmon-600"), 3, 1); dot(L, mast(up), foot - up, col("persimmon-400")); if (pole) for (let i = 0; i < 3; i++) dot(L, mast(up) + i, foot - up, col(pole(up, i))); }
	const tip = mast(tall);
	// A pennant that streams with the wind over the deck.
	for (let i = 0; i < 17; i++) {
		const sway = calm ? 0 : Math.round(Math.sin(clock * (6 + raft.speed * 0.02) - i * 0.5) * Math.min(2, i / 5));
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
		const shake = calm ? 0 : Math.sin(clock * 11 - v * 7) * (0.5 + clamp(raft.speed / 260) * 0.8) * raft.sail;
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
export const lampPost = (L: Ctx, x: number, foot: number) => {
	dot(L, x, foot - 17, col("longan-950"), 1, 17);
	dot(L, x - 2, foot - 23, col("longan-950"), 5, 7);
	dot(L, x - 1, foot - 22, col("durian-200"), 3, 5);
	dot(L, x, foot - 21, col("durian-50"), 1, 3);
};
const written = new Map<string, HTMLCanvasElement>();
function writing(k: Ctx, text: string, x: number, y: number, c: string, grow = 1) {
	const key = text + c;
	let art = written.get(key);
	if (!art) {
		const [made, a] = sheet(text.length * 7 + 1, 7, true);
		[...text].forEach((mark, i) => glyph(a, mark, i * 7, 0, c));
		written.set(key, (art = made));
	}
	k.imageSmoothingEnabled = false;
	k.drawImage(art, Math.round(x), Math.round(y), art.width * grow, 7 * grow);
}
let board = { text: "", w: 0, h: 0, data: new Uint32Array(0) };
export function signed(text: string) {
	if (board.text === text) return board;
	const [w, h] = [(text.length * 7 - 1) * 2 + 13, 25];
	const [, k] = sheet(w, h, true);
	dot(k, 0, 0, col("durian-200"), w, h);
	dot(k, 2, 2, col("longan-950"), w - 4, h - 4);
	writing(k, text, 6, 5, col("durian-200"), 2);
	return (board = { text, w, h, data: new Uint32Array(k.getImageData(0, 0, w, h).data.buffer) });
}
/** A buoy every hundred points, with how far round the world it is. */
export function buoy(k: Ctx, x: number, y: number, text: string, clock: number, rock = 0) {
	const tip = Math.round(Math.sin(clock * 1.2 + x) * 1.2 + rock);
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
export function adrift(L: Ctx, what: Afloat, x: number, y: number, n: number, clock: number, light: Stage["light"]) {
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
	} else if (what === "turtle") {
		const row = Math.sin(clock * 2 + n) > 0 ? 1 : 0;
		d(-9, 1 - row, "pandan-600", 4, 2); d(5, row, "pandan-600", 4, 2); d(-6, 0, "pandan-950", 13, 3); d(-5, -3, "pandan-800", 11, 4); d(-3, -4, "pandan-600", 7, 2); d(-4, -2, "durian-500", 3, 2); d(0, -3, "durian-500", 3, 2); d(4, -1, "durian-500", 2, 1); d(7, -3, "pandan-500", 4, 4); d(9, -2, "longan-950");
	} else if (what === "leaf") {
		d(-10, 0, "persimmon-800", 19, 2); d(-9, -1, "persimmon-600", 17, 2); d(-11, -3, "durian-500", 4, 3); d(6, -3, "durian-500", 5, 3); d(-7, -1, "durian-400", 13, 1); d(10, -4, "longan-800", 3, 2);
	} else if (what === "lotus") {
		d(-10, 0, "pandan-800", 20, 3); d(-9, -1, "pandan-500", 18, 2); d(-6, -4, "dragonfruit-200", 12, 3); d(-4, -7, "rambutan-50", 8, 5); d(-7, -5, "dragonfruit-100", 2, 2); d(5, -5, "dragonfruit-100", 2, 2); d(-1, -8, "dragonfruit-100", 2, 3); d(-2, -4, "durian-300", 4, 1);
	} else if (what === "plank") {
		d(-14, 0, "persimmon-950", 29, 3); d(-14, -1, "persimmon-800", 27, 2); d(-14, -2, "persimmon-600", 27, 1); d(-9, -5, "persimmon-700", 3, 5); d(4, -2, "longan-950", 1, 2);
		if (n % 2) { d(-2, -8, "persimmon-700", 9, 7); d(-2, -8, "persimmon-500", 9, 1); d(-2, -5, "longan-900", 9, 1); }
	} else if (what === "star") {
		for (const [dy, w] of [[-8, 1], [-7, 1], [-6, 3], [-5, 11], [-4, 9], [-3, 7], [-2, 7], [-1, 9], [0, 3]] as const) d(-(w >> 1), dy, dy < -5 ? "durian-200" : dy < -2 ? "durian-300" : "durian-400", w, 1);
		d(-1, -5, "rambutan-50", 2, 2);
		light(x, y - 3, 28, 0.5 + Math.sin(clock * 1.7 + n) * 0.12, col("durian-300"));
	} else {
		const beat = Math.sin(clock * 2.2 + n) > 0 ? 1 : 0;
		d(-5 - beat, 0, "blueberry-300", 10 + beat * 2, 4); d(-4, -2, "blueberry-200", 8, 3); d(-3, -2, "pandan-200", 4, 1); d(-4, 4, "blueberry-500", 1, 5 - beat); d(-1, 4, "blueberry-500", 1, 7 - beat); d(3, 4, "blueberry-500", 1, 4);
		light(x, y + 1, 30, 0.6 + beat * 0.12, col("blueberry-300"));
	}
}
