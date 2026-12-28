/** Deterministic generator, exact uniqueness solver, and human-deduction grader for Orchard boards. */

export interface Puzzle {
  readonly day: number;
  readonly n: 7 | 8;
  readonly seed: number;
  /** `grid[r][c]` is the fruit patch index in `0..n-1`. */
  readonly grid: readonly (readonly number[])[];
  /** `solution[r]` is the column index of the unique Bruh in row `r`. */
  readonly solution: readonly number[];
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: readonly T[], rand: () => number): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = a[i]!;
    a[i] = a[j]!;
    a[j] = tmp;
  }
  return a;
}

/** Find a random placement of N non-touching Bruhs (1 per row, 1 per col, |c1-c2| > 1 on adjacent rows). */
function randomPlacement(n: number, rand: () => number): number[] | null {
  const cols = new Array<number>(n).fill(-1);
  const used = new Array<boolean>(n).fill(false);
  const indices = Array.from({ length: n }, (_, i) => i);

  function bt(r: number): boolean {
    if (r === n) return true;
    for (const c of shuffle(indices, rand)) {
      if (used[c]) continue;
      if (r > 0 && Math.abs(cols[r - 1]! - c) <= 1) continue;
      cols[r] = c;
      used[c] = true;
      if (bt(r + 1)) return true;
      used[c] = false;
      cols[r] = -1;
    }
    return false;
  }

  return bt(0) ? cols : null;
}

/** Grow N orthogonally connected patches starting from the N solution cells. */
function growRegions(
  n: number,
  solutionCols: readonly number[],
  rand: () => number,
  maxPatchSize: number,
): { grid: number[][]; counts: number[] } | null {
  const grid = Array.from({ length: n }, () => new Array<number>(n).fill(-1));
  const counts = new Array<number>(n).fill(1);
  const frontiers: [number, number][][] = Array.from({ length: n }, () => []);
  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ] as const;

  const pushNeighbors = (reg: number, r: number, c: number) => {
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr]![nc] === -1) {
        frontiers[reg]!.push([nr, nc]);
      }
    }
  };

  for (let r = 0; r < n; r++) {
    grid[r]![solutionCols[r]!] = r;
  }
  for (let r = 0; r < n; r++) {
    pushNeighbors(r, r, solutionCols[r]!);
  }

  let filled = n;
  // Bias 1-2 patches compact (2-4 cells) so human deductions have clean, satisfying entry points.
  const weights = Array.from({ length: n }, (_, i) => (i === 0 ? 0.12 : i === 1 ? 0.25 : 0.6 + rand() * 1.6));

  while (filled < n * n) {
    const candidates: number[] = [];
    for (let reg = 0; reg < n; reg++) {
      frontiers[reg] = frontiers[reg]!.filter(([r, c]) => grid[r]![c] === -1);
      if (frontiers[reg]!.length > 0 && counts[reg]! < maxPatchSize) {
        candidates.push(reg);
      }
    }
    if (candidates.length === 0) {
      for (let reg = 0; reg < n; reg++) {
        if (frontiers[reg]!.length > 0) candidates.push(reg);
      }
    }
    if (candidates.length === 0) return null;

    let totalW = 0;
    for (const reg of candidates) totalW += weights[reg]!;
    let pick = rand() * totalW;
    let chosen = candidates[0]!;
    for (const reg of candidates) {
      pick -= weights[reg]!;
      if (pick <= 0) {
        chosen = reg;
        break;
      }
    }

    const f = frontiers[chosen]!;
    const idx = Math.floor(rand() * f.length);
    const [nr, nc] = f.splice(idx, 1)[0]!;
    if (grid[nr]![nc] !== -1) continue;
    grid[nr]![nc] = chosen;
    counts[chosen] = counts[chosen]! + 1;
    filled++;
    pushNeighbors(chosen, nr, nc);
  }

  return { grid, counts };
}

/** Remap patch IDs cleanly in reading order (top-left = 0) so fruit assignment is deterministic and tidy. */
function normalizeRegions(grid: readonly (readonly number[])[]): number[][] {
  const map = new Map<number, number>();
  let nextId = 0;
  return grid.map((row) =>
    row.map((id) => {
      let mapped = map.get(id);
      if (mapped === undefined) {
        mapped = nextId++;
        map.set(id, mapped);
      }
      return mapped;
    }),
  );
}

