/** Pixel-art canvas renderer for the Orchard board: timber frame, continuous biome turf, pegs, reactive Bruhs, and bloom. */
import { BIOMES } from "../game/biomes.ts";
import type { Puzzle } from "../game/generator.ts";
import type { BoardAnalysis, BoardState } from "../game/rules.ts";
import { drawBruh, type BruhFace } from "./bruh.ts";
import { fruitSprite } from "./fruit.ts";
import { bayer, col, hash } from "./ink.ts";

export const PAD = 10;

export function tileSizeFor(n: 7 | 8): number {
  return n <= 7 ? 28 : 24;
}

export function canvasSizeFor(n: 7 | 8): number {
  return n * tileSizeFor(n) + PAD * 2;
}

export interface CellAnim {
  kind: "plant" | "peg";
  t0: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  color: string;
  size: number;
}

export interface RenderInput {
  puzzle: Puzzle;
  board: BoardState;
  analysis: BoardAnalysis;
  terrain: HTMLCanvasElement;
  now: number;
  solved: boolean;
  winTime: number;
  reducedMotion: boolean;
  cursor: [number, number] | null;
  highlightPatch: number;
  hintCell: { r: number; c: number; until: number } | null;
  anims: Map<string, CellAnim>;
  particles: Particle[];
}

