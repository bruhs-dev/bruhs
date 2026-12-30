/**
 * Bruhs' own drawings of people, communication, bookmarks, and tagging (Batch 4 of the Phosphor-free set).
 */
import type { Draw, Pen } from "./pen.ts";
import { after, before, type Point } from "./shapes.ts";

/** Shared heart contour: two exact circular top lobes meeting tangent 45-degree straight cheeks at the bottom apex. */
export function heartShape(p: Pen, solid = false): void {
  const { c, w, u, size } = p;
  const m = size / 2;
  const r = u(3.35);
  const dx = r * Math.SQRT1_2;
  const cy = c(5.75);
  const cL: Point = [m - dx, cy];
  const cR: Point = [m + dx, cy];
  // Tangent points at 135 deg (left) and 45 deg (right) descend at exactly 45 deg to the bottom apex.
  const tL: Point = [cL[0] - dx, cy + dx];
  const tR: Point = [cR[0] + dx, cy + dx];
  const notch: Point = [m, cy - dx];
  const apex: Point = [m, tR[1] + (tR[0] - m)];
  p.raw(`M${notch[0]} ${notch[1]}A${r} ${r} 0 1 1 ${tR[0]} ${tR[1]}L${apex[0]} ${apex[1]}L${tL[0]} ${tL[1]}A${r} ${r} 0 1 1 ${notch[0]} ${notch[1]}Z`);
  if (solid) return;
  const ri = r - w;
  const dxi = ri * Math.SQRT1_2;
  const iL: Point = [cL[0] - dxi, cy + dxi];
  const iR: Point = [cR[0] + dxi, cy + dxi];
  const iNotch: Point = [m, cy - Math.sqrt(Math.max(0, ri * ri - dx * dx))];
  const iApex: Point = [m, iR[1] + (iR[0] - m)];
  p.raw(
    `M${iNotch[0]} ${iNotch[1]}A${ri} ${ri} 0 1 0 ${iL[0]} ${iL[1]}L${iApex[0]} ${iApex[1]}L${iR[0]} ${iR[1]}A${ri} ${ri} 0 1 0 ${iNotch[0]} ${iNotch[1]}Z`,
  );
}

/** Shared speech bubble silhouette (circle with crisp bottom-left tail). */
export function chatBubbleShape(p: Pen, solid = false): void {
  const { c, w, size } = p;
  const m = size / 2;
  const cx = m + c(0.25);
  const cy = m - c(0.25);
  const R = c(6);
  const tail: Point = [c(1.5), size - c(1.5)];
  const deg = (a: number) => (a * Math.PI) / 180;
  const on = (rad: number, a: number): Point => [cx + rad * Math.cos(deg(a)), cy + rad * Math.sin(deg(a))];
  const a1 = 165;
  const a2 = 105;
  const p1 = on(R, a1);
  const p2 = on(R, a2);
  p.raw(`M${p1[0]} ${p1[1]}A${R} ${R} 0 1 1 ${p2[0]} ${p2[1]}L${tail[0]} ${tail[1]}Z`);
  if (solid) return;
  const ri = R - w;
  const q1 = on(ri, a1 - 6);
  const q2 = on(ri, a2 + 6);
  const itail: Point = [tail[0] + w * 1.15, tail[1] - w * 1.15];
  p.raw(`M${q2[0]} ${q2[1]}A${ri} ${ri} 0 1 0 ${q1[0]} ${q1[1]}L${itail[0]} ${itail[1]}Z`);
}

/** Shared bookmark ribbon vertices & top radius. */
export function bookmarkShape(p: Pen, solid = false): void {
  const { c, w, size } = p;
  const m = size / 2;
  const R = 2;
  const r = R - w;
  const [x1, x2, y1, y2] = [c(3.5), size - c(3.5), c(1.5), size - c(1.5)];
  const notchY = c(11);
  p.raw(
    `M${x1 + R} ${y1}L${x2 - R} ${y1}A${R} ${R} 0 0 1 ${x2} ${y1 + R}L${x2} ${y2}L${m} ${notchY}L${x1} ${y2}L${x1} ${y1 + R}A${R} ${R} 0 0 1 ${x1 + R} ${y1}Z`,
  );
  if (solid) return;
  const [ix1, iy1, ix2] = [x1 + w, y1 + w, x2 - w];
  const slope = (y2 - notchY) / (m - x1);
  const dy = w * Math.hypot(1, slope);
  const inotch = notchY - dy;
  const ibot = y2 - dy;
  p.raw(
    `M${ix1 + r} ${iy1}A${r} ${r} 0 0 0 ${ix1} ${iy1 + r}L${ix1} ${ibot}L${m} ${inotch}L${ix2} ${ibot}L${ix2} ${iy1 + r}A${r} ${r} 0 0 0 ${ix2 - r} ${iy1}Z`,
  );
}

