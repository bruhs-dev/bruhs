/** Round 8: two ways to make the start screen's controls and the map part of the picture. A sketch, not the game. */
import "./8-dress.ts";
import { bruh } from "../../src/world/bruh.ts";
import { bayer, clamp, col, type Ctx, dot, hash, sheet } from "../../src/world/ink.ts";
import { fruit } from "../../src/world/fruit.ts";
import { LANDS } from "../../src/world/lands.ts";
import { B, float, mast, sailed, tiled } from "../../src/world/rigging.ts";
import { COURSE, degreesOf, type LandName, landOf, legOf, NAMES, STARTS, type Way } from "../../src/game/lands.ts";
import { launch } from "../../src/world/voyage.ts";
import { BASE, mini, SIZE, tinyRaft } from "./8-minis.ts";
void bruh; void fruit;

interface State { day: number; east: number; west: number; total: number; lines: Record<Way, string>; crate: boolean; note: string }
const STATES: Record<string, State> = {
	now: { day: 1, east: 50, west: 0, total: 15, lines: { west: "Fewest letters", east: "Question 2 of 6" }, crate: false, note: "Day 1" },
	later: { day: 24, east: 402, west: 255, total: 3312, lines: { west: "Fewest letters", east: "Most letters" }, crate: true, note: "Day 24, streak 9" },
};
let state = STATES["now"]!;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = <T extends Element>(q: string, from: ParentNode = document) => from.querySelector(q) as T;
const pen = (c: HTMLCanvasElement, w: number, h: number) => { if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const k = c.getContext("2d")!; k.imageSmoothingEnabled = false; return k; };

/* ---------------------------------------------------------------- the planet */
const RING: { deg: number; way: Way; leg: number; name: LandName }[] = [];
for (const way of ["east", "west"] as const) for (let leg = way === "east" ? 0 : 1; leg < 7; leg++) {
	if (leg === 6 && way === "west") continue;
	const from = degreesOf(STARTS[leg]!);
	const mid = leg === 0 ? 0 : leg === 6 ? 180 : from + 13.5;
	RING.push({ deg: way === "east" ? mid : -mid, way, leg, name: landOf(way, STARTS[leg]!) });
}
const wrap = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;
const found = (r: { way: Way; leg: number }) => r.leg === 0 || (r.leg === 6 ? Math.max(legOf(state.east), legOf(state.west)) >= 6 : legOf(state[r.way]) >= r.leg);
const rgb = (hex: string) => (255 << 24) | (Number.parseInt(hex.slice(5, 7), 16) << 16) | (Number.parseInt(hex.slice(3, 5), 16) << 8) | Number.parseInt(hex.slice(1, 3), 16);
const pixels = new Map<LandName, Uint32Array>();
const pix = (name: LandName) => { let p = pixels.get(name); if (!p) { p = new Uint32Array(mini(name).getContext("2d")!.getImageData(0, 0, SIZE, SIZE).data.buffer); pixels.set(name, p); } return p; };
const SHORE: Record<LandName, [string, string]> = { pandan: ["durian-200", "persimmon-300"], durian: ["durian-300", "durian-500"], dragonfruit: ["pandan-500", "pandan-700"], blueberry: ["rambutan-50", "blueberry-300"], persimmon: ["persimmon-500", "persimmon-700"], lychee: ["longan-700", "lychee-900"], mangosteen: ["mangosteen-500", "mangosteen-700"] };
const inked = Object.fromEntries(Object.entries(LANDS).map(([n, l]) => [n, { sky: l.look.sky.map((c) => rgb(col(c))), sea: l.look.sea.map((c) => rgb(col(c))), foam: rgb(col(l.look.water[0]!)), shore: SHORE[n as LandName].map((c) => rgb(col(c))) }])) as Record<LandName, { sky: number[]; sea: number[]; foam: number; shore: number[] }>;
const DARK = ["mangosteen-900", "mangosteen-950", "mangosteen-950", "longan-950+mangosteen-950"].map((c) => rgb(col(c)));
const [SHADE, RIM] = [rgb(col("mangosteen-800")), rgb(col("mangosteen-600"))];
const TRAIL: Record<Way, number> = { east: rgb(col("persimmon-400")), west: rgb(col("dragonfruit-400")) };
const [WHITE, STAR, INK] = [rgb(col("rambutan-50")), rgb(col("mangosteen-300")), rgb(col("longan-950"))];
const [raftArt, rk] = sheet(24, 24, true);