/** Pre-render the carved timber frame + continuous Bayer-dithered fruit patches for a puzzle. */
export function buildTerrain(puzzle: Puzzle): HTMLCanvasElement {
  const n = puzzle.n;
  const tile = tileSizeFor(n);
  const size = canvasSizeFor(n);
  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const g = off.getContext("2d")!;

  // Outer carved timber frame
  g.fillStyle = col("bruh-eye");
  g.fillRect(0, 0, size, size);
  g.fillStyle = col("longan-800");
  g.fillRect(2, 2, size - 4, size - 4);
  g.fillStyle = col("longan-600");
  g.fillRect(2, 2, size - 4, 2);
  g.fillRect(2, 2, 2, size - 4);
  g.fillStyle = col("longan-950");
  g.fillRect(2, size - 4, size - 4, 2);
  g.fillRect(size - 4, 2, 2, size - 4);

  // Grain notches & corner pins
  g.fillStyle = col("longan-900");
  for (let i = 10; i < size - 10; i += 14) {
    g.fillRect(i, 5, 6, 1);
    g.fillRect(i + 4, size - 6, 6, 1);
    g.fillRect(5, i + 2, 1, 6);
    g.fillRect(size - 6, i, 1, 6);
  }
  for (const [nx, ny] of [
    [5, 5],
    [size - 7, 5],
    [5, size - 7],
    [size - 7, size - 7],
  ] as const) {
    g.fillStyle = col("rambutan-500");
    g.fillRect(nx, ny, 2, 2);
    g.fillStyle = col("longan-950");
    g.fillRect(nx + 1, ny + 1, 1, 1);
  }

  g.fillStyle = col("bruh-eye");
  g.fillRect(PAD - 2, PAD - 2, n * tile + 4, n * tile + 4);

  const regAt = (r: number, c: number) => (r >= 0 && r < n && c >= 0 && c < n ? puzzle.grid[r]![c]! : -1);

  // Continuous Bayer-dithered biome turf
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const reg = puzzle.grid[r]![c]!;
      const b = BIOMES[reg]!;
      const ox = PAD + c * tile;
      const oy = PAD + r * tile;

      for (let py = 0; py < tile; py++) {
        for (let px = 0; px < tile; px++) {
          const gx = ox + px;
          const gy = oy + py;
          const patchNoise = hash(Math.floor(gx / 4) + reg * 19, Math.floor(gy / 4) + reg * 31);
          const grad = 0.55 - (py / tile) * 0.14 - (px / tile) * 0.1 + (patchNoise - 0.5) * 0.35;
          let toneName = b.base;
          if (grad > 0.56 && bayer(gx, gy) < 0.55) toneName = b.mid;
          else if (grad < 0.34 && bayer(gx, gy) > 0.45) toneName = b.lo;
          g.fillStyle = col(toneName);
          g.fillRect(gx, gy, 1, 1);
        }
      }

      // Quiet biome micro-details away from the tile center
      const seed = r * 17 + c * 31 + reg * 7;
      if (hash(seed, 1) > 0.35) {
        const dx = 4 + Math.floor(hash(seed, 2) * (tile - 10));
        const dy = 4 + Math.floor(hash(seed, 3) * (tile - 10));
        if (Math.hypot(dx - tile / 2, dy - tile / 2) > 5) {
          if (b.detail === "grass") {
            g.fillStyle = col(b.hi);
            g.fillRect(ox + dx, oy + dy, 1, 2);
            g.fillRect(ox + dx + 2, oy + dy + 1, 1, 1);
          } else if (b.detail === "seeds") {
            g.fillStyle = col(b.deep);
            g.fillRect(ox + dx, oy + dy, 1, 1);
            g.fillRect(ox + dx + 3, oy + dy + 2, 1, 1);
          } else if (b.detail === "frost") {
            g.fillStyle = col(b.spark);
            g.fillRect(ox + dx, oy + dy, 2, 1);
            g.fillRect(ox + dx, oy + dy, 1, 2);
          } else {
            g.fillStyle = col(b.hi);
            g.fillRect(ox + dx, oy + dy, 2, 1);
            g.fillStyle = col(b.deep);
            g.fillRect(ox + dx + 1, oy + dy + 1, 1, 1);
          }
        }
      }
    }
  }

  // Quiet inner dotted seams + perimeter bevels
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const reg = puzzle.grid[r]![c]!;
      const b = BIOMES[reg]!;
      const ox = PAD + c * tile;
      const oy = PAD + r * tile;
      const sameTop = regAt(r - 1, c) === reg;
      const sameBot = regAt(r + 1, c) === reg;
      const sameLeft = regAt(r, c - 1) === reg;
      const sameRight = regAt(r, c + 1) === reg;

      g.fillStyle = col(b.deep);
      if (sameRight) {
        for (let py = 2; py < tile - 2; py += 3) g.fillRect(ox + tile - 1, oy + py, 1, 1);
      }
      if (sameBot) {
        for (let px = 2; px < tile - 2; px += 3) g.fillRect(ox + px, oy + tile - 1, 1, 1);
      }

      if (!sameTop) {
        g.fillStyle = col(b.hi);
        g.fillRect(ox + 1, oy + 1, tile - 2, 1);
      }
      if (!sameLeft) {
        g.fillStyle = col(b.hi);
        g.fillRect(ox + 1, oy + 1, 1, tile - 2);
      }
      if (!sameBot) {
        g.fillStyle = col(b.deep);
        g.fillRect(ox + 1, oy + tile - 2, tile - 2, 1);
      }
      if (!sameRight) {
        g.fillStyle = col(b.deep);
        g.fillRect(ox + tile - 2, oy + 1, 1, tile - 2);
      }
    }
  }

  // Crisp ink walls between different patches
  g.fillStyle = col("bruh-eye");
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const reg = puzzle.grid[r]![c]!;
      const ox = PAD + c * tile;
      const oy = PAD + r * tile;
      if (regAt(r - 1, c) !== reg) g.fillRect(ox, oy, tile, 1);
      if (regAt(r + 1, c) !== reg) g.fillRect(ox, oy + tile - 1, tile, 1);
      if (regAt(r, c - 1) !== reg) g.fillRect(ox, oy, 1, tile);
      if (regAt(r, c + 1) !== reg) g.fillRect(ox + tile - 1, oy, 1, tile);
      if (regAt(r - 1, c) === reg && regAt(r, c - 1) === reg && regAt(r - 1, c - 1) !== reg) g.fillRect(ox, oy, 1, 1);
      if (regAt(r - 1, c) === reg && regAt(r, c + 1) === reg && regAt(r - 1, c + 1) !== reg) {
        g.fillRect(ox + tile - 1, oy, 1, 1);
      }
      if (regAt(r + 1, c) === reg && regAt(r, c - 1) === reg && regAt(r + 1, c - 1) !== reg) {
        g.fillRect(ox, oy + tile - 1, 1, 1);
      }
      if (regAt(r + 1, c) === reg && regAt(r, c + 1) === reg && regAt(r + 1, c + 1) !== reg) {
        g.fillRect(ox + tile - 1, oy + tile - 1, 1, 1);
      }
    }
  }

  return off;
}

