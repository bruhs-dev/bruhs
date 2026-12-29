/**
 * Bruhs' own drawings of editing, CRUD, clipboard, and adjustment controls (Batch 1 of the Phosphor-free set).
 */
import type { Draw, Pen } from "./pen.ts";
import { after, chevron, type Point, sign, uTurn } from "./shapes.ts";

/** Shared coordinates for paper-plane outline and fill cuts. */
export function paperPlanePoints(p: Pen): { tip: Point; left: Point; bot: Point; fold: Point } {
  const { c, size } = p;
  return {
    tip: [size - c(1.5), c(1.5)],
    left: [c(1.5), c(5.75)],
    bot: [size - c(5.75), size - c(1.5)],
    fold: [c(6.5), size - c(6.5)],
  };
}

export const EDITING: Record<string, Draw> = {
  plus: (p) => {
    const { o, axis } = p;
    const r = o(6.25);
    p.hline(axis - r, axis + r, axis);
    p.vline(axis, axis - r, axis + r);
  },

  minus: (p) => {
    const { o, axis } = p;
    const r = o(6.25);
    p.hline(axis - r, axis + r, axis);
  },

  pencil: (p) => {
    const { c, u, size } = p;
    // 45-degree pencil pointing bottom-left, crisp flat eraser cap, collar seam, and triangular nib.
    const [lo, hi] = [c(2), size - c(2)];
    const d = u(2.1) * Math.SQRT1_2;
    const neck = u(3.5);
    const [nx, ny] = [lo + neck, hi - neck];
    const [tx, ty] = [hi - d, lo + d];
    const p1: Point = [tx - d, ty - d];
    const p2: Point = [tx + d, ty + d];
    const p3: Point = [nx + d, ny + d];
    const p4: Point = [lo, hi];
    const p5: Point = [nx - d, ny - d];
    p.stroke([p5, p1, p2, p3, p4, p5, p1], { clip: { minX: c(1.5), maxX: size - c(1.5), minY: c(1.5), maxY: size - c(1.5) } });
    const collar = u(3.0);
    const [cx, cy] = [tx - collar * Math.SQRT1_2, ty + collar * Math.SQRT1_2];
    p.stroke([[cx - d, cy - d], [cx + d, cy + d]]);
  },

  "check-circle": (p) => {
    const { c, size, pick } = p;
    const m = size / 2;
    p.ring(m, m, c(6.5));
    const [fx, fy] = [m - pick(1, 1, 1.5), m + pick(1.5, 2, 2.5)];
    const [sl, sr] = [pick(2, 2.5, 3), pick(3.5, 4.5, 5.5)];
    p.stroke([[fx - sl, fy - sl], [fx, fy], [fx + sr, fy - sr]], { a: "corner", b: "corner" });
  },

  "x-circle": (p) => {
    const { c, size, pick } = p;
    const m = size / 2;
    p.ring(m, m, c(6.5));
    const r = pick(2.5, 3, 4);
    p.stroke([[m - r, m - r], [m + r, m + r]], { a: "corner", b: "corner" });
    p.stroke([[m + r, m - r], [m - r, m + r]], { a: "corner", b: "corner" });
  },

  "plus-circle": (p) => {
    const { o, axis } = p;
    sign(p);
    const r = o(3.25);
    p.hline(axis - r, axis + r, axis);
    p.vline(axis, axis - r, axis + r);
  },

  "minus-circle": (p) => {
    const { o, axis } = p;
    sign(p);
    const r = o(3.25);
    p.hline(axis - r, axis + r, axis);
  },

  "floppy-disk": (p) => {
    const { c, w, size } = p;
    const R = 2;
    const r = R - w;
    const [x1, y1, x2, y2] = [c(1.5), c(1.5), size - c(1.5), size - c(1.5)];
    const cut = c(3);
    // Outer chamfered shell (clockwise outer, CCW inner).
    p.raw(
      `M${x1 + R} ${y1}L${x2 - cut} ${y1}L${x2} ${y1 + cut}L${x2} ${y2 - R}A${R} ${R} 0 0 1 ${x2 - R} ${y2}L${x1 + R} ${y2}A${R} ${R} 0 0 1 ${x1} ${y2 - R}L${x1} ${y1 + R}A${R} ${R} 0 0 1 ${x1 + R} ${y1}Z`,
    );
    const [ix1, iy1, ix2, iy2] = [x1 + w, y1 + w, x2 - w, y2 - w];
    p.raw(
      `M${ix1 + r} ${iy1}A${r} ${r} 0 0 0 ${ix1} ${iy1 + r}L${ix1} ${iy2 - r}A${r} ${r} 0 0 0 ${ix1 + r} ${iy2}L${ix2 - r} ${iy2}A${r} ${r} 0 0 0 ${ix2} ${iy2 - r}L${ix2} ${y1 + cut + w * 0.4}L${x2 - cut - w * 0.4} ${iy1}Z`,
    );
    // Top metal shutter and bottom label pocket with whole clear pixels beside the outer walls.
    p.frame(c(4.5), y1, c(10), c(6), [0, 0, 1, 1]);
    p.frame(c(4.5), c(9), size - c(4.5), y2, [1, 1, 0, 0]);
  },

  scissors: (p) => {
    const { c, u, size } = p;
    const r = u(2.6);
    const [cx, topY, botY] = [c(4.25), c(4.25), size - c(4.25)];
    p.ring(cx, topY, r);
    p.ring(cx, botY, r);
    // Two crossing blades opening cleanly to the right.
    const [px, py] = [cx + u(1.2), topY + u(1.2)];
    const [qx, qy] = [cx + u(1.2), botY - u(1.2)];
    p.stroke([[px, py], [size - c(2), size - c(3)]], { b: "corner" });
    p.stroke([[qx, qy], [size - c(2), c(3)]], { b: "corner" });
  },

  clipboard: (p) => {
    const { c, w, size } = p;
    const m = size / 2;
    const R = 2;
    const r = R - w;
    const [x1, y1, x2, y2] = [c(2.5), c(3), size - c(2.5), size - c(1.5)];
    const clipHalf = c(2.5);
    const clipTop = c(1);
    const clipBot = Math.max(c(4.5), after(clipTop + w) + w);
    const [cl, cr] = [m - clipHalf, m + clipHalf];
    // Board frame stopping cleanly at the clip sides on top.
    p.raw(
      `M${cr} ${y1}L${x2 - R} ${y1}A${R} ${R} 0 0 1 ${x2} ${y1 + R}L${x2} ${y2 - R}A${R} ${R} 0 0 1 ${x2 - R} ${y2}L${x1 + R} ${y2}A${R} ${R} 0 0 1 ${x1} ${y2 - R}L${x1} ${y1 + R}A${R} ${R} 0 0 1 ${x1 + R} ${y1}L${cl} ${y1}L${cl} ${y1 + w}L${x1 + w + r} ${y1 + w}A${r} ${r} 0 0 0 ${x1 + w} ${y1 + w + r}L${x1 + w} ${y2 - w - r}A${r} ${r} 0 0 0 ${x1 + w + r} ${y2 - w}L${x2 - w - r} ${y2 - w}A${r} ${r} 0 0 0 ${x2 - w} ${y2 - w - r}L${x2 - w} ${y1 + w + r}A${r} ${r} 0 0 0 ${x2 - w - r} ${y1 + w}L${cr} ${y1 + w}Z`,
    );
    p.frame(cl, clipTop, cr, clipBot, 1.5);
  },

  "upload-simple": (p) => {
    const { c, o, w, axis, size } = p;
    // Open tray along the bottom matching download-simple 1:1.
    const [x1, x2, bot] = [c(2), size - c(2), size - c(1.5)];
    const wallTop = c(10);
    p.rect(x1, wallTop, x1 + w, bot);
    p.rect(x2 - w, wallTop, x2, bot);
    p.rect(x1, bot - w, x2, bot);
    // Upward arrow centered on the axis with grid-snapped ends.
    const reach = o(3.25);
    const ends = c(5.5);
    const tip = ends - reach;
    p.vline(axis, tip, c(10.5));
    chevron(p, [axis, tip], reach, "up");
  },

  "paper-plane": (p) => {
    const { c, size } = p;
    const { tip, left, bot, fold } = paperPlanePoints(p);
    const clip = { minX: c(1.5), maxX: size - c(1.5), minY: c(1.5), maxY: size - c(1.5) };
    p.stroke([left, tip, bot, fold, left, tip], { clip });
    p.stroke([fold, tip], { clip });
  },

  "arrow-u-up-right": (p) => uTurn(p, "right"),

  "sliders-horizontal": (p) => {
    const { c, l, size } = p;
    const rad = c(2.25);
    const [x1, x2] = [c(1.5), size - c(1.5)];
    const [y1, y2] = [l(4.25), size - l(4.25)];
    const [kx1, kx2] = [size - c(5.5), c(5.5)];
    // Two staggered slider tracks with crisp circular knobs and grid-snapped horizontal strokes.
    p.ring(kx1, y1, rad);
    p.hline(x1, kx1 - rad + 0.5, y1);
    p.hline(kx1 + rad - 0.5, x2, y1);
    p.ring(kx2, y2, rad);
    p.hline(x1, kx2 - rad + 0.5, y2);
    p.hline(kx2 + rad - 0.5, x2, y2);
  },

  "dots-six-vertical": (p) => {
    const { size, pick } = p;
    const m = size / 2;
    const r = pick(1.25, 1.5, 1.75);
    const dx = pick(2.5, 3, 3.5);
    const dy = pick(4, 5, 6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 0, 1]) p.circle(m + sx * dx, m + sy * dy, r);
    }
  },
};
