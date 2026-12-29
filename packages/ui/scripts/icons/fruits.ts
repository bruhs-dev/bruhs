/** Palette fruit silhouettes for inline use and more detailed, monochrome palette headings. */
import type { Draw, Pen } from "./pen.ts";

type Point = readonly [number, number];
const TURN = Math.PI * 2;
const polar = (cx: number, cy: number, r: number, turn: number): Point => [cx + r * Math.cos(turn * TURN), cy + r * Math.sin(turn * TURN)];

/** A smooth tapered curved stroke (stem or tendril) sampled along a quadratic Bezier. */
function tendril(p: Pen, p0: Point, p1: Point, p2: Point, wStart: number, wEnd: number, steps = 5): void {
  const left: Point[] = [];
  const right: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const x = mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0];
    const y = mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1];
    const dx = 2 * mt * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
    const dy = 2 * mt * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
    const len = Math.hypot(dx, dy) || 1;
    const [nx, ny] = [-dy / len, dx / len];
    const hw = (wStart + (wEnd - wStart) * t) / 2;
    left.push([x + nx * hw, y + ny * hw]);
    right.push([x - nx * hw, y - ny * hw]);
  }
  p.poly([...left, ...right.reverse()]);
}

/** A curved pointed leaf, blade or flame scale sampled along a quadratic Bezier spine. */
function blade(p: Pen, base: Point, ctrl: Point, tip: Point, belly: number, baseW = 0.5, steps = 6): void {
  const left: Point[] = [];
  const right: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const x = mt * mt * base[0] + 2 * mt * t * ctrl[0] + t * t * tip[0];
    const y = mt * mt * base[1] + 2 * mt * t * ctrl[1] + t * t * tip[1];
    const dx = 2 * mt * (ctrl[0] - base[0]) + 2 * t * (tip[0] - ctrl[0]);
    const dy = 2 * mt * (ctrl[1] - base[1]) + 2 * t * (tip[1] - ctrl[1]);
    const len = Math.hypot(dx, dy) || 1;
    const [nx, ny] = [-dy / len, dx / len];
    const env = i === steps ? 0 : baseW * (1 - t) * (1 - t) + belly * Math.sin(Math.pow(t, 0.75) * Math.PI);
    left.push([x + nx * env, y + ny * env]);
    right.push([x - nx * env, y - ny * env]);
  }
  p.poly([...left, ...right.reverse()]);
}

/** Draws a back berry ring cut cleanly `gap` units away from a front berry circle. */
function tuckedBerry(p: Pen, bx: number, by: number, br: number, fx: number, fy: number, fr: number, gap: number, width: number): void {
  const gapR = fr + gap;
  const d = Math.hypot(bx - fx, by - fy);
  const cosA = (br * br + d * d - gapR * gapR) / (2 * br * d);
  const baseAngle = (Math.atan2(fy - by, fx - bx) * 180) / Math.PI;
  const span = (Math.acos(Math.max(-1, Math.min(1, cosA))) * 180) / Math.PI;
  p.arc(bx, by, br - width / 2, baseAngle + span, baseAngle + 360 - span, { width });
}

/** A plump teardrop clove (wide rounded outer head, tapered inner tip) for a halved mangosteen. */
function clove(p: Pen, cx: number, cy: number, angle: number, innerR: number, outerR: number, halfWidth: number): void {
  const [ux, uy] = [Math.cos(angle), Math.sin(angle)];
  const [nx, ny] = [-uy, ux];
  const pts: Point[] = [];
  const steps = 10;
  for (let i = 0; i < steps; i++) {
    const theta = (i / steps) * TURN;
    const t = (Math.cos(theta) + 1) / 2;
    const r = innerR + (outerR - innerR) * t;
    const w = halfWidth * Math.sin(theta) * Math.pow(t, 0.3);
    pts.push([cx + ux * r + nx * w, cy + uy * r + ny * w]);
  }
  p.poly(pts);
}

