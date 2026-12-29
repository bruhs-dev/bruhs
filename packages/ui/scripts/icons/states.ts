/** Bruhs' own drawings of a state: a notice, a warning, a lock left open, an appearance, audio, a bell, a bulb, a star. */
import type { Draw, Pen } from "./pen.ts";
import { after, before, mark, type Point, shackle, sign } from "./shapes.ts";

/** The 5-pointed star vertices, centered optically on the box. Shared by outline and fill cuts. */
export function starPoints(p: Pen, radius = 6.2, innerRatio = 0.42): Point[] {
  const { size, u } = p;
  const cx = size / 2;
  const cy = size / 2 + u(0.45);
  const outer = u(radius);
  const inner = outer * innerRatio;
  const pts: Point[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const r = i % 2 === 0 ? outer : inner;
    pts.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
  }
  return pts;
}

/** Shared speaker cone body geometry for speaker-high, speaker-slash, and speaker-high-fill. */
export function speakerCone(p: Pen, solid = false): void {
  const { c, w, size } = p;
  const m = size / 2;
  const x1 = c(1.5);
  const midX = c(4.5);
  const hornX = c(8.5);
  const topY = c(5.5);
  const botY = size - c(5.5);
  const flareTop = c(2.5);
  const flareBot = size - c(2.5);
  if (solid) {
    p.poly([
      [x1, topY],
      [midX, topY],
      [hornX, flareTop],
      [hornX, flareBot],
      [midX, botY],
      [x1, botY],
    ]);
    return;
  }
  // Outer silhouette via stroke so straight edges sit cleanly on the pixel grid.
  const lx = x1 + w / 2;
  const rx = hornX - w / 2;
  const ty = topY + w / 2;
  const by = botY - w / 2;
  p.stroke([[lx, m], [lx, ty], [midX, ty], [rx, flareTop + 0.5], [rx, flareBot - 0.5], [midX, by], [lx, by], [lx, m]], {
    clip: { minX: x1, maxX: hornX, minY: flareTop, maxY: flareBot },
  });
}

/** Shared shield outline vertices (center-top around to center-top), centered vertically from 1.5 to size-1.5. */
export function shieldPolygon(p: Pen, inset = 0): Point[] {
  const { c, l, axis, size } = p;
  const top = c(1.5) + inset;
  const half = axis - l(2.5) + p.w / 2 - inset;
  const turn = c(7.5);
  const bot = size - c(1.5) - inset;
  return [
    [axis - half, top],
    [axis + half, top],
    [axis + half, turn],
    [axis + half * 0.55, (turn + bot) / 2 + c(0.25)],
    [axis, bot],
    [axis - half * 0.55, (turn + bot) / 2 + c(0.25)],
    [axis - half, turn],
  ];
}

