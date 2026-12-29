/** Shapes more than one of Bruhs' own drawings is made of. */
import type { Pen } from "./pen.ts";

export type Point = readonly [number, number];

/** A chevron: two 45-degree strokes from a corner, its ends cut to corners on the grid. `tip` is the corner, on the stroke's middle. */
export function chevron(p: Pen, tip: Point, reach: number, toward: "left" | "right" | "up" | "down"): void {
  const [x, y] = tip;
  const ends: Record<typeof toward, [Point, Point]> = {
    right: [[x - reach, y - reach], [x - reach, y + reach]],
    left: [[x + reach, y - reach], [x + reach, y + reach]],
    down: [[x - reach, y - reach], [x + reach, y - reach]],
    up: [[x - reach, y + reach], [x + reach, y + reach]],
  };
  const [a, b] = ends[toward];
  p.stroke([a, tip, b], { a: "corner", b: "corner" });
}

/** A standalone caret centered cleanly on the box at every size, with exact 90-degree symmetry across directions. */
export function caret(p: Pen, toward: "left" | "right" | "up" | "down"): void {
  const reach = p.pick(5, 6, 7);
  const back = p.pick(5, 6.5, 8);
  const m = p.size / 2;
  if (toward === "down") chevron(p, [m, back + reach], reach, "down");
  else if (toward === "up") chevron(p, [m, p.size - back - reach], reach, "up");
  else if (toward === "right") chevron(p, [back + reach, m], reach, "right");
  else chevron(p, [p.size - back - reach, m], reach, "left");
}

/** An arrow: a shaft on the axis and a 45-degree head centered along the axis, with exact reflection/transpose symmetry. */
export function arrow(p: Pen, toward: "left" | "right" | "up" | "down"): void {
  const { c, axis, pick } = p;
  const reach = pick(4.25, 5.25, 6.25);
  const tail = c(2);
  const ends = pick(8.5, 11, 13.5);
  const tip = ends + reach;
  if (toward === "right") {
    p.hline(tail, tip, axis);
    chevron(p, [tip, axis], reach, "right");
  } else if (toward === "left") {
    p.hline(p.size - tip, p.size - tail, axis);
    chevron(p, [p.size - tip, axis], reach, "left");
  } else if (toward === "down") {
    p.vline(axis, tail, tip);
    chevron(p, [axis, tip], reach, "down");
  } else {
    p.vline(axis, p.size - tip, p.size - tail);
    chevron(p, [axis, p.size - tip], reach, "up");
  }
}

/** A U-turn arrow (undo / redo) with exact horizontal mirror symmetry between left and right. */
export function uTurn(p: Pen, toward: "left" | "right"): void {
  const { c, l, o, w, size } = p;
  const topY = l(5);
  const r = c(3.5);
  const cy = topY + r;
  const botY = cy + r;
  const reach = o(3.25);
  const ends = c(6.5);
  const tip = ends - reach;
  if (toward === "left") {
    const cx = size - c(1.5) - r - w / 2;
    p.hline(tip, cx, topY);
    p.arc(cx, cy, r, -90, 90);
    p.hline(c(5), cx, botY);
    chevron(p, [tip, topY], reach, "left");
  } else {
    const cx = c(1.5) + r + w / 2;
    p.hline(cx, size - tip, topY);
    p.arc(cx, cy, r, 90, 270);
    p.hline(cx, size - c(5), botY);
    chevron(p, [size - tip, topY], reach, "right");
  }
}

/**
 * A padlock's shackle: an arch on the axis, its two legs down to the body's top. Open, its right leg stops short of
 * the body, as a shackle lifted out of it does.
 */
export function shackle(p: Pen, bodyTop: number, open = false): void {
  const { c, o, w, axis } = p;
  const R = o(3.25);
  const top = c(1) + R;
  if (open) {
    // Open shackle stops at 335 degrees so the gap above the lock body reads clearly even at 16px.
    p.arc(axis, top, R - w / 2, 180, 335);
    p.rect(axis - R, top, axis - R + w, bodyTop);
    return;
  }
  const r = R - w;
  p.raw(`M${axis - R} ${bodyTop}L${axis - R} ${top}A${R} ${R} 0 0 1 ${axis + R} ${top}L${axis + R} ${bodyTop}L${axis + r} ${bodyTop}L${axis + r} ${top}A${r} ${r} 0 0 0 ${axis - r} ${top}L${axis - r} ${bodyTop}Z`);
}

/** A ring on the axis, as wide as the picture allows: the outline of a sign that holds a mark. */
export function sign(p: Pen): void {
  p.ring(p.axis, p.size / 2, p.c(6.5));
}

/**
 * Where a part may start below an edge, or to the right of one, so that a whole pixel is clear between the two: 1px on
 * when the edge is on a whole pixel, and 1.5px on when it is on a half. A 1px gap between two half pixels is two grey
 * rows on a standard screen, and the parts read as one.
 */
export const after = (edge: number): number => Math.ceil(edge + 1);
/** The same, for a part that ends above an edge or to the left of one. */
export const before = (edge: number): number => Math.floor(edge - 1);

/**
 * An exclamation mark or an i on the axis: a stem and a dot, with a whole clear pixel between them. `dotFirst` puts
 * the dot on top, as an i has it.
 */
export function mark(p: Pen, top: number, stem: number, dotFirst = false): void {
  const { w, axis } = p;
  const [first, second] = dotFirst ? [w, stem] : [stem, w];
  const next = after(top + first);
  p.rect(axis - w / 2, top, axis + w / 2, top + first);
  p.rect(axis - w / 2, next, axis + w / 2, next + second);
}