/** Verify every patch in `grid` is orthogonally connected. */
export function allPatchesConnected(grid: readonly (readonly number[])[]): boolean {
  const n = grid.length;
  for (let reg = 0; reg < n; reg++) {
    const cells: [number, number][] = [];
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (grid[r]![c] === reg) cells.push([r, c]);
      }
    }
    if (cells.length === 0) return false;
    const seen = new Set<string>([`${cells[0]![0]},${cells[0]![1]}`]);
    const queue: [number, number][] = [cells[0]!];
    while (queue.length > 0) {
      const [r, c] = queue.shift()!;
      for (const [dr, dc] of [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
      ] as const) {
        const nr = r + dr;
        const nc = c + dc;
        const key = `${nr},${nc}`;
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr]![nc] === reg && !seen.has(key)) {
          seen.add(key);
          queue.push([nr, nc]);
        }
      }
    }
    if (seen.size !== cells.length) return false;
  }
  return true;
}

/** Exact backtracking solution counter, stopping at `limit`. */
export function countSolutions(
  grid: readonly (readonly number[])[],
  limit = 2,
): { count: number; solution: number[] | null } {
  const n = grid.length;
  const regCells: [number, number][][] = Array.from({ length: n }, () => []);
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      regCells[grid[r]![c]!]!.push([r, c]);
    }
  }
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => regCells[a]!.length - regCells[b]!.length);
  const usedRow = new Array<boolean>(n).fill(false);
  const usedCol = new Array<boolean>(n).fill(false);
  const placed: [number, number][] = [];
  let solutions = 0;
  let firstSol: number[] | null = null;

  function bt(idx: number) {
    if (solutions >= limit) return;
    if (idx === n) {
      solutions++;
      if (!firstSol) {
        const sol = new Array<number>(n).fill(-1);
        for (const [r, c] of placed) sol[r] = c;
        firstSol = sol;
      }
      return;
    }
    const reg = order[idx]!;
    for (const [r, c] of regCells[reg]!) {
      if (usedRow[r] || usedCol[c]) continue;
      let touch = false;
      for (const [pr, pc] of placed) {
        if (Math.abs(pr - r) <= 1 && Math.abs(pc - c) <= 1) {
          touch = true;
          break;
        }
      }
      if (touch) continue;
      usedRow[r] = true;
      usedCol[c] = true;
      placed.push([r, c]);
      bt(idx + 1);
      placed.pop();
      usedRow[r] = false;
      usedCol[c] = false;
    }
  }

  bt(0);
  return { count: solutions, solution: firstSol };
}

/**
 * Pure human-logic solver (no guessing).
 * Returns 1 (naked singles), 2 (row/col/patch locking + common-adjacency pruning), or 0 (needs guessing).
 */
