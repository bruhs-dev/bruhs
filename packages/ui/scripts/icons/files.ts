/**
 * Bruhs' own drawings of files, folders, cloud storage, databases, and charts (Batch 3 of the Phosphor-free set).
 */
import type { Draw, Pen } from "./pen.ts";
import { after, before, chevron, type Point } from "./shapes.ts";

/** Shared dog-ear page outline. The diff needs a wider sheet to fit both signs. */
export function dogEarPage(p: Pen, margin = p.c(2.5)): void {
  const { c, w, size } = p;
  const R = 2;
  const r = R - w;
  const [x1, y1] = [margin, c(1.5)];
  const [x2, y2] = [size - x1, size - y1];
  const fold = c(3.5);
  p.raw(
    `M${x1 + R} ${y1}L${x2 - fold} ${y1}L${x2} ${y1 + fold}L${x2} ${y2 - R}A${R} ${R} 0 0 1 ${x2 - R} ${y2}L${x1 + R} ${y2}A${R} ${R} 0 0 1 ${x1} ${y2 - R}L${x1} ${y1 + R}A${R} ${R} 0 0 1 ${x1 + R} ${y1}Z`,
  );
  const [ix1, iy1, ix2, iy2] = [x1 + w, y1 + w, x2 - w, y2 - w];
  p.raw(
    `M${ix1 + r} ${iy1}A${r} ${r} 0 0 0 ${ix1} ${iy1 + r}L${ix1} ${iy2 - r}A${r} ${r} 0 0 0 ${ix1 + r} ${iy2}L${ix2 - r} ${iy2}A${r} ${r} 0 0 0 ${ix2} ${iy2 - r}L${ix2} ${y1 + fold - w}L${x2 - fold + w} ${iy1}Z`,
  );
  p.poly([
    [x2 - fold, y1],
    [x2, y1 + fold],
    [x2 - fold, y1 + fold],
  ]);
}

/** Shared folder silhouette (outline or solid fill). */
export function folderShape(p: Pen, solid = false): void {
  const { c, w, size } = p;
  const R = 2;
  const r = R - w;
  const [x1, x2] = [c(1.5), size - c(1.5)];
  const [topY, tabY, botY] = [c(2.5), c(4.5), size - c(2)];
  const tabL = c(6);
  const tabR = tabL + (tabY - topY);
  // Clockwise outer contour with crisp 45-degree tab shoulder and 2px corners.
  p.raw(
    `M${x1 + R} ${topY}L${tabL} ${topY}L${tabR} ${tabY}L${x2 - R} ${tabY}A${R} ${R} 0 0 1 ${x2} ${tabY + R}L${x2} ${botY - R}A${R} ${R} 0 0 1 ${x2 - R} ${botY}L${x1 + R} ${botY}A${R} ${R} 0 0 1 ${x1} ${botY - R}L${x1} ${topY + R}A${R} ${R} 0 0 1 ${x1 + R} ${topY}Z`,
  );
  if (solid) return;
  const [ix1, itop, itab, ix2, ibot] = [x1 + w, topY + w, tabY + w, x2 - w, botY - w];
  const shift = w * Math.SQRT2 - w;
  p.raw(
    `M${ix1 + r} ${itop}A${r} ${r} 0 0 0 ${ix1} ${itop + r}L${ix1} ${ibot - r}A${r} ${r} 0 0 0 ${ix1 + r} ${ibot}L${ix2 - r} ${ibot}A${r} ${r} 0 0 0 ${ix2} ${ibot - r}L${ix2} ${itab + r}A${r} ${r} 0 0 0 ${ix2 - r} ${itab}L${tabR - shift} ${itab}L${tabL - shift} ${itop}Z`,
  );
}

