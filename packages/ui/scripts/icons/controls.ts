/** Bruhs' own drawings of what a control does: go up a level, filter, list, play, type, refresh, share, download. */
import type { Draw } from "./pen.ts";
import { after, before, chevron, type Point, uTurn } from "./shapes.ts";

export const CONTROLS: Record<string, Draw> = {
  "arrow-elbow-left-up": (p) => {
    const { c, l, r, o } = p;
    // Centered vertically: along the foot from the right, a turn at the left, and up to a head.
    const x = l(4.5);
    const foot = r(14);
    const reach = o(3.25);
    const tip = c(6.5) - reach;
    p.stroke([[c(13.5), foot], [x, foot], [x, tip]]);
    chevron(p, [x, tip], reach, "up");
  },

  "arrow-u-up-left": (p) => uTurn(p, "left"),

  "arrows-clockwise": (p) => {
    const { c, l, r, o, size } = p;
    const m = size / 2;
    // Two opposing arcs with exact 180-degree rotational symmetry, flowing seamlessly into crisp corner heads.
    const rad = o(5.25);
    p.arc(m, m, rad, 210, 355);
    p.arc(m, m, rad, 30, 175);
    // Top-right corner head pointing clockwise and bottom-left mirror.
    const [rx, ry] = [r(14), r(7.5)];
    p.stroke([[c(10), ry], [rx, ry], [rx, c(3.5)]]);
    const [lx, ly] = [l(2), l(8.5)];
    p.stroke([[size - c(10), ly], [lx, ly], [lx, size - c(3.5)]]);
  },

  "calendar-blank": (p) => {
    const { c, w, size } = p;
    const [x1, y1, x2, y2] = [c(1.5), c(3), size - c(1.5), size - c(1.5)];
    p.frame(x1, y1, x2, y2, 2);
    // Header divider line a clear pixel below the top border.
    const bar = Math.max(c(6.5), after(y1 + w));
    p.rect(x1 + w, bar, x2 - w, bar + w);
    // Two binding pins rising cleanly above the top edge.
    const pinTop = c(1);
    const inset = c(4.5);
    p.rect(inset, pinTop, inset + w, y1 + w);
    p.rect(size - inset - w, pinTop, size - inset, y1 + w);
  },

  dice: (p) => {
    // The five face reads as a die even at 16px. Keep a whole pixel clear around each pip.
    const edge = p.c(1.5);
    const mid = p.size / 2;
    const offset = p.pick(3, 3.5, 4.5);
    const radius = p.pick(1, 1.25, 1.5);
    p.frame(edge, edge, p.size - edge, p.size - edge, 2);
    p.circle(mid, mid, radius);
    for (const x of [mid - offset, mid + offset]) {
      for (const y of [mid - offset, mid + offset]) p.circle(x, y, radius);
    }
  },

  "download-simple": (p) => {
    const { c, o, w, axis, size } = p;
    // Open tray along the bottom.
    const [x1, x2, bot] = [c(2), size - c(2), size - c(1.5)];
    const wallTop = c(10);
    p.rect(x1, wallTop, x1 + w, bot);
    p.rect(x2 - w, wallTop, x2, bot);
    p.rect(x1, bot - w, x2, bot);
    // Downward arrow centered on the axis, grid-snapped ends and clear row above tray floor.
    const reach = o(3.25);
    const ends = c(7.5);
    const tip = ends + reach;
    p.vline(axis, c(1.5), tip);
    chevron(p, [axis, tip], reach, "down");
  },

  eraser: (p) => {
    const { c, w, size } = p;
    // Crisp baseline along the bottom, and an exact 45-degree rectangle resting on it.
    const base = size - c(2);
    p.rect(c(4.5), base - w, size - c(1.5), base);
    const a = c(3.5);
    const b = c(6);
    const bot: Point = [c(7), base - w / 2];
    const left: Point = [bot[0] - a, bot[1] - a];
    const right: Point = [bot[0] + b, bot[1] - b];
    const top: Point = [left[0] + b, left[1] - b];
    p.stroke([left, top, right, bot, left, top], { clip: { minX: c(1.5), maxX: size - c(1.5), minY: c(1.5), maxY: base } });
    // Perpendicular divider halfway along the eraser body.
    const mid1: Point = [(left[0] + top[0]) / 2, (left[1] + top[1]) / 2];
    const mid2: Point = [(bot[0] + right[0]) / 2, (bot[1] + right[1]) / 2];
    p.stroke([mid1, mid2]);
  },

  "funnel-simple": (p) => {
    const { c, w, size } = p;
    // Three levels matching list's vertical rhythm, centered on the box.
    const top = c(3.5);
    const step = c(4);
    [c(1.5), c(4), c(6.5)].forEach((edge, row) => p.rect(edge, top + row * step, size - edge, top + row * step + w));
  },

  list: (p) => {
    const { c, w, size } = p;
    const top = c(3.5);
    const step = c(4);
    for (let row = 0; row < 3; row++) p.rect(c(2.5), top + row * step, size - c(2.5), top + row * step + w);
  },

  "dots-three": (p) => {
    const { size } = p;
    // Three dots dead-centered on the box, scaled proportionally to the 1.5px stroke.
    const radius = p.pick(1.4, 1.65, 1.9);
    const middle = size / 2;
    const step = p.pick(4.5, 5.5, 6.5);
    for (const column of [-1, 0, 1]) p.circle(middle + column * step, middle, radius);
  },

  keyboard: (p) => {
    const { c, w, size, pick } = p;
    const m = size / 2;
    const x1 = pick(1, 1.5, 1.5);
    const top = pick(2.5, 3.5, 4.5);
    p.frame(x1, top, size - x1, size - top, 2);
    // Two crisp rows of four keys above a centered spacebar, with whole-pixel gaps at every size.
    const kw = pick(1, 1.5, 2);
    const kh = pick(1, 1.5, 1.5);
    const r1 = pick(5, 6.5, 8);
    const r2 = pick(7, 9.5, 11.5);
    const sp = pick(9.5, 12.5, 15.5);
    const cols = pick([4, 6, 9, 11], [4.5, 7.5, 11, 14], [5, 9, 13, 17]);
    for (const y of [r1, r2]) for (const x of cols) p.rect(x, y, x + kw, y + kh);
    p.rect(m - c(3), sp, m + c(3), sp + w);
  },

  share: (p) => {
    const { c, o, w, axis, size } = p;
    // Open-top rounded tray drawn clockwise so winding adds ink cleanly, with generous clearance around the shaft.
    const [x1, x2, y1, y2] = [c(2), size - c(2), c(6.5), size - c(1.5)];
    const R = 2;
    const r = R - w;
    const shoulder = c(3);
    p.raw(
      `M${x2 - shoulder} ${y1}L${x2 - R} ${y1}A${R} ${R} 0 0 1 ${x2} ${y1 + R}L${x2} ${y2 - R}A${R} ${R} 0 0 1 ${x2 - R} ${y2}L${x1 + R} ${y2}A${R} ${R} 0 0 1 ${x1} ${y2 - R}L${x1} ${y1 + R}A${R} ${R} 0 0 1 ${x1 + R} ${y1}L${x1 + shoulder} ${y1}L${x1 + shoulder} ${y1 + w}L${x1 + w + r} ${y1 + w}A${r} ${r} 0 0 0 ${x1 + w} ${y1 + w + r}L${x1 + w} ${y2 - w - r}A${r} ${r} 0 0 0 ${x1 + w + r} ${y2 - w}L${x2 - w - r} ${y2 - w}A${r} ${r} 0 0 0 ${x2 - w} ${y2 - w - r}L${x2 - w} ${y1 + w + r}A${r} ${r} 0 0 0 ${x2 - w - r} ${y1 + w}L${x2 - shoulder} ${y1 + w}Z`,
    );
    // Upward arrow rising cleanly from inside the tray, grid-snapped ends.
    const reach = o(2.75);
    const ends = c(5.5);
    const tip = ends - reach;
    p.vline(axis, tip, c(10.5));
    chevron(p, [axis, tip], reach, "up");
  },

  terminal: (p) => {
    const { c, w, size } = p;
    const [x1, y1, x2, y2] = [c(1.5), c(2.5), size - c(1.5), size - c(2.5)];
    p.frame(x1, y1, x2, y2, 2);
    // Prompt chevron on the left and underscore cursor on the right, both clear of the frame walls.
    const midY = size / 2;
    const reach = c(2);
    chevron(p, [x1 + w + reach + 1.5, midY], reach, "right");
    const barY = midY + reach - w;
    p.rect(size / 2 + 0.5, barY, x2 - w - 1.5, barY + w);
  },

  "text-aa": (p) => {
    const { c, o, w, u, size } = p;
    // A capital A and a true lowercase a (with top arch and lower bowl) on one baseline.
    const line = size - c(3);
    const apex: [number, number] = [c(4.75), c(3.25)];
    const spread = u(3.25);
    p.stroke([[apex[0] - spread, line], apex, [apex[0] + spread, line]], { a: "h", b: "h", clip: { minY: c(3) } });
    const bar = c(9.5);
    const lean = (spread * (bar + w / 2 - apex[1])) / (line - apex[1]);
    p.rect(apex[0] - lean, bar, apex[0] + lean, bar + w);
    // Lowercase a: crisp top arch joined directly to the right stem, and a clean bowl meeting it below.
    const stem = size - c(1.5);
    const radius = o(2);
    const bowlLeft = stem - 2 * radius;
    const topY = c(6);
    // Top bar arching left from the right stem (joined cleanly at all sizes).
    p.rect(bowlLeft + 0.5, topY, stem, topY + w);
    p.rect(stem - w, topY, stem, line);
    // Bowl below, leaving a clear gap under the top arch.
    const bowlY = line - radius;
    p.ring(stem - radius, bowlY, radius);
  },

  timer: (p) => {
    const { c, o, w, axis } = p;
    const cy = c(9.5);
    const radius = c(5);
    p.ring(axis, cy, radius);
    // Top crown button centered on the axis with edges on the grid and a whole clear pixel above the ring.
    const crownY = c(1.5);
    const halfCrown = o(2.25);
    p.rect(axis - halfCrown, crownY, axis + halfCrown, crownY + w);
    // Stopwatch hand pointing up-right from the center, cleanly clear of the inner ring wall at every size.
    const reach = p.pick(2, 2.5, 3);
    p.stroke([[axis, cy], [axis + reach, cy - reach]], { a: "butt", b: "butt" });
  },

  play: (p) => {
    const { c, l, size } = p;
    const m = size / 2;
    const x = l(3);
    const [top, foot] = [c(2), size - c(2)];
    // Optically centered triangle pointing right, matching play-fill's exact outer bounds.
    p.stroke([[x, m], [x, top + 0.2], [size - c(2.75), m], [x, foot - 0.2], [x, m]], { clip: { minX: c(3), minY: c(1.5), maxY: size - c(1.5), maxX: size - c(2) } });
  },

  pause: (p) => {
    const { c, size } = p;
    // Two balanced hollow bars, centered with crisp 1.5px corners and whole-pixel inner hollows.
    const [top, foot] = [c(2.5), size - c(2.5)];
    const edge = p.pick(2.5, 3.5, 4.5);
    const wide = p.pick(4, 5, 6);
    p.frame(edge, top, edge + wide, foot, 1.5);
    p.frame(size - edge - wide, top, size - edge, foot, 1.5);
  },

  "clock-counter-clockwise": (p) => {
    const { c, l, r, o, axis } = p;
    // Open ring starting cleanly inside the top-left arrowhead corner (200 deg) and sweeping clockwise to 135 deg.
    const radius = o(5.5);
    p.arc(axis, axis, radius, 200, 495);
    // Arrowhead corner positioned directly where the arc arrives on the upper-left.
    const [x, y] = [l(2), r(6.5)];
    p.stroke([[x, c(2.5)], [x, y], [c(6), y]]);
    // Clock hands: up and to the right.
    p.stroke([[axis, c(5)], [axis, axis], [c(11.5), axis]]);
  },

  pulse: (p) => {
    const { c, axis, size } = p;
    // A level line that jumps up, drops below, and settles. Its two peaks are cut flat.
    p.stroke([[c(1.5), axis], [c(4.25), axis], [c(6.25), c(3)], [c(9.75), size - c(3)], [c(11.75), axis], [size - c(1.5), axis]], { clip: { minY: c(1.5), maxY: size - c(1.5) } });
  },

  leaf: (p) => {
    const { c, size } = p;
    const [x1, y1, x2, y2] = [c(3.5), c(2), size - c(2), size - c(3.5)];
    const round = (x2 - x1) * 0.62;
    p.frame(x1, y1, x2, y2, [round, 0, round, 0]);
    p.stroke([[c(2), size - c(2)], [c(9.5), size - c(9.5)]], { a: "corner", b: "corner" });
  },

  key: (p) => {
    const { c, w, size } = p;
    // Centered round bow at top-right, shank down to bottom-left, and two wards.
    const bow: [number, number] = [size - c(6), c(6)];
    const radius = c(4);
    p.ring(bow[0], bow[1], radius);
    const from = (radius - w / 2) * Math.SQRT1_2;
    const end = c(2);
    p.stroke([[bow[0] - from, bow[1] + from], [end, bow[0] + bow[1] - end]], { b: "corner" });
    for (const along of [c(2), c(4.5)]) {
      const [x, y] = [end + along, bow[0] + bow[1] - end - along];
      p.stroke([[x, y], [x + c(2), y + c(2)]], { b: "corner" });
    }
  },
};
