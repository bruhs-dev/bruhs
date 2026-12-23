/** Round 9: the planet with different lands each way. A sketch, not the game. */
import "./8-dress.ts";
import { bayer, clamp, col, dot, hash, sheet } from "../../src/world/ink.ts";
import { LANDS } from "../../src/world/lands.ts";
import { degreesOf, type LandName, legOf, NAMES, STARTS, type Way } from "../../src/game/lands.ts";
import { BASE, mini, SIZE, tinyRaft } from "./8-minis.ts";
import { WEST, type WestName, westMini } from "./9-west.ts";

type Name = LandName | WestName;
const ORDER: Record<Way, Name[]> = {
	east: ["pandan", "durian", "dragonfruit", "blueberry", "persimmon", "lychee", "mangosteen"],
	west: ["pandan", "rambutan", "longan", "jackfruit", "coconut", "starfruit", "mangosteen"],
};
const isWest = (name: Name): name is WestName => name in WEST;
const art = (name: Name) => (isWest(name) ? westMini(name) : mini(name));
const called = (name: Name) => (isWest(name) ? WEST[name].name : NAMES[name]);
const STATES: Record<string, { east: number; west: number; total: number }> = { all: { east: 600, west: 600, total: 9240 }, now: { east: 50, west: 0, total: 15 }, later: { east: 402, west: 255, total: 3312 } };
let state = STATES["all"]!;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = <T extends Element>(q: string, from: ParentNode = document) => from.querySelector(q) as T;
const pen = (c: HTMLCanvasElement, w: number, h: number) => { if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const k = c.getContext("2d")!; k.imageSmoothingEnabled = false; return k; };

/* ---------------------------------------------------------------- the planet */
const RING: { deg: number; way: Way; leg: number; name: Name }[] = [];
for (const way of ["east", "west"] as const) for (let leg = way === "east" ? 0 : 1; leg < 7; leg++) {
	if (leg === 6 && way === "west") continue;
	const from = degreesOf(STARTS[leg]!);
	const mid = leg === 0 ? 0 : leg === 6 ? 180 : from + 13.5;
	RING.push({ deg: way === "east" ? mid : -mid, way, leg, name: ORDER[way][leg]! });
}
const wrap = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;
const found = (r: { way: Way; leg: number }) => r.leg === 0 || (r.leg === 6 ? Math.max(legOf(state.east), legOf(state.west)) >= 6 : legOf(state[r.way]) >= r.leg);
const rgb = (hex: string) => (255 << 24) | (Number.parseInt(hex.slice(5, 7), 16) << 16) | (Number.parseInt(hex.slice(3, 5), 16) << 8) | Number.parseInt(hex.slice(1, 3), 16);
const pixels = new Map<Name, Uint32Array>();
const pix = (name: Name) => { let p = pixels.get(name); if (!p) { p = new Uint32Array(art(name).getContext("2d")!.getImageData(0, 0, SIZE, SIZE).data.buffer); pixels.set(name, p); } return p; };
const SHORE: Record<LandName, [string, string]> = { pandan: ["durian-200", "persimmon-300"], durian: ["durian-300", "durian-500"], dragonfruit: ["pandan-500", "pandan-700"], blueberry: ["rambutan-50", "blueberry-300"], persimmon: ["persimmon-500", "persimmon-700"], lychee: ["longan-700", "lychee-900"], mangosteen: ["mangosteen-500", "mangosteen-700"] };
type Inked = { sky: number[]; sea: number[]; foam: number; shore: number[] };
const inked = Object.fromEntries([
	...Object.entries(LANDS).map(([n, l]) => [n, { sky: l.look.sky, sea: l.look.sea, foam: l.look.water[0]!, shore: SHORE[n as LandName] }] as const),
	...Object.entries(WEST),
].map(([n, l]) => [n, { sky: l.sky.map((c) => rgb(col(c))), sea: l.sea.map((c) => rgb(col(c))), foam: rgb(col(l.foam)), shore: l.shore.map((c) => rgb(col(c))) }])) as Record<Name, Inked>;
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