/** Work in botanical proportions on the 16 grid. The display drawing has room for finer surface marks. */
function fruit(p: Pen, leafSteps?: number) {
  const { u, size } = p;
  const display = size === 40;
  const point = ([x, y]: Point): Point => [u(x), u(y)];
  const leaf = (base: Point, bend: Point, tip: Point, width: number, foot = 0.3) =>
    blade(p, point(base), point(bend), point(tip), u(width), u(foot), leafSteps);
  const twig = (base: Point, bend: Point, tip: Point, width: number, end: number) =>
    tendril(p, point(base), point(bend), point(tip), u(width), u(end));
  const dot = (x: number, y: number, radius: number) => p.circle(u(x), u(y), u(radius));
  // In the large drawing a 2.25px outline sits beside display type.
  const weight = display ? 2.25 : p.w;
  return { display, point, leaf, twig, dot, weight };
}

/** A tilted fruit, with its stem at the top. Vary the radius around the skin without distorting the cut face. */
function rind(p: Pen, cx: number, cy: number, rx: number, ry: number, tilt: number, inset: number, bumps = 0, depth = 0) {
  const at = (x: number, y: number): Point => [
    p.u(cx + x * Math.cos(tilt) - y * Math.sin(tilt)),
    p.u(cy + x * Math.sin(tilt) + y * Math.cos(tilt)),
  ];
  const contour = (cut: boolean) => {
    const n = !cut && bumps ? bumps * 2 : p.size === 40 ? 36 : 24;
    const points: Point[] = [];
    for (let i = 0; i < n; i++) {
      const angle = (TURN * i) / n;
      const offset = cut ? -inset / p.k : i % 2 ? depth : 0;
      const taper = 1 + 0.09 * Math.sin(angle);
      points.push(at((rx + offset) * Math.cos(angle) * taper, (ry + offset) * Math.sin(angle)));
    }
    p.poly(points, cut);
  };
  contour(false);
  contour(true);
  return at;
}

