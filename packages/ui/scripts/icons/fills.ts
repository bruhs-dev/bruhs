/**
 * Matched fill cuts for core icons that toggle between outline and fill or carry emphasis.
 * Each fill cut shares the exact outer coordinates and proportions of its outline counterpart so toggling
 * `icon-<name>` <-> `icon-<name>-fill` never shifts a pixel or changes the visual language.
 */
import { bookmarkShape, chatBubbleShape, flagShape, heartShape, pushPinShape, tagShape } from "./comms.ts";
import { gearTeeth } from "./core.ts";
import { cloudShape, databaseShape, folderShape } from "./files.ts";
import { eyeContour, micStand, skipIcon, sparkleShape } from "./media.ts";
import { houseMetrics, sidebarMetrics, squaresFourCells } from "./navigation.ts";
import type { Draw } from "./pen.ts";
import { after, before, type Point, shackle } from "./shapes.ts";
import { shieldPolygon, speakerCone, starPoints } from "./states.ts";
import { mobile, openBook, plug } from "./workspace.ts";

export const FILL: Record<string, Draw> = {
  "book-open": (p) => openBook(p, true),
  "device-mobile": (p) => mobile(p, true),
  plug: (p) => plug(p, true),

  bell: (p) => {
    const { c, o, w, axis, size } = p;
    const radius = o(4.25);
    const cy = c(1.5) + radius;
    const rimY = c(11.5);
    p.circle(axis, cy, radius);
    p.rect(axis - radius, cy, axis + radius, rimY);
    p.rect(c(2), rimY - w, size - c(2), rimY);
    const clapperY = after(rimY);
    const halfClapper = o(1.75);
    p.rect(axis - halfClapper, clapperY, axis + halfClapper, clapperY + w);
  },

  bookmark: (p) => bookmarkShape(p, true),

  "chat-circle": (p) => chatBubbleShape(p, true),

  "check-circle": (p) => {
    const { c, w, size, pick } = p;
    const m = size / 2;
    p.circle(m, m, c(6.5));
    const [fx, fy] = [m - pick(1, 1, 1.5), m + pick(1.5, 2, 2.5)];
    const [sl, sr] = [pick(2, 2.5, 3), pick(3.5, 4.5, 5.5)];
    const d = w / (2 * Math.SQRT2);
    const v = w * Math.SQRT1_2;
    // Reverse-wound 45-degree check cutout with exact 1.5px stroke width.
    p.poly(
      [
        [fx - sl + d, fy - sl - d],
        [fx, fy - v],
        [fx + sr - d, fy - sr - d],
        [fx + sr + d, fy - sr + d],
        [fx, fy + v],
        [fx - sl - d, fy - sl + d],
      ],
      true,
    );
  },

  copy: (p) => {
    const { c, w } = p;
    const R = 2;
    const r = R - w;
    const margin = c(1.5);
    const side = c(9.5);
    const shift = c(3.5);
    // Solid front sheet, outlined back sheet stopping 1px clear.
    p.rbox(margin, margin + shift, margin + side, margin + shift + side, R);
    const [x1, y1, x2, y2] = [margin + shift, margin, margin + shift + side, margin + side];
    const gx = after(margin + side);
    const gy = before(margin + shift);
    p.raw(
      `M${x1} ${gy}L${x1} ${y1 + R}A${R} ${R} 0 0 1 ${x1 + R} ${y1}L${x2 - R} ${y1}A${R} ${R} 0 0 1 ${x2} ${y1 + R}L${x2} ${y2 - R}A${R} ${R} 0 0 1 ${x2 - R} ${y2}L${gx} ${y2}L${gx} ${y2 - w}L${x2 - w - r} ${y2 - w}A${r} ${r} 0 0 0 ${x2 - w} ${y2 - w - r}L${x2 - w} ${y1 + w + r}A${r} ${r} 0 0 0 ${x2 - w - r} ${y1 + w}L${x1 + w + r} ${y1 + w}A${r} ${r} 0 0 0 ${x1 + w} ${y1 + w + r}L${x1 + w} ${gy}Z`,
    );
  },

  clock: (p) => {
    const { c, w, axis } = p;
    p.circle(axis, axis, c(6.5));
    const h = w / 2;
    const top = c(5);
    const right = c(11.5);
    // Single CCW L-shaped clock hands cutout on the 0.5px grid.
    p.poly(
      [
        [axis - h, top],
        [axis + h, top],
        [axis + h, axis - h],
        [right, axis - h],
        [right, axis + h],
        [axis - h, axis + h],
      ],
      true,
    );
  },

  cloud: (p) => cloudShape(p, true),

  database: (p) => databaseShape(p, true),

  envelope: (p) => {
    const { c, w, size } = p;
    const m = size / 2;
    const [x1, y1, x2, y2] = [c(1.5), c(3), size - c(1.5), size - c(3)];
    p.rbox(x1, y1, x2, y2, 2);
    const tipY = c(8.75);
    const topY = y1 + w;
    // Reverse-wound crisp V-flap crease cutout inside the solid envelope.
    const d = w * 0.72;
    p.poly(
      [
        [x1 + w, topY],
        [m, tipY - d],
        [x2 - w, topY],
        [x2 - w, topY + w],
        [m, tipY + d],
        [x1 + w, topY + w],
      ],
      true,
    );
  },

  eye: (p) => {
    const { c, size } = p;
    const m = size / 2;
    eyeContour(p, true);
    p.circle(m, m, c(2.5), true);
  },

  flag: (p) => flagShape(p, true),

  folder: (p) => folderShape(p, true),

  "folder-open": (p) => {
    const { c, w, size } = p;
    const R = 2;
    const r = R - w;
    const [x1, x2] = [c(1.5), size - c(1.5)];
    const [topY, tabY, flapY, botY] = [c(2.5), c(4.5), c(7.5), size - c(2)];
    const tabL = c(5.5);
    const tabR = tabL + (tabY - topY);
    const backX2 = size - c(2.5);
    const shift = w * Math.SQRT2 - w;
    // Outlined back tab shell + solid front slanted open flap.
    p.raw(
      `M${x1} ${before(flapY)}L${x1} ${topY + R}A${R} ${R} 0 0 1 ${x1 + R} ${topY}L${tabL} ${topY}L${tabR} ${tabY}L${backX2 - R} ${tabY}A${R} ${R} 0 0 1 ${backX2} ${tabY + R}L${backX2} ${before(flapY)}L${backX2 - w} ${before(flapY)}L${backX2 - w} ${tabY + w + r}A${r} ${r} 0 0 0 ${backX2 - w - r} ${tabY + w}L${tabR - shift} ${tabY + w}L${tabL - shift} ${topY + w}L${x1 + w + r} ${topY + w}A${r} ${r} 0 0 0 ${x1 + w} ${topY + w + r}L${x1 + w} ${before(flapY)}Z`,
    );
    const skew = c(2);
    p.poly([
      [x1 + skew, flapY],
      [x2, flapY],
      [x2 - skew, botY],
      [x1, botY],
    ]);
  },

  gear: (p) => {
    const { c, size } = p;
    const m = size / 2;
    const outer = c(5.25);
    p.circle(m, m, outer);
    gearTeeth(p, outer);
    p.circle(m, m, c(2.25), true);
  },

  heart: (p) => heartShape(p, true),

  house: (p) => {
    const { c, size, pick } = p;
    const { m, eaveX, x1, x2, bot, doorTop } = houseMetrics(p);
    const eaveBot = c(8);
    const doorHalf = pick(1.5, 2, 2.5);
    // Solid house matching the outline's roof overhang and wall bounds with an open doorway notch.
    p.poly([
      [m, c(1.5)],
      [size - eaveX, eaveBot],
      [x2, eaveBot],
      [x2, bot],
      [m + doorHalf, bot],
      [m + doorHalf, doorTop],
      [m - doorHalf, doorTop],
      [m - doorHalf, bot],
      [x1, bot],
      [x1, eaveBot],
      [eaveX, eaveBot],
    ]);
  },

  info: (p) => {
    const { c, w, axis, size } = p;
    p.circle(axis, size / 2, c(6.5));
    const top = p.pick(4.5, 5.5, 7.5);
    const stem = c(4);
    const next = after(top + w);
    p.rbox(axis - w / 2, top, axis + w / 2, top + w, 0, true);
    p.rbox(axis - w / 2, next, axis + w / 2, next + stem, 0, true);
  },

  lightbulb: (p) => {
    const { c, o, w, axis, size } = p;
    const radius = o(4.75);
    const cy = c(6.25);
    const neckHalf = o(2.25);
    const baseY = c(12);
    p.circle(axis, cy, radius);
    p.rect(axis - neckHalf, cy, axis + neckHalf, baseY);
    const footY = Math.min(size - c(1.5) - w, after(baseY));
    const halfFoot = o(1.75);
    p.rect(axis - halfFoot, footY, axis + halfFoot, footY + w);
  },

  lock: (p) => {
    const { c, o, w, axis } = p;
    const [x1, y1, x2, y2] = [axis - o(5.75), c(6.5), axis + o(5.75), c(14.5)];
    p.rbox(x1, y1, x2, y2, 2);
    const hole = c(10);
    p.rbox(axis - w / 2, hole, axis + w / 2, hole + w, 0, true);
    shackle(p, y1);
  },

  microphone: (p) => {
    const { c, o, axis } = p;
    const capHalf = o(2.5);
    p.rbox(axis - capHalf, c(1.5), axis + capHalf, c(8.5), capHalf);
    micStand(p);
  },

  "minus-circle": (p) => {
    const { c, o, w, axis, size } = p;
    p.circle(axis, size / 2, c(6.5));
    const r = o(3.25);
    p.rbox(axis - r, axis - w / 2, axis + r, axis + w / 2, 0, true);
  },

  moon: (p) => {
    const { c, u, size } = p;
    const m = size / 2;
    const [big, bite] = [c(6.25), u(5.25)];
    const from: [number, number] = [m - u(0.25), m + u(0.25)];
    const cut: [number, number] = [from[0] + u(3.5), from[1] - u(3.5)];
    const d = Math.hypot(cut[0] - from[0], cut[1] - from[1]);
    const along = (big * big - bite * bite + d * d) / (2 * d);
    const up = Math.sqrt(Math.max(0, big * big - along * along));
    const [ux, uy] = [(cut[0] - from[0]) / d, (cut[1] - from[1]) / d];
    const a = [from[0] + ux * along - uy * up, from[1] + uy * along + ux * up];
    const b = [from[0] + ux * along + uy * up, from[1] + uy * along - ux * up];
    p.raw(`M${a[0]} ${a[1]}A${big} ${big} 0 1 1 ${b[0]} ${b[1]}A${bite} ${bite} 0 0 0 ${a[0]} ${a[1]}Z`);
  },

  "paper-plane": (p) => {
    const { c, size } = p;
    // Outer envelope matches the stroked outline's visual bounds 1:1 with a crisp diagonal fold notch.
    const tip: Point = [size - c(1.5), c(1.5)];
    const left: Point = [c(1.5), c(5.5)];
    const bot: Point = [size - c(5.5), size - c(1.5)];
    const fold: Point = [c(6.25), size - c(6.25)];
    const dx = tip[0] - fold[0];
    const dy = tip[1] - fold[1];
    const len = Math.hypot(dx, dy);
    const [ux, uy] = [dx / len, dy / len];
    const [nx, ny] = [-uy, ux];
    const mid: Point = [fold[0] + dx * 0.45, fold[1] + dy * 0.45];
    const half = p.pick(0.45, 0.55, 0.65);
    p.poly([
      left,
      tip,
      bot,
      [fold[0] + nx * half, fold[1] + ny * half],
      mid,
      [fold[0] - nx * half, fold[1] - ny * half],
    ]);
  },

  play: (p) => {
    const { c, size } = p;
    const m = size / 2;
    p.poly([[c(3), c(2)], [size - c(2), m], [c(3), size - c(2)]]);
  },

  "plus-circle": (p) => {
    const { c, o, w, axis, size } = p;
    p.circle(axis, size / 2, c(6.5));
    const r = o(3.25);
    const h = w / 2;
    // Single CCW 12-vertex cross cutout with all edges on the 0.5px pixel grid.
    p.poly(
      [
        [axis - h, axis - r],
        [axis + h, axis - r],
        [axis + h, axis - h],
        [axis + r, axis - h],
        [axis + r, axis + h],
        [axis + h, axis + h],
        [axis + h, axis + r],
        [axis - h, axis + r],
        [axis - h, axis + h],
        [axis - r, axis + h],
        [axis - r, axis - h],
        [axis - h, axis - h],
      ],
      true,
    );
  },

  "push-pin": (p) => pushPinShape(p, true),

  "shield-check": (p) => {
    const { c, w, size, pick } = p;
    const m = size / 2;
    p.poly(shieldPolygon(p));
    const [fx, fy] = [m - pick(0.5, 1, 1.5), c(9.5)];
    const [sl, sr] = [pick(2, 2.5, 3), pick(3, 4, 5)];
    const d = w / (2 * Math.SQRT2);
    const v = w * Math.SQRT1_2;
    p.poly(
      [
        [fx - sl + d, fy - sl - d],
        [fx, fy - v],
        [fx + sr - d, fy - sr - d],
        [fx + sr + d, fy - sr + d],
        [fx, fy + v],
        [fx - sl - d, fy - sl + d],
      ],
      true,
    );
  },

  "shield-warning": (p) => {
    const { c, w, axis } = p;
    p.poly(shieldPolygon(p));
    const top = c(4);
    const stem = p.pick(3.5, 5, 7);
    const next = after(top + stem);
    p.rbox(axis - w / 2, top, axis + w / 2, top + stem, 0, true);
    p.rbox(axis - w / 2, next, axis + w / 2, next + w, 0, true);
  },

  "sidebar-simple": (p) => {
    const { w } = p;
    const { x1, y1, x2, y2, divX } = sidebarMetrics(p);
    p.frame(x1, y1, x2, y2, 2);
    p.rbox(x1, y1, divX + w, y2, [2, 0, 0, 2]);
  },

  "skip-back": (p) => skipIcon(p, false, true),

  "skip-forward": (p) => skipIcon(p, true, true),

  sparkle: (p) => sparkleShape(p, true),

  "speaker-high": (p) => {
    const { c, size } = p;
    const m = size / 2;
    speakerCone(p, true);
    const cx = c(8.5);
    p.arc(cx, m, c(2.5), -42, 42);
    p.arc(cx, m, c(5.25), -45, 45);
  },

  "squares-four": (p) => {
    for (const [x1, y1, x2, y2] of squaresFourCells(p)) p.rbox(x1, y1, x2, y2, 1.5);
  },

  star: (p) => {
    // Expanded outer tip and inner waist match the mitered outline stroke envelope 1:1.
    p.poly(starPoints(p, 6.9, 0.48));
  },

  stop: (p) => {
    const { c, size } = p;
    p.rbox(c(2.5), c(2.5), size - c(2.5), size - c(2.5), 2);
  },

  sun: (p) => {
    const { o, w, axis } = p;
    p.circle(axis, axis, o(3.25));
    const [near, far] = [o(4.75), o(6.75)];
    for (const sign of [-1, 1]) {
      p.rect(axis - w / 2, axis + sign * near, axis + w / 2, axis + sign * far);
      p.rect(axis + sign * near, axis - w / 2, axis + sign * far, axis + w / 2);
      for (const other of [-1, 1]) p.stroke([[axis + sign * near * Math.SQRT1_2, axis + other * near * Math.SQRT1_2], [axis + sign * far * Math.SQRT1_2, axis + other * far * Math.SQRT1_2]]);
    }
  },

  tag: (p) => tagShape(p, true),

  trash: (p) => {
    const { c, w, size, pick } = p;
    const middle = size / 2;
    const lid = Math.max(c(3.5), after(c(1) + w));
    const foot = size - c(1.5);
    p.frame(middle - c(2.5), c(1), middle + c(2.5), lid + w, [1.5, 1.5, 0, 0]);
    p.rect(c(1.5), lid, size - c(1.5), lid + w);
    const wall = pick(2.5, c(3), c(3));
    p.rbox(wall, lid, size - wall, foot, [0, 0, 2, 2]);
    const rib = pick(1.75, 1.75, 2.25);
    const ribTop = lid + w + 2;
    const ribBot = before(foot - w);
    p.rbox(middle - rib - w / 2, ribTop, middle - rib + w / 2, ribBot, 0, true);
    p.rbox(middle + rib - w / 2, ribTop, middle + rib + w / 2, ribBot, 0, true);
  },

  user: (p) => {
    const { c, o, axis, size, pick } = p;
    p.circle(axis, c(4.25), pick(2.75, 3.25, 4));
    const shR = o(5.25);
    const botY = size - c(1.5);
    p.raw(`M${axis - shR} ${botY}A${shR} ${shR} 0 0 1 ${axis + shR} ${botY}Z`);
  },

  warning: (p) => {
    const { c, o, w, axis, pick } = p;
    const [top, foot] = [pick(1, c(1.5), c(1.5)), c(14.5)];
    const reach = o(6.75);
    // Solid flat-capped triangle matching the outline's exact bounds.
    p.poly([[axis - 0.5, top], [axis + 0.5, top], [axis + reach, foot - 0.5], [axis + reach - 0.5, foot], [axis - reach + 0.5, foot], [axis - reach, foot - 0.5]]);
    const dot = before(foot - w);
    p.rbox(axis - w / 2, dot - w, axis + w / 2, dot, 0, true);
    p.rbox(axis - w / 2, pick(7, 8, 8.5), axis + w / 2, before(dot - w), 0, true);
  },

  "warning-circle": (p) => {
    const { c, w, axis, size } = p;
    p.circle(axis, size / 2, c(6.5));
    const top = p.pick(5, 6, 8);
    const stem = c(4);
    const next = after(top + stem);
    p.rbox(axis - w / 2, top, axis + w / 2, top + stem, 0, true);
    p.rbox(axis - w / 2, next, axis + w / 2, next + w, 0, true);
  },

  "x-circle": (p) => {
    const { c, w, size, pick } = p;
    const m = size / 2;
    p.circle(m, m, c(6.5));
    const r = pick(2.5, 3, 4);
    const d = w / (2 * Math.SQRT2);
    const v = w * Math.SQRT1_2;
    // Single CCW 12-vertex X cutout with exact 1.5px 45-degree arms.
    const pts: Point[] = [
      [-r + d, -r - d],
      [0, -v],
      [r - d, -r - d],
      [r + d, -r + d],
      [v, 0],
      [r + d, r - d],
      [r - d, r + d],
      [0, v],
      [-r + d, r + d],
      [-r - d, r - d],
      [-v, 0],
      [-r - d, -r + d],
    ];
    p.poly(pts.map(([dx, dy]): Point => [m + dx, m + dy]), true);
  },
};