/** Shared 3-lobe cloud silhouette with exact circle intersections and a flat pixel-grid baseline. */
export function cloudShape(p: Pen, solid = false, openGap = 0, lift = 0): void {
  const { c, w, size } = p;
  const botY = c(13) - lift;
  const rL = c(3);
  const rM = c(4.25);
  const rR = c(2.75);
  const cL: Point = [c(1.5) + rL, botY - rL];
  const cR: Point = [size - c(1.5) - rR, botY - rR];
  const cM: Point = [c(8.5), c(7) - lift];

  const topMeet = (a: Point, ra: number, b: Point, rb: number): Point => {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const d = Math.hypot(dx, dy);
    const along = (ra * ra - rb * rb + d * d) / (2 * d);
    const up = Math.sqrt(Math.max(0, ra * ra - along * along));
    const [ux, uy] = [dx / d, dy / d];
    const p1: Point = [a[0] + ux * along + uy * up, a[1] + uy * along - ux * up];
    const p2: Point = [a[0] + ux * along - uy * up, a[1] + uy * along + ux * up];
    return p1[1] < p2[1] ? p1 : p2;
  };

  const pLM = topMeet(cL, rL, cM, rM);
  const pMR = topMeet(cM, rM, cR, rR);
  const outer = `M${cL[0]} ${botY}A${rL} ${rL} 0 0 1 ${pLM[0]} ${pLM[1]}A${rM} ${rM} 0 0 1 ${pMR[0]} ${pMR[1]}A${rR} ${rR} 0 0 1 ${cR[0]} ${botY}`;

  if (solid) {
    p.raw(`${outer}L${cL[0]} ${botY}Z`);
    return;
  }

  const iL = rL - w;
  const iM = rM - w;
  const iR = rR - w;
  const qLM = topMeet(cL, iL, cM, iM);
  const qMR = topMeet(cM, iM, cR, iR);

  if (openGap > 0) {
    const gapL = Math.max(cL[0], p.axis - openGap);
    const gapR = Math.min(cR[0], p.axis + openGap);
    const toL = gapL > cL[0] + 1e-4 ? `L${cL[0]} ${botY}` : "";
    const toR = cR[0] > gapR + 1e-4 ? `L${gapR} ${botY}` : "";
    const backR = cR[0] > gapR + 1e-4 ? `L${cR[0]} ${botY - w}` : "";
    const backL = gapL > cL[0] + 1e-4 ? `L${gapL} ${botY - w}` : "";
    // Open cloud shell with bottom gap around the upward arrow.
    p.raw(
      `M${gapL} ${botY}${toL}A${rL} ${rL} 0 0 1 ${pLM[0]} ${pLM[1]}A${rM} ${rM} 0 0 1 ${pMR[0]} ${pMR[1]}A${rR} ${rR} 0 0 1 ${cR[0]} ${botY}${toR}L${gapR} ${botY - w}${backR}A${iR} ${iR} 0 0 0 ${qMR[0]} ${qMR[1]}A${iM} ${iM} 0 0 0 ${qLM[0]} ${qLM[1]}A${iL} ${iL} 0 0 0 ${cL[0]} ${botY - w}${backL}Z`,
    );
    return;
  }

  p.raw(`${outer}L${cL[0]} ${botY}Z`);
  p.raw(
    `M${cL[0]} ${botY - w}L${cR[0]} ${botY - w}A${iR} ${iR} 0 0 0 ${qMR[0]} ${qMR[1]}A${iM} ${iM} 0 0 0 ${qLM[0]} ${qLM[1]}A${iL} ${iL} 0 0 0 ${cL[0]} ${botY - w}Z`,
  );
}