export const FRUITS: Record<string, Draw> = {
  lychee: (p) => {
    const { display, twig, leaf, dot, weight } = fruit(p);
    // The pointed end hangs down and to the left. Shallow bumps catch the light along the skin.
    rind(p, 7.3, 9.5, 4.94, 5, 3.4, weight * 0.88, display ? 24 : p.pick(12, 15, 18), display ? 0.37 : 0.46);
    twig([7.9, 4.8], [8.1, 3.1], [6.3, 1.65], 1.15, 0.88);
    leaf([7.6, 3.25], [10.8, 0.78], [14.5, 3.49], 1.03);
    for (const [x, y] of [[5.57, 8.42], [7.66, 7.31], [7.47, 9.63], [6.05, 11.36], [9.42, 8.68]]) dot(x, y, display ? 0.37 : 0.55);
    if (display) {
      for (const [x, y] of [[4.56, 10], [7.79, 11.87], [9.7, 10.7], [9.3, 6.5]]) dot(x, y, 0.34);
    }
  },

  persimmon: (p) => {
    const { u, size } = p;
    const { twig, leaf, weight, display } = fruit(p);
    // Squat, almost square Fuyu with a depressed stem and a wide four-lobed cap.
    for (const cut of [false, true]) {
      const pts: Point[] = [];
      const n = display ? 40 : 28;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TURN;
        const [x, y] = [Math.cos(a), Math.sin(a)];
        const r = (Math.abs(x) ** 3.65 + Math.abs(y) ** 3.65) ** (-1 / 3.65);
        const inset = cut ? weight : 0;
        pts.push([size / 2 + (u(6.55) - inset) * r * x * (1 - 0.044 * y), u(9.48) + (u(4.45) - inset) * r * y + u(0.24 * y ** 8)]);
      }
      p.poly(pts, cut);
    }
    twig([8, 5.3], [7.7, 3.6], [8.26, 1.5], 1.67, 1.38);
    leaf([8, 5], [5.9, 2.5], [3.17, 3.41], 1.18, 0.65);
    leaf([8, 5], [10.1, 2.5], [12.83, 3.41], 1.18, 0.65);
    leaf([8, 5], [7.4, 7.1], [4.6, 7.3], 0.92, 0.72);
    leaf([8, 5], [8.75, 6.9], [11.8, 7.3], 0.92, 0.72);
    if (display) twig([3.9, 8.2], [3.25, 10.15], [4.9, 11.95], 0.72, 0.15);
  },

  durian: (p) => {
    const { display, weight, twig } = fruit(p);
    // Heavy, leaning pod with close-set pyramids across the face and a thick hooked stalk.
    const at = rind(p, 7.5, 8.55, 4.85, 5.36, 0.59, weight * 0.83, display ? 25 : p.pick(13, 16, 18), display ? 0.94 : 1.1);
    twig([9.8, 5.1], [10.8, 2.45], [13.65, 2.1], 1.65, 1.34);
    const thorn = (x: number, y: number, r: number) => p.poly([at(x - r, y + 0.29 * r), at(x + 0.4 * r, y - r), at(x + r, y + 0.65 * r)]);
    if (display) {
      for (const y of [-2.8, -0.9, 1, 2.9]) {
        const count = Math.abs(y) > 2 ? 2 : 3;
        for (let i = 0; i < count; i++) thorn((i - (count - 1) / 2) * 2.1, y, 0.68);
      }
    } else {
      thorn(-1.4, -0.8, 0.91);
      thorn(1.28, -1.15, 0.9);
      thorn(0.25, 1.48, 0.98);
    }
  },

  pandan: (p) => {
    const { point, leaf, display } = fruit(p, p.size === 40 ? 14 : 8);
    // Let the long blades lean together and bend out at the tips.
    leaf([7.19, 9.49], [4.57, 1.66], [1.04, 5.76], 0.54, 0.54);
    leaf([7.93, 9.36], [6.84, 0.84], [3.06, 1.85], 0.54, 0.57);
    leaf([8.69, 9.18], [8.09, 1.87], [10.83, 1.04], 0.57, 0.54);
    leaf([9.52, 8.82], [12.14, 1.21], [14.98, 4.49], 0.57, 0.53);
    if (display) leaf([9.08, 8.94], [9.65, 3.31], [13.14, 1.63], 0.33, 0.28);

    // Keep the turn in the knot angular on small grids so the loop stays open.
    const small = p.size <= 20;
    const band: Point[] = small
      ? [[1.06, 10.41], [3.01, 6.63], [6.93, 10.37], [12.58, 9.12], [13.39, 10.89], [4.19, 13.22]]
      : [
          [1.16, 10.23], [1.31, 8.61], [2.26, 7.61], [3.83, 7.51], [5.01, 8.36], [6.81, 11.01],
          [10.24, 10.18], [13.61, 8.52], [14.19, 10.16], [10.74, 11.95], [5.37, 13.41], [3.41, 13.22], [2.02, 12.16],
        ];
    const loop: Point[] = small
      ? [[2.59, 10.25], [3.43, 8.72], [5.96, 11.13], [4.23, 11.71]]
      : [[2.49, 9.64], [3.14, 8.83], [3.99, 9.28], [5.49, 11.72], [3.98, 11.84], [2.81, 10.91]];
    const ends: Point[] = [[6.43, 12.14], [9.32, 11.74], [11.91, 14.43], [8.67, 14.87], [7.99, 12.93], [7.41, 14.93], [5.86, 14.64]];
    p.poly(band.map(point));
    p.poly(loop.map(point), true);
    p.poly(ends.map(point));
  },

  blueberry: (p) => {
    const { u } = p;
    const { display, leaf, weight } = fruit(p);
    const [fx, fy, fr] = [u(6.05), u(9.95), u(4.86)];
    p.ring(fx, fy, fr, weight);
    // Recessed calyx, offset toward the stem.
    const crown: Point[] = [];
    for (let i = 0; i < 10; i++) crown.push(polar(u(5.72), u(9.5), i % 2 ? u(1.07) : u(1.96), i / 10 - 0.29));
    p.poly(crown);
    if (display) p.circle(u(5.72), u(9.5), u(0.5), true);
    const gap = display ? 1.9 : p.pick(1.05, 1.25, 1.5);
    tuckedBerry(p, u(11.2), u(6.65), u(3.5), fx, fy, fr, gap, weight);
    tuckedBerry(p, u(11.8), u(11.9), u(2.69), fx, fy, fr, gap, weight);
    leaf([5.68, 4.45], [5.32, 1.7], [9.85, 1.64], 1.18);
    if (display) p.arc(u(11.45), u(6.45), u(1.53), 260, 345, { width: 1.5 });
  },

  mangosteen: (p) => {
    const { u } = p;
    const { leaf, twig, display } = fruit(p);
    // Thick half-shell with a leafy cap and unequal, rounded segments of white flesh.
    const [x, y] = [u(8), u(9)];
    p.ring(x, y, u(5.91), display ? 3.5 : p.pick(1.65, 1.97, 2.25));
    twig([8, 4.05], [7.65, 2.5], [8.25, 1.3], 1.25, 1.05);
    leaf([8, 3.9], [4.6, 1.32], [2.45, 4.5], 1.27, 0.56);
    leaf([8, 3.9], [11.4, 1.32], [13.55, 4.5], 1.27, 0.56);
    const widths = [1.13, 0.88, 0.99, 1.22, 0.91];
    widths.forEach((w, i) => clove(p, x, y, (i / 5 - 0.29) * TURN, u(0.56), u(3.36), u(w)));
  },

  dragonfruit: (p) => {
    const { display, leaf, weight, dot } = fruit(p);
    // Cut lengthwise to expose the speckled flesh. The bracts sweep toward the crown.
    rind(p, 7.8, 9.1, 4.72, 5.7, 0.39, weight);
    leaf([9.15, 4.16], [9, 2.6], [12.42, 1.15], 1.17, 0.71);
    leaf([6.74, 4.78], [5, 4.4], [5.3, 1.18], 1.02, 0.55);
    leaf([11.81, 6.27], [13.55, 5.78], [14.38, 3.12], 0.86, 0.62);
    leaf([3.98, 8.11], [2.4, 7.9], [1.95, 4.18], 0.92, 0.6);
    leaf([11.57, 10.98], [14, 10.78], [14.95, 7.65], 1.03, 0.64);
    leaf([4.22, 12.92], [1.92, 12.48], [1.23, 9.3], 0.87, 0.5);
    const seeds = [[8.5, 6.55], [6.1, 8.5], [9.44, 9.1], [7.15, 11.24]];
    if (display) seeds.push([7.91, 9.31], [6.5, 6.8], [10.17, 7.32], [5.35, 10.42], [9.45, 11.25], [8.18, 12.85], [6.01, 12.38], [7.7, 7.94]);
    for (const [x, y] of seeds) dot(x, y, display ? 0.35 : 0.55);
  },

  rambutan: (p) => {
    const { display, weight, twig } = fruit(p);
    const at = rind(p, 8, 8, 4.33, 4.94, display ? 0.51 : 0.52, weight * 0.91);
    // Offset the roots and bend the hairs sideways in small groups, like the soft hooks on the peel.
    const hairs = display ? 18 : p.pick(12, 13, 15);
    for (let i = 0; i < hairs; i++) {
      const a = ((i + 0.09 * Math.sin(i * 4)) / hairs) * TURN;
      const sway = 0.16 + 0.05 * Math.cos(i * 2);
      const hair = (d: number, bend: number) => at((4.33 + d) * Math.cos(a + bend), (4.94 + d) * Math.sin(a + bend));
      tendril(p, hair(-0.35, 0), hair(2.38, -0.04), hair(1.55 + 0.29 * Math.sin(i * 7), sway), p.u(display ? 0.68 : 1.07), p.u(0.24));
    }
    twig([6.25, 8.02], [6.18, 6.15], [7.6, 6.18], 0.91, 0.24);
    twig([8.22, 9.92], [9.84, 9.5], [9.53, 7.65], 0.91, 0.24);
    if (display) {
      twig([8.54, 6.82], [9.51, 5.52], [9.1, 4.68], 0.65, 0.17);
      twig([5.84, 9.42], [5.57, 10.51], [6.91, 10.89], 0.65, 0.17);
    }
  },

  longan: (p) => {
    const { u } = p;
    const { leaf, twig, dot, weight, display } = fruit(p);
    // The pale flesh and its glossy dark seed peek out of a broken shell.
    const [x, y, r] = [u(6.11), u(9.65), u(5.03)];
    p.ring(x, y, r, weight);
    dot(6.27, 8.98, display ? 2.36 : 2.12);
    p.circle(u(5.53), u(8.25), u(0.74), true);
    p.arc(x, y, u(3.96), 27, 153, { width: u(2.14) });
    tuckedBerry(p, u(11.75), u(6.47), u(3.13), x, y, r, -0.42, weight);
    twig([11.7, 3.86], [11.39, 2.57], [12.35, 1.35], 1.13, 0.95);
    leaf([11.79, 3.75], [6.71, 1.22], [3.49, 2.89], 0.87);
  },
};