/** Each pixel looks up how far round and how high it is, so everything stands on the ground whichever way it's turned. */
function planet(c: HTMLCanvasElement, W: number, H: number, R: number, turn: number, clock: number, { stars = true, raft = true, high = 46 } = {}) {
	const k = pen(c, W, H);
	const image = k.createImageData(W, H);
	const out = new Uint32Array(image.data.buffer);
	const [cx, cy] = [W / 2, H / 2];
	const scale = R / 66;
	const far = state.east >= state.west ? degreesOf(state.east) : -degreesOf(state.west);
	rk.clearRect(0, 0, 24, 24);
	tinyRaft(rk, 12, 22, state.east >= state.west ? "persimmon" : "dragonfruit");
	const rp = new Uint32Array(rk.getImageData(0, 0, 24, 24).data.buffer);
	const bob = Math.round(Math.sin(clock * 1.8));
	for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
		const [dx, dy] = [x + 0.5 - cx, y + 0.5 - cy];
		const r = Math.hypot(dx, dy);
		const up = (r - R) / scale;
		const i = y * W + x;
		const b = bayer(x, y);
		const deg = wrap((Math.atan2(dx, -dy) * 180) / Math.PI + turn);
		if (up > high) { if (stars && hash(x, y) > 0.9965 && (hash(x, y + 9) > 0.3 || Math.sin(clock * 2 + x) > 0)) out[i] = STAR; continue; }
		let near = RING[0]!;
		let away = 999;
		for (const each of RING) { const d = Math.abs(wrap(deg - each.deg)) - (each.leg === 0 || each.leg === 6 ? 3 : 0); if (d < away) [near, away] = [each, d]; }
		const lit = found(near);
		const du = ((wrap(deg - near.deg) * Math.PI) / 180) * 74;
		// The raft, in front of everything.
		if (raft) {
			const ru = ((wrap(deg - far) * Math.PI) / 180) * 70;
			const [ax, ay] = [Math.floor(ru + 12), Math.floor(22 - up - 5 - bob)];
			if (ax >= 0 && ay >= 0 && ax < 24 && ay < 24 && rp[ay * 24 + ax]) { out[i] = rp[ay * 24 + ax]!; continue; }
		}
		const mine = inked[near.name];
		const wob = Math.sin(du * 0.6 + near.deg) * 1.2;
		if (up >= -1) {
			const [ax, ay] = [Math.floor(du + SIZE / 2), Math.floor(BASE - 1 - up)];
			const p = ax >= 0 && ay >= 0 && ax < SIZE && ay < SIZE ? pix(near.name)[ay * SIZE + ax]! : 0;
			if (p) {
				if (lit) out[i] = p;
				else { const over = ay > 0 ? pix(near.name)[(ay - 1) * SIZE + ax] : 0; out[i] = over ? SHADE : RIM; }
				continue;
			}
			if (up >= 0) {
				const t = up / high;
				if (lit) {
					// Air thins out as it goes up, sooner at a land's edges.
					const edge = clamp((Math.abs(du) - 13) / 9) * 0.25;
					if (t + edge > 0.5 + b * 0.5) { if (stars && hash(x, y) > 0.9965) out[i] = STAR; continue; }
					const n = mine.sky.length - 1;
					out[i] = mine.sky[Math.max(0, n - Math.floor(t * n * 0.95 + b))]!;
				} else if (up < 2 && b > up / 2) out[i] = DARK[0]!;
				else if (stars && hash(x, y) > 0.9965) out[i] = STAR;
				continue;
			}
		}
		if (Math.abs(du) < 16 + wob - Math.max(0, -up - 2) * 1.5 && up > -5) { out[i] = lit ? mine.shore[up > -3 ? 0 : 1]! : up > -2 ? RIM : SHADE; continue; }
		// How far each way has been, along the sea.
		if (up < -9 && up > -12 && Math.abs(deg) > 1) {
			const way: Way = deg > 0 ? "east" : "west";
			if (Math.abs(deg) <= degreesOf(state[way]) && Math.abs(deg) % 5 < 3) { out[i] = TRAIL[way]; continue; }
			if (Math.abs(deg) % 5 < 1.2) { out[i] = SHADE; continue; }
		}
		const deep = clamp(-up / 66);
		if (lit) {
			const n = mine.sea.length - 1;
			const wave = hash(Math.floor((deg + Math.sin(clock * 0.5 + r) * 1.5) / 5), Math.floor(r / 3)) > 0.93 && up < -4;
			out[i] = wave && Math.floor(r) % 3 === 0 ? mine.foam : deep * 1.7 > 0.5 + b * 0.7 ? DARK[deep * 1.3 > 0.7 + b * 0.3 ? 3 : 2]! : mine.sea[Math.min(n, Math.floor(deep * n * 1.7 + b))]!;
		} else out[i] = DARK[Math.min(3, Math.floor(deep * 4 + b))]!;
	}
	void WHITE; void INK;
	k.putImageData(image, 0, 0);
}