/** Shared curved 3D cylinder database geometry (outline or 3-tier solid fill). */
export function databaseShape(p: Pen, solid = false): void {
  const { c, w, size } = p;
  const x1 = c(2.5);
  const x2 = size - c(2.5);
  const halfW = (x2 - x1) / 2;
  const topY = c(1.5);
  const botY = size - c(1.5);
  const sag = c(2);
  const R = (halfW * halfW + sag * sag) / (2 * sag);
  const rim1 = topY + sag;
  const rim3 = botY - sag;
  const rim2 = Math.round(((rim1 + rim3) / 2 + sag * 0.25) * 2) / 2;
  const band = (y: number, h: number) => `M${x1} ${y}A${R} ${R} 0 0 0 ${x2} ${y}L${x2} ${y + h}A${R} ${R} 0 0 1 ${x1} ${y + h}Z`;
  if (solid) {
    // Top solid elliptical cap + two curved cylinder tiers separated by crisp curved gaps.
    p.raw(`M${x1} ${rim1}A${R} ${R} 0 0 1 ${x2} ${rim1}A${R} ${R} 0 0 1 ${x1} ${rim1}Z`);
    const gap = Math.max(1.5, w);
    const tier1Top = rim1 + gap;
    const tier1Bot = rim2;
    const tier2Top = rim2 + gap;
    p.raw(`M${x1} ${tier1Top}A${R} ${R} 0 0 0 ${x2} ${tier1Top}L${x2} ${tier1Bot}A${R} ${R} 0 0 1 ${x1} ${tier1Bot}Z`);
    p.raw(`M${x1} ${tier2Top}A${R} ${R} 0 0 0 ${x2} ${tier2Top}L${x2} ${rim3}A${R} ${R} 0 0 1 ${x1} ${rim3}Z`);
    return;
  }
  // Left and right straight walls strictly on the pixel grid.
  p.rect(x1, rim1, x1 + w, rim3);
  p.rect(x2 - w, rim1, x2, rim3);
  // Top oval (upper arch + lower rim), middle curved divider, and bottom curved base.
  p.raw(`M${x1} ${rim1}A${R} ${R} 0 0 1 ${x2} ${rim1}L${x2} ${rim1 + w}A${R} ${R} 0 0 0 ${x1} ${rim1 + w}Z`);
  p.raw(band(rim1 - w / 2, w));
  p.raw(band(rim2 - w, w));
  p.raw(band(rim3 - w, w));
}

/** Rising or falling zigzag trend line with exact vertical mirror symmetry. */
function trend(p: Pen, up: boolean): void {
  const { c, l, r, size } = p;
  const mapY = (y: number) => (up ? y : size - y);
  const headY = up ? l(4) : r(12);
  const headX = r(14);
  const armX = c(10);
  const armY = up ? c(8) : size - c(8);
  const pts: Point[] = [
    [c(1.5), mapY(size - c(4))],
    [c(5.5), mapY(c(7.5))],
    [c(8.5), mapY(c(10.5))],
    [headX, headY],
  ];
  p.stroke(pts, { a: "corner", clip: { minX: c(1.5), maxX: size - c(1.5), minY: c(1.5), maxY: size - c(1.5) } });
  p.stroke([
    [armX, headY],
    [headX, headY],
    [headX, armY],
  ]);
}