/** Shared 45-degree price tag pentagon and punch hole. */
export function tagShape(p: Pen, solid = false): void {
  const { c, size, pick } = p;
  const lo = c(1.5);
  const hi = size - c(1.5);
  const mid = c(7.5);
  const pts: Point[] = [
    [lo, lo],
    [mid, lo],
    [hi, size - mid],
    [size - mid, hi],
    [lo, mid],
  ];
  const holePos = c(5);
  const holeR = pick(1.1, 1.35, 1.6);
  if (solid) {
    p.poly(pts);
    p.circle(holePos, holePos, holeR, true);
    return;
  }
  const clip = { minX: lo, maxX: hi, minY: lo, maxY: hi };
  const s = p.w / 2;
  const s45 = s * Math.SQRT1_2;
  const outline: Point[] = [
    [lo + s, lo + s],
    [mid - s45 * 0.6, lo + s],
    [hi - s45, size - mid],
    [size - mid, hi - s45],
    [lo + s, mid - s45 * 0.6],
  ];
  p.stroke([...outline, outline[0], outline[1]], { clip });
  p.circle(holePos, holePos, holeR);
}

/** Shared push-pin geometry pointing bottom-left at 45 degrees. */
export function pushPinShape(p: Pen, solid = false): void {
  const { c, w, u, size } = p;
  const d = Math.SQRT1_2;
  // Centered along diagonal from bottom-left to top-right.
  const m = size / 2;
  const shift = -u(0.75);
  const pt = (along: number, across: number): Point => [
    m + (along + shift) * d + across * d,
    m - (along + shift) * d + across * d,
  ];
  // Fill cut expands the body envelope by w/2 so its outer silhouette matches the stroked outline 1:1.
  const pad = solid ? w / 2 : 0;
  const capTop = u(5.6) + pad;
  const capW = u(2.7) + pad;
  const neckW = u(2.15) + pad;
  const neckBot = u(2.0);
  const collarTop = u(0.2) - pad;
  const collarW = u(3.9) + pad;
  const tip: Point = [c(2), size - c(2)];
  const body: Point[] = [
    pt(capTop, -capW),
    pt(capTop, capW),
    pt(neckBot, neckW),
    pt(collarTop, collarW),
    pt(collarTop, -collarW),
    pt(neckBot, -neckW),
  ];
  const clip = { minX: c(1.5), maxX: size - c(1.5), minY: c(1.5), maxY: size - c(1.5) };
  if (solid) {
    p.poly(body);
    p.stroke([pt(collarTop + pad, 0), tip], { b: "corner", clip });
    return;
  }
  p.stroke([...body, body[0], body[1]], { clip });
  p.stroke([pt(collarTop, 0), tip], { b: "corner", clip });
}

/** Shared flag banner + pole geometry. */
export function flagShape(p: Pen, solid = false): void {
  const { c, w, size } = p;
  const poleX = c(2.5);
  const topY = c(1.5);
  const botY = size - c(1.5);
  const flagBot = c(10);
  const rightX = size - c(2);
  const notchX = size - c(4.5);
  const midY = (topY + flagBot) / 2;
  // Pole along the left edge.
  p.rect(poleX, topY, poleX + w, botY);
  if (solid) {
    p.poly([
      [poleX + w, topY],
      [rightX, topY],
      [notchX, midY],
      [rightX, flagBot],
      [poleX + w, flagBot],
    ]);
    return;
  }
  const clip = { minX: poleX, maxX: rightX, minY: topY, maxY: flagBot };
  p.stroke(
    [
      [poleX + w / 2, topY + w / 2],
      [rightX - w / 2, topY + w / 2],
      [notchX, midY],
      [rightX - w / 2, flagBot - w / 2],
      [poleX + w / 2, flagBot - w / 2],
    ],
    { clip },
  );
}

