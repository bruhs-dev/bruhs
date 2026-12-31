/**
 * Bruhs' own drawings of navigation, layout, sorting, and session controls (Batch 2 of the Phosphor-free set).
 */
import type { Draw, Pen } from "./pen.ts";
import { chevron } from "./shapes.ts";

/** Shared layout geometry for house outline and fill cuts. */
export function houseMetrics(p: Pen) {
  const { c, size } = p;
  return {
    m: size / 2,
    roofTop: c(2),
    eaveX: c(1.5),
    eaveY: c(7.5),
    x1: c(2.5),
    x2: size - c(2.5),
    bot: size - c(1.5),
    doorTop: c(9.5),
  };
}

/** Shared layout geometry for sidebar-simple outline and fill cuts. */
export function sidebarMetrics(p: Pen) {
  const { c, size } = p;
  return {
    x1: c(1.5),
    y1: c(2),
    x2: size - c(1.5),
    y2: size - c(2),
    divX: c(5.5),
  };
}

/** Shared 2x2 cell geometry for squares-four outline and fill cuts. */
export function squaresFourCells(p: Pen): readonly [number, number, number, number][] {
  const { c, size, pick } = p;
  const m = size / 2;
  const lo = c(1.5);
  const hi = size - lo;
  const hg = pick(1, 1, 1.5);
  return [
    [lo, lo, m - hg, m - hg],
    [m + hg, lo, hi, m - hg],
    [lo, m + hg, m - hg, hi],
    [m + hg, m + hg, hi, hi],
  ];
}

/** Three-sided rounded door bracket for sign-in (right) and sign-out (left). */
function doorFrame(p: Pen, side: "left" | "right"): void {
  const { c, w, size } = p;
  const R = 2;
  const r = R - w;
  const [y1, y2] = [c(2), size - c(2)];
  if (side === "right") {
    const [x1, x2] = [c(9.5), size - c(1.5)];
    p.raw(
      `M${x1} ${y1}L${x2 - R} ${y1}A${R} ${R} 0 0 1 ${x2} ${y1 + R}L${x2} ${y2 - R}A${R} ${R} 0 0 1 ${x2 - R} ${y2}L${x1} ${y2}L${x1} ${y2 - w}L${x2 - w - r} ${y2 - w}A${r} ${r} 0 0 0 ${x2 - w} ${y2 - w - r}L${x2 - w} ${y1 + w + r}A${r} ${r} 0 0 0 ${x2 - w - r} ${y1 + w}L${x1} ${y1 + w}Z`,
    );
  } else {
    const [x1, x2] = [c(1.5), c(6.5)];
    p.raw(
      `M${x2} ${y2}L${x1 + R} ${y2}A${R} ${R} 0 0 1 ${x1} ${y2 - R}L${x1} ${y1 + R}A${R} ${R} 0 0 1 ${x1 + R} ${y1}L${x2} ${y1}L${x2} ${y1 + w}L${x1 + w + r} ${y1 + w}A${r} ${r} 0 0 0 ${x1 + w} ${y1 + w + r}L${x1 + w} ${y2 - w - r}A${r} ${r} 0 0 0 ${x1 + w + r} ${y2 - w}L${x2} ${y2 - w}Z`,
    );
  }
}

function sortBars(p: Pen, direction: "up" | "down"): void {
  const { c, r, o, w, axis, size } = p;
  const x1 = c(1.5);
  const widths = direction === "up" ? [c(3), c(4.75), c(6.5)] : [c(6.5), c(4.75), c(3)];
  const rows = [c(3), axis - w / 2, size - c(3) - w];
  rows.forEach((y, i) => p.rect(x1, y, x1 + widths[i], y + w));
  const ax = r(12.5);
  const reach = o(2.5);
  const ends = c(5.5);
  if (direction === "up") {
    const tip = ends - reach;
    p.vline(ax, tip, size - c(2.5));
    chevron(p, [ax, tip], reach, "up");
  } else {
    const tip = size - ends + reach;
    p.vline(ax, c(2.5), tip);
    chevron(p, [ax, tip], reach, "down");
  }
}

/** Keep the page edges fixed while the reading column expands. */
function chatWidth(at16: number, at20: number, at24: number): Draw {
  return (p) => {
    const { size, pick, axis, w } = p;
    const top = pick(2, 2.5, 3);
    const inset = (size - pick(at16, at20, at24)) / 2;
    const step = pick(3.5, 4, 5);
    p.rect(1, top, 1 + w, size - top);
    p.rect(size - 1 - w, top, size - 1, size - top);
    for (const y of [axis - step, axis, axis + step]) p.hline(inset, size - inset, y);
  };
}