/* ---------------------------------------------------------------- start, idea one: the words sail themselves */
/** The same sail in the button's own orange, which is two steps deeper than a dyed one. */
const deeper = new WeakMap<HTMLCanvasElement, HTMLCanvasElement>();
function orange(art: HTMLCanvasElement) {
	let made = deeper.get(art);
	if (made) return made;
	const [c, k] = sheet(art.width, art.height);
	const image = art.getContext("2d")!.getImageData(0, 0, art.width, art.height);
	const px = new Uint32Array(image.data.buffer);
	const swap = new Map([100, 200, 300, 400, 500].map((n, i) => [rgb(col(`persimmon-${n}`)) >>> 0, rgb(col(`persimmon-${[300, 400, 400, 500, 600][i]}`)) >>> 0]));
	for (let i = 0; i < px.length; i++) px[i] = swap.get(px[i]!) ?? px[i]!;
	k.putImageData(image, 0, 0);
	deeper.set(art, (made = c));
	return made;
}
/** WEST as weights under one sail, EAST as four sails, both out of what the game already draws. */
function word(c: HTMLCanvasElement, way: Way, clock: number, wind: number, sink: number) {
	const [W, H, S] = [66, 78, 60];
	const k = pen(c, W, H);
	k.clearRect(0, 0, W, H);
	const x0 = way === "east" ? 2 : 7;
	const ride = (i: number) => Math.round(Math.sin(clock * 1.7 + i * 0.7) * 1.2 - (way === "west" ? 3 + sink * 3 : sink * -1));
	if (way === "west") {
		const lift = ride(1);
		const top = S - 11 - lift - 46;
		dot(k, x0 + 27, top, col("persimmon-950"), 4, 46); dot(k, x0 + 27, top, col("persimmon-600"), 2, 46); dot(k, x0 + 27, top - 2, col("durian-400"), 4, 3);
		// It's going left, so the cloth fills to the left.
		for (let y = 0; y < 25; y++) {
			const out = Math.sin((y / 25) * Math.PI * 0.94 + 0.1);
			const wide = Math.round(29 + out * (3 + wind * 6) + Math.sin(clock * 3 - y * 0.4) * 0.6);
			for (let i = 0; i < wide; i++) {
				const u = i / wide;
				const shade = clamp(u * 3.2 + Math.sin(u * 9 + y * 0.1) * 0.5 + (y > 22 ? 1 : 0), 0, 4);
				dot(k, x0 + 42 - i, top + 5 + y, col(Math.floor((y + 2) / 6) % 2 ? `dragonfruit-${[300, 400, 400, 500, 600][Math.round(shade)]}` : ["rambutan-50", "rambutan-50", "rambutan-100", "rambutan-200", "rambutan-300"][Math.round(shade)]!));
			}
			dot(k, x0 + 42 - wide, top + 5 + y, col("longan-950"));
		}
		dot(k, x0 + 11, top + 3, col("persimmon-950"), 34, 4); dot(k, x0 + 12, top + 4, col("persimmon-400"), 32, 1);
	}
	for (let i = 3; i >= 0; i--) k.drawImage(float(B), x0 + i * B, S - 11 - ride(i));
	const letters = [...way.toUpperCase()];
	if (way === "east") for (const [i] of letters.entries()) { const tall = 40 + [0, 5, 5, 0][i]!; k.drawImage(mast(tall), x0 + i * B, S - 11 - tall - ride(i)); }
	for (const [i, mark] of letters.entries()) {
		if (way === "east") {
			const tall = 40 + [0, 5, 5, 0][i]!;
			const puff = clamp(0.8 + wind * 5.4 + Math.sin(clock * 2 + i * 0.7) * 0.6, 0, 7);
			const { art, h } = sailed({ mark, wood: "persimmon", puff, tall, dyed: true }, true);
			k.drawImage(orange(art), x0 + i * B, S - 11 - h - ride(i));
		} else k.drawImage(tiled({ mark, wood: "dragonfruit", puff: 0, tall: 0, dyed: true }).art, x0 + i * B, S - 11 - B - ride(i));
	}
	// Under the line it's water: the same picture upside down, broken up, and some foam.
	k.clearRect(0, S + 3, W, H);
	const above = k.getImageData(0, 0, W, S + 3);
	for (let d = 0; d < 13; d++) for (let x = 0; x < W; x++) {
		const at = ((S + 1 - d * 2) * W + Math.min(W - 1, Math.max(0, x + Math.round(Math.sin(clock * 2 + d) * 1)))) * 4;
		if (above.data[at + 3] && bayer(x, d) > 0.35 + d / 20 && d % 3 !== 2) dot(k, x, S + 4 + d, `rgb(${above.data[at]! * 0.72} ${above.data[at + 1]! * 0.78} ${above.data[at + 2]! * 0.95})`);
	}
	for (let x = x0 - 4; x < x0 + 60; x++) if (hash(x >> 2, Math.floor(clock * 3)) > 0.35) dot(k, x, S + 3 + (hash(x >> 2, Math.floor(clock * 1.5)) > 0.5 ? 1 : 0), col("blueberry-50"));
}
/** A crate with some of the fruit brought home. It opens the past days. */
function crate(c: HTMLCanvasElement) {
	const k = pen(c, 34, 34);
	k.clearRect(0, 0, 34, 34);
	for (const [name, x, y] of [["durian", 2, 2], ["dragonfruit", 19, 3], ["persimmon", 11, 0], ["pandan", 6, 8], ["lychee", 21, 9], ["blueberry", 14, 9]] as const) k.drawImage(fruit(name), x, y);
	dot(k, 0, 14, col("persimmon-950"), 34, 19);
	for (const y of [15, 21, 27]) { dot(k, 1, y, col("persimmon-500"), 32, 5); dot(k, 1, y, col("persimmon-300"), 32, 1); dot(k, 1, y + 4, col("persimmon-700"), 32, 1); }
	for (const x of [2, 28]) { dot(k, x, 14, col("persimmon-600"), 4, 19); dot(k, x, 14, col("persimmon-400"), 1, 19); dot(k, x + 1, 17, col("longan-950")); dot(k, x + 1, 29, col("longan-950")); }
}

