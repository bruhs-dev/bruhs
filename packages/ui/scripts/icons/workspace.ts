/** Bruhs drawings for development tools, devices and reference material. */
import { dogEarPage } from "./files.ts";
import type { Draw, Pen } from "./pen.ts";
import { before, chevron } from "./shapes.ts";

/** The home indicator reverses out of the screen for the selected device. */
export function mobile(p: Pen, solid = false): void {
  const { c, size, w } = p;
  const side = c(3.5);
  const foot = size - c(1);
  if (solid) p.rbox(side, c(1), size - side, foot, 2);
  else p.frame(side, c(1), size - side, foot, 2);
  const bar = before(foot - w);
  p.rbox(c(6.5), bar - w, size - c(6.5), bar, 0, solid);
}

/** Two prongs, a flanged body and a short cord. */
export function plug(p: Pen, solid = false): void {
  const { axis, c, o, size } = p;
  const top = c(5);
  const foot = size - c(4);
  const half = o(4.75);
  for (const x of [axis - c(2.5), axis + c(2.5)]) p.vline(x, c(1), top);
  p.hline(axis - o(6.25), axis + o(6.25), p.l(5));
  const radius = c(3.5);
  if (solid) p.rbox(axis - half, top, axis + half, foot, [0, 0, radius, radius]);
  else p.frame(axis - half, top, axis + half, foot, [0, 0, radius, radius]);
  p.vline(axis, foot, size - c(1));
}

/** Each leaf arches between the fore edge and a low spine. Leave the spine clear in the solid cut. */
export function openBook(p: Pen, solid = false): void {
  const { axis, c, o, w } = p;
  const half = o(6.75);
  const top = c(4);
  const foot = c(14);
  const radius = c(7);
  const rise = c(1.5);
  // Trace each leaf clockwise, then reverse the two endpoints to cut its counter.
  const leaf = (side: number, inset: number) => {
    const edge = axis + side * (half - inset);
    const spine = axis + side * (solid || inset ? w / 2 : 0);
    const sweep = inset ? 0 : 1;
    const r = radius - inset;
    const base = radius + inset;
    // Allow half a pixel for the slope where the counter meets the binding.
    const fold = inset ? 0.5 : 0;
    const startAtEdge = side === (inset ? 1 : -1);
    const [a, b] = startAtEdge ? [edge, spine] : [spine, edge];
    const [dyA, dyB] = startAtEdge ? [rise, fold] : [fold, rise];
    p.raw(
      `M${a} ${top + inset - dyA}A${r} ${r} 0 0 ${sweep} ${b} ${top + inset - dyB}L${b} ${foot - inset - dyB}A${base} ${base} 0 0 ${1 - sweep} ${a} ${foot - inset - dyA}Z`,
    );
  };
  for (const side of [-1, 1]) {
    leaf(side, 0);
    if (!solid) leaf(side, w);
  }
}

/** Both Git glyphs keep the same three commit rings and the same unbroken left rail. */
function gitHistory(p: Pen, pull: boolean): void {
  const { c, size, pick, w } = p;
  const r = pick(2.25, 2.75, 3.25);
  const lo = c(1) + r;
  const hi = size - lo;
  const joint = r - w / 2;
  p.ring(lo, lo, r);
  p.ring(lo, hi, r);
  p.vline(lo, lo + joint, hi - joint);
  if (pull) {
    p.ring(hi, hi, r);
    const turn = c(2.5);
    const tip = c(10) - r;
    p.vline(hi, lo + turn, hi - joint);
    p.arc(hi - turn, lo + turn, turn, 270, 360);
    p.hline(tip, hi - turn, lo);
    chevron(p, [tip, lo], r, "left");
  } else {
    p.ring(hi, lo, r);
    const turn = c(3);
    const y = p.axis;
    p.vline(hi, lo + joint, y - turn);
    p.arc(hi - turn, y - turn, turn, 0, 90);
    p.hline(lo + turn, hi - turn, y);
    p.arc(lo + turn, y + turn, turn, 180, 270);
  }
}

export const WORKSPACE: Record<string, Draw> = {
  "device-mobile": mobile,
  plug,
  "book-open": openBook,
  "git-branch": (p) => gitHistory(p, false),
  "git-pull-request": (p) => gitHistory(p, true),

  "file-diff": (p) => {
    const { c, pick, size } = p;
    dogEarPage(p, c(1.5));
    // Equal arms on opposite corners distinguish the deletion from a line of text.
    const start = c(4);
    const reach = pick(2.25, 2.75, 3.25);
    const plus = start + reach;
    p.hline(start, plus + reach, plus);
    p.vline(plus, start, plus + reach);
    p.hline(size - plus - reach, size - start, p.r(11.5));
  },

  command: (p) => {
    const { c, size, w } = p;
    const margin = c(1);
    const d = c(5.5);
    const near = margin + d - w / 2;
    const far = size - near;
    // The inside corner of each loop is square where the two through strokes cross.
    for (const x of [near, far]) {
      p.hline(margin + d / 2, size - margin - d / 2, x);
      p.vline(x, margin + d / 2, size - margin - d / 2);
    }
    const a = margin + d / 2;
    const b = size - a;
    const r = (d - w) / 2;
    p.arc(a, a, r, 90, 360);
    p.arc(b, a, r, 180, 450);
    p.arc(b, b, r, 270, 540);
    p.arc(a, b, r, 0, 270);
  },

  "folder-tree": (p) => {
    const { c, size, l, w } = p;
    const x = c(6.5);
    const edge = size - c(1);
    const height = p.pick(6, 7.5, 9);
    const bottom = edge - height;
    const tab = c(1.5);
    const shoulder = x + c(3.5);
    const joint = l(3.5) - c(1);
    p.vline(l(1), c(1), bottom + joint + w / 2);
    for (const y of [c(1), bottom]) {
      p.hline(c(1), x, y + joint);
      p.poly([[x, y], [shoulder, y], [shoulder + tab, y + tab], [edge, y + tab], [edge, y + height], [x, y + height]]);
      p.rbox(x + w, y + tab + w, edge - w, y + height - w, 0, true);
    }
  },

  brain: (p) => {
    const { axis, c, o, w } = p;
    const top = c(1);
    const bottom = p.size - top;
    const lobe = c(2.5);
    const outer = lobe + w / 2;
    const mid = p.size / 2;
    const side = o(6.75);
    // A pair of scalloped hemispheres. Each side fold starts inside the upper or lower lobe.
    p.vline(axis, top + outer, bottom - outer);
    for (const sign of [-1, 1]) {
      const x = axis + sign * lobe;
      const arc = (cx: number, cy: number, r: number, start: number, end: number) =>
        sign === 1 ? p.arc(cx, cy, r, start, end) : p.arc(cx, cy, r, 180 - end, 180 - start);
      arc(x, top + outer, lobe, 180, 392);
      arc(x, bottom - outer, lobe, -32, 180);
      arc(axis + sign * (side - outer), mid, lobe, -108, 108);
    }
  },
};
