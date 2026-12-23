/*
 * Here the player is the Bruh. `s` is where they are: `from` and `to` count answers from 0 to 9, `u` is how far through
 * the move they are, `stuck` is true when they gave up, and `right[i]` says whether answer i was given.
 */
const ease = (u) => u * u * (3 - 2 * u);
const mix = (a, b, u) => a + (b - a) * u;
/** The Bruh at a point, turned by `turn`. Undefined outside, null in the dark line around it. */
function bruh(x, y, cx, cy, r, turn = 0, squash = 0) {
	const dx = (x - cx) / (r * (1 + squash)), dy = (y - cy) / (r * (1 - squash)), off = Math.hypot(dx, dy);
	if (off > 1.13) return undefined;
	if (off > 1) return null;
	const c = Math.cos(turn), z = Math.sin(turn);
	return face((dx * c + dy * z) * 0.94, (dy * c - dx * z) * 0.94, 0.5 + 0.5 * ball(dx, dy), "bruh-base", Math.max(0.036, 1.32 / r));
}
/** Height of a hop, and the flip that goes with a long one. */
const arc = (u, high) => 4 * high * u * (1 - u);
const landing = (u) => (u > 0.9 ? 0.16 * Math.sin((u - 0.9) * 31.4) : 0);

/* ---- 1. The crossing ---- */
const SKIES = [
	["mangosteen-700", "dragonfruit-500", "lychee-400", "persimmon-300", "durian-300"],
	["blueberry-600", "blueberry-500", "blueberry-400", "blueberry-300", "durian-200"],
	["mangosteen-700", "dragonfruit-600", "lychee-500", "persimmon-500", "durian-400"],
	["blueberry-950", "blueberry-900", "mangosteen-800", "mangosteen-700", "dragonfruit-700"],
];
const HILLS = [["mangosteen-400", "mangosteen-600"], ["blueberry-300", "blueberry-600"], ["dragonfruit-500", "mangosteen-700"], ["mangosteen-700", "mangosteen-900"]];
const STEP = [34, 134, 214, 334];
const spot = (p) => 300 * Math.min(2, Math.floor(p / 3)) + STEP[p === 9 ? 3 : p % 3];
function crossing(x, y, d, n, s) {
	const { from, to, u, stuck, right, t } = s, e = ease(u), sea = 446;
	const a = spot(from), b = spot(to), now = mix(from, to, e);
	const camera = mix(300 * Math.floor(from / 3), 300 * Math.floor(to / 3), e), wx = x + camera;
	// The Bruh hops, or drops in and floats over.
	const long = to % 3 === 0 && to > from;
	let cx = mix(a, b, u) - camera + 0, cy = 402, turn = 0, sq = 0;
	cx = mix(a, b, stuck ? e : u) - camera;
	const stand = (p) => (p % 3 === 0 ? 396 : 412);
	if (to > from && !stuck) { cy = mix(stand(from), stand(to), u) - arc(u, long ? 118 : 58); turn = u * 6.2832; sq = landing(u); }
	else if (stuck) { cy = u < 0.2 ? mix(stand(from), 470, (u / 0.2) ** 2) - arc(u / 0.2, 26) : u < 0.85 ? 446 + 4 * Math.sin(u * 40) : mix(446, 396, (u - 0.85) / 0.15) - arc((u - 0.85) / 0.15, 26); turn = u < 0.2 ? u * 8 : 1.6 * (1 - smooth(0.7, 0.85, u)); }
	else cy = stand(from);
	const me = y < sea + 5 || !stuck ? bruh(x, y, cx, cy, 22, turn, sq) : undefined;
	if (me !== undefined) return me;
	if (stuck && u > 0.15 && u < 0.32) { const w = (u - 0.15) / 0.17, g = Math.abs(Math.hypot(x - (spot(from) - camera) - 10, (y - sea) * 0.9) - 46 * w); if (y < sea && g < 6 && n > 0.45) return ["blueberry-200", 0.9 * (1 - w)]; }
	const lap = ((wx + 26) % 300 + 300) % 300, q = Math.floor((wx + 26) / 300);
	// Land: grass on a cliff, with a tree that belongs to it.
	const half = lap < 92 ? 1 : 0, lip = 418 + 2.5 * Math.sin(wx * 0.3);
	if (q >= 0 && q < 4) {
		const tx = 300 * q + 4 - camera, fruit = ["lychee-400", "persimmon-400", "dragonfruit-400", "durian-300"][q];
		for (const [ox, oy, r] of [[0, 330, 27], [-20, 352, 21], [21, 350, 22]]) {
			const l = ball((x - tx - ox) / r, (y - oy) / r);
			if (l === null) continue;
			for (const [fx, fy] of [[-14, 338], [10, 324], [20, 352], [-3, 356]]) if (Math.hypot(x - tx - fx, y - fy) < 5) return [fruit, 1];
			return [ramp(["pandan-800", "pandan-700", "pandan-600", "pandan-400"], l, d), 0.45 + 0.5 * l];
		}
		if (Math.abs(x - tx) < 4 && y > 352 && y < 422) return ["longan-600", 0.9];
	}
	if (half && y > lip && y < sea + 40 - 0) {
		const wall = Math.min(lap, 92 - lap) / 9;
		if (wall > (y - lip) * 0.018 + 0.1 * Math.sin(y)) return y < lip + 9 ? [d > 0.5 ? "pandan-400" : "pandan-500", 0.95] : [ramp(["persimmon-600", "persimmon-800", "longan-700"], (y - lip) / 50 + 0.12 * Math.sin(y * 0.9 + wx * 0.05), d), 0.85];
	}
	// Stones rise out of the water, one for each right answer.
	for (let i = 0; i < 9; i++) {
		if (i % 3 === 2) continue;
		const up = i < from ? (right[i] ? 1 : 0) : i === from && to > from && !stuck ? smooth(0, 0.45, u) : 0;
		const sx = spot(i + 1) - camera, l = up && ball((x - sx) / 27, (y - 448 + 14 * up) / 17);
		if (l && y < sea + 5) return [ramp(["longan-600", "longan-400", "longan-200"], l * 1.1 - 0.1, d), 0.5 + 0.5 * l];
	}
	const hour = clamp(now / 9) * 3, first = Math.min(2, Math.floor(hour)), at = d < smooth(0.15, 0.95, hour - first) ? first + 1 : first;
	const sky = SKIES[at], sunX = 292 - now * 9, sunY = 150 + 205 * Math.abs(now / 9 - 0.36) ** 1.5 * 1.6;
	if (y > sea) {
		const wave = Math.sin(y * 0.6 + 1.6 * Math.sin(wx * 0.04 + t * 0.8) - t * 1.5), deep = (y - sea) / 190;
		if (y < sea + 4 + 2 * Math.sin(wx * 0.12 + t * 2)) return ["blueberry-200", 0.75];
		if (Math.abs(x - sunX) < 14 + deep * 60 + 9 * wave && wave > -0.1 + d * 0.5) return [at === 3 ? "rambutan-200" : "durian-300", 0.7];
		return [ramp(at === 3 ? ["blueberry-800", "blueberry-950"] : ["blueberry-500", "blueberry-700", "blueberry-900"], deep * 1.3, d), 0.5 + 0.12 * wave];
	}
	const hx = x + camera * 0.35, hill = 402 - 36 * Math.exp(-(((((hx + 40) % 420) - 170) / 70) ** 2)) - 22 * Math.exp(-(((((hx + 230) % 420) - 200) / 48) ** 2));
	if (y > hill) return [ramp(HILLS[at], (y - hill) / 46, d), 0.62];
	const sun = Math.hypot(x - sunX, y - sunY);
	if (now < 8.2 && sun < 27) return ["durian-200", 1];
	if (now >= 8.2 && Math.hypot(x - 262, y - 172) < 24 && Math.hypot(x - 252, y - 165) > 21) return ["rambutan-100", 1];
	const cloudX = x + camera * 0.18 + t * 2;
	const cloud = Math.max(...[[60, 176, 46], [230, 224, 56], [370, 160, 50], [520, 210, 44]].map(([cx2, cy2, r]) => 1 - Math.hypot((((cloudX - cx2 + 280) % 560 + 560) % 560 - 280) / r, (y - cy2 + (y < cy2 ? 5 * Math.abs(Math.sin(cloudX * 0.08)) : 0)) / (y < cy2 ? 15 : 6))));
	if (cloud > 0) return [at === 3 ? "mangosteen-600" : at === 1 ? "rambutan-100" : "persimmon-100", 0.5 + 0.45 * smooth(0, 0.4, cloud)];
	if (at === 3 && n > 0.988) return ["rambutan-100", 0.8];
	return [ramp(sky, (y / 410) ** 1.2 + 0.2 * Math.exp(-sun / 44), d), (at === 3 ? 0.2 : 0.4) + 0.22 * (y / 410)];
}