/* ---------------------------------------------------------------- start, idea two: a signpost */
function plank(c: HTMLCanvasElement, w: number, h: number, way: Way | null, wood: string) {
	const k = pen(c, w, h);
	k.clearRect(0, 0, w, h);
	const point = way ? Math.round(h * 0.42) : 0;
	for (let y = 0; y < h; y++) {
		const cut = way ? Math.round(Math.abs(y - (h - 1) / 2) / ((h - 1) / 2) * point) : 0;
		const nick = way ? 0 : Math.round(hash(y >> 2, w) * 1);
		const [a, b] = way === "west" ? [cut, w - Math.round(hash(y >> 2, 3) * 2)] : way === "east" ? [Math.round(hash(y >> 2, 5) * 2), w - cut] : [nick, w - nick];
		for (let x = a; x < b; x++) {
			const rim = y === 0 || y === h - 1 || x < a + 1 || x >= b - 1;
			const grain = hash(Math.floor((x + hash(y, 1) * 40) / 14), y) > 0.8;
			dot(k, x, y, col(rim ? "longan-950" : y < 3 ? `${wood}-200` : y > h - 5 ? `${wood}-600` : grain ? `${wood}-500` : `${wood}-400`));
		}
	}
	for (const x of way === "west" ? [w - 6] : way === "east" ? [5] : [4, w - 6]) dot(k, x, (h >> 1) - 1, col("longan-950"), 2, 2);
}
function post(c: HTMLCanvasElement, h: number) {
	const k = pen(c, 60, h);
	k.clearRect(0, 0, 60, h);
	dot(k, 24, 3, col("longan-950"), 12, h - 8);
	for (let y = 4; y < h - 6; y++) { dot(k, 25, y, col("persimmon-400"), 2, 1); dot(k, 27, y, col(hash(y >> 2, 4) > 0.8 ? "persimmon-800" : "persimmon-600"), 6, 1); dot(k, 33, y, col("persimmon-800"), 2, 1); }
	dot(k, 23, 0, col("longan-950"), 14, 5); dot(k, 24, 1, col("durian-300"), 12, 3); dot(k, 24, 1, col("durian-100"), 12, 1);
	for (let x = 0; x < 60; x++) { const tall = Math.round(9 * Math.sqrt(1 - ((x - 30) / 31) ** 2)); for (let y = 0; y < tall; y++) dot(k, x, h - 1 - y, col(y === tall - 1 ? "durian-100" : x < 34 ? "durian-200" : "persimmon-300")); }
}

