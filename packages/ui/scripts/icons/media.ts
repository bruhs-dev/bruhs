/**
 * Bruhs' own drawings of visibility, security, connectivity, audio, playback, time, and tools (Batch 5 of the Phosphor-free set).
 */
import type { Draw, Pen } from "./pen.ts";
import { after, before, type Point } from "./shapes.ts";
import { shieldPolygon } from "./states.ts";

/** Shared symmetric almond eye contour (two circular arcs meeting at left & right corners). */
export function eyeContour(p: Pen, solid = false): void {
  const { c, w, size } = p;
  const m = size / 2;
  const halfW = size / 2 - c(1.5);
  const halfH = c(4.25);
  const R = (halfW * halfW + halfH * halfH) / (2 * halfH);
  const xL = m - halfW;
  const xR = m + halfW;
  p.raw(`M${xL} ${m}A${R} ${R} 0 0 1 ${xR} ${m}A${R} ${R} 0 0 1 ${xL} ${m}Z`);
  if (solid) return;
  const iw = halfW - w * 1.15;
  const ih = halfH - w;
  const ri = (iw * iw + ih * ih) / (2 * ih);
  p.raw(`M${m - iw} ${m}A${ri} ${ri} 0 0 0 ${m + iw} ${m}A${ri} ${ri} 0 0 0 ${m - iw} ${m}Z`);
}

/** Shared microphone cradle + stand + foot. */
export function micStand(p: Pen): void {
  const { c, o, w, axis, size, pick } = p;
  const bot = size - c(1.5);
  const cradleR = pick(5, 6, 7);
  const cradleY = c(6.5);
  p.arc(axis, cradleY, cradleR - w / 2, 0, 180);
  p.rect(axis - w / 2, cradleY + cradleR - w, axis + w / 2, bot);
  const footHalf = o(2.75);
  p.rect(axis - footHalf, bot - w, axis + footHalf, bot);
}

/** Shared 4-pointed sparkle astroid built from 4 gentler concave circular arcs with exact 4-way symmetry. */
export function sparkleShape(p: Pen, solid = false): void {
  const { c, w, size } = p;
  const m = size / 2;
  const R = size / 2 - c(1.5);
  const arcR = R * 1.45;
  const top: Point = [m, m - R];
  const right: Point = [m + R, m];
  const bot: Point = [m, m + R];
  const left: Point = [m - R, m];
  p.raw(
    `M${top[0]} ${top[1]}A${arcR} ${arcR} 0 0 0 ${right[0]} ${right[1]}A${arcR} ${arcR} 0 0 0 ${bot[0]} ${bot[1]}A${arcR} ${arcR} 0 0 0 ${left[0]} ${left[1]}A${arcR} ${arcR} 0 0 0 ${top[0]} ${top[1]}Z`,
  );
  if (solid) return;
  const ri = R - w * 1.6;
  const iArcR = ri * 1.45;
  const it: Point = [m, m - ri];
  const ir: Point = [m + ri, m];
  const ib: Point = [m, m + ri];
  const il: Point = [m - ri, m];
  p.raw(
    `M${it[0]} ${it[1]}A${iArcR} ${iArcR} 0 0 1 ${il[0]} ${il[1]}A${iArcR} ${iArcR} 0 0 1 ${ib[0]} ${ib[1]}A${iArcR} ${iArcR} 0 0 1 ${ir[0]} ${ir[1]}A${iArcR} ${iArcR} 0 0 1 ${it[0]} ${it[1]}Z`,
  );
}

/** Shared skip-back / skip-forward drawing with exact horizontal mirror symmetry. */
export function skipIcon(p: Pen, forward: boolean, solid = false): void {
  const { c, w, size } = p;
  const m = size / 2;
  const top = c(2.5);
  const bot = size - c(2.5);
  const barX1 = c(2);
  const barX2 = barX1 + w;
  const triTip = after(barX2);
  const triBase = size - c(2);
  if (forward) {
    // Bar on right, triangle pointing right toward bar.
    p.rect(size - barX2, top, size - barX1, bot);
    const tipX = size - triTip;
    const baseX = size - triBase;
    if (solid) {
      p.poly([
        [baseX, top],
        [tipX, m],
        [baseX, bot],
      ]);
    } else {
      const bx = baseX + w / 2;
      p.stroke(
        [
          [bx, m],
          [bx, top + 0.2],
          [tipX - 0.6, m],
          [bx, bot - 0.2],
          [bx, m],
        ],
        { clip: { minX: baseX, maxX: tipX, minY: top, maxY: bot } },
      );
    }
  } else {
    // Bar on left, triangle pointing left toward bar (exact mirror).
    p.rect(barX1, top, barX2, bot);
    if (solid) {
      p.poly([
        [triBase, top],
        [triTip, m],
        [triBase, bot],
      ]);
    } else {
      const bx = triBase - w / 2;
      p.stroke(
        [
          [bx, m],
          [bx, top + 0.2],
          [triTip + 0.6, m],
          [bx, bot - 0.2],
          [bx, m],
        ],
        { clip: { minX: triTip, maxX: triBase, minY: top, maxY: bot } },
      );
    }
  }
}

