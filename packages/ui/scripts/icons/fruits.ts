/**
 * The nine fruits the palette is named for, drawn from their real botanical silhouettes in Bruhs' pen style:
 * heart-tapered pebbled lychee, flat-shouldered Fuyu persimmon with broad calyx, thorny egg-oval durian with a curved
 * stalk, arching pandan sword-blades, three-berry blueberry cluster with calyx crown, thick-rind halved mangosteen with
 * five plump cloves, tall flame-scaled dragonfruit with stem nub, fuzzy oval rambutan, and twin "dragon's eye" longans
 * on a short woody branch.
 */
import type { Draw, Pen } from "./pen.ts";

type Point = readonly [number, number];
const TURN = Math.PI * 2;
const polar = (cx: number, cy: number, r: number, turn: number): Point => [cx + r * Math.cos(turn * TURN), cy + r * Math.sin(turn * TURN)];

/** A smooth tapered curved stroke (stem or tendril) sampled along a quadratic Bezier. */
function tendril(p: Pen, p0: Point, p1: Point, p2: Point, wStart: number, wEnd: number, steps = 5): void {
  const left: Point[] = [];
  const right: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const x = mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0];
    const y = mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1];
    const dx = 2 * mt * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
    const dy = 2 * mt * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
    const len = Math.hypot(dx, dy) || 1;
    const [nx, ny] = [-dy / len, dx / len];
    const hw = (wStart + (wEnd - wStart) * t) / 2;
    left.push([x + nx * hw, y + ny * hw]);
    right.push([x - nx * hw, y - ny * hw]);
  }
  p.poly([...left, ...right.reverse()]);
}

/** A curved pointed leaf, blade or flame scale sampled along a quadratic Bezier spine. */
function blade(p: Pen, base: Point, ctrl: Point, tip: Point, belly: number, baseW = 0.5, steps = 6): void {
  const left: Point[] = [];
  const right: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const x = mt * mt * base[0] + 2 * mt * t * ctrl[0] + t * t * tip[0];
    const y = mt * mt * base[1] + 2 * mt * t * ctrl[1] + t * t * tip[1];
    const dx = 2 * mt * (ctrl[0] - base[0]) + 2 * t * (tip[0] - ctrl[0]);
    const dy = 2 * mt * (ctrl[1] - base[1]) + 2 * t * (tip[1] - ctrl[1]);
    const len = Math.hypot(dx, dy) || 1;
    const [nx, ny] = [-dy / len, dx / len];
    const env = i === steps ? 0 : baseW * (1 - t) * (1 - t) + belly * Math.sin(Math.pow(t, 0.75) * Math.PI);
    left.push([x + nx * env, y + ny * env]);
    right.push([x - nx * env, y - ny * env]);
  }
  p.poly([...left, ...right.reverse()]);
}

/** Draws a back berry ring cut cleanly `gap` units away from a front berry circle. */
function tuckedBerry(p: Pen, bx: number, by: number, br: number, fx: number, fy: number, fr: number, gap: number): void {
  const gapR = fr + gap;
  const d = Math.hypot(bx - fx, by - fy);
  const cosA = (br * br + d * d - gapR * gapR) / (2 * br * d);
  const baseAngle = (Math.atan2(fy - by, fx - bx) * 180) / Math.PI;
  const span = (Math.acos(Math.max(-1, Math.min(1, cosA))) * 180) / Math.PI;
  p.arc(bx, by, br - p.w / 2, baseAngle + span, baseAngle + 360 - span);
}

/** A plump teardrop clove (wide rounded outer head, tapered inner tip) for a halved mangosteen. */
function clove(p: Pen, cx: number, cy: number, angle: number, innerR: number, outerR: number, halfWidth: number): void {
  const [ux, uy] = [Math.cos(angle), Math.sin(angle)];
  const [nx, ny] = [-uy, ux];
  const pts: Point[] = [];
  const steps = 10;
  for (let i = 0; i < steps; i++) {
    const theta = (i / steps) * TURN;
    const t = (Math.cos(theta) + 1) / 2;
    const r = innerR + (outerR - innerR) * t;
    const w = halfWidth * Math.sin(theta) * Math.pow(t, 0.3);
    pts.push([cx + ux * r + nx * w, cy + uy * r + ny * w]);
  }
  p.poly(pts);
}

