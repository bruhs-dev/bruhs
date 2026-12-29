/**
 * Bruhs' own drawings of the kinds of file, and of the places files live. The disk map tells kinds apart by eight of
 * these at 14px, so each keeps an outline of its own: brackets, a framed peak, two heavy bands, two stems, a page, a
 * lidded box, digits and a ringed mark.
 */
import type { Draw } from "./pen.ts";
import { after, before, chevron } from "./shapes.ts";

export const KINDS: Record<string, Draw> = {
  archive: (p) => {
    const { c, w, size } = p;
    // Centered lidded box and label slot with a whole clear pixel inside the lid.
    const lid = c(2);
    const under = lid + 2 * w + 1.5;
    p.frame(c(1.5), lid, size - c(1.5), under, 1.5);
    p.frame(c(2.5), under - w, size - c(2.5), size - c(2), [0, 0, 2, 2]);
    p.rect(c(6), under + 2, size - c(6), under + 2 + w);
  },

  binary: (p) => {
    const { c, w, size } = p;
    const top = c(1.5);
    const tall = c(5.5);
    const wide = c(4.5);
    const edge = c(2.5);
    const low = size - top - tall;
    p.frame(edge, top, edge + wide, top + tall, 2);
    p.rect(size - c(4) - w, top, size - c(4), top + tall);
    p.rect(size - c(4) - 2 * w, top, size - c(4) - w, top + w);
    p.rect(c(4), low, c(4) + w, low + tall);
    p.rect(c(4) - w, low, c(4), low + w);
    p.frame(size - edge - wide, low, size - edge, low + tall, 2);
  },

  camera: (p) => {
    const { c, w, size } = p;
    const m = size / 2;
    const [x1, y1, x2, y2] = [c(1.5), c(4.5), size - c(1.5), size - c(2)];
    p.frame(x1, y1, x2, y2, 2);
    // Centered viewfinder bump rising from the top edge with a clear whole pixel inside.
    const bump = c(2.5);
    p.frame(m - bump, c(1.5), m + bump, y1 + w, [1.5, 1.5, 0, 0]);
    // Centered lens ring inside the body.
    p.ring(m, (y1 + y2) / 2, c(2.5));
  },

  code: (p) => {
    const { c, u, size } = p;
    const m = size / 2;
    const reach = c(3);
    chevron(p, [c(2.5), m], reach, "left");
    chevron(p, [size - c(2.5), m], reach, "right");
    p.stroke([[m - u(1.25), size - c(3)], [m + u(1.25), c(3)]], { a: "h", b: "h" });
  },

  "film-strip": (p) => {
    const { c, w, size } = p;
    const m = size / 2;
    const [x1, y1, x2, y2] = [c(1.5), c(3), size - c(1.5), size - c(3)];
    const band = c(3);
    p.rbox(x1, y1, x2, y2, 2);
    p.rbox(x1 + w, y1 + band, x2 - w, y2 - band, 0, true);
    const hole = c(1);
    for (const top of [y1 + 1, y2 - band + 1]) {
      for (const middle of [m - c(4), m, m + c(4)]) p.rbox(middle - hole, top, middle + hole, top + band - 2, 0, true);
    }
  },

  image: (p) => {
    const { c, w, size } = p;
    const [x1, y1, x2, y2] = [c(1.5), c(2.5), size - c(1.5), size - c(2.5)];
    p.frame(x1, y1, x2, y2, 2);
    const peak: [number, number] = [c(6.5), c(8)];
    const drop = y2 - peak[1] + 1;
    p.stroke([[peak[0] - drop, peak[1] + drop], peak, [peak[0] + drop, peak[1] + drop]], { clip: { minX: x1 + w, maxX: x2 - w, maxY: y2 - w } });
    p.circle(size - c(5.5), c(6.5), p.pick(1, 1.25, 1.5));
  },

  images: (p) => {
    const { c, w, size } = p;
    const R = 2;
    const r = R - w;
    // Front framed photo low-left, back photo frame peeking behind top-right (stops 1px clear).
    const [fx1, fy1, fx2, fy2] = [c(1.5), c(4.5), c(11.5), size - c(2)];
    p.frame(fx1, fy1, fx2, fy2, R);
    // Mountain peak inside the front photo.
    const peak: [number, number] = [c(5.5), c(9.5)];
    const drop = fy2 - peak[1] + 1;
    p.stroke([[peak[0] - drop, peak[1] + drop], peak, [peak[0] + drop, peak[1] + drop]], { clip: { minX: fx1 + w, maxX: fx2 - w, maxY: fy2 - w } });
    // Back photo frame peeking above and to the right, with a whole clear pixel between top edges.
    const [bx1, by1, bx2, by2] = [c(4.5), c(1.5), size - c(1.5), c(11.5)];
    const gx = after(fx2);
    const gy = before(fy1);
    const leftUp = gy > by1 + R ? `L${bx1} ${by1 + R}` : "";
    const botLeft = bx2 - R > gx ? `L${gx} ${by2}` : "";
    const innerRight = bx2 - w - r > gx ? `L${bx2 - w - r} ${by2 - w}` : "";
    const innerDown = gy > by1 + w + r ? `L${bx1 + w} ${gy}` : "";
    p.raw(
      `M${bx1} ${gy}${leftUp}A${R} ${R} 0 0 1 ${bx1 + R} ${by1}L${bx2 - R} ${by1}A${R} ${R} 0 0 1 ${bx2} ${by1 + R}L${bx2} ${by2 - R}A${R} ${R} 0 0 1 ${bx2 - R} ${by2}${botLeft}L${gx} ${by2 - w}${innerRight}A${r} ${r} 0 0 0 ${bx2 - w} ${by2 - w - r}L${bx2 - w} ${by1 + w + r}A${r} ${r} 0 0 0 ${bx2 - w - r} ${by1 + w}L${bx1 + w + r} ${by1 + w}A${r} ${r} 0 0 0 ${bx1 + w} ${by1 + w + r}${innerDown}Z`,
    );
  },

  "music-notes": (p) => {
    const { c, w, u, size } = p;
    // Centered vertically from 1.5 to size-1.5.
    const [left, right] = [c(5.5), size - c(2.5)];
    const top = c(1.5);
    const radius = u(2.25);
    const foot = size - c(1.5) - radius;
    p.rect(left, top, right, top + w);
    for (const stem of [left + w, right]) {
      p.rect(stem - w, top, stem, foot);
      p.circle(stem - radius, foot, radius);
    }
  },

  question: (p) => {
    const { c, o, w, axis, size } = p;
    p.ring(axis, size / 2, c(6.5));
    const cy = c(6);
    const radius = o(1.75);
    p.arc(axis, cy, radius, 180, 450);
    const dot = c(10.5);
    p.rect(axis - w / 2, cy + radius - w / 2, axis + w / 2, before(dot));
    p.rect(axis - w / 2, dot, axis + w / 2, dot + w);
  },

  "hard-drive": (p) => {
    const { c, w, size, pick } = p;
    const x1 = c(1.5);
    const x2 = size - c(1.5);
    const topY = c(2.5);
    const midY = pick(7.5, 9.5, 11.5);
    const botY = size - c(1.5);
    const inset = c(2);
    // Front rounded bezel (square top shoulders meet the slanted chassis cleanly).
    p.frame(x1, midY, x2, botY, [0, 0, 2, 2]);
    // Slanted 3D top deck rising from the front bezel shoulders.
    const lx = x1 + w / 2;
    const rx = x2 - w / 2;
    const ty = topY + w / 2;
    const tl = x1 + inset + w / 2;
    const tr = x2 - inset - w / 2;
    p.stroke([[lx, midY + w / 2], [tl, ty], [tr, ty], [rx, midY + w / 2]], {
      clip: { minX: x1, maxX: x2, minY: topY, maxY: midY + w },
    });
    // Activity LED indicator dot on the right of the front bezel.
    p.circle(size - c(4.5), (midY + botY) / 2, pick(1, 1.25, 1.5));
  },

  hash: (p) => {
    const { c, l, size } = p;
    const [near, far] = [c(2.5), size - c(2.5)];
    p.vline(l(5), near, far);
    p.vline(size - l(5), near, far);
    p.hline(near, far, l(5));
    p.hline(near, far, size - l(5));
  },
};