/* ---- 2. Lights on ---- */
const GAP = 112;
function lanterns(x, y, d, n, s) {
	const { from, to, u, stuck, right, t } = s, e = ease(u), now = mix(from, to, e), camera = now * GAP - 296, wx = x + camera, floor = 452;
	const walking = to > from ? Math.abs(Math.sin(u * Math.PI * 3 * Math.max(1, to - from))) : 0;
	const mx = 172, my = floor - 22 - 9 * walking, turn = to > from ? e * (to - from) * 6.2832 : 0;
	const me = bruh(x, y, mx, my, 21, turn);
	let glow = 0.3 * Math.exp(-Math.hypot(x - mx, y - my) / 46), lamp = null;
	for (let i = Math.max(0, Math.floor(wx / GAP) - 2); i < Math.min(9, wx / GAP + 3); i++) {
		const lx = i * GAP + 26, ly = 330 - (i % 3) * 22, on = i < from ? (right[i] ? 1 : 0) : i === from && to > from && !stuck ? smooth(0.55, 0.95, u) : 0;
		const flick = 0.94 + 0.06 * Math.sin(t * 5 + i * 7), off = Math.hypot(wx - lx, (y - ly) * 0.95);
		glow += on * flick * 1.05 * Math.exp(-off / 96);
		const l = ball((wx - lx) / 15, (y - ly) / 18);
		if (l !== null) lamp = on > 0.3 ? [Math.abs(y - ly) < 4 || off < 8 ? "durian-200" : ["lychee-400", "persimmon-400", "dragonfruit-400"][i % 3], 1] : ["longan-600", 0.25 + 0.3 * l];
		else if (Math.abs(wx - lx) < 1.7 && y > ly - 46 && y < ly) lamp = ["longan-400", 0.2 + 0.6 * on];
		else if (Math.abs(y - ly + 46 - (wx - lx) * 0.12) < 2 && wx > lx - 4 && wx < lx + 32) lamp = ["longan-500", 0.3 + 0.5 * on];
		else if (Math.abs(wx - lx - 30) < 3 && y > ly - 50 && y < floor) lamp = ["longan-500", 0.3 + 0.5 * on];
	}
	if (me !== undefined) return me && [me[0], me[1] * (0.5 + 0.5 * clamp(glow * 1.6))];
	if (lamp) return lamp;
	const L = clamp(glow);
	const lit = (color, base) => [color, 0.045 + base * L ** 0.8];
	if (y > floor) {
		const path = y < floor + 42 + 6 * Math.sin(wx * 0.03);
		if (y < floor + 3) return lit("pandan-400", 1);
		return path ? lit(ramp(["persimmon-400", "persimmon-700"], (y - floor) / 50 + 0.2 * Math.sin(wx * 0.11 + y * 0.4), d), 0.85) : lit(ramp(["pandan-600", "pandan-800"], (y - floor - 40) / 90, d), 0.8);
	}
	// Mushrooms and grass, there all along but unseen until the light reaches them.
	const cell = Math.floor(wx / 37), h = hash(cell, 5), gx = cell * 37 + 18 + 10 * h, tall = 10 + 16 * h;
	if (h > 0.42) {
		const cap = Math.hypot((wx - gx) / (8 + 7 * h), (y - floor + tall) / 9);
		if (cap < 1 && y < floor - tall + 2) return hash(Math.round(wx / 6), Math.round(y / 5)) > 0.75 ? lit("rambutan-100", 1) : lit(h > 0.7 ? "lychee-400" : "mangosteen-400", 1);
		if (Math.abs(wx - gx) < 2.6 && y > floor - tall) return lit("rambutan-300", 0.9);
	} else if (y > floor - 13 * Math.abs(Math.sin(wx * 0.42)) - 3) return lit("pandan-400", 0.95);
	// Trunks and leaves, in two depths.
	for (const [slow, size, wide, color, leaf, seed] of [[1, 150, 13, "persimmon-800", ["pandan-800", "pandan-600", "pandan-400"], 3], [0.55, 96, 8, "mangosteen-700", ["blueberry-900", "blueberry-700", "blueberry-500"], 9]]) {
		const far = x + camera * slow, c = Math.floor(far / size), r = hash(c, seed), px = c * size + size * (0.3 + 0.4 * r);
		for (const o of [-1, 0, 1]) {
			const r2 = hash(c + o, seed), qx = (c + o) * size + size * (0.3 + 0.4 * r2), top = 176 + 60 * r2 + (slow < 1 ? 40 : 0);
			const l = Math.max(...[[0, 0, 0.44], [-0.27, 0.2, 0.31], [0.28, 0.16, 0.33]].map(([a, b, k]) => ball((far - qx - a * size) / (k * size), (y - top - b * size) / (k * size * 0.8)) ?? -1));
			if (l > 0) return lit(ramp(leaf, l, d), 0.35 + 0.6 * l);
		}
		if (Math.abs(far - px) < wide * (1 + 0.6 * smooth(410, 452, y)) && y > 200) return lit(color, 0.75);
	}
	if (n > 0.991 && y < 330) return ["rambutan-100", 0.35 + 0.3 * Math.sin(t + n * 700) ** 2];
	return [ramp(["blueberry-950", "blueberry-900", "mangosteen-800"], y / 450, d), 0.1 + 0.2 * L];
}