/** One land on its own, under its own sky. */
function card(c: HTMLCanvasElement, name: Name) {
	const [w, h, sea] = [52, 56, 46];
	const k = pen(c, w, h);
	const { sky, sea: water, shore, foam } = inked[name];
	const image = k.createImageData(w, h);
	const out = new Uint32Array(image.data.buffer);
	for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
		const b = bayer(x, y);
		out[y * w + x] = y < sea ? sky[Math.min(sky.length - 1, Math.floor((y / sea) * (sky.length - 1) + b))]! : y < sea + 3 && Math.abs(x - w / 2) < 20 - (y - sea) ? shore[y === sea + 2 ? 1 : 0]! : hash(x >> 2, y) > 0.92 ? foam : water[Math.min(water.length - 1, Math.floor(((y - sea) / 12) * 3 + b))]!;
	}
	k.putImageData(image, 0, 0);
	k.drawImage(art(name), 4, sea - BASE);
}
for (const c of document.querySelectorAll<HTMLCanvasElement>("[data-land]")) card(c, c.dataset["land"] as Name);

const globe = $<HTMLCanvasElement>("#planet canvas");
let [turn, goal, held] = [-22, -22, false];
const nearest = () => RING.reduce((a, b) => (Math.abs(wrap(b.deg - goal)) < Math.abs(wrap(a.deg - goal)) ? b : a));
const tell = () => {
	const top = nearest();
	const from = degreesOf(STARTS[top.leg]!);
	$("#land").textContent = found(top) ? called(top.name) : "Unknown land";
	$("#way").textContent = top.leg === 0 ? "Where every voyage starts" : !found(top) ? `Reach ${from}° ${top.leg === 6 ? "either way" : top.way} to see it` : top.leg === 6 ? "The far side, where both ways meet" : `${from}° to ${degreesOf(STARTS[top.leg + 1]!)}° ${top.way}`;
};
const sorted = [...RING].sort((a, b) => a.deg - b.deg);
const step = (by: number) => { goal = turn + wrap(sorted[(sorted.indexOf(nearest()) + by + sorted.length) % sorted.length]!.deg - turn); tell(); };
$("#go-west").addEventListener("click", () => step(-1));
$("#go-east").addEventListener("click", () => step(1));
let last = 0;
const angle = (e: PointerEvent) => { const r = globe.getBoundingClientRect(); return (Math.atan2(e.clientX - r.x - r.width / 2, -(e.clientY - r.y - r.height / 2)) * 180) / Math.PI; };
globe.addEventListener("pointerdown", (e) => { held = true; last = angle(e); globe.setPointerCapture(e.pointerId); });
globe.addEventListener("pointermove", (e) => { if (!held) return; const a = angle(e); turn -= wrap(a - last); goal = turn; last = a; tell(); });
for (const end of ["pointerup", "pointercancel"] as const) globe.addEventListener(end, () => { held = false; });
for (const each of document.querySelectorAll<HTMLButtonElement>("[data-state]")) each.addEventListener("click", () => {
	state = STATES[each.dataset["state"]!]!;
	for (const b of document.querySelectorAll("[data-state]")) b.setAttribute("aria-pressed", String(b === each));
	$("#total").textContent = `${state.total.toLocaleString("en")}°`;
	tell();
});
for (const b of document.querySelectorAll<HTMLButtonElement>("[data-land-go]")) b.addEventListener("click", () => { goal = turn + wrap(RING.find((r) => r.name === b.dataset["landGo"])!.deg - turn); tell(); });
tell();
let [before, clock] = [performance.now(), 0];
const run = (time: number) => {
	requestAnimationFrame(run);
	if (time - before < 30) return;
	const dt = Math.min(0.1, (time - before) / 1000);
	before = time;
	clock += calm ? 0 : dt;
	if (!held) turn += (goal - turn) * Math.min(1, (calm ? 1 : dt) * 7);
	planet(globe, 228, 228, 66, turn, clock);
};
requestAnimationFrame(run);
