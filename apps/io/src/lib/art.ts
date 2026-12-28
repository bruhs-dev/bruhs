/** Crisp pixel-art miniature cards for the bruhs.io hub, drawn straight from @bruhs/theme + bruhGeometry. */
import { CUTS } from "@bruhs/theme/brand";
import { bruhGeometry } from "@bruhs/theme/logo";

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16);
const bayer = (x: number, y: number) => BAYER[(y & 3) * 4 + (x & 3)]!;

function drawPixelBruh(
  g: CanvasRenderingContext2D,
  inks: Record<string, string>,
  cx: number,
  feet: number,
  r: number,
  joy = false,
): void {
  const put = (x: number, y: number, c: string, w = 1, h = 1) => {
    g.fillStyle = inks[c]!;
    g.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const cy = feet - r;
  const reach = Math.ceil(r) + 1;
  const inside = (dx: number, dy: number) => Math.hypot((dx + 0.5) / r, (dy + 0.5) / r) <= 1;

  for (let dy = -reach; dy <= reach; dy++) {
    for (let dx = -reach; dx <= reach; dx++) {
      if (!inside(dx, dy)) continue;
      const rim = !inside(dx - 1, dy) || !inside(dx + 1, dy) || !inside(dx, dy - 1) || !inside(dx, dy + 1);
      const under = !inside(dx + 1, dy + 1);
      put(cx + dx, cy + dy, rim ? "bruh-eye" : under ? "durian-500" : "bruh-base");
    }
  }

  const { base, faces } = bruhGeometry;
  const k = r / base.r;
  const EYE = Math.max(2, Math.round(CUTS.small.eyeRx * 2 * k));
  const MOUTH = Math.max(4, Math.round(CUTS.small.mouthRx * 2 * k));

  const at = (name: "leftEye" | "rightEye" | "mouth") => ({
    x: (faces.original[name].x - base.cx) * k,
    y: (faces.original[name].y - base.cy) * k,
  });

  for (const name of ["leftEye", "rightEye"] as const) {
    const p = at(name);
    const lx = Math.round(p.x - EYE / 2);
    const ty = Math.round(p.y);
    if (joy) {
      put(cx + lx, cy + ty, "bruh-eye", 1, 1);
      put(cx + lx + 1, cy + ty - 1, "bruh-eye", Math.max(1, EYE - 2), 1);
      put(cx + lx + EYE - 1, cy + ty, "bruh-eye", 1, 1);
    } else {
      put(cx + lx, cy + ty, "bruh-eye", EYE, 1);
    }
  }
  const mp = at("mouth");
  const mx = Math.round(mp.x - MOUTH / 2);
  const my = Math.round(mp.y);
  if (joy) {
    put(cx + mx, cy + my, "bruh-mouth", 1, 1);
    put(cx + mx + MOUTH - 1, cy + my, "bruh-mouth", 1, 1);
    put(cx + mx + 1, cy + my + 1, "bruh-mouth", MOUTH - 2, 1);
  } else {
    put(cx + mx, cy + my, "bruh-mouth", MOUTH, 1);
  }
}

/** Miniature Pandan Bay + Bruh on a wooden raft with bright sails (120 x 64 native pixels). */
export function drawLongidudeCard(canvas: HTMLCanvasElement, inks: Record<string, string>): void {
  const [W, H] = [120, 64];
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext("2d")!;
  const fill = (c: string, x: number, y: number, w: number, h: number) => {
    g.fillStyle = inks[c]!;
    g.fillRect(x, y, w, h);
  };

  // Dusk-to-warm-horizon Pandan Bay sky with Bayer dither bands
  const sky = ["blueberry-900", "blueberry-700", "blueberry-500", "durian-300"] as const;
  const horizon = 40;
  for (let y = 0; y < horizon; y++) {
    const t = (y / horizon) * (sky.length - 1);
    const i = Math.min(sky.length - 2, Math.floor(t));
    const f = t - i;
    for (let x = 0; x < W; x++) {
      g.fillStyle = inks[bayer(x, y) < f ? sky[i + 1]! : sky[i]!]!;
      g.fillRect(x, y, 1, 1);
    }
  }

  // Warm sun & distant Pandan headland
  fill("durian-200", 92, 13, 10, 10);
  fill("durian-100", 94, 15, 6, 6);
  for (let x = 0; x < 44; x++) {
    const h = Math.round(Math.sin((x / 44) * Math.PI) * 11);
    fill("pandan-800", x, horizon - h, 1, h);
    if (h > 3) fill("pandan-600", x, horizon - h, 1, 2);
  }
  // Small palm silhouette on shore
  fill("persimmon-900", 14, 24, 2, 9);
  fill("pandan-700", 8, 22, 14, 2);
  fill("pandan-500", 10, 20, 10, 2);

  // Sea surface + shimmering ripples
  for (let y = horizon; y < H; y++) {
    const deep = y > horizon + 12 ? "blueberry-950" : "blueberry-900";
    const mid = y > horizon + 12 ? "blueberry-900" : "blueberry-800";
    for (let x = 0; x < W; x++) {
      g.fillStyle = inks[bayer(x, y) < 0.35 ? mid : deep]!;
      g.fillRect(x, y, 1, 1);
    }
  }
  for (const [rx, ry, rw] of [
    [12, 44, 14],
    [84, 43, 18],
    [90, 48, 12],
    [22, 53, 16],
    [68, 56, 20],
  ] as const) {
    fill("blueberry-400", rx, ry, rw, 1);
  }

  // Wooden raft + twin masts + sails
  const rx = 38;
  const ry = 43;
  fill("bruh-eye", rx - 1, ry - 1, 44, 7);
  fill("persimmon-800", rx, ry, 42, 5);
  fill("persimmon-500", rx, ry, 42, 2);
  // Foam under raft
  for (let x = rx - 2; x < rx + 44; x += 3) fill("rambutan-100", x, ry + 5, 2, 1);

  // Two sails (Persimmon + Dragonfruit)
  fill("bruh-eye", 62, 19, 2, 24);
  fill("bruh-eye", 64, 20, 14, 16);
  fill("persimmon-500", 65, 21, 12, 14);
  fill("durian-300", 65, 21, 5, 6);
  fill("persimmon-700", 73, 28, 4, 7);

  fill("bruh-eye", 74, 24, 2, 19);
  fill("bruh-eye", 76, 25, 11, 13);
  fill("dragonfruit-500", 77, 26, 9, 11);
  fill("dragonfruit-300", 77, 26, 4, 5);

  // The Bruh riding the raft
  drawPixelBruh(g, inks, 50, ry + 1, 7.5, false);
}

/** Miniature 4x4 carved-timber Orchard with fruit patches, happy Bruhs, and sprouted fruit (120 x 64 native pixels). */
export function drawOrchardCard(canvas: HTMLCanvasElement, inks: Record<string, string>): void {
  const [W, H] = [120, 64];
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext("2d")!;
  const fill = (c: string, x: number, y: number, w: number, h: number) => {
    g.fillStyle = inks[c]!;
    g.fillRect(x, y, w, h);
  };

  // Warm dark soil backdrop
  fill("longan-950", 0, 0, W, H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (bayer(x, y) < 0.2) fill("longan-900", x, y, 1, 1);
    }
  }

  // Centered 6x3 rectangular orchard bed (16px tiles = 96x48 + 4px wood frame = 104x56)
  const tile = 16;
  const cols = 6;
  const rows = 3;
  const ox = 12;
  const oy = 8;

  // Carved timber frame
  fill("bruh-eye", ox - 4, oy - 4, cols * tile + 8, rows * tile + 8);
  fill("longan-800", ox - 3, oy - 3, cols * tile + 6, rows * tile + 6);
  fill("longan-600", ox - 3, oy - 3, cols * tile + 6, 1);
  fill("longan-600", ox - 3, oy - 3, 1, rows * tile + 6);
  fill("bruh-eye", ox - 1, oy - 1, cols * tile + 2, rows * tile + 2);

  const patches = [
    [0, 0, 1, 1, 2, 2],
    [0, 3, 3, 1, 2, 4],
    [3, 3, 5, 5, 4, 4],
  ] as const;

  const ramps = [
    { base: "pandan-700", mid: "pandan-600", hi: "pandan-400", deep: "pandan-900" },
    { base: "durian-800", mid: "durian-700", hi: "durian-500", deep: "durian-950" },
    { base: "dragonfruit-700", mid: "dragonfruit-600", hi: "dragonfruit-400", deep: "dragonfruit-900" },
    { base: "persimmon-700", mid: "persimmon-600", hi: "persimmon-400", deep: "persimmon-900" },
    { base: "blueberry-800", mid: "blueberry-700", hi: "blueberry-400", deep: "blueberry-950" },
    { base: "lychee-700", mid: "lychee-600", hi: "lychee-400", deep: "lychee-900" },
  ] as const;

  const at = (r: number, c: number) => (r >= 0 && r < rows && c >= 0 && c < cols ? patches[r]![c]! : -1);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const reg = patches[r]![c]!;
      const ramp = ramps[reg]!;
      const tx = ox + c * tile;
      const ty = oy + r * tile;
      for (let py = 0; py < tile; py++) {
        for (let px = 0; px < tile; px++) {
          g.fillStyle = inks[bayer(tx + px, ty + py) < 0.35 ? ramp.mid : ramp.base]!;
          g.fillRect(tx + px, ty + py, 1, 1);
        }
      }
      if (at(r - 1, c) !== reg) fill(ramp.hi, tx + 1, ty + 1, tile - 2, 1);
      if (at(r, c - 1) !== reg) fill(ramp.hi, tx + 1, ty + 1, 1, tile - 2);
      if (at(r + 1, c) !== reg) fill(ramp.deep, tx + 1, ty + tile - 2, tile - 2, 1);
      if (at(r, c + 1) !== reg) fill(ramp.deep, tx + tile - 2, ty + 1, 1, tile - 2);
      if (at(r - 1, c) !== reg) fill("bruh-eye", tx, ty, tile, 1);
      if (at(r + 1, c) !== reg) fill("bruh-eye", tx, ty + tile - 1, tile, 1);
      if (at(r, c - 1) !== reg) fill("bruh-eye", tx, ty, 1, tile);
      if (at(r, c + 1) !== reg) fill("bruh-eye", tx + tile - 1, ty, 1, tile);
    }
  }

  // Three non-touching smiling Bruhs inside patches
  for (const [r, c] of [
    [0, 0],
    [1, 3],
    [2, 5],
  ] as const) {
    const cx = ox + c * tile + tile / 2;
    const fy = oy + r * tile + tile - 2;
    fill("bruh-eye", cx - 4, fy - 1, 8, 2);
    drawPixelBruh(g, inks, cx, fy, 5.5, true);
  }

  // Two crisp wooden pegs (x marks)
  for (const [r, c] of [
    [0, 2],
    [2, 1],
  ] as const) {
    const cx = ox + c * tile + Math.floor(tile / 2);
    const cy = oy + r * tile + Math.floor(tile / 2);
    for (let d = -2; d <= 2; d++) {
      fill("longan-950", cx + d - 1, cy + d, 3, 2);
      fill("longan-950", cx + d - 1, cy - d, 3, 2);
    }
    for (let d = -2; d <= 2; d++) {
      fill("rambutan-300", cx + d, cy + d, 1, 1);
      fill("rambutan-300", cx + d, cy - d, 1, 1);
    }
  }
}

/** Crisp 20x20 pixel Bruh emblem for the hub header. */
export function drawHeaderBruh(canvas: HTMLCanvasElement, inks: Record<string, string>): void {
  canvas.width = 20;
  canvas.height = 20;
  const g = canvas.getContext("2d")!;
  g.clearRect(0, 0, 20, 20);
  drawPixelBruh(g, inks, 10, 19, 8.5, false);
}