export const MEDIA: Record<string, Draw> = {
  eye: (p) => {
    const { c, size } = p;
    const m = size / 2;
    eyeContour(p, false);
    p.ring(m, m, c(2.5));
  },

  "eye-slash": (p) => {
    const { c, size } = p;
    const m = size / 2;
    eyeContour(p, false);
    p.ring(m, m, c(2.25));
    const lo = c(2);
    const hi = size - lo;
    p.stroke(
      [
        [lo, lo],
        [hi, hi],
      ],
      { a: "corner", b: "corner" },
    );
  },

  "shield-check": (p) => {
    const { c, l, axis, size, pick } = p;
    const top = l(1.5);
    const half = axis - l(2.5);
    const turn = c(7.5);
    const bot = size - c(1.5);
    p.stroke(
      [
        [axis, top],
        [axis - half, top],
        [axis - half, turn],
        [axis - half * 0.55, (turn + bot) / 2 + c(0.25)],
        [axis, bot - 0.8],
        [axis + half * 0.55, (turn + bot) / 2 + c(0.25)],
        [axis + half, turn],
        [axis + half, top],
        [axis, top],
      ],
      { clip: { maxY: bot } },
    );
    const m = size / 2;
    const [fx, fy] = [m - pick(0.5, 1, 1.5), c(9.5)];
    const [sl, sr] = [pick(2, 2.5, 3), pick(3, 4, 5)];
    p.stroke(
      [
        [fx - sl, fy - sl],
        [fx, fy],
        [fx + sr, fy - sr],
      ],
      { a: "corner", b: "corner" },
    );
  },

  power: (p) => {
    const { c, o, w, axis } = p;
    const rad = o(5.5);
    p.arc(axis, c(8.5), rad, -48, 228);
    p.rect(axis - w / 2, c(1.5), axis + w / 2, c(8));
  },

  "wifi-high": (p) => {
    const { size, pick } = p;
    const m = size / 2;
    const cy = size - pick(3, 3.5, 5);
    p.circle(m, cy, pick(1.25, 1.5, 1.75));
    p.arc(m, cy, pick(3.5, 4.5, 5.5), -130, -50);
    p.arc(m, cy, pick(6.5, 8, 9.5), -130, -50);
    p.arc(m, cy, pick(9.5, 11.5, 13.5), -130, -50);
  },

  "wifi-slash": (p) => {
    const { c, size, pick } = p;
    const m = size / 2;
    const cy = size - pick(3, 3.5, 5);
    p.circle(m, cy, pick(1.25, 1.5, 1.75));
    p.arc(m, cy, pick(4.5, 5.5, 6.5), -130, -50);
    p.arc(m, cy, pick(8.5, 10.5, 12.5), -130, -50);
    const lo = c(2);
    const hi = size - lo;
    p.stroke(
      [
        [lo, lo],
        [hi, hi],
      ],
      { a: "corner", b: "corner" },
    );
  },

  microphone: (p) => {
    const { c, o, axis } = p;
    const capHalf = o(2.5);
    p.frame(axis - capHalf, c(1.5), axis + capHalf, c(8.5), capHalf);
    micStand(p);
  },

  "microphone-slash": (p) => {
    const { c, o, axis, size } = p;
    const capHalf = o(2.5);
    p.frame(axis - capHalf, c(1.5), axis + capHalf, c(8.5), capHalf);
    micStand(p);
    const lo = c(2);
    const hi = size - lo;
    p.stroke(
      [
        [lo, lo],
        [hi, hi],
      ],
      { a: "corner", b: "corner" },
    );
  },

  stop: (p) => {
    const { c, size } = p;
    p.frame(c(2.5), c(2.5), size - c(2.5), size - c(2.5), 2);
  },

  "skip-back": (p) => skipIcon(p, false, false),

  "skip-forward": (p) => skipIcon(p, true, false),

  clock: (p) => {
    const { c, axis } = p;
    p.ring(axis, axis, c(6.5));
    p.stroke([
      [axis, c(5)],
      [axis, axis],
      [c(11.5), axis],
    ]);
  },

  "credit-card": (p) => {
    const { c, w, size } = p;
    const [x1, y1, x2, y2] = [c(1.5), c(2.5), size - c(1.5), size - c(2.5)];
    p.frame(x1, y1, x2, y2, 2);
    // Horizontal magnetic stripe bar a clear row under the top border.
    const stripe = Math.max(c(5.5), after(y1 + w));
    p.rect(x1 + w, stripe, x2 - w, stripe + w);
    // Small embossed number line on lower-left.
    const lineY = before(y2 - w) - w;
    p.rect(after(x1 + w), lineY, c(7), lineY + w);
  },

  sparkle: (p) => sparkleShape(p, false),

  wrench: (p) => {
    const { c, u, size } = p;
    const d = Math.SQRT1_2;
    // Open-end mechanic's wrench: bold C-jaw at top-right + chunky 45-degree handle to bottom-left.
    const jawR = u(3.25);
    const jx = size - c(5.5);
    const jy = c(5.5);
    p.arc(jx, jy, jawR, 15, 255);
    // Crisp square inner jaw notch opening toward top-right (-45 deg).
    const bite: Point = [jx + u(0.35) * d, jy - u(0.35) * d];
    const cheek1: Point = [jx + jawR * Math.cos((15 * Math.PI) / 180), jy + jawR * Math.sin((15 * Math.PI) / 180)];
    const cheek2: Point = [jx + jawR * Math.cos((255 * Math.PI) / 180), jy + jawR * Math.sin((255 * Math.PI) / 180)];
    p.stroke([cheek1, bite, cheek2]);
    // Parallel double-rail handle descending cleanly into a crisp bottom-left end.
    const hw = u(1.05);
    const endX = c(3);
    const endY = size - c(3);
    const fromX = jx - (jawR - 0.3) * d;
    const fromY = jy + (jawR - 0.3) * d;
    p.stroke(
      [
        [fromX - hw * d, fromY - hw * d],
        [endX - hw * d, endY - hw * d],
        [endX + hw * d, endY + hw * d],
        [fromX + hw * d, fromY + hw * d],
      ],
      { clip: { minX: c(1.5), maxX: size - c(1.5), minY: c(1.5), maxY: size - c(1.5) } },
    );
  },
};

export { shieldPolygon };