function drawPeg(g: CanvasRenderingContext2D, cx: number, cy: number, scale = 1): void {
  const s = Math.max(2, Math.round(3 * scale));
  for (let d = -s; d <= s; d++) {
    g.fillStyle = col("longan-950");
    g.fillRect(cx + d - 1, cy + d, 3, 2);
    g.fillRect(cx + d - 1, cy - d, 3, 2);
  }
  for (let d = -s; d <= s; d++) {
    g.fillStyle = col("rambutan-300");
    g.fillRect(cx + d, cy + d, 1, 1);
    g.fillRect(cx + d, cy - d, 1, 1);
  }
}

export function spawnParticles(
  particles: Particle[],
  n: 7 | 8,
  r: number,
  c: number,
  colorName: string,
  count = 6,
  burst = 1,
): void {
  const tile = tileSizeFor(n);
  const cx = PAD + c * tile + tile / 2;
  const cy = PAD + r * tile + tile / 2;
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const sp = (0.35 + Math.random() * 0.85) * burst;
    particles.push({
      x: cx,
      y: cy,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 0.45 * burst,
      life: 1,
      decay: 0.025 + Math.random() * 0.02,
      color: col(colorName),
      size: Math.random() > 0.5 ? 2 : 1,
    });
  }
}

export function renderBoard(ctx: CanvasRenderingContext2D, input: RenderInput): void {
  const { puzzle, board, analysis, terrain, now, solved, winTime, reducedMotion, cursor, highlightPatch, hintCell, anims, particles } =
    input;
  const n = puzzle.n;
  const tile = tileSizeFor(n);
  const size = canvasSizeFor(n);

  ctx.clearRect(0, 0, size, size);
  ctx.drawImage(terrain, 0, 0);

  if (highlightPatch >= 0) {
    ctx.fillStyle = col("durian-100");
    ctx.globalAlpha = 0.16;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (puzzle.grid[r]![c] === highlightPatch) {
          ctx.fillRect(PAD + c * tile + 1, PAD + r * tile + 1, tile - 2, tile - 2);
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  if (cursor && !solved) {
    const [hr, hc] = cursor;
    const ox = PAD + hc * tile;
    const oy = PAD + hr * tile;
    ctx.fillStyle = col("durian-100");
    ctx.globalAlpha = 0.12;
    ctx.fillRect(ox + 1, oy + 1, tile - 2, tile - 2);
    ctx.globalAlpha = 1;
    ctx.fillStyle = col("durian-200");
    ctx.fillRect(ox + 2, oy + 2, 3, 1);
    ctx.fillRect(ox + 2, oy + 2, 1, 3);
    ctx.fillRect(ox + tile - 5, oy + 2, 3, 1);
    ctx.fillRect(ox + tile - 3, oy + 2, 1, 3);
    ctx.fillRect(ox + 2, oy + tile - 3, 3, 1);
    ctx.fillRect(ox + 2, oy + tile - 5, 1, 3);
    ctx.fillRect(ox + tile - 5, oy + tile - 3, 3, 1);
    ctx.fillRect(ox + tile - 3, oy + tile - 5, 1, 3);
  }

  if (hintCell && now < hintCell.until) {
    const ox = PAD + hintCell.c * tile;
    const oy = PAD + hintCell.r * tile;
    const pulse = reducedMotion ? 1 : 0.55 + 0.45 * Math.sin(now * 0.015);
    ctx.fillStyle = col("durian-200");
    ctx.globalAlpha = 0.25 + pulse * 0.35;
    ctx.fillRect(ox + 2, oy + 2, tile - 4, tile - 4);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col("durian-200");
    ctx.lineWidth = 2;
    ctx.strokeRect(ox + 2, oy + 2, tile - 4, tile - 4);
  }

  // On solve, sprout each patch's authentic pixel fruit on an open tile in that patch (keeping Bruh faces 100% clear).
  if (solved) {
    const sprouted = new Set<number>();
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const reg = puzzle.grid[r]![c]!;
        if (board[r]![c] === 2 || sprouted.has(reg)) continue;
        sprouted.add(reg);
        const sprite = fruitSprite(BIOMES[reg]!.key);
        const ox = PAD + c * tile;
        const oy = PAD + r * tile;
        const bob = reducedMotion ? 0 : Math.round(Math.sin(now * 0.005 + reg * 1.1));
        ctx.fillStyle = col("bruh-eye");
        ctx.globalAlpha = 0.35;
        ctx.fillRect(
          Math.round(ox + (tile - sprite.width) / 2) + 1,
          Math.round(oy + (tile + sprite.height) / 2) - 1,
          Math.max(4, sprite.width - 2),
          2,
        );
        ctx.globalAlpha = 1;
        ctx.drawImage(
          sprite,
          Math.round(ox + (tile - sprite.width) / 2),
          Math.round(oy + (tile - sprite.height) / 2) + bob,
        );
      }
    }
  }

  const bruhR = n <= 7 ? 8 : 6.8;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const val = board[r]![c]!;
      if (val === 0) continue;
      const ox = PAD + c * tile;
      const oy = PAD + r * tile;
      const cx = ox + Math.floor(tile / 2);
      const cy = oy + Math.floor(tile / 2);
      const key = `${r},${c}`;
      const anim = anims.get(key);

      if (val === 1) {
        if (solved) continue;
        let sc = 1;
        if (anim && anim.kind === "peg" && !reducedMotion) {
          const dt = (now - anim.t0) / 140;
          if (dt < 1) sc = 0.5 + dt * 0.65;
          else anims.delete(key);
        }
        drawPeg(ctx, cx, cy, sc);
      } else if (val === 2) {
        const isBad = analysis.badCells.has(key);

        if (isBad) {
          const pulse = reducedMotion ? 1 : 0.65 + 0.35 * Math.sin(now * 0.016);
          ctx.fillStyle = col("lychee-400");
          ctx.globalAlpha = 0.28 * pulse;
          ctx.fillRect(ox + 1, oy + 1, tile - 2, tile - 2);
          ctx.globalAlpha = 1;
          ctx.fillStyle = col("lychee-300");
          ctx.fillRect(ox + 1, oy + 1, tile - 2, 1);
          ctx.fillRect(ox + 1, oy + tile - 2, tile - 2, 1);
          ctx.fillRect(ox + 1, oy + 1, 1, tile - 2);
          ctx.fillRect(ox + tile - 2, oy + 1, 1, tile - 2);
        }

        let hopY = 0;
        let squash = 0;
        let wobbleX = 0;
        if (anim && anim.kind === "plant" && !reducedMotion) {
          const dt = (now - anim.t0) / 210;
          if (dt < 1) {
            hopY = -Math.round(Math.sin(dt * Math.PI) * 4);
            squash =
              dt > 0.7 ? Math.sin(((dt - 0.7) / 0.3) * Math.PI) * 0.18 : -Math.sin(dt * Math.PI) * 0.05;
          } else {
            anims.delete(key);
          }
        }
        if (isBad && !reducedMotion) {
          wobbleX = Math.round(Math.sin(now * 0.028 + r * 2 + c) * 1.3);
        }
        if (solved && !reducedMotion) {
          const phase = (now - winTime) * 0.008 - r * 0.45;
          if (phase > 0) hopY = -Math.round(Math.abs(Math.sin(phase)) * 3);
        }

        ctx.fillStyle = col("bruh-eye");
        ctx.globalAlpha = 0.45;
        const shW = Math.round(bruhR * 1.4 - Math.abs(hopY) * 0.45);
        ctx.fillRect(cx - Math.floor(shW / 2), oy + tile - 6, shW, 2);
        ctx.globalAlpha = 1;

        let turn = 0;
        if (cursor && !solved && !isBad) {
          const dx = cursor[1] - c;
          turn = dx < 0 ? -0.65 : dx > 0 ? 0.65 : 0;
        }
        const blinkCycle = (now * 0.001 + r * 1.7 + c * 2.9) % 5.2;
        let face: BruhFace = "calm";
        if (solved) face = "joy";
        else if (isBad) face = "strain";
        else if (blinkCycle > 5.05 && !reducedMotion) face = "shut";

        drawBruh(ctx, cx + wobbleX, oy + tile - 5 + hopY, { r: bruhR, face, squash, turn });
      }
    }
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i]!;
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.055;
    p.life -= p.decay;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    ctx.fillStyle = p.color;
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
    ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    ctx.globalAlpha = 1;
  }
}