export const COMMS: Record<string, Draw> = {
  user: (p) => {
    const { c, o, w, axis, size, pick } = p;
    const headR = pick(2.75, 3.25, 4);
    p.ring(axis, c(4.25), headR);
    // Clean semicircular shoulders with a generous clear neck gap at all sizes.
    const shR = o(5.25);
    const botY = size - c(1.5);
    p.arc(axis, botY, shR - w / 2, 180, 360);
    p.rect(axis - shR, botY - w, axis + shR, botY);
  },

  "user-plus": (p) => {
    const { c, l, w, size } = p;
    const x = c(5.5);
    const bottom = size - c(1.5);
    const radius = c(4.5);
    p.ring(x, c(4.5), c(2.75));
    p.arc(x, bottom, radius - w / 2, 180, 360);
    p.rect(x - radius, bottom - w, x + radius, bottom);
    p.hline(c(9.5), size - c(1), l(5.5));
    p.vline(l(11.5), c(3.5), c(9));
  },

  users: (p) => {
    const { c, w, size } = p;
    const botY = size - c(1.5);
    // Primary person slightly left of center.
    const cx1 = c(6);
    const r1 = c(2.75);
    p.ring(cx1, c(4.75), r1);
    const sh1 = c(4.5);
    p.arc(cx1, botY, sh1 - w / 2, 180, 360);
    p.rect(cx1 - sh1, botY - w, cx1 + sh1, botY);
    // Secondary person peeking behind to the right, clear of the primary silhouette.
    const cx2 = c(11);
    const r2 = c(2.25);
    p.arc(cx2, c(5.25), r2 - w / 2, -65, 85);
    const sh2 = c(3.5);
    p.arc(cx2, botY, sh2 - w / 2, -65, 0);
    p.rect(after(cx1 + sh1), botY - w, cx2 + sh2, botY);
  },

  envelope: (p) => {
    const { c, w, size } = p;
    const m = size / 2;
    const [x1, y1, x2, y2] = [c(1.5), c(3), size - c(1.5), size - c(3)];
    p.frame(x1, y1, x2, y2, 2);
    const tipY = c(8.75);
    p.stroke(
      [
        [x1 + w / 2, y1 + w / 2],
        [m, tipY],
        [x2 - w / 2, y1 + w / 2],
      ],
      { clip: { minX: x1 + w / 2, maxX: x2 - w / 2, minY: y1 + w / 2, maxY: y2 - w } },
    );
  },

  "chat-circle": (p) => chatBubbleShape(p, false),

  at: (p) => {
    const { c, w, size } = p;
    const m = size / 2;
    const innerR = c(2.75);
    const outerR = c(6.25);
    p.ring(m, m, innerR);
    // Outer ring sweeps counter-clockwise from 48 deg around top/left/bottom to right side (360 deg).
    p.arc(m, m, outerR - w / 2, 48, 360);
    // Vertical right stem on inner ring descending to a smooth U-bridge that joins the outer right wall.
    const stemX = m + innerR;
    const bridgeY = m + c(0.5);
    p.rect(stemX - w, m - innerR, stemX, bridgeY);
    const outerMidX = m + outerR - w / 2;
    const innerMidX = stemX - w / 2;
    const bridgeR = (outerMidX - innerMidX) / 2;
    p.arc((innerMidX + outerMidX) / 2, bridgeY, bridgeR, 0, 180);
    // Short vertical bridge leg up to y = m where the outer arc terminates at 360 deg.
    p.rect(m + outerR - w, m, m + outerR, bridgeY);
  },

  globe: (p) => {
    const { c, w, size } = p;
    const m = size / 2;
    const R = c(6.5);
    p.ring(m, m, R);
    // Horizontal equator strictly on the pixel grid.
    const eq = p.axis;
    p.hline(m - R + w / 2, m + R - w / 2, eq);
    // Two symmetric curved meridian arcs passing through the north and south poles.
    const arcR = R * 1.45;
    const offset = Math.sqrt(arcR * arcR - (R - w / 2) * (R - w / 2));
    const span = (Math.asin((R - w / 2) / arcR) * 180) / Math.PI;
    p.arc(m - offset, m, arcR, -span, span);
    p.arc(m + offset, m, arcR, 180 - span, 180 + span);
  },

  bookmark: (p) => bookmarkShape(p, false),

  heart: (p) => heartShape(p, false),

  "push-pin": (p) => pushPinShape(p, false),

  flag: (p) => flagShape(p, false),

  tag: (p) => tagShape(p, false),
};
