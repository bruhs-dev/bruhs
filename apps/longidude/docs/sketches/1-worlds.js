/* ---- 1. Moonrise ---- */
function moonAt(dx, dy, f) {
	const light = ball(dx, dy);
	if (light === null) return null;
	const edge = Math.sqrt(1 - dy * dy) * (1 - 2 * f);
	const lit = f <= 0 ? 0 : f >= 1 ? 1 : smooth(-0.1, 0.1, dx - edge);
	if (lit < 0.35) return face(dx, dy, 0.1 + 0.12 * light, "mangosteen-800");
	return face(dx, dy, lit * (0.55 + 0.45 * light));
}
function moonrise(x, y, d, n, { k, t }) {
	const f = clamp(k / 9), mx = 172, my = 238, r = 82;
	const dx = (x - mx) / r, dy = (y - my) / r, off = Math.hypot(dx, dy);
	const water = 452;
	const far = 384 + 15 * Math.sin(x * 0.019 + 0.6) + 6 * Math.sin(x * 0.061);
	const mid = 412 + 17 * Math.sin(x * 0.014 + 3.2) + 5 * Math.sin(x * 0.05 + 1);
	const near = 444 - 34 * smooth(150, 0, x) - 22 * smooth(235, 344, x) + 3 * Math.sin(x * 0.09);
	// Trees along the near bank, and the Bruh's house with its light on.
	for (const [tx, tr, up] of [[22, 21, 26], [58, 15, 19], [92, 11, 14], [322, 19, 24], [288, 12, 16]]) {
		const base = 446 - 34 * smooth(150, 0, tx) - 22 * smooth(235, 344, tx);
		const a = (x - tx) / tr, b = (y - (base - up)) / (tr * 1.12);
		const light = ball(tx < mx ? -a : a, b);
		if (light !== null) return [ramp(["pandan-900", "pandan-800", "pandan-700", "pandan-500"], light * (0.35 + 0.75 * f), d), 0.35 + 0.5 * light];
		if (Math.abs(x - tx) < 2 && y > base - up && y < base + 4) return ["longan-700", 0.6];
	}
	if (y > water) {
		const depth = (y - water) / 190, wave = Math.sin(y * 0.55 - t * 1.6 + 2 * Math.sin(x * 0.03 + t * 0.4));
		const spread = 16 + depth * 74 + 10 * wave;
		const glint = Math.abs(x - mx) < spread ? f * (1 - Math.abs(x - mx) / spread) * (0.55 + 0.45 * wave) : 0;
		if (glint > 0.1 + 0.25 * d) return [glint > 0.42 ? "durian-400" : "persimmon-400", 0.25 + glint * 0.85];
		return [ramp(["blueberry-700", "blueberry-800", "mangosteen-900", "blueberry-950"], depth * 1.1, d), (0.42 - depth * 0.2) * (0.6 + 0.5 * f) + 0.1 * wave];
	}
	if (y > near) return [ramp(["pandan-700", "pandan-800", "pandan-900"], (y - near) / 26, d), 0.3 + 0.4 * f * Math.exp((near - y) / 9)];
	if (y > mid) return [ramp(["blueberry-600", "blueberry-800", "blueberry-900"], (y - mid) / 34 + 0.25 * (1 - f), d), 0.32 + 0.45 * f * Math.exp((mid - y) / 11)];
	if (y > far) return [ramp(["mangosteen-500", "mangosteen-700", "mangosteen-800"], (y - far) / 30 + 0.3 * (1 - f), d), 0.3 + 0.4 * f * Math.exp((far - y) / 12)];
	const moon = moonAt(dx, dy, f);
	if (off <= 1) return moon;
	// Rings of light around the moon, then the sky.
	const halo = f * Math.exp((1 - off) * 1.7) * (0.8 + 0.2 * Math.cos(off * 22));
	if (halo > 0.16 + 0.55 * d) return [halo > 0.6 ? "durian-500" : "persimmon-600", 0.12 + halo * 0.42];
	if (n > 0.9925 && y < 370 && y > 108) return ["rambutan-100", (0.35 + 0.4 * Math.sin(t * 1.3 + n * 900) ** 2) * (1 - 0.35 * f)];
	return [ramp(["blueberry-950", "blueberry-900", "mangosteen-800", "mangosteen-700", "dragonfruit-700", "lychee-600"], (y / 400) ** 1.25, d), 0.13 + 0.17 * (y / 400) + 0.09 * f];
}