export const NAVIGATION: Record<string, Draw> = {
  "chat-width-comfortable": chatWidth(3, 4, 6),
  "chat-width-wide": chatWidth(6, 8, 11),
  "chat-width-full": chatWidth(11, 15, 19),
  house: (p) => {
    const { c, w, size, pick } = p;
    const { m, roofTop, eaveX, eaveY, x1, x2, bot, doorTop } = houseMetrics(p);
    // Pitched roof with clean outer corner eaves and vertical walls joining directly onto the roof centerline.
    p.stroke([[eaveX, eaveY], [m, roofTop], [size - eaveX, eaveY]], {
      a: "corner",
      b: "corner",
      clip: { minX: c(1), maxX: size - c(1), minY: c(1.5), maxY: size - c(1) },
    });
    const roofAt = (x: number) => roofTop + ((eaveY - roofTop) * Math.abs(m - x)) / (m - eaveX);
    p.poly([[x1, roofAt(x1)], [x1 + w, roofAt(x1 + w)], [x1 + w, bot], [x1, bot]]);
    p.poly([[x2 - w, roofAt(x2 - w)], [x2, roofAt(x2)], [x2, bot], [x2 - w, bot]]);
    p.rect(x1, bot - w, x2, bot);
    const doorHalf = pick(2.5, 2.5, 3);
    p.frame(m - doorHalf, doorTop, m + doorHalf, bot, [1, 1, 0, 0]);
  },

  "sidebar-simple": (p) => {
    const { w } = p;
    const { x1, y1, x2, y2, divX } = sidebarMetrics(p);
    p.frame(x1, y1, x2, y2, 2);
    p.rect(divX, y1, divX + w, y2);
  },

  "squares-four": (p) => {
    for (const [x1, y1, x2, y2] of squaresFourCells(p)) p.frame(x1, y1, x2, y2, 1.5);
  },

  rows: (p) => {
    const { c, size, pick } = p;
    const m = size / 2;
    const [x1, x2] = [c(1.5), size - c(1.5)];
    const [y1, y2] = [c(1.5), size - c(1.5)];
    const hg = pick(1, 1, 1.5);
    p.frame(x1, y1, x2, m - hg, 1.5);
    p.frame(x1, m + hg, x2, y2, 1.5);
  },

  "arrows-out": (p) => {
    const { c, l, size } = p;
    // Exact 180-degree rotational and diagonal symmetry: two outward arrows at top-right and bottom-left.
    const lo = l(2.25);
    const hi = size - lo;
    const armEnd = c(8.5);
    const tail = c(9.5);
    p.stroke([[armEnd, lo], [hi, lo], [hi, size - armEnd]]);
    p.stroke([[tail, size - tail], [hi, lo]], { a: "corner" });
    p.stroke([[size - armEnd, hi], [lo, hi], [lo, armEnd]]);
    p.stroke([[size - tail, tail], [lo, hi]], { a: "corner" });
  },

  "arrows-in": (p) => {
    const { c, r, size } = p;
    // Exact 180-degree rotational and diagonal symmetry: two inward arrows pointing toward the box center.
    const inY = r(7);
    const inX = size - inY;
    const armEnd = c(2.5);
    const edge = c(2);
    p.stroke([[inX, armEnd], [inX, inY], [size - armEnd, inY]]);
    p.stroke([[size - edge, edge], [inX, inY]], { a: "corner" });
    p.stroke([[inY, size - armEnd], [inY, inX], [armEnd, inX]]);
    p.stroke([[edge, size - edge], [inY, inX]], { a: "corner" });
  },

  "arrows-left-right": (p) => {
    const { c, l, o, size } = p;
    // Exact 180-degree rotational symmetry with grid-snapped chevron ends and a clear horizontal gap.
    const yTop = l(4);
    const yBot = size - yTop;
    const reach = o(2.25);
    const ends = size - c(4.5);
    const tip = ends + reach;
    const tail = c(2);
    p.hline(tail, tip, yTop);
    chevron(p, [tip, yTop], reach, "right");
    p.hline(size - tip, size - tail, yBot);
    chevron(p, [size - tip, yBot], reach, "left");
  },

  "sort-ascending": (p) => sortBars(p, "up"),

  "sort-descending": (p) => sortBars(p, "down"),

  "dots-three-vertical": (p) => {
    const { size } = p;
    // Exact 90-degree transpose of dots-three.
    const radius = p.pick(1.4, 1.65, 1.9);
    const middle = size / 2;
    const step = p.pick(4.5, 5.5, 6.5);
    for (const row of [-1, 0, 1]) p.circle(middle, middle + row * step, radius);
  },

  "sign-in": (p) => {
    const { c, o, axis } = p;
    doorFrame(p, "right");
    const reach = o(2.75);
    const ends = c(7.5);
    const tip = ends + reach;
    p.hline(c(1.5), tip, axis);
    chevron(p, [tip, axis], reach, "right");
  },

  "sign-out": (p) => {
    const { c, o, axis, size } = p;
    doorFrame(p, "left");
    const reach = o(2.75);
    const ends = size - c(5);
    const tip = ends + reach;
    p.hline(c(6), tip, axis);
    chevron(p, [tip, axis], reach, "right");
  },
};