/** The fold stops above the extension so the letters can use the full width at 16px. */
function formatFile(p: Pen, format: "png" | "svg"): void {
  const { size, pick, w } = p;
  const left = pick(2, 2.5, 3);
  const right = size - left;
  const top = pick(1, 1.5, 1.5);
  const stop = pick(6, 8.5, 11);
  const width = pick(4, 5, 6);
  const foldX = right - width;
  const foldY = top + width;
  p.raw(
    `M${left} ${stop}L${left} ${top + 2}A2 2 0 0 1 ${left + 2} ${top}L${foldX} ${top}L${right} ${foldY}L${right} ${stop}` +
    `L${right - w} ${stop}L${right - w} ${foldY}L${foldX} ${foldY}L${foldX} ${top + w}L${left + 2} ${top + w}` +
    `A0.5 0.5 0 0 0 ${left + w} ${top + 2}L${left + w} ${stop}Z`,
  );

  const y = pick(7.5, 10.5, 13);
  const mid = pick(10.5, 14, 17.5);
  const bottom = size - 1;
  const x = 1;
  const end = x + width;
  const centerLeft = (size - width) / 2;
  const centerRight = centerLeft + width;
  // At 16px two 2px corners meet directly. Skip the zero-length line between them.
  const across = (to: number, at: number) => width === 4 ? "" : `L${to} ${at}`;
  if (format === "png") {
    p.frame(x, y, end, mid + w, [0, 2, 2, 0]);
    p.rect(x, mid + w, x + w, bottom);
    p.rect(centerLeft, y, centerLeft + w, bottom);
    p.rect(centerRight - w, y, centerRight, bottom);
    p.stroke([[centerLeft + w / 2, y + 0.5], [centerRight - w / 2, bottom - 0.5]], {
      a: "h", b: "h", clip: { minX: centerLeft, maxX: centerRight },
    });
  } else {
    // The S has two continuous bends to distinguish it from a 5.
    p.raw(
      `M${end} ${y}L${end} ${y + w}L${x + 2} ${y + w}A0.5 0.5 0 0 0 ${x + w} ${y + 2}L${x + w} ${mid - 0.5}` +
      `A0.5 0.5 0 0 0 ${x + 2} ${mid}${across(end - 2, mid)}A2 2 0 0 1 ${end} ${mid + 2}L${end} ${bottom - 2}` +
      `A2 2 0 0 1 ${end - 2} ${bottom}L${x} ${bottom}L${x} ${bottom - w}L${end - 2} ${bottom - w}` +
      `A0.5 0.5 0 0 0 ${end - w} ${bottom - 2}L${end - w} ${mid + 2}A0.5 0.5 0 0 0 ${end - 2} ${mid + w}` +
      `${across(x + 2, mid + w)}A2 2 0 0 1 ${x} ${mid - 0.5}L${x} ${y + 2}A2 2 0 0 1 ${x + 2} ${y}Z`,
    );
    p.stroke([[centerLeft + w / 2, y], [size / 2, bottom - w], [centerRight - w / 2, y]], {
      a: "h", b: "h", clip: { minX: centerLeft, maxX: centerRight, maxY: bottom },
    });
  }

  // Both extensions end in the same G. Lower its bar half a pixel at 16px to keep the opening clear.
  const g = size - 1 - width;
  const last = size - 1;
  const bar = pick(11, 14, 17.5);
  const notch = last - pick(2, 2, 3);
  p.raw(
    `M${last} ${y}L${last} ${y + w}L${g + 2} ${y + w}A0.5 0.5 0 0 0 ${g + w} ${y + 2}L${g + w} ${bottom - 2}` +
    `A0.5 0.5 0 0 0 ${g + 2} ${bottom - w}${across(last - 2, bottom - w)}A0.5 0.5 0 0 0 ${last - w} ${bottom - 2}` +
    `L${last - w} ${bar + w}L${notch} ${bar + 1}L${notch} ${bar + 0.5}L${notch + 0.5} ${bar}L${last} ${bar}` +
    `L${last} ${bottom - 2}A2 2 0 0 1 ${last - 2} ${bottom}${across(g + 2, bottom)}A2 2 0 0 1 ${g} ${bottom - 2}` +
    `L${g} ${y + 2}A2 2 0 0 1 ${g + 2} ${y}Z`,
  );
}