/* ---- 2. The orchard ---- */
const FRUITS = [
	["lychee-500", "lychee-300", 98, 236], ["persimmon-500", "persimmon-300", 156, 180], ["durian-500", "durian-300", 232, 214],
	["pandan-300", "pandan-100", 142, 262], ["blueberry-500", "blueberry-300", 206, 268], ["mangosteen-500", "mangosteen-300", 76, 288],
	["dragonfruit-400", "dragonfruit-300", 262, 276], ["rambutan-200", "rambutan-100", 184, 222], ["persimmon-800", "durian-700", 122, 312],
];
const LEAVES = [[172, 190, 58], [112, 224, 54], [232, 222, 56], [78, 276, 44], [266, 274, 45], [140, 276, 52], [206, 278, 52], [172, 236, 60]];
function orchard(x, y, d, n, { k, t }) {
	const f = clamp(k / 9), ground = 420 + 5 * Math.sin(x * 0.02 + 1);
	for (let i = 0; i < 9; i++) {
		const grown = clamp(k - i); if (!grown) continue;
		const [color, shine, fx, fy] = FRUITS[i];
		const sway = Math.sin(t * 0.8 + i) * 1.2, ex = x - fx - sway, ey = y - fy;
		const spikes = i === 2 ? 0.1 * Math.cos(10 * Math.atan2(ey, ex)) : i === 6 ? 0.16 * Math.cos(6 * Math.atan2(ey, ex)) : i === 7 ? 0.1 * Math.cos(14 * Math.atan2(ey, ex)) : 0;
		const r = 18 * (1 + spikes) * (grown < 1 ? 1.12 * Math.sin(grown * 1.9) : 1);
		const light = ball(ex / r, ey / r);
		if (light !== null) return [light > 0.86 ? shine : color, 0.4 + 0.6 * light];
		if (Math.hypot(ex, ey) < r + 3.4) return null;
	}
	// The Bruh, waiting under the tree.
	const bx = (x - 262) / 25, by = (y - 412) / 25, body = ball(bx, by);
	if (body !== null) return face((bx + 0.12) * 0.98, (by + 0.1), 0.45 + 0.55 * body);
	let leaf = null, best = -1;
	for (const [lx, ly, lr] of LEAVES) {
		const a = (x - lx) / lr, b = (y - ly) / lr, bump = 1 + 0.07 * Math.sin(9 * Math.atan2(b, a) + lx);
		const light = ball(a / bump, b / bump), front = ly + lr * 0.2;
		if (light !== null && front > best) { best = front; leaf = light; }
	}
	if (leaf !== null) return [ramp(["pandan-950", "pandan-800", "pandan-700", "pandan-600", "pandan-400"], leaf * 1.02 - 0.12, d), 0.3 + 0.62 * leaf];
	const width = 11 + 26 * smooth(380, 432, y) + 5 * smooth(330, 290, y);
	const lean = 172 + 4 * Math.sin(y * 0.03);
	if (y > 270 && y < ground + 8 && Math.abs(x - lean) < width) return [ramp(["longan-400", "longan-600", "persimmon-900", "longan-700"], (x - lean + width) / (2 * width), d), 0.75];
	if (y > ground) {
		const depth = (y - ground) / 220, shade = Math.hypot((x - 172) / 128, (y - ground - 22) / 15) < 1;
		const rows = Math.sin(((x - 172) / (0.35 + depth * 1.6)) * 0.13);
		return [ramp(["durian-700", "pandan-600", "pandan-700", "pandan-800"], depth * 1.4 + (shade ? 0.6 : 0), d), shade ? 0.3 : 0.42 + 0.2 * rows];
	}
	const hill = 378 + 16 * Math.sin(x * 0.017 + 2.2);
	if (y > hill) return [ramp(["mangosteen-500", "mangosteen-600", "mangosteen-700"], (y - hill) / 40, d), 0.42 + 0.3 * Math.exp((hill - y) / 9)];
	const sun = Math.hypot(x - 62, y - 366) / 42;
	if (sun < 1) return ["durian-300", 0.95];
	const cloud = Math.max(...[[48, 134, 50], [300, 150, 48], [20, 176, 34]].map(([cx, cy, cr]) => 1 - Math.hypot((x - cx - Math.sin(t * 0.1) * 5) / cr, (y - cy - 5 * Math.sin(x * 0.09)) / 9)));
	if (cloud > 0.05 + d * 0.5) return ["persimmon-100", 0.35 + cloud * 0.5];
	return [ramp(["mangosteen-600", "dragonfruit-400", "lychee-400", "persimmon-400", "durian-400"], (y / 385) ** 1.15 + 0.22 * Math.exp(-sun * 0.8), d), 0.28 + 0.34 * (y / 385) + 0.05 * f];
}

