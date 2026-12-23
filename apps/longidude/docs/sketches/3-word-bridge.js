/*
 * Your words are the bridge. Every letter is one block and one metre. `s` holds the blocks laid so far, the word being
 * typed (`ghost`), and where the Bruh is, in metres along the bridge.
 */
const B = 23, SHORE = 76, R = 21;
const WOODS = ["lychee", "durian", "dragonfruit", "pandan", "persimmon", "mangosteen"];
const letters = (name) => [...name].filter((c) => /[\p{L}\p{N}]/u.test(c));
const begin = () => ({ blocks: [], words: [], ghost: "", sunk: [], p: -1.25, tail: 0, turn: 0, camera: 0, rings: [], sparks: [], hour: 0, t: 0, end: 0, jump: -1, pan: 0 });
const deckAt = (s, i, sea) => sea - 15 + 1.6 * Math.sin(s.t * 1.8 + i * 0.7) + 4 * Math.exp(-((i - s.p + 0.5) ** 2) / 1.6) * (s.jump < 0 ? 1 : 0);
/** Lays a word. Its letters drop one after another from where they hung. */
function lay(s, name) {
	const w = s.words.length;
	letters(name).forEach((ch, i) => s.blocks.push({ ch: ch.toUpperCase(), wood: WOODS[w % 6], at: s.t + i * 0.045, wet: false }));
	s.words.push(name); s.tail = s.blocks.length; s.ghost = "";
	s.cheer = letters(name).length >= 10 ? letters(name).length : 0;
}
/** A wrong word: its letters fall straight in. */
function drown(s) { letters(s.ghost).forEach((ch, i) => s.sunk.push({ ch: ch.toUpperCase(), i: s.tail + i, at: s.t + hash(i, 3) * 0.25, wet: false })); s.ghost = ""; }
const DROP = 0.2;
function step(s, dt, W, done) {
	s.t += dt;
	for (const r of s.rings) r.age += dt;
	for (const r of s.sparks) r.age += dt;
	s.rings = s.rings.filter((r) => r.age < 0.8); s.sparks = s.sparks.filter((r) => r.age < 1.3);
	let down = 0;
	s.blocks.forEach((b, i) => { if (s.t >= b.at + DROP) { down = i + 1; if (!b.wet) { b.wet = true; s.rings.push({ x: SHORE + (i + 0.5) * B, age: 0, big: 0.55 }); } } });
	for (const b of s.sunk) if (!b.wet && s.t >= b.at + 0.42) { b.wet = true; s.rings.push({ x: SHORE + (b.i + 0.5) * B, age: 0, big: 0.8 }); }
	s.sunk = s.sunk.filter((b) => s.t < b.at + 1.4);
	const was = s.p;
	if (s.p < down && s.tail) { s.p = Math.min(down, s.p + dt * (7 + 0.7 * Math.max(0, s.tail - s.p))); s.turn += ((s.p - was) * B) / R; }
	else if (s.jump < 0 && s.p === s.tail) {
		// Settle face up, and set off the fireworks for a long word.
		const rest = Math.round(s.turn / 6.2832) * 6.2832; s.turn += (rest - s.turn) * Math.min(1, dt * 9);
		if (s.cheer) { for (let k = 0; k < Math.min(5, s.cheer - 8); k++) s.sparks.push({ x: SHORE + s.p * B + (hash(k, s.tail) - 0.6) * 230, y: 130 + 110 * hash(s.tail, k), age: -k * 0.16, wood: WOODS[(k + s.words.length) % 6] }); s.hop = s.t; s.cheer = 0; }
	}
	if (done && s.jump < 0 && s.p === s.tail) s.jump = 0;
	if (s.jump >= 0) { const before = s.jump; s.jump += dt; if (s.jump < 0.9) s.turn += dt * 13.96; else s.turn = 0; if (before < 0.9 && s.jump >= 0.9) s.rings.push({ x: SHORE + (s.p + 2.2) * B, age: 0, big: 1.5 }); }
	s.hour += (Math.min(3, s.words.length / 3) - s.hour) * Math.min(1, dt * 0.7);
	const ahead = s.tail + letters(s.ghost).length;
	let aim = Math.max(SHORE + s.p * B - W * 0.34, ahead > s.tail ? SHORE + ahead * B - W + 34 : 0, 0);
	if (s.jump > 2.6) { s.pan += dt; const back = Math.max(0, SHORE + s.tail * B - W * 0.6); aim = back * (0.5 + 0.5 * Math.cos(Math.max(0, s.pan) * Math.min(1.2, 420 / (back + 1)))); }
	s.camera += (aim - s.camera) * Math.min(1, dt * (s.pan ? 3 : 5.5));
}
/** Where a block sits: its top edge, and how solid it looks. */
function tileAt(s, i, sea) {
	const b = s.blocks[i];
	if (b) { const f = clamp((s.t - b.at) / DROP), deck = deckAt(s, i, sea), since = s.t - b.at - DROP; return [mix(sea - 74, deck, f * f) + (since > 0 && since < 0.5 ? 7 * Math.exp(-since * 9) * Math.sin(since * 26) : 0), 1, b]; }
	const lost = s.sunk.find((o) => o.i === i);
	if (lost) { const f = Math.max(0, s.t - lost.at); return [sea - 74 + (f < 0.42 ? 340 * f * f : 60 + 36 * (f - 0.42)), 0.6, lost]; }
	const g = letters(s.ghost)[i - s.tail];
	return g ? [sea - 74 + 3 * Math.sin(s.t * 3 + i * 0.8), 0.5, { ch: g.toUpperCase(), wood: WOODS[s.words.length % 6] }] : null;
}
function where(s, sea) {
	const cx = SHORE + (s.p - 0.5) * B - s.camera, onto = smooth(-1, 0.4, s.p), i = Math.max(0, Math.ceil(s.p) - 1);
	let cy = mix(sea - 25 - R, deckAt(s, i, sea) - R + 1, onto), squash = 0, x = cx;
	if (s.p < s.tail && s.jump < 0) cy -= 7 * Math.abs(Math.sin(s.p * 1.5708));
	const hop = s.t - (s.hop ?? -9);
	if (hop < 0.7 && s.jump < 0) { cy -= arc(hop / 0.7, 58); }
	if (s.jump >= 0) { const u = s.jump / 0.9; if (u < 1) { x += 2.7 * B * u; cy -= arc(u, 92) - 20 * u; } else { x += 2.7 * B; cy = sea - 14 + 30 * Math.exp(-(s.jump - 0.9) * 3) * Math.sin((s.jump - 0.9) * 9 + 0.4) + 2.5 * Math.sin(s.t * 2.2); } }
	return [x, cy, squash, hop < 0.7 ? hop / 0.7 : 0];
}
function bridge(x, y, d, n, s) {
	const { t, sea, W, me: [cx, cy, , flip] } = s, wx = x + s.camera;
	const b = y < sea + 4 || s.jump < 0.9 ? bruh(x, y, cx, cy, R, s.turn + flip * 6.2832) : undefined;
	if (b !== undefined) return b;
	const i = Math.floor((wx - SHORE) / B), tile = i >= 0 && s.tops[i];
	if (tile) {
		const [ty, solid, { wood }] = tile, u = wx - SHORE - i * B, v = y - ty;
		if (u > 1 && u < B - 1 && v > 0 && v < 23 && (y < sea + 7) && !((u < 3 || u > B - 3) && (v < 2 || v > 21))) {
			if (!wood) return ["longan-400", 0.7];
			if (solid < 1) return [`${wood}-300`, 0.9];
			return [v < 4 ? `${wood}-200` : ramp([`${wood}-300`, `${wood}-400`, `${wood}-500`], (v - 4) / 20, d), 1];
		}
	}
	for (const r of s.rings) {
		const w = r.age / 0.8, ox = wx - r.x;
		if (Math.abs(ox) > 90 || y < sea - 90) continue;
		for (let k = -3; k <= 3; k++) { const px = k * 15 * r.big * (0.3 + w), py = sea - arc(Math.min(1, w * 1.2), (52 - 8 * Math.abs(k)) * r.big); if (w < 0.83 && Math.hypot(ox - px, y - py) < (5 - 3 * w) * Math.min(1.2, 0.5 + r.big * 0.5)) return ["blueberry-200", 1]; }
		if (y > sea && Math.abs(Math.hypot(ox, (y - sea - 6) * 4) - 85 * r.big * Math.sqrt(w)) < 7) return ["blueberry-200", 0.8 * (1 - w)];
	}
	for (const r of s.sparks) {
		if (r.age < 0) continue;
		const ox = wx - r.x, oy = y - r.y - 26 * r.age * r.age, off = Math.hypot(ox, oy), grow = 62 * (1 - Math.exp(-r.age * 4));
		if (off < grow + 4 && Math.cos(Math.atan2(oy, ox) * 12) > 0.45 && off > grow - 17 && off > grow * 0.35 && n > 1.6 * (r.age / 1.3) - 0.6) return [off > grow - 6 ? "rambutan-100" : `${r.wood}-300`, 1];
	}
	// The shore, with a tree on it.
	const lip = sea - 28 + 2.5 * Math.sin(wx * 0.3), tree = sea - 116;
	if (wx < 80) {
		for (const [ox, oy, r] of [[0, 0, 27], [-20, 22, 21], [21, 20, 22]]) {
			const l = ball((wx - 10 - ox) / r, (y - tree - oy) / r);
			if (l === null) continue;
			for (const [fx, fy] of [[-14, 8], [10, -6], [20, 22], [-3, 26]]) if (Math.hypot(wx - 10 - fx, y - tree - fy) < 5) return ["lychee-400", 1];
			return [ramp(["pandan-800", "pandan-700", "pandan-600", "pandan-400"], l, d), 0.45 + 0.5 * l];
		}
		if (Math.abs(wx - 10) < 4 && y > tree + 22 && y < lip + 4) return ["longan-600", 0.9];
		if (wx < SHORE - 2 - (y - lip) * 0.16 && y > lip && y < sea + 40) return y < lip + 9 ? [d > 0.5 ? "pandan-400" : "pandan-500", 0.95] : [ramp(["persimmon-600", "persimmon-800", "longan-700"], (y - lip) / 50 + 0.12 * Math.sin(y * 0.9 + wx * 0.05), d), 0.85];
	}
	// A flag every 25 metres.
	const m = Math.round((wx - SHORE) / (25 * B)), fx = wx - SHORE - m * 25 * B;
	if (m > 0 && y > sea - 104 && y < sea + 4) { if (Math.abs(fx) < 1.8) return ["rambutan-100", 1]; if (fx > 0 && fx < 42 && y < sea - 78 + 2 * Math.sin(fx * 0.2 - t * 4) && y > sea - 104 + 2 * Math.sin(fx * 0.2 - t * 4)) return ["rambutan-100", 0.95]; }
	const { hour } = s, first = Math.min(2, Math.floor(hour)), at = d < smooth(0.1, 0.95, hour - first) ? first + 1 : first;
	const sunX = W - 60 - hour * W * 0.1, sunY = sea * (0.4 + 0.42 * Math.abs(hour / 3 - 0.36) ** 1.5 * 1.6);
	if (y > sea) {
		const wave = Math.sin(y * 0.6 + 1.6 * Math.sin(wx * 0.04 + t * 0.8) - t * 1.5), deep = (y - sea) / 190;
		if (tile && tile[1] === 1 && y < sea + 22 && y > sea + 8 && wave > -0.3) return [`${tile[2].wood}-700`, 0.5];
		if (y < sea + 4 + 2 * Math.sin(wx * 0.12 + t * 2)) return ["blueberry-200", 0.75];
		if (Math.abs(x - sunX) < 14 + deep * 60 + 9 * wave && wave > -0.1 + d * 0.5) return [at === 3 ? "rambutan-200" : "durian-300", 0.7];
		return [ramp(at === 3 ? ["blueberry-800", "blueberry-950"] : ["blueberry-500", "blueberry-700", "blueberry-900"], deep * 1.3, d), 0.5 + 0.12 * wave];
	}
	const base = sea - 446, yy = y - base;
	const ix = x + s.camera * 0.5 - 190, k = Math.floor(ix / 330), lx = ix - k * 330 - 165;
	if (k >= 0 && yy > 355) {
		const fruit = ["persimmon", "dragonfruit", "blueberry", "mangosteen", "durian", "lychee"][k % 6];
		for (const [ox, oy, r] of [[-34, 397, 21], [2, 386, 27], [38, 400, 19]]) { const l = ball((lx - ox) / r, (yy - oy) / (r * 0.86)); if (l !== null) return [ramp([`${fruit}-700`, `${fruit}-500`, `${fruit}-400`], l, d), 0.42 + 0.5 * l]; if (Math.abs(lx - ox) < 2.5 && yy > oy && yy < 436) return ["longan-600", 0.8]; }
		if (yy > 446 - 24 * (1 - (lx / 78) ** 2)) return [ramp(["pandan-400", "pandan-700"], (yy - 424) / 24, d), 0.7];
	}
	if (yy > 350) {
		const hx = x + s.camera * 0.2, hill = 414 - 36 * Math.exp(-(((((hx + 40) % 420) - 170) / 70) ** 2)) - 22 * Math.exp(-(((((hx + 230) % 420) - 200) / 48) ** 2));
		if (yy > hill) return [ramp(HILLS[at], (yy - hill) / 46, d), 0.55];
	}
	const sun = Math.hypot(x - sunX, y - sunY);
	if (hour < 2.6 && sun < 27) return ["durian-200", 1];
	if (hour >= 2.6 && Math.hypot(x - W + 70, y - sea * 0.42) < 24 && Math.hypot(x - W + 80, y - sea * 0.42 + 7) > 21) return ["rambutan-100", 1];
	const span = Math.max(560, W + 160), cloudX = x + s.camera * 0.1 + t * 3;
	let cloud = -1;
	for (const [px, py, r] of [[60, 0.44, 46], [230, 0.56, 56], [390, 0.4, 50], [560, 0.53, 44], [720, 0.42, 54]]) {
		const qx = (((cloudX - px + span / 2) % span + span) % span - span / 2) / r, oy = y - sea * py;
		if (px < span && Math.abs(qx) < 1 && Math.abs(oy) < 20) cloud = Math.max(cloud, 1 - Math.hypot(qx, (oy + (oy < 0 ? 5 * Math.abs(Math.sin(cloudX * 0.08)) : 0)) / (oy < 0 ? 15 : 6)));
	}
	if (cloud > 0) return [at === 3 ? "mangosteen-600" : at === 1 ? "rambutan-100" : "persimmon-100", 0.5 + 0.45 * smooth(0, 0.4, cloud)];
	if (at === 3 && n > 0.988) return ["rambutan-100", 0.8];
	const up = y / sea;
	return [ramp(SKIES[at], up ** 1.2 + 0.2 * Math.exp(-sun / 44), d), ((at === 3 ? 0.2 : 0.4) + 0.22 * up) * (0.3 + 0.7 * smooth(84, 140, y))];
}