/* ---- 3. The climb ---- */
const LEDGE = [[172, 0], [262, 84], [96, 164], [196, 282]];
const perch = (p) => { const q = Math.floor(p / 3), i = p % 3; return p === 9 ? [172, 846] : [i ? LEDGE[i][0] : 172, q * 282 + LEDGE[i][1]]; };
const CROWNS = [["pandan-800", "pandan-600", "pandan-400"], ["dragonfruit-700", "dragonfruit-500", "dragonfruit-300"], ["persimmon-700", "persimmon-500", "durian-400"], ["mangosteen-700", "mangosteen-500", "mangosteen-300"]];
function climb(x, y, d, n, s) {
	const { from, to, u, stuck, right, t } = s, e = ease(u), [ax, ay] = perch(from), [bx, by] = perch(to);
	const high = mix(ay, by, e), up = 408 - y + high, now = high / 846;
	const cx = mix(ax, bx, stuck ? e : u), hop = to > from && !stuck;
	const cy = 408 + high - mix(ay, by, stuck ? e : u) - (hop ? arc(u, to % 3 ? 34 : 60) : 0) - 24;
	if (stuck) {
		// Too stuck to climb: a balloon takes over.
		const l = ball((x - cx) / 20, (y - cy + 66) / 24);
		if (l !== null && u < 0.94) return ["lychee-400", 0.5 + 0.5 * l];
		if (u < 0.94 && Math.abs(x - cx - 2 * Math.sin(y * 0.2)) < 1.5 && y > cy - 44 && y < cy - 20) return ["rambutan-200", 0.9];
	}
	const me = bruh(x, y, cx, cy, 23, hop ? (bx > ax ? 1 : -1) * u * 6.2832 : 0, hop ? landing(u) : 0);
	if (me !== undefined) return me;
	for (let p = 0; p < 10; p++) {
		const [px, py] = perch(p), dy = up - py;
		if (dy > 40 || dy < -64) continue;
		const q = Math.min(3, Math.floor(p / 3)), leaf = CROWNS[q];
		if (p % 3 === 0 && p > 0) {
			// The top of each stretch: a wide crown to rest on.
			const l = Math.max(...[[-70, -24, 46], [0, -30, 56], [70, -24, 46], [-112, -34, 30], [112, -34, 30]].map(([ox, oy, r]) => ball((x - px - ox) / r, (-dy + oy + 32) / (r * 0.62)) ?? -1));
			if (l > 0 && dy < 2) return [ramp(leaf, l, d), 0.45 + 0.5 * l];
		} else if (p > 0) {
			const grown = p - 1 < from ? (right[p - 1] ? 1 : 0.18) : p - 1 === from && hop ? mix(0.18, 1, smooth(0, 0.5, u)) : 0.18;
			const side = px > 172 ? 1 : -1, reach = (x - 172) * side, end = (px - 172) * side;
			const l = Math.max(...[[0, 0, 32], [-23, 5, 21], [21, 5, 20]].map(([ox, oy, r]) => ball((x - px - ox) / (r * grown), (-dy - 11 - oy) / (r * 0.5 * grown)) ?? -1));
			if (l > 0 && grown > 0.3) return [ramp(leaf, l, d), 0.45 + 0.5 * l];
			if (reach > 0 && reach < end * mix(0.55, 1, grown) && Math.abs(dy + 15 + (1 - reach / end) * 16) < 4.5 - reach / end * 2) return ["longan-500", 0.85];
		}
	}
	if (up < 0) return up > -7 ? ["pandan-400", 0.95] : [ramp(["pandan-600", "pandan-800", "persimmon-900"], -up / 130, d), 0.7];
	const wide = 27 - 13 * now + 26 * Math.exp(-up / 26), off = x - 172 - 5 * Math.sin(up * 0.014);
	if (Math.abs(off) < wide && up < 830) return [ramp(["longan-400", "longan-600", "persimmon-900"], off / wide / 2 + 0.5 + 0.13 * Math.sin(up * 0.12 + off * 0.5), d), 0.82];
	const height = up / 900;
	if (up < 74 + 24 * Math.sin((x + 30) * 0.02)) return [ramp(["mangosteen-400", "mangosteen-600"], 1 - up / 90, d), 0.55];
	const moon = Math.hypot(x - 266, up - 1010);
	if (moon < 34) return ["durian-200", 0.95 - 0.35 * (hash(Math.floor(x / 9), Math.floor(up / 9)) > 0.8)];
	const cloud = Math.max(...[[56, 250, 58], [300, 372, 62], [30, 520, 60], [318, 640, 52]].map(([px, py, r]) => 1 - Math.hypot((x - px - 6 * Math.sin(t * 0.3 + py)) / r, (up - py - (up > py ? 6 * Math.abs(Math.sin(x * 0.08)) : 0)) / (up > py ? 17 : 7))));
	if (cloud > 0) return [height < 0.5 ? "persimmon-100" : "mangosteen-300", 0.45 + 0.45 * smooth(0, 0.4, cloud)];
	if (height > 0.62 && n > 0.99 - 0.008 * smooth(0.6, 1.1, height)) return ["rambutan-100", 0.4 + 0.5 * Math.sin(t + n * 500) ** 2];
	return [ramp(["durian-400", "persimmon-400", "lychee-400", "dragonfruit-500", "mangosteen-600", "mangosteen-800", "blueberry-900", "blueberry-950"], height * 1.02, d), 0.52 - 0.3 * smooth(0.2, 1, height)];
}