export const FILES: Record<string, Draw> = {
  folder: (p) => folderShape(p, false),

  "folder-open": (p) => {
    const { c, w, size } = p;
    const R = 2;
    const r = R - w;
    const [x1, x2] = [c(1.5), size - c(1.5)];
    const [topY, tabY, flapY, botY] = [c(2.5), c(4.5), c(7.5), size - c(2)];
    const tabL = c(5.5);
    const tabR = tabL + (tabY - topY);
    const backX2 = size - c(2.5);
    // Back folder pocket with tab, stopping at the open front flap.
    const shift = w * Math.SQRT2 - w;
    p.raw(
      `M${x1} ${botY - R}L${x1} ${topY + R}A${R} ${R} 0 0 1 ${x1 + R} ${topY}L${tabL} ${topY}L${tabR} ${tabY}L${backX2 - R} ${tabY}A${R} ${R} 0 0 1 ${backX2} ${tabY + R}L${backX2} ${flapY}L${backX2 - w} ${flapY}L${backX2 - w} ${tabY + w + r}A${r} ${r} 0 0 0 ${backX2 - w - r} ${tabY + w}L${tabR - shift} ${tabY + w}L${tabL - shift} ${topY + w}L${x1 + w + r} ${topY + w}A${r} ${r} 0 0 0 ${x1 + w} ${topY + w + r}L${x1 + w} ${botY - R}Z`,
    );
    // Front slanted open flap leaning forward cleanly.
    const skew = c(2);
    const clip = { minX: x1, maxX: x2, minY: flapY, maxY: botY };
    const topC = flapY + w / 2;
    const botC = botY - w / 2;
    p.stroke(
      [
        [x1 + w / 2, botC],
        [x1 + skew + w / 2, topC],
        [x2 - w / 2, topC],
        [x2 - skew - w / 2, botC],
        [x1 + w / 2, botC],
        [x1 + skew + w / 2, topC],
      ],
      { clip },
    );
  },

  "folder-plus": (p) => {
    const { axis, pick } = p;
    folderShape(p, false);
    const cy = pick(9.25, 11.75, 14.25);
    const r = pick(1.75, 2.75, 3.25);
    p.hline(axis - r, axis + r, cy);
    p.vline(axis, cy - r, cy + r);
  },

  file: (p) => dogEarPage(p),

  "file-plus": (p) => {
    const { o, l, axis } = p;
    dogEarPage(p);
    const cy = l(9);
    const r = o(2.25);
    p.hline(axis - r, axis + r, cy);
    p.vline(axis, cy - r, cy + r);
  },

  "file-code": (p) => {
    const { size, pick } = p;
    dogEarPage(p);
    const cy = pick(9.75, 12.25, 14.75);
    const reach = pick(1.25, 2.25, 2.75);
    const ends = pick(6.5, 8.5, 10.5);
    const tip = ends - reach;
    chevron(p, [tip, cy], reach, "left");
    chevron(p, [size - tip, cy], reach, "right");
  },

  "file-png": (p) => formatFile(p, "png"),
  "file-svg": (p) => formatFile(p, "svg"),

  paperclip: (p) => {
    const { u, size } = p;
    // Classic 45-degree diagonal paperclip, optically centered on the box with generous parallel gaps.
    const m = size / 2;
    const d = Math.SQRT1_2;
    const r1 = u(1.75);
    const r2 = u(3.3);
    const shiftAcross = r2 - r1;
    // Axes: along = (+d, -d) up-right, across = (+d, +d) down-right.
    const pt = (along: number, across: number): Point => [
      m + along * d + (across + shiftAcross) * d,
      m - along * d + (across + shiftAcross) * d,
    ];
    const topS = u(3.0);
    const botS = -u(2.8);
    const tipS = u(3.8);
    const inS = -u(1.2);
    p.stroke([pt(inS, -r1), pt(topS, -r1)], { a: "butt" });
    const [tcx, tcy] = pt(topS, 0);
    p.arc(tcx, tcy, r1, -135, 45);
    p.stroke([pt(topS, r1), pt(botS, r1)]);
    const [bcx, bcy] = pt(botS, r1 - r2);
    p.arc(bcx, bcy, r2, 45, 225);
    p.stroke([pt(botS, r1 - 2 * r2), pt(tipS, r1 - 2 * r2)], { b: "butt" });
  },

  cloud: (p) => cloudShape(p, false),

  "cloud-arrow-up": (p) => {
    const { c, o, axis, size } = p;
    const lift = c(1);
    const gap = o(3.25);
    cloudShape(p, false, gap, lift);
    const reach = o(2.25);
    const ends = c(10.5);
    const tip = ends - reach;
    p.vline(axis, tip, size - c(1.5));
    chevron(p, [axis, tip], reach, "up");
  },

  database: (p) => databaseShape(p, false),

  "chart-bar": (p) => {
    const { c, w, size, pick } = p;
    const [x1, x2, bot] = [c(1.5), size - c(1.5), size - c(1.5)];
    p.rect(x1, bot - w, x2, bot);
    const bw = pick(2.5, 3, 4);
    const cols = pick([2, 6.5, 11], [2.5, 8.5, 14.5], [2.5, 10, 17.5]);
    const tops = [c(8.5), c(5.5), c(2)];
    const foot = before(bot - w);
    cols.forEach((x, i) => p.rbox(x, tops[i], x + bw, foot, [1, 1, 0, 0]));
  },

  "chart-line": (p) => {
    const { c, l, r, w, size } = p;
    const [x1, y1, x2, y2] = [l(2), c(2), size - c(1.5), r(14)];
    p.stroke([
      [x1, y1],
      [x1, y2],
      [x2, y2],
    ]);
    const startX = after(x1 + w / 2);
    p.stroke(
      [
        [startX, c(11)],
        [c(7.5), c(6.5)],
        [c(10.5), c(9)],
        [size - c(2), c(3.5)],
      ],
      { a: "corner", b: "corner", clip: { minX: startX, maxX: size - c(1.5), minY: c(2), maxY: size - c(3.5) } },
    );
  },

  "trend-up": (p) => trend(p, true),

  "trend-down": (p) => trend(p, false),
};