export const STATES: Record<string, Draw> = {
  bell: (p) => {
    const { c, o, w, axis, size } = p;
    const radius = o(4.25);
    const cy = c(1.5) + radius;
    const rimY = c(11.5);
    // Arch over the top and two straight sides down to a wide crisp rim.
    p.arc(axis, cy, radius - w / 2, 180, 360);
    p.rect(axis - radius, cy, axis - radius + w, rimY);
    p.rect(axis + radius - w, cy, axis + radius, rimY);
    p.rect(c(2), rimY - w, size - c(2), rimY);
    // Clapper bar centered on the axis with edges on the grid and a clear pixel gap below the rim.
    const clapperY = after(rimY);
    const halfClapper = o(1.75);
    p.rect(axis - halfClapper, clapperY, axis + halfClapper, clapperY + w);
  },

  info: (p) => {
    sign(p);
    mark(p, p.pick(4.5, 5.5, 7.5), p.c(4), true);
  },

  lightbulb: (p) => {
    const { c, o, w, axis, size } = p;
    const radius = o(4.75);
    const cy = c(6.25);
    // Upper bulb dome sweeping cleanly into the vertical neck walls so bulb + neck form one continuous hollow outline.
    const neckHalf = o(2.25);
    const arcR = radius - w / 2;
    const joinAngle = (Math.acos((neckHalf - w / 2) / arcR) * 180) / Math.PI;
    p.arc(axis, cy, arcR, 180 - joinAngle - 8, 360 + joinAngle + 8);
    const rawNeck = cy + Math.sqrt(Math.max(0, arcR ** 2 - (neckHalf - w / 2) ** 2));
    const neckTop = Math.floor(rawNeck * 2) / 2;
    const baseY = c(12);
    p.rect(axis - neckHalf, neckTop, axis - neckHalf + w, baseY);
    p.rect(axis + neckHalf - w, neckTop, axis + neckHalf, baseY);
    p.rect(axis - neckHalf, baseY - w, axis + neckHalf, baseY);
    // Bottom contact cap with grid-snapped edges and a whole clear pixel below the base.
    const footY = Math.min(size - c(1.5) - w, after(baseY));
    const halfFoot = o(1.75);
    p.rect(axis - halfFoot, footY, axis + halfFoot, footY + w);
  },

  "warning-circle": (p) => {
    sign(p);
    mark(p, p.pick(5, 6, 8), p.c(4));
  },

  "shield-warning": (p) => {
    const { c, l, axis, size } = p;
    const top = l(1.5);
    const half = axis - l(2.5);
    const turn = c(7.5);
    const bot = size - c(1.5);
    // Classic tapered shield from 1.5 to size-1.5, centered vertically.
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
    mark(p, c(4), p.pick(3.5, 5, 7));
  },

  "lock-open": (p) => {
    const { c, o, w, axis } = p;
    const [x1, y1, x2, y2] = [axis - o(5.75), c(6.5), axis + o(5.75), c(14.5)];
    p.frame(x1, y1, x2, y2, 2);
    shackle(p, y1, true);
    const hole = c(10);
    p.rect(axis - w / 2, hole, axis + w / 2, hole + w);
  },

  "circle-half": (p) => {
    const { c, size } = p;
    const m = size / 2;
    const radius = c(6.5);
    p.ring(m, m, radius);
    p.raw(`M${m} ${m - radius}A${radius} ${radius} 0 0 1 ${m} ${m + radius}Z`);
  },

  monitor: (p) => {
    const { c, w, size } = p;
    // Screen and foot centered from 1.5 to size-1.5, with a whole clear pixel between screen and stand.
    const foot = size - c(1.5);
    p.frame(c(1.5), c(1.5), size - c(1.5), before(foot - w), 2);
    p.rect(c(5), foot - w, size - c(5), foot);
  },

  moon: (p) => {
    const { c, w, u, size } = p;
    const m = size / 2;
    const [big, bite] = [c(6.25), u(5.25)];
    const from: [number, number] = [m - u(0.25), m + u(0.25)];
    const cut: [number, number] = [from[0] + u(3.5), from[1] - u(3.5)];
    const crescent = (r1: number, r2: number, hole: boolean): void => {
      const d = Math.hypot(cut[0] - from[0], cut[1] - from[1]);
      const along = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
      const up = Math.sqrt(Math.max(0, r1 * r1 - along * along));
      const [ux, uy] = [(cut[0] - from[0]) / d, (cut[1] - from[1]) / d];
      const a = [from[0] + ux * along - uy * up, from[1] + uy * along + ux * up];
      const b = [from[0] + ux * along + uy * up, from[1] + uy * along - ux * up];
      if (!hole) p.raw(`M${a[0]} ${a[1]}A${r1} ${r1} 0 1 1 ${b[0]} ${b[1]}A${r2} ${r2} 0 0 0 ${a[0]} ${a[1]}Z`);
      else p.raw(`M${a[0]} ${a[1]}A${r2} ${r2} 0 0 1 ${b[0]} ${b[1]}A${r1} ${r1} 0 1 0 ${a[0]} ${a[1]}Z`);
    };
    crescent(big, bite, false);
    crescent(big - w, bite + w, true);
  },

  "speaker-high": (p) => {
    const { c, size } = p;
    const m = size / 2;
    speakerCone(p);
    // Two concentric sound waves to the right of the horn, cleanly separated.
    const cx = c(8.5);
    p.arc(cx, m, c(2.5), -42, 42);
    p.arc(cx, m, c(5.25), -45, 45);
  },

  "speaker-slash": (p) => {
    const { c, size } = p;
    const m = size / 2;
    speakerCone(p);
    // Crisp X to the right of the speaker cone (clean at 16px without overlapping diagonal smears).
    const cx = c(12.25);
    const r = c(2.25);
    p.stroke([[cx - r, m - r], [cx + r, m + r]], { a: "corner", b: "corner" });
    p.stroke([[cx + r, m - r], [cx - r, m + r]], { a: "corner", b: "corner" });
  },

  star: (p) => {
    const { c, size } = p;
    const pts = starPoints(p);
    // Closed 5-pointed star outline clipped neatly within the 1px safe margin.
    p.stroke([...pts, pts[0], pts[1]], {
      clip: { minX: c(1), maxX: size - c(1), minY: c(1), maxY: size - c(1) },
    });
  },

  sun: (p) => {
    const { o, w, axis } = p;
    p.ring(axis, axis, o(3.25));
    const [near, far] = [o(4.75), o(6.75)];
    for (const sign of [-1, 1]) {
      p.rect(axis - w / 2, axis + sign * near, axis + w / 2, axis + sign * far);
      p.rect(axis + sign * near, axis - w / 2, axis + sign * far, axis + w / 2);
      for (const other of [-1, 1]) p.stroke([[axis + sign * near * Math.SQRT1_2, axis + other * near * Math.SQRT1_2], [axis + sign * far * Math.SQRT1_2, axis + other * far * Math.SQRT1_2]]);
    }
  },
};