/* ---- 3. The picture ---- */
function saturn(x, y, d, n, t) {
	const px = 178, py = 208, r = 70, tilt = -0.32;
	const rx = (x - px) * Math.cos(tilt) - (y - py) * Math.sin(tilt), ry = (x - px) * Math.sin(tilt) + (y - py) * Math.cos(tilt);
	const ring = Math.hypot(rx, ry / 0.27) / r, planet = ball(rx / r, ry / r);
	const inRing = ring > 1.28 && ring < 2.12 && !(ring > 1.7 && ring < 1.77);
	const shadow = planet === null && rx > 0 && ry < 0 && ring < 2.12 && Math.abs(ry) < 30 && rx < r * 1.05;
	if (inRing && (ry > 0 || planet === null)) return [ring < 1.7 ? "durian-400" : "persimmon-300", (shadow ? 0.25 : 0.8) * (0.72 + 0.28 * Math.cos(ring * 34))];
	if (planet !== null) return [ramp(["persimmon-800", "persimmon-600", "persimmon-500", "persimmon-300", "durian-300"], planet * 0.8 + 0.2 * Math.sin(ry * 0.21), d), 0.35 + 0.65 * planet];
	const ridge = 430 - 58 * Math.exp(-(((x - 60) / 74) ** 2)) - 26 * Math.exp(-(((x - 300) / 60) ** 2));
	const dune = 470 + 16 * Math.sin(x * 0.02 + 0.5);
	const b = ball((x - 268) / 20, (y - 462) / 20);
	if (b !== null) return face((x - 268) / 20 + 0.2, (y - 462) / 20 + 0.12, 0.45 + 0.55 * b);
	if (y > dune) return [ramp(["persimmon-400", "lychee-500", "lychee-700", "lychee-800"], (y - dune) / 110 + 0.12 * Math.sin(y * 0.3 + x * 0.05), d), 0.62];
	if (y > ridge) return [ramp(["dragonfruit-400", "dragonfruit-600", "mangosteen-800"], (y - ridge) / 70, d), 0.55];
	const moon = ball((x - 62) / 15, (y - 142) / 15);
	if (moon !== null) return ["blueberry-300", 0.3 + 0.7 * moon];
	if (n > 0.99 && y > 108) return ["rambutan-100", 0.7];
	return [ramp(["blueberry-950", "mangosteen-900", "mangosteen-700", "dragonfruit-600", "lychee-500"], (y / 430) ** 1.5, d), 0.2 + 0.32 * (y / 430)];
}
function picture(x, y, d, n, { k, t }) {
	// Dots arrive in clumps first, then fill in, so a shape can be guessed before it's done.
	const patch = 0.5 + 0.25 * Math.sin(x * 0.031 + 1.7) + 0.25 * Math.sin(y * 0.027 + x * 0.012);
	const order = 0.72 * n + 0.28 * patch;
	const shown = smooth(0, 0.05, (k / 9) * 1.06 - order);
	if (shown > 0) { const dot = saturn(x, y, d, n, t); return dot && [dot[0], dot[1] * shown]; }
	return ["longan-700", 0.09 + 0.07 * d];
}