/* ---- What it adds up to ---- */
const LANDS = [["pandan", 36, 146], ["blueberry", 92, 104], ["lychee", 60, 48], ["persimmon", 128, 34], ["mangosteen", 160, 92], ["durian", 150, 152], ["dragonfruit", 222, 146], ["rambutan", 268, 96], ["longan", 238, 36]];
const ROAD = Array.from({ length: 161 }, (_, i) => {
	const at = (i / 160) * 8, k = Math.min(7, Math.floor(at)), f = at - k, p = (j) => LANDS[clamp(j, 0, 8)];
	const spline = (c) => { const [a, b, g, h] = [p(k - 1)[c], p(k)[c], p(k + 1)[c], p(k + 2)[c]]; return 0.5 * (2 * b + (g - a) * f + (2 * a - 5 * b + 4 * g - h) * f * f + (3 * b - a - 3 * g + h) * f ** 3); };
	return [spline(1), spline(2)];
});
const HERE = 66;
function map(x, y, d, n) {
	const [hx, hy] = ROAD[HERE], me = bruh(x, y, hx, hy - 9, 11);
	if (me !== undefined) return me;
	let near = 99, along = 0;
	ROAD.forEach(([rx, ry], i) => { const o = Math.hypot(x - rx, y - ry); if (o < near) { near = o; along = i; } });
	if (near < 2.6) { if (along <= HERE) return ["durian-200", 1]; if (along % 6 < 3) return ["rambutan-300", 0.55]; }
	let best = 1e9, land = 0;
	LANDS.forEach(([, lx, ly], i) => { const o = Math.hypot(x - lx + 7 * Math.sin(y * 0.09 + i), y - ly + 6 * Math.sin(x * 0.08 + i)); if (o < best) { best = o; land = i; } });
	if (best > 37 + 5 * Math.sin(x * 0.13) + 4 * Math.sin(y * 0.17)) return ["blueberry-800", 0.2 + 0.08 * Math.sin(y * 0.7 + Math.sin(x * 0.1))];
	const seen = land < 4 || (land === 4 && best < 20), name = LANDS[land][0];
	if (land > 3) return ["longan-600", 0.16 + 0.12 * d];
	return [ramp([`${name}-400`, `${name}-600`, `${name}-700`], best / 44, d), seen ? 0.8 : 0.3];
}
const NIGHTS = [9, 7, 8, 5, 9, 6, 9, 3, 0, 7, 9, 9, 4, 8, 6, 9, 7, 9];
const POSTS = Array.from({ length: 28 }, (_, i) => { const row = Math.floor(i / 7), c = row & 1 ? 6 - (i % 7) : i % 7; return [26 + c * 42.6, 26 + row * 45 + 6 * Math.sin(c * 1.3 + row)]; });
function road(x, y, d) {
	let glow = 0;
	for (let i = 0; i < 28; i++) {
		const [px, py] = POSTS[i], score = (NIGHTS[i] ?? 0) / 9, off = Math.hypot(x - px, y - py);
		glow += score * 0.8 * Math.exp(-off / 11);
		if (i === NIGHTS.length) { const me = bruh(x, y, px, py, 10); if (me !== undefined) return me; }
		else if (off < 5.5) return score ? [score === 1 ? "durian-200" : "persimmon-400", 0.45 + 0.55 * score] : ["longan-600", i < NIGHTS.length ? 0.6 : 0.25];
	}
	let path = 99;
	for (let i = 0; i < 27; i++) { const [ax, ay] = POSTS[i], [bx, by] = POSTS[i + 1], f = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)); path = Math.min(path, Math.hypot(x - mix(ax, bx, f), y - mix(ay, by, f))); }
	if (path < 4) return ["persimmon-600", 0.1 + clamp(glow)];
	return ["pandan-600", 0.05 + 0.75 * clamp(glow)];
}
function tower(x, y, d, n) {
	// The whole tree, lying on its side so it fits: the ground at the left, the moon at the right.
	const me = bruh(x, y, 132, 62, 13); if (me !== undefined) return me;
	if (Math.hypot(x - 286, y - 40) < 13) return ["durian-200", 1];
	for (let i = 0; i < 9; i++) {
		const name = LANDS[i][0], cx = 36 + i * 27, side = i & 1 ? 1 : -1, l = Math.max(ball((x - cx) / 16, (y - 100 - side * 24) / 19) ?? -1, ball((x - cx - 6) / 12, (y - 100 + side * 13) / 13) ?? -1);
		if (l > 0) return i < 4 ? [ramp([`${name}-700`, `${name}-500`, `${name}-400`], l, d), 0.4 + 0.6 * l] : ["longan-600", 0.12 + 0.2 * l];
	}
	if (Math.abs(y - 100 - 3 * Math.sin(x * 0.05)) < 9 - x * 0.022 && x < 266) return ["longan-400", x < 140 ? 0.85 : 0.3];
	if (x < 13 + 3 * Math.sin(y * 0.1)) return ["pandan-500", 0.7];
	return [ramp(["persimmon-500", "lychee-600", "mangosteen-700", "blueberry-900"], x / 300, d), 0.16];
}