export const FRUITS: Record<string, Draw> = {
  lychee: (p) => {
    const { u, w, size } = p;
    const m = size / 2;
    const cy = u(9.1);
    // Heart-tapered berry with gently pebbled rind, curved stem and pointed leaf.
    const outer: Point[] = [];
    for (let i = 0; i < 44; i++) {
      const a = (i / 44) * TURN;
      const [sinA, cosA] = [Math.sin(a), Math.cos(a)];
      const taper = 1 - 0.18 * Math.max(0, sinA) + 0.06 * Math.sin(2 * a - Math.PI / 2);
      const pebble = 1 + 0.065 * Math.cos(12 * a);
      const dimple = sinA < -0.7 ? 1 - 0.08 * ((-sinA - 0.7) / 0.3) : 1;
      outer.push([m + u(5.1) * taper * pebble * cosA, cy + u(5.2) * pebble * dimple * sinA]);
    }
    p.poly(outer);
    const inner: Point[] = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * TURN;
      const [sinA, cosA] = [Math.sin(a), Math.cos(a)];
      const taper = 1 - 0.18 * Math.max(0, sinA) + 0.06 * Math.sin(2 * a - Math.PI / 2);
      inner.push([m + Math.max(0.5, u(5.1) * 0.935 * taper - w) * cosA, cy + Math.max(0.5, u(5.2) * 0.935 - w) * sinA]);
    }
    p.poly(inner, true);
    tendril(p, [m, cy - u(4.2)], [m - u(0.3), u(2.8)], [m - u(0.9), u(1.6)], u(1.2), u(1.0));
    blade(p, [m + u(0.1), u(3.5)], [m + u(2.3), u(1.9)], [m + u(4.6), u(2.3)], u(1.35), u(0.25));
  },

  persimmon: (p) => {
    const { c, u, w, size } = p;
    const m = size / 2;
    const cy = u(9.7);
    // Distinctly boxy-squat flat-shouldered Fuyu persimmon with upturned 4-lobed woody calyx and low stub.
    const body = (inset: number, hole: boolean): void => {
      const pts: Point[] = [];
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * TURN;
        const [cosA, sinA] = [Math.cos(a), Math.sin(a)];
        const r = Math.pow(Math.pow(Math.abs(cosA), 3.25) + Math.pow(Math.abs(sinA), 3.25), -1 / 3.25);
        const taper = 1 - 0.06 * Math.max(0, sinA);
        const indent = sinA < -0.55 ? 1 - 0.09 * Math.pow((-sinA - 0.55) / 0.45, 1.5) : 1;
        pts.push([m + (u(6.35) - inset) * taper * r * cosA, cy + (u(4.55) - inset) * r * indent * sinA]);
      }
      p.poly(pts, hole);
    };
    body(0, false);
    body(w, true);
    const capY = cy - u(4.15);
    blade(p, [m, capY + u(0.25)], [m - u(3.1), capY - u(0.6)], [m - u(5.7), capY - u(1.5)], u(1.2), u(0.85));
    blade(p, [m, capY + u(0.25)], [m + u(3.1), capY - u(0.6)], [m + u(5.7), capY - u(1.5)], u(0.85), u(1.2));
    p.poly([[m - u(2.0), capY - u(0.2)], [m + u(2.0), capY - u(0.2)], [m, capY + u(2.4)]]);
    // Low stubby woody stem cap on grid-snapped edges.
    p.rect(m - c(1), c(3), m + c(1), c(5.5));
  },

  durian: (p) => {
    const { u, w, size } = p;
    const m = size / 2;
    const cy = u(9.2);
    // Elongated egg-ovoid armored in sharp pyramidal thorns with a curved woody stalk.
    const thorns = 10;
    const valley = 0.72;
    const outside: Point[] = [];
    for (let i = 0; i < thorns * 2; i++) {
      const a = (i / (thorns * 2)) * TURN - Math.PI / 2;
      const [sinA, cosA] = [Math.sin(a), Math.cos(a)];
      const taper = 1 - 0.12 * Math.max(0, sinA);
      const mult = i % 2 === 0 ? 1 : valley;
      outside.push([m + u(5.2) * taper * mult * cosA, cy + u(5.6) * mult * sinA]);
    }
    p.poly(outside);
    const inside: Point[] = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * TURN - Math.PI / 2;
      const [sinA, cosA] = [Math.sin(a), Math.cos(a)];
      const taper = 1 - 0.12 * Math.max(0, sinA);
      inside.push([m + Math.max(0.5, u(5.2) * taper * valley - w) * cosA, cy + Math.max(0.5, u(5.6) * valley - w) * sinA]);
    }
    p.poly(inside, true);
    tendril(p, [m, cy - u(4.4)], [m, u(2.4)], [m + u(1.3), u(1.6)], u(1.8), u(1.3));
  },

  pandan: (p) => {
    const { u, size } = p;
    const m = size / 2;
    const foot: Point = [m - u(0.2), size - u(1.5)];
    // Three long, slender, gracefully arching tropical sword-blades with clean separation.
    blade(p, foot, [m - u(0.9), u(6.6)], [m + u(2.4), u(1.3)], u(1.05), u(0.65));
    blade(p, [foot[0] - u(0.4), foot[1]], [m - u(3.4), u(7.8)], [u(1.4), u(3.6)], u(0.95), u(0.55));
    blade(p, [foot[0] + u(0.5), foot[1]], [m + u(3.2), u(8.6)], [size - u(1.4), u(4.8)], u(0.95), u(0.5));
  },

  blueberry: (p) => {
    const { u } = p;
    // Three-berry cluster with a crisp 5-point calyx crown on the front berry and a small top leaf.
    const [fx, fy, fr] = [u(6.0), u(10.0), u(4.7)];
    p.ring(fx, fy, fr);
    const [kx, ky] = [fx - u(0.45), fy - u(0.55)];
    const crown: Point[] = [];
    for (let i = 0; i < 10; i++) crown.push(polar(kx, ky, i % 2 === 0 ? u(1.8) : u(0.8), i / 10 - 0.25));
    p.poly(crown);
    const [bx, by, br] = [u(10.9), u(7.1), u(3.4)];
    tuckedBerry(p, bx, by, br, fx, fy, fr, p.pick(1.1, 1.25, 1.5));
    // Third small berry tucked cleanly at bottom-right.
    const [tx, ty, tr] = [u(11.4), u(12.2), u(2.5)];
    tuckedBerry(p, tx, ty, tr, fx, fy, fr, p.pick(1.0, 1.15, 1.35));
    blade(p, [u(5.8), u(4.9)], [u(6.3), u(2.1)], [u(9.7), u(1.55)], u(1.25), u(0.3));
  },

  mangosteen: (p) => {
    const { u, size } = p;
    const m = size / 2;
    // Signature thick rind enclosing five plump, slightly organic garlic-clove segments.
    p.ring(m, m, u(6.6), p.pick(1.9, 2.3, 2.75));
    const angles = [-Math.PI / 2, -Math.PI / 2 + 1.32, -Math.PI / 2 + 2.55, -Math.PI / 2 + 3.78, -Math.PI / 2 + 5.02];
    const widths = [1.14, 0.98, 0.94, 0.94, 0.98];
    for (let i = 0; i < 5; i++) clove(p, m, m, angles[i], u(0.65), u(3.7), u(widths[i]));
  },

  dragonfruit: (p) => {
    const { c, u, w, size } = p;
    const m = size / 2;
    const cy = u(8.9);
    // Tall tapered pitaya with flank scales hugging closely upward and a small woody stem nub below.
    const oval = (rx: number, ry: number, hole: boolean): void => {
      const pts: Point[] = [];
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * TURN;
        const [sinA, cosA] = [Math.sin(a), Math.cos(a)];
        const taper = 1 - 0.1 * sinA * sinA;
        pts.push([m + rx * taper * cosA, cy + ry * sinA]);
      }
      p.poly(pts, hole);
    };
    oval(u(3.85), u(4.9), false);
    oval(u(3.85) - w, u(4.9) - w, true);
    p.rect(m - c(0.75), c(13), m + c(0.75), size - c(1.25));
    blade(p, [m, cy - u(4.3)], [m - u(0.5), u(2.6)], [m + u(0.5), u(1.1)], u(0.85), u(0.65));
    blade(p, [m - u(2.7), cy - u(2.5)], [m - u(4.6), cy - u(4.0)], [m - u(4.2), u(2.3)], u(0.8), u(0.55));
    blade(p, [m + u(2.7), cy - u(2.5)], [m + u(4.6), cy - u(4.0)], [m + u(4.2), u(2.3)], u(0.8), u(0.55));
    blade(p, [m - u(3.3), cy + u(2.4)], [m - u(5.7), cy + u(0.8)], [m - u(5.4), cy - u(1.6)], u(0.8), u(0.5));
    blade(p, [m + u(3.3), cy + u(2.4)], [m + u(5.7), cy + u(0.8)], [m + u(5.4), cy - u(1.6)], u(0.8), u(0.5));
  },

  rambutan: (p) => {
    const { u, w, size } = p;
    const m = size / 2;
    const [rx, ry] = [u(4.05), u(4.85)];
    // Plump egg-oval berry surrounded by twelve shorter, softer waving hair tufts.
    const oval = (ox: number, oy: number, hole: boolean): void => {
      const pts: Point[] = [];
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * TURN;
        pts.push([m + ox * Math.cos(a), m + oy * Math.sin(a)]);
      }
      p.poly(pts, hole);
    };
    oval(rx, ry, false);
    oval(rx - w, ry - w, true);
    const hairs = 12;
    for (let i = 0; i < hairs; i++) {
      const a = (i / hairs) * TURN + 0.13;
      const sway = i % 2 === 0 ? 0.18 : -0.18;
      const p0: Point = [m + (rx - u(0.3)) * Math.cos(a), m + (ry - u(0.3)) * Math.sin(a)];
      const p1: Point = [m + (rx + u(0.95)) * Math.cos(a + sway * 0.35), m + (ry + u(0.9)) * Math.sin(a + sway * 0.35)];
      const p2: Point = [m + (rx + u(1.85)) * Math.cos(a + sway), m + (ry + u(1.7)) * Math.sin(a + sway)];
      tendril(p, p0, p1, p2, u(0.95), u(0.4), 5);
    }
  },

  longan: (p) => {
    const { u } = p;
    // Hanging twin longans on a woody branching twig: larger peeled-open "dragon eye" + smaller whole twin.
    const [fx, fy, fr] = [u(5.7), u(10.3), u(4.4)];
    p.ring(fx, fy, fr);
    p.circle(fx, fy, u(1.75));
    const [bx, by, br] = [u(11.9), u(8.6), u(2.85)];
    p.ring(bx, by, br);
    tendril(p, [u(7.9), u(1.8)], [u(8.6), u(3.2)], [u(9.0), u(4.5)], u(1.1), u(1.1), 4);
    tendril(p, [u(8.8), u(3.7)], [u(6.8), u(4.4)], [u(5.7), u(6.4)], u(1.15), u(1.1), 4);
    tendril(p, [u(8.8), u(3.7)], [u(10.8), u(4.4)], [u(11.9), u(6.2)], u(1.15), u(1.1), 4);
  },
};