export function humanSolveScore(grid: readonly (readonly number[])[]): 0 | 1 | 2 {
  const n = grid.length;
  const state = Array.from({ length: n }, () => new Array<number>(n).fill(0));

  const place = (r: number, c: number) => {
    state[r]![c] = 1;
    const reg = grid[r]![c]!;
    for (let i = 0; i < n; i++) {
      if (i !== c && state[r]![i] === 0) state[r]![i] = -1;
      if (i !== r && state[i]![c] === 0) state[i]![c] = -1;
    }
    for (let rr = 0; rr < n; rr++) {
      for (let cc = 0; cc < n; cc++) {
        if (rr === r && cc === c) continue;
        if (grid[rr]![cc] === reg && state[rr]![cc] === 0) state[rr]![cc] = -1;
        if (Math.abs(rr - r) <= 1 && Math.abs(cc - c) <= 1 && state[rr]![cc] === 0) state[rr]![cc] = -1;
      }
    }
  };

  let maxTier: 1 | 2 = 1;

  while (true) {
    let progress = false;

    for (let r = 0; r < n; r++) {
      let has = false;
      const open: [number, number][] = [];
      for (let c = 0; c < n; c++) {
        if (state[r]![c] === 1) has = true;
        else if (state[r]![c] === 0) open.push([r, c]);
      }
      if (!has && open.length === 1) {
        place(open[0]![0], open[0]![1]);
        progress = true;
      }
    }

    for (let c = 0; c < n; c++) {
      let has = false;
      const open: [number, number][] = [];
      for (let r = 0; r < n; r++) {
        if (state[r]![c] === 1) has = true;
        else if (state[r]![c] === 0) open.push([r, c]);
      }
      if (!has && open.length === 1) {
        place(open[0]![0], open[0]![1]);
        progress = true;
      }
    }

    for (let reg = 0; reg < n; reg++) {
      let has = false;
      const open: [number, number][] = [];
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (grid[r]![c] !== reg) continue;
          if (state[r]![c] === 1) has = true;
          else if (state[r]![c] === 0) open.push([r, c]);
        }
      }
      if (!has && open.length === 1) {
        place(open[0]![0], open[0]![1]);
        progress = true;
      }
    }

    if (progress) continue;

    // Tier 2: locked row/col inside a region, locked region inside a row/col, and common-attack pruning.
    for (let reg = 0; reg < n; reg++) {
      let has = false;
      const open: [number, number][] = [];
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (grid[r]![c] !== reg) continue;
          if (state[r]![c] === 1) has = true;
          else if (state[r]![c] === 0) open.push([r, c]);
        }
      }
      if (has || open.length === 0) continue;

      const rows = new Set(open.map(([r]) => r));
      const cols = new Set(open.map(([, c]) => c));
      if (rows.size === 1) {
        const rr = [...rows][0]!;
        for (let c = 0; c < n; c++) {
          if (grid[rr]![c] !== reg && state[rr]![c] === 0) {
            state[rr]![c] = -1;
            progress = true;
            maxTier = 2;
          }
        }
      }
      if (cols.size === 1) {
        const cc = [...cols][0]!;
        for (let r = 0; r < n; r++) {
          if (grid[r]![cc] !== reg && state[r]![cc] === 0) {
            state[r]![cc] = -1;
            progress = true;
            maxTier = 2;
          }
        }
      }
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (state[r]![c] !== 0 || grid[r]![c] === reg) continue;
          if (open.every(([or, oc]) => or === r || oc === c || (Math.abs(or - r) <= 1 && Math.abs(oc - c) <= 1))) {
            state[r]![c] = -1;
            progress = true;
            maxTier = 2;
          }
        }
      }
    }

    for (let r = 0; r < n; r++) {
      let has = false;
      const open: [number, number][] = [];
      for (let c = 0; c < n; c++) {
        if (state[r]![c] === 1) has = true;
        else if (state[r]![c] === 0) open.push([r, c]);
      }
      if (!has && open.length > 0) {
        const regs = new Set(open.map(([rr, cc]) => grid[rr]![cc]!));
        if (regs.size === 1) {
          const rg = [...regs][0]!;
          for (let rr = 0; rr < n; rr++) {
            for (let cc = 0; cc < n; cc++) {
              if (rr !== r && grid[rr]![cc] === rg && state[rr]![cc] === 0) {
                state[rr]![cc] = -1;
                progress = true;
                maxTier = 2;
              }
            }
          }
        }
      }
    }

    for (let c = 0; c < n; c++) {
      let has = false;
      const open: [number, number][] = [];
      for (let r = 0; r < n; r++) {
        if (state[r]![c] === 1) has = true;
        else if (state[r]![c] === 0) open.push([r, c]);
      }
      if (!has && open.length > 0) {
        const regs = new Set(open.map(([rr, cc]) => grid[rr]![cc]!));
        if (regs.size === 1) {
          const rg = [...regs][0]!;
          for (let rr = 0; rr < n; rr++) {
            for (let cc = 0; cc < n; cc++) {
              if (cc !== c && grid[rr]![cc] === rg && state[rr]![cc] === 0) {
                state[rr]![cc] = -1;
                progress = true;
                maxTier = 2;
              }
            }
          }
        }
      }
    }

    if (progress) continue;
    break;
  }

  let placed = 0;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (state[r]![c] === 1) placed++;
  return placed === n ? maxTier : 0;
}

const maxPatchFor = (n: 7 | 8) => (n === 7 ? 14 : 16);

/** Reconstruct a board directly from a verified seed (takes < 0.2ms). */
export function buildFromSeed(day: number, n: 7 | 8, seed: number): Puzzle {
  const rand = mulberry32(seed);
  const solCols = randomPlacement(n, rand);
  if (!solCols) throw new Error(`Seed ${seed} failed placement`);
  const grown = growRegions(n, solCols, rand, maxPatchFor(n));
  if (!grown) throw new Error(`Seed ${seed} failed region growth`);
  return {
    day,
    n,
    seed,
    grid: normalizeRegions(grown.grid),
    solution: solCols,
  };
}

/** Search forward from `startSeed` for the first unique, human-solvable board with min patch size >= 2. */
export function findVerifiedSeed(n: 7 | 8, startSeed: number, minPatch = 2): number {
  const maxPatch = maxPatchFor(n);
  for (let seed = startSeed; seed < startSeed + 100_000; seed++) {
    const rand = mulberry32(seed);
    const solCols = randomPlacement(n, rand);
    if (!solCols) continue;
    const grown = growRegions(n, solCols, rand, maxPatch);
    if (!grown) continue;
    if (Math.min(...grown.counts) < minPatch || Math.max(...grown.counts) > maxPatch) continue;
    const grid = normalizeRegions(grown.grid);
    const { count } = countSolutions(grid, 2);
    if (count !== 1) continue;
    const tier = humanSolveScore(grid);
    if (tier === 0) continue;
    return seed;
  }
  throw new Error(`No verified seed found from ${startSeed} for n=${n}`);
}