/* ---------------------------------------------------------------- map, idea two: a chart on old paper */
const CHART = { w: 220, h: 336 };
const SPOTS: Record<Way, [number, number][]> = {
	east: [[110, 300], [166, 268], [190, 222], [154, 184], [190, 142], [160, 98], [110, 52]],
	west: [[110, 300], [54, 268], [30, 222], [66, 184], [30, 142], [60, 98], [110, 52]],
};
function chart(c: HTMLCanvasElement, clock: number) {
	const { w, h } = CHART;
	const k = pen(c, w, h);
	k.clearRect(0, 0, w, h);
	for (let y = 0; y < h; y++) {
		const [l, r] = [Math.round(hash(y >> 2, 1) * 2 + (y > 150 && y < 162 ? 3 : 0)), Math.round(hash(y >> 2, 7) * 2)];
		for (let x = l; x < w - r; x++) {
			const edge = Math.min(x - l, w - r - 1 - x, y, h - 1 - y);
			const worn = Math.sin(x * 0.05 + Math.sin(y * 0.04) * 2) + Math.sin(y * 0.06 + x * 0.02);
			const fold = y % 112 === 0 || x === 110;
			dot(k, x, y, col(edge < 1 ? "persimmon-700" : edge < 7 && bayer(x, y) > edge / 7 ? "persimmon-300" : fold ? "durian-300+persimmon-200" : worn > 1.1 && bayer(x, y) > 0.6 ? "durian-200+persimmon-200" : "durian-100+persimmon-200"));
		}
	}
	const sepia = col("persimmon-700");
	// Waves and a compass, drawn with the same pen.
	for (const [x, y] of [[100, 110], [104, 150], [22, 58], [180, 62], [96, 226], [24, 296], [196, 300], [118, 188]] as const) for (let i = 0; i < 3; i++) { dot(k, x + i * 6, y, col("persimmon-400"), 3, 1); dot(k, x + i * 6 + 3, y - 1, col("persimmon-400"), 3, 1); }
	const [rx, ry] = [110, 250];
	for (let i = 0; i < 13; i++) { const t = Math.max(0, Math.round((13 - i) / 4.5)); dot(k, rx - t, ry - i, i % 2 ? sepia : col("persimmon-600"), t, 1); dot(k, rx, ry - i, col("lychee-600"), t + 1, 1); dot(k, rx - t, ry + i, sepia, t * 2 + 1, 1); dot(k, rx - i, ry - t, sepia, 1, t * 2 + 1); dot(k, rx + i, ry - t, sepia, 1, t * 2 + 1); }
	let at: [number, number] = [110, 300];
	for (const way of ["west", "east"] as const) {
		const spots = SPOTS[way];
		const reach = state[way];
		for (let leg = 0; leg < 6; leg++) {
			const [a, b] = [spots[leg]!, spots[leg + 1]!];
			const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5);
			const [from, to] = [leg === 0 ? 0 : STARTS[leg]! + 45, leg === 5 ? COURSE : STARTS[leg + 1]! + 45];
			for (let i = 0; i <= n; i++) {
				const t = i / n;
				const points = from + (to - from) * t;
				const bend = Math.sin(t * Math.PI) * (way === "east" ? 5 : -5);
				const [x, y] = [Math.round(a[0] + (b[0] - a[0]) * t + bend), Math.round(a[1] + (b[1] - a[1]) * t)];
				const been = points <= reach && reach > 0;
				dot(k, x - 1, y, been ? col(way === "east" ? "persimmon-600" : "dragonfruit-600") : col("persimmon-400"), been ? 3 : 2, been ? 3 : 1);
				if (been && reach >= Math.max(state.east, state.west)) at = [x, y];
			}
		}
	}
	for (const { way, leg, name, ...r } of RING) {
		const [x, y] = SPOTS[way][leg]!;
		const seen = found({ way, leg, ...r } as never);
		const p = pix(name);
		if (seen) for (let j = -7; j <= 7; j++) for (let i = -24; i <= 24; i++) { const d = Math.hypot(i / 24, j / 7); if (d < 1 && bayer(x + i, y + j) > (d - 0.6) * 2) dot(k, x + i, y + 14 + j, col(d < 0.75 ? "blueberry-300" : "blueberry-200")); }
		for (let j = 0; j < SIZE; j++) for (let i = 0; i < SIZE; i++) {
			if (!p[j * SIZE + i]) continue;
			const rim = !p[j * SIZE + i - 1] || !p[j * SIZE + i + 1] || !p[(j - 1) * SIZE + i];
			if (!seen && !rim) continue;
			const v = p[j * SIZE + i]!;
			dot(k, x - 22 + i, y + 14 - BASE + j, seen ? `rgb(${v & 255} ${(v >> 8) & 255} ${(v >> 16) & 255})` : col((i + j) % 3 ? "persimmon-400" : "persimmon-300"));
		}
	}
	tinyRaft(k, at[0], at[1] + 18 + Math.round(Math.sin(clock * 1.8)), state.east >= state.west ? "persimmon" : "dragonfruit");
}

