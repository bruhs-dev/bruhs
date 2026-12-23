// Every world is a function from a point to a colour and a brightness. One renderer prints it as dots on a hex grid,
// each dot sized by its brightness, so the whole screen is the same halftone as the dotted Bruh.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const hash = (a, b) => { const n = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return n - Math.floor(n); };
/** Picks along a list of colours, dithering between neighbours. */
const ramp = (colors, at, d) => colors[clamp(Math.floor(clamp(at) * (colors.length - 1) + d), 0, colors.length - 1)];
/** Light on a ball, from the upper left. Null outside it. */
const ball = (dx, dy) => {
	const q = dx * dx + dy * dy;
	if (q > 1) return null;
	const z = Math.sqrt(1 - q);
	return (0.25 + 0.75 * Math.max(0, -0.35 * dx - 0.45 * dy + 0.82 * z)) * (0.65 + 0.35 * Math.sqrt(z));
};
/** The Bruh's face on a ball: null for a hole, else [colour, light]. */
const face = (dx, dy, light, color = "bruh-base", thick = 0.036) => {
	if (Math.abs(dy + 0.257) < thick && Math.abs(Math.abs(dx) - 0.338) < 0.135) return null;
	if (Math.abs(dy - 0.26) < thick && Math.abs(dx) < 0.4) return ["bruh-mouth", Math.max(light, 0.5)];
	return [color, light];
};

function print(canvas, w, h, pitch, scene, state) {
	const scale = 2;
	if (canvas.width !== w * scale) { canvas.width = w * scale; canvas.height = h * scale; }
	const g = canvas.getContext("2d");
	g.setTransform(scale, 0, 0, scale, 0, 0);
	g.clearRect(0, 0, w, h);
	const rowH = (pitch * Math.sqrt(3)) / 2;
	const paths = new Map();
	for (let row = 0; row * rowH < h + pitch; row++) {
		for (let col = 0; col * pitch < w + pitch; col++) {
			const x = (col + (row & 1) / 2) * pitch, y = row * rowH;
			const dot = scene(x, y, BAYER[(row & 3) * 4 + (col & 3)], hash(col, row), state);
			if (!dot) continue;
			const r = (pitch / 2) * 0.96 * Math.sqrt(clamp(dot[1]));
			if (r < 0.22) continue;
			let p = paths.get(dot[0]);
			if (!p) paths.set(dot[0], (p = new Path2D()));
			p.moveTo(x + r, y); p.arc(x, y, r, 0, 6.2832);
		}
	}
	for (const [name, p] of paths) { g.fillStyle = PALETTE[name]; g.fill(p); }
}