/* ---- What fills up over the days ---- */
const DAYS = [9, 7, 8, 5, 9, 6, 9, 3, 8, 7, 9, 9, 4, 8, 6, 9, 7, 9];
function month(x, y, d, n) {
	const cx = Math.floor(x / 44), cy = Math.floor(y / 44), i = cy * 7 + cx;
	if (cx > 6 || cy > 3) return null;
	const dx = (x - cx * 44 - 22) / 17, dy = (y - cy * 44 - 22) / 17, light = ball(dx, dy);
	if (i > DAYS.length) return Math.abs(Math.hypot(dx, dy) - 0.9) < 0.09 ? ["longan-700", 0.45] : null;
	if (light === null) return null;
	const f = i === DAYS.length ? 0 : DAYS[i] / 9, edge = Math.sqrt(1 - dy * dy) * (1 - 2 * f);
	if (f < 1 && dx < edge) return ["mangosteen-800", 0.34];
	if (f === 1) return face(dx, dy, 0.6 + 0.4 * light);
	return ["durian-500", 0.5 + 0.45 * light];
}
function grove(x, y, d, n) {
	const rows = [[7, 43, 25, 14, 50], [6, 50, 29, 17, 104], [5, 60, 34, 21, 168]];
	for (let row = 2; row >= 0; row--) {
		const [count, gap, left, size, base] = rows[row], col = Math.round((x - left) / gap), i = [0, 7, 13][row] + col;
		if (col < 0 || col >= count) continue;
		const a = (x - left - col * gap) / size, b = (y - (base - size * 1.3)) / size, stem = (y - base) / size;
		// A day missed is a stump, and a day to come is a sprout.
		if (i === 8) { if (Math.abs(a) < 0.26 && stem > -0.42 && stem < 0) return [stem < -0.28 ? "longan-300" : "longan-600", 0.9]; continue; }
		if (i >= 16) { if (Math.abs(a) < 0.07 && stem > -0.5 && stem < 0) return ["pandan-500", 0.8]; if (Math.hypot((Math.abs(a) - 0.17) / 0.2, (stem + 0.55) / 0.12) < 1) return ["pandan-400", 0.9]; continue; }
		const light = ball(a / (1 + 0.06 * Math.sin(8 * Math.atan2(b, a))), b);
		if (light !== null) {
			for (let q = 0; q < DAYS[i]; q++) {
				const ang = q * 2.4 + i, rad = 0.22 + 0.066 * q;
				if (Math.hypot(a - Math.cos(ang) * rad, b - Math.sin(ang) * rad) < 0.155) return [FRUITS[q][0], 1];
			}
			return [ramp(["pandan-900", "pandan-800", "pandan-700"], light, d), 0.35 + 0.45 * light];
		}
		if (Math.abs(a) < 0.13 && stem > -0.5 && stem < 0) return ["longan-500", 0.8];
	}
	return null;
}
const PRINTS = [
	(x, y, d, n) => saturn(x * 3.45 + 8, y * 3.45 + 70, d, n, 0),
	(x, y, d) => { const h = 92 - 52 * Math.exp(-(((x - 50) / 24) ** 2)); if (y > h) return y < h + 9 + 4 * Math.sin(x) && h < 62 ? ["lychee-400", 0.95] : [ramp(["mangosteen-600", "mangosteen-800"], (y - h) / 40, d), 0.65]; const s = Math.hypot(x - 50, y - 22) + 5 * Math.sin(x * 0.5); return s < 19 ? ["rambutan-300", 0.6] : [ramp(["dragonfruit-700", "lychee-500", "persimmon-400"], y / 90, d), 0.5]; },
	(x, y, d) => { if (x > 47 && x < 75 && y > 22 && y < 66 && x - 47 < (y - 22) * 0.64) return ["rambutan-100", 0.9]; if (x > 28 && x < 45 && y > 32 && y < 66 && 45 - x < (y - 32) * 0.52) return ["lychee-400", 0.9]; if (y > 69 && y < 79 && Math.abs(x - 50) < 27 - (y - 69) * 0.8) return ["persimmon-700", 0.95]; return y > 74 + 2 * Math.sin(x * 0.25) ? [ramp(["blueberry-400", "blueberry-700"], (y - 74) / 34, d), 0.7] : [ramp(["blueberry-700", "blueberry-300", "durian-300"], y / 80, d), 0.45]; },
	(x, y, d) => { const arm = (ax, top, bottom) => Math.abs(x - ax) < 5.5 && y > top && y < bottom; if (arm(50, 26, 92) || arm(31, 42, 63) || arm(69, 36, 58) || (y > 57 && y < 66 && x > 26 && x < 50) || (y > 51 && y < 60 && x > 50 && x < 74)) return ["pandan-500", 0.95]; if (y > 88) return ["persimmon-600", 0.75]; return Math.hypot(x - 74, y - 24) < 12 ? ["durian-300", 1] : [ramp(["persimmon-500", "durian-400"], y / 88, d), 0.45]; },
];
function album(x, y, d, n) {
	const cx = Math.floor(x / 80), cy = Math.floor(y / 86), i = cy * 4 + cx, u = ((x - cx * 80) / 74) * 100, v = ((y - cy * 86) / 80) * 108;
	if (cx > 3 || cy > 1 || u > 100 || v > 108) return null;
	const share = [1, 1, 0.78, 1, 0.55, 0, 0, 0][i];
	return n < share ? PRINTS[i % 4](u, v, d, n) : ["longan-700", 0.2];
}
