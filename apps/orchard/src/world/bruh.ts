/** The Bruh in pixels, drawn directly from @bruhs/theme/logo bruhGeometry + CUTS.small. */
import { CUTS } from "@bruhs/theme/brand";
import { bruhGeometry, type Point } from "@bruhs/theme/logo";
import { col } from "./ink.ts";

export type BruhFace = "calm" | "strain" | "joy" | "shut";

export interface BruhPose {
  r?: number;
  face?: BruhFace;
  squash?: number;
  /** -1 looks left, 0 forward, 1 right. */
  turn?: number;
}

const { base, faces } = bruhGeometry;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function drawBruh(
  g: CanvasRenderingContext2D,
  x: number,
  feet: number,
  { r = 8, face = "calm", squash = 0, turn = 0 }: BruhPose = {},
): void {
  const put = (px: number, py: number, c: string, w = 1, h = 1) => {
    g.fillStyle = col(c);
    g.fillRect(Math.round(px), Math.round(py), w, h);
  };

  const rx = r * (1 + squash * 0.45);
  const ry = r * (1 - squash * 0.8);
  const cy = feet - ry;
  const reach = Math.ceil(rx) + 1;
  const tall = Math.ceil(ry) + 1;
  const inside = (dx: number, dy: number) => Math.hypot((dx + 0.5) / rx, (dy + 0.5) / ry) <= 1;

  for (let dy = -tall; dy <= tall; dy++) {
    for (let dx = -reach; dx <= reach; dx++) {
      if (!inside(dx, dy)) continue;
      const rim = !inside(dx - 1, dy) || !inside(dx + 1, dy) || !inside(dx, dy - 1) || !inside(dx, dy + 1);
      const under = !inside(dx + 1, dy + 1);
      const c = rim ? "bruh-eye" : under ? "durian-500" : "bruh-base";
      put(x + dx, cy + dy, c);
    }
  }

  const k = r / base.r;
  const EYE = Math.max(2, Math.round(CUTS.small.eyeRx * 2 * k));
  const MOUTH = Math.max(4, Math.round(CUTS.small.mouthRx * 2 * k));
  const side = turn < 0 ? faces.left : faces.right;
  const t = Math.min(1, Math.abs(turn));
  const at = (name: "leftEye" | "rightEye" | "mouth"): Point => {
    const a = faces.original[name];
    const b = side[name];
    return {
      x: (mix(a.x, b.x, t) - base.cx) * k,
      y: (mix(a.y, b.y, t) - base.cy) * k,
    };
  };

  const drawFeat = (p: Point, w: number, rows: readonly [number, number, number, number?][], c: string) => {
    const left = Math.round(p.x - w / 2);
    const top = Math.round(p.y);
    for (const [dx, dy, wide, high = 1] of rows) {
      for (let i = 0; i < wide; i++) {
        if (inside(left + dx + i, top + dy)) put(x + left + dx + i, cy + top + dy, c, 1, high);
      }
    }
  };

  (["leftEye", "rightEye"] as const).forEach((name, idx) => {
    const p = at(name);
    if (face === "joy") {
      drawFeat(
        p,
        EYE,
        [
          [0, 0, 1],
          [1, -1, Math.max(1, EYE - 2)],
          [EYE - 1, 0, 1],
        ],
        "bruh-eye",
      );
    } else if (face === "strain") {
      drawFeat(
        p,
        EYE,
        idx === 0
          ? [
              [0, -1, 2],
              [1, 0, 2],
            ]
          : [
              [1, -1, 2],
              [0, 0, 2],
            ],
        "bruh-eye",
      );
    } else if (face === "shut") {
      drawFeat(p, EYE, [[0, 0, EYE]], "durian-700");
    } else {
      drawFeat(p, EYE, [[0, 0, EYE]], "bruh-eye");
    }
  });

  const mp = at("mouth");
  if (face === "joy") {
    drawFeat(
      mp,
      MOUTH,
      [
        [0, 0, 1],
        [MOUTH - 1, 0, 1],
        [1, 1, MOUTH - 2],
      ],
      "bruh-mouth",
    );
  } else if (face === "strain") {
    drawFeat(
      mp,
      MOUTH,
      [
        [0, 1, 2],
        [2, 0, Math.max(1, MOUTH - 4)],
        [MOUTH - 2, 1, 2],
      ],
      "bruh-mouth",
    );
  } else {
    drawFeat(mp, MOUTH, [[0, 0, MOUTH]], "bruh-mouth");
  }
}
