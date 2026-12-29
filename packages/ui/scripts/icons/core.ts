/**
 * Bruhs' own drawings of the core icons: the ones the apps use, under the names Phosphor gives them.
 *
 * The rules each follows. A 16px grid with 1px left clear all round. One stroke, 1.5px, at 16, 20 and 24. Every level
 * and upright edge on a whole or a half pixel. Flat ends: square on a level or upright stroke, a corner on the grid
 * on a slanted one. Sharp joins, and a 2px outer corner on a box. Circles stay circles. A part behind another stops
 * 1px short of it. Slants are 45 degrees where the picture allows.
 *
 * A drawing names places on the 16 grid and the pen moves each to the nearest half pixel at the size it draws. So a
 * drawing places its anchors, and works the rest out from them: a slant drawn between two places moved separately
 * would stop being 45 degrees.
 *
 * After adding or editing a drawing, follow `packages/ui/docs/fonts-and-icons/icon-philosophy.md`: pass both the
 * mathematical invariants (`pnpm --filter @bruhs/theme check`) and the blind monochrome open-ended recognition
 * benchmark (`pnpm --filter @bruhs/theme benchmark:icons --help`).
 */
import { COMMS } from "./comms.ts";
import { CONTROLS } from "./controls.ts";
import { EDITING } from "./editing.ts";
import { FILES } from "./files.ts";
import { FILL } from "./fills.ts";
import { KINDS } from "./kinds.ts";
import { MEDIA } from "./media.ts";
import { NAVIGATION } from "./navigation.ts";
import type { Draw, Pen } from "./pen.ts";
import { after, arrow, before, caret, chevron, type Point, shackle } from "./shapes.ts";
import { STATES } from "./states.ts";

/** The gear's outer teeth and ring geometry, shared by its outline and fill cuts. */
export function gearTeeth(p: Pen, ringRadius: number): void {
  const { c, u, size } = p;
  const m = size / 2;
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3 + Math.PI / 6;
    const [ux, uy] = [Math.cos(angle), Math.sin(angle)];
    const at = (radial: number, across: number): Point => [m + ux * radial - uy * across, m + uy * radial + ux * across];
    p.poly([at(ringRadius - 0.5, u(1.25)), at(c(7), u(0.85)), at(c(7), -u(0.85)), at(ringRadius - 0.5, -u(1.25))]);
  }
}