/* ---------------------------------------------------------------- putting them on the page */
type Loop = (clock: number, dt: number) => void;
const loops: Loop[] = [];
for (const box of document.querySelectorAll<HTMLElement>("[data-sea]")) {
	const paper = $<HTMLCanvasElement>("canvas.sea", box);
	const sea = launch(paper, { at() {}, entered() {}, arrived() {} });
	sea.lay("east", state.east);
	const fit = () => {
		const [width, height] = [box.clientWidth, box.clientHeight];
		const foot = $<HTMLElement>(".foot", box).offsetHeight;
		const size = { width, height, head: $<HTMLElement>(".hud", box).offsetHeight };
		const below = Math.round(height * 0.45);
		sea.fit({ ...size, below });
		const by = Math.round(Math.max(0, Math.min(below, sea.waterline() + 34 - (height - foot))));
		paper.style.translate = `0 ${-by}px`;
	};
	new ResizeObserver(fit).observe(box);
	addEventListener("restate", () => { sea.lay("east", state.day > 1 ? 0 : state.east); fit(); });
}
for (const key of document.querySelectorAll<HTMLButtonElement>("[data-word]")) {
	const way = key.dataset["word"] as Way;
	const c = $<HTMLCanvasElement>("canvas", key);
	let [wind, want, sink] = [0.25, 0.25, 0];
	key.addEventListener("pointerenter", () => (want = 1));
	key.addEventListener("pointerleave", () => (want = 0.25));
	key.addEventListener("focus", () => (want = 1));
	key.addEventListener("blur", () => (want = 0.25));
	key.addEventListener("pointerdown", () => (sink = 1.6));
	loops.push((clock, dt) => { wind += (want - wind) * Math.min(1, dt * 7); sink *= 1 - Math.min(1, dt * 5); word(c, way, clock, wind, sink); });
}
for (const c of document.querySelectorAll<HTMLCanvasElement>("[data-globe]")) loops.push((clock) => planet(c, 64, 64, 20, clock * 7, 0, { stars: false, raft: false, high: 48 }));
for (const c of document.querySelectorAll<HTMLCanvasElement>("[data-crate]")) crate(c);
for (const c of document.querySelectorAll<HTMLCanvasElement>("[data-plank]")) {
	const draw = () => { const r = c.parentElement!.getBoundingClientRect(); plank(c, Math.round(r.width / 2), Math.round(r.height / 2), (c.dataset["plank"] || null) as Way | null, c.dataset["wood"]!); };
	new ResizeObserver(draw).observe(c.parentElement!);
}
for (const c of document.querySelectorAll<HTMLCanvasElement>("[data-post]")) new ResizeObserver(() => post(c, Math.round(c.parentElement!.clientHeight / 2))).observe(c.parentElement!);
for (const c of document.querySelectorAll<HTMLCanvasElement>("[data-chart]")) loops.push((clock) => chart(c, clock));