const FIRST: Record<string, Draw> = {
  check: (p) => {
    const { c } = p;
    // The corner at the foot, a short stroke up to the left of it and a long one up to the right, centered vertically.
    const [x, y] = [c(6), c(11.5)];
    p.stroke([[x - c(4), y - c(4)], [x, y], [x + c(8), y - c(8)]], { a: "corner", b: "corner" });
  },

  x: (p) => {
    const lo = p.c(3);
    const hi = p.size - lo;
    p.stroke([[lo, lo], [hi, hi]], { a: "corner", b: "corner" });
    p.stroke([[hi, lo], [lo, hi]], { a: "corner", b: "corner" });
  },

  "caret-down": (p) => caret(p, "down"),
  "caret-up": (p) => caret(p, "up"),
  "caret-right": (p) => caret(p, "right"),
  "caret-left": (p) => caret(p, "left"),

  "caret-up-down": (p) => {
    const { c } = p;
    const reach = c(3.5);
    const x = c(8);
    chevron(p, [x, c(6.5) - reach], reach, "up");
    chevron(p, [x, p.size - c(6.5) + reach], reach, "down");
  },

  "arrow-right": (p) => arrow(p, "right"),
  "arrow-left": (p) => arrow(p, "left"),
  "arrow-down": (p) => arrow(p, "down"),
  "arrow-up": (p) => arrow(p, "up"),

  "arrow-up-right": (p) => {
    const { c, l, r } = p;
    // A square corner at the top right, and a slant up into it from the bottom left.
    const [x, y] = [r(13), l(3)];
    p.stroke([[c(5.5), y], [x, y], [x, p.size - c(5.5)]]);
    const foot = c(3);
    p.stroke([[foot, x + y - foot], [x, y]], { a: "corner" });
  },

  "magnifying-glass": (p) => {
    const { c, w } = p;
    const m = c(7);
    const radius = c(5.5);
    p.ring(m, m, radius);
    // The handle starts inside the ring's stroke and ends in a corner on the grid.
    const from = m + (radius - w / 2) * Math.SQRT1_2;
    const end = c(14.5);
    p.stroke([[from, from], [end, end]], { b: "corner" });
  },

  copy: (p) => {
    const { c, w } = p;
    const R = 2;
    const r = R - w;
    // Two square sheets. The front one is low and left.
    const margin = c(1.5);
    const side = c(9.5);
    const shift = c(3.5);
    p.frame(margin, margin + shift, margin + side, margin + shift + side, R);
    // The back one is high and right, and stops 1px short of the front one where it passes behind.
    const [x1, y1, x2, y2] = [margin + shift, margin, margin + shift + side, margin + side];
    const gx = after(margin + side);
    const gy = before(margin + shift);
    p.raw(
      `M${x1} ${gy}L${x1} ${y1 + R}A${R} ${R} 0 0 1 ${x1 + R} ${y1}L${x2 - R} ${y1}A${R} ${R} 0 0 1 ${x2} ${y1 + R}L${x2} ${y2 - R}A${R} ${R} 0 0 1 ${x2 - R} ${y2}L${gx} ${y2}L${gx} ${y2 - w}L${x2 - w - r} ${y2 - w}A${r} ${r} 0 0 0 ${x2 - w} ${y2 - w - r}L${x2 - w} ${y1 + w + r}A${r} ${r} 0 0 0 ${x2 - w - r} ${y1 + w}L${x1 + w + r} ${y1 + w}A${r} ${r} 0 0 0 ${x1 + w} ${y1 + w + r}L${x1 + w} ${gy}Z`,
    );
  },

  "link-simple": (p) => {
    const { c, o, w, axis, size } = p;
    // Two halves of a chain, each a C open towards the middle, and the bar that joins them.
    const [y1, y2] = [axis - o(3.75), axis + o(3.75)];
    const R = (y2 - y1) / 2;
    const half = (open: number, centre: number, left: boolean): void => {
      // Half a ring round the far end, and two level arms from it to the open end.
      p.arc(centre, axis, R - w / 2, left ? 90 : -90, left ? 270 : 90);
      p.rect(Math.min(open, centre), y1, Math.max(open, centre), y1 + w);
      p.rect(Math.min(open, centre), y2 - w, Math.max(open, centre), y2);
    };
    const edge = c(1);
    half(size / 2 - c(1.5), edge + R, true);
    half(size / 2 + c(1.5), size - edge - R, false);
    p.hline(size / 2 - c(2.5), size / 2 + c(2.5), axis);
  },

  "file-text": (p) => {
    const { c, w, size } = p;
    const R = 2;
    const [x1, y1] = [c(2.5), c(1.5)];
    const [x2, y2] = [size - x1, size - y1];
    const fold = c(3.5);
    // The page, its top right corner cut at 45 degrees, and a compact crisp dog-ear fold.
    p.raw(`M${x1 + R} ${y1}L${x2 - fold} ${y1}L${x2} ${y1 + fold}L${x2} ${y2 - R}A${R} ${R} 0 0 1 ${x2 - R} ${y2}L${x1 + R} ${y2}A${R} ${R} 0 0 1 ${x1} ${y2 - R}L${x1} ${y1 + R}A${R} ${R} 0 0 1 ${x1 + R} ${y1}Z`);
    const r = R - w;
    const [ix1, iy1, ix2, iy2] = [x1 + w, y1 + w, x2 - w, y2 - w];
    p.raw(`M${ix1 + r} ${iy1}A${r} ${r} 0 0 0 ${ix1} ${iy1 + r}L${ix1} ${iy2 - r}A${r} ${r} 0 0 0 ${ix1 + r} ${iy2}L${ix2 - r} ${iy2}A${r} ${r} 0 0 0 ${ix2} ${iy2 - r}L${ix2} ${y1 + fold - w}L${x2 - fold + w} ${iy1}Z`);
    p.poly([[x2 - fold, y1], [x2, y1 + fold], [x2 - fold, y1 + fold]]);
    // Two lines of text, 1px clear of the page's sides and a stroke-and-a-half apart.
    const [left, right] = [after(x1 + w), before(x2 - w)];
    const low = y2 - w - 1.5;
    p.rect(left, low - w, right, low);
    p.rect(left, low - w - 1.5 - w, right, low - w - 1.5);
  },

  trash: (p) => {
    const { c, w, size, pick } = p;
    const middle = size / 2;
    // The lid sits a clear row under the handle's bar.
    const lid = Math.max(c(3.5), after(c(1) + w));
    const foot = size - c(1.5);
    // The handle, the lid, the can and its two ribs.
    p.frame(middle - c(2.5), c(1), middle + c(2.5), lid + w, [1.5, 1.5, 0, 0]);
    p.rect(c(1.5), lid, size - c(1.5), lid + w);
    const wall = pick(2.5, c(3), c(3));
    p.frame(wall, lid, size - wall, foot, [0, 0, 2, 2]);
    const rib = pick(1.75, 1.75, 2.25);
    p.vline(middle - rib, lid + w + 2, before(foot - w));
    p.vline(middle + rib, lid + w + 2, before(foot - w));
  },

  gear: (p) => {
    const { c, size } = p;
    const m = size / 2;
    const outer = c(5.25);
    // A ring with six balanced teeth, and the hub as a second ring.
    p.ring(m, m, outer);
    gearTeeth(p, outer);
    p.ring(m, m, c(2.25));
  },

  warning: (p) => {
    const { c, o, w, axis, pick } = p;
    const [top, foot] = [pick(1, c(1.5), c(1.5)), c(14.5)];
    const reach = o(6.75);
    const base = foot - w / 2;
    const corner = reach - 0.6;
    p.stroke([[axis, base], [axis - corner, base], [axis, top + 1.7], [axis + corner, base], [axis, base]], { clip: { minX: axis - reach, maxX: axis + reach, minY: top, maxY: foot } });
    const dot = before(foot - w);
    p.rect(axis - w / 2, dot - w, axis + w / 2, dot);
    p.vline(axis, pick(7, 8, 8.5), before(dot - w));
  },

  lock: (p) => {
    const { c, o, w, axis } = p;
    const [x1, y1, x2, y2] = [axis - o(5.75), c(6.5), axis + o(5.75), c(14.5)];
    p.frame(x1, y1, x2, y2, 2);
    shackle(p, y1);
    const hole = c(10);
    p.rect(axis - w / 2, hole, axis + w / 2, hole + w);
  },
};

/** Every core icon's drawing, by the name its class takes. */
export const CORE: Record<string, Draw> = { ...FIRST, ...KINDS, ...CONTROLS, ...STATES, ...EDITING, ...NAVIGATION, ...FILES, ...COMMS, ...MEDIA };

export { FILL };

/** The sizes of an icon that Phosphor still draws, because the drawing would not hold there. */
export const LEFT_TO_PHOSPHOR: Record<string, readonly (20 | 24)[]> = {};