const box = $<HTMLElement>("#planet");
const globe = $<HTMLCanvasElement>("canvas", box);
const start = () => (state.east >= state.west ? degreesOf(state.east) : -degreesOf(state.west));
let [turn, goal, held] = [start(), start(), false];
const tell = () => {
	const top = RING.reduce((a, b) => (Math.abs(wrap(b.deg - goal)) < Math.abs(wrap(a.deg - goal)) ? b : a));
	const from = degreesOf(STARTS[top.leg]!);
	$("#land").textContent = found(top) ? NAMES[top.name] : "Unknown land";
	$("#way").textContent = top.leg === 0 ? "Where every voyage starts" : !found(top) ? `Reach ${from}° ${top.leg === 6 ? "either way" : top.way} to see it` : top.leg === 6 ? "The far side of the world" : `${from}° to ${degreesOf(STARTS[top.leg + 1]!)}° ${top.way}`;
};
const step = (by: number) => {
	const sorted = [...RING].sort((a, b) => a.deg - b.deg);
	const at = sorted.reduce((a, b, i) => (Math.abs(wrap(b.deg - goal)) < Math.abs(wrap(sorted[a]!.deg - goal)) ? i : a), 0);
	const to = sorted[(at + by + sorted.length) % sorted.length]!;
	goal = turn + wrap(to.deg - turn);
	tell();
};
$("#go-west").addEventListener("click", () => step(-1));
$("#go-east").addEventListener("click", () => step(1));
let last = 0;
const angle = (e: PointerEvent) => { const r = globe.getBoundingClientRect(); return (Math.atan2(e.clientX - r.x - r.width / 2, -(e.clientY - r.y - r.height / 2)) * 180) / Math.PI; };
globe.addEventListener("pointerdown", (e) => { held = true; last = angle(e); globe.setPointerCapture(e.pointerId); });
globe.addEventListener("pointermove", (e) => { if (!held) return; const a = angle(e); turn -= wrap(a - last); goal = turn; last = a; tell(); });
globe.addEventListener("pointerup", () => { held = false; });
loops.push((clock, dt) => { if (!held) turn += (goal - turn) * Math.min(1, dt * 7); planet(globe, 228, 228, 73, turn, clock, { high: 37 }); });

function restate(name: string) {
	state = STATES[name]!;
	for (const each of document.querySelectorAll<HTMLElement>("[data-line]")) each.textContent = state.lines[each.dataset["line"] as Way];
	for (const each of document.querySelectorAll<HTMLElement>("[data-verb]")) each.textContent = each.dataset["verb"] === "east" && state.day === 1 ? "Continue east" : `Sail ${each.dataset["verb"]}`;
	for (const each of document.querySelectorAll<HTMLElement>("[data-day]")) each.textContent = state.note;
	for (const each of document.querySelectorAll<HTMLElement>("[data-past]")) each.hidden = !state.crate;
	$("#total").textContent = `${state.total.toLocaleString("en")}°`;
	$("#total2").textContent = `You've sailed ${state.total.toLocaleString("en")}° in all.`;
	for (const each of document.querySelectorAll<HTMLButtonElement>("[data-state]")) each.setAttribute("aria-pressed", String(each.dataset["state"] === name));
	[turn, goal] = [start(), start()];
	tell();
	const names = $("#names");
	names.replaceChildren(...RING.filter((r) => found(r)).map((r) => { const [x, y] = SPOTS[r.way][r.leg]!; const s = document.createElement("span"); s.textContent = NAMES[r.name]; s.style.left = `${clamp((x / CHART.w) * 100, 22, 78)}%`; s.style.top = `${((y + 21) / CHART.h) * 100}%`; return s; }));
	dispatchEvent(new Event("restate"));
}
for (const each of document.querySelectorAll<HTMLButtonElement>("[data-state]")) each.addEventListener("click", () => restate(each.dataset["state"]!));
restate(location.hash === "#later" ? "later" : "now");

let before = performance.now();
let clock = 0;
const run = (time: number) => {
	requestAnimationFrame(run);
	if (time - before < 30) return;
	const dt = Math.min(0.1, (time - before) / 1000);
	before = time;
	clock += calm ? 0 : dt;
	for (const loop of loops) loop(clock, calm ? 1 : dt);
};
requestAnimationFrame(run);
