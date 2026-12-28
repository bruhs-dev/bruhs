/** Pure gameplay rules: conflict analysis, auto-peg helper, smart logical hints, and spoiler-free sharing. */
import { BIOMES } from "./biomes.ts";
import { clock } from "./calendar.ts";
import type { Puzzle } from "./generator.ts";

/** 0 = empty, 1 = wooden peg (marked empty), 2 = Bruh. */
export type CellValue = 0 | 1 | 2;
export type BoardState = CellValue[][];

export function emptyBoard(n: number): BoardState {
  return Array.from({ length: n }, () => new Array<CellValue>(n).fill(0));
}

export function cloneBoard(board: readonly (readonly CellValue[])[]): BoardState {
  return board.map((row) => row.slice());
}

export interface BoardAnalysis {
  readonly bruhs: readonly [number, number][];
  readonly badCells: ReadonlySet<string>;
  readonly badPatches: ReadonlySet<number>;
  readonly donePatches: ReadonlySet<number>;
  readonly reason: string;
  readonly isWin: boolean;
}

export function analyzeBoard(puzzle: Puzzle, board: readonly (readonly CellValue[])[]): BoardAnalysis {
  const n = puzzle.n;
  const bruhs: [number, number][] = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (board[r]![c] === 2) bruhs.push([r, c]);
    }
  }

  const badCells = new Set<string>();
  const badPatches = new Set<number>();
  const donePatches = new Set<number>();
  const patchCount = new Array<number>(n).fill(0);
  let reason = "";

  for (const [r, c] of bruhs) {
    const reg = puzzle.grid[r]![c]!;
    patchCount[reg] = patchCount[reg]! + 1;
  }
  for (let reg = 0; reg < n; reg++) {
    if (patchCount[reg] === 1) donePatches.add(reg);
    if (patchCount[reg]! > 1) badPatches.add(reg);
  }

  for (let i = 0; i < bruhs.length; i++) {
    for (let j = i + 1; j < bruhs.length; j++) {
      const [r1, c1] = bruhs[i]!;
      const [r2, c2] = bruhs[j]!;
      const sameRow = r1 === r2;
      const sameCol = c1 === c2;
      const samePatch = puzzle.grid[r1]![c1] === puzzle.grid[r2]![c2];
      const touching = Math.abs(r1 - r2) <= 1 && Math.abs(c1 - c2) <= 1;
      if (sameRow || sameCol || samePatch || touching) {
        badCells.add(`${r1},${c1}`);
        badCells.add(`${r2},${c2}`);
        if (!reason) {
          if (touching) reason = "Too close, Bruhs can’t touch, even diagonally.";
          else if (samePatch) reason = `Two Bruhs in ${BIOMES[puzzle.grid[r1]![c1]!]!.name}.`;
          else if (sameRow) reason = `Two Bruhs in row ${r1 + 1}.`;
          else if (sameCol) reason = `Two Bruhs in column ${c1 + 1}.`;
        }
      }
    }
  }

  const isWin = bruhs.length === n && badCells.size === 0;
  return { bruhs, badCells, badPatches, donePatches, reason, isWin };
}

/** Return coordinates of empty cells ruled out by placing a Bruh at `(r, c)`. */
export function autoPegTargets(
  puzzle: Puzzle,
  board: readonly (readonly CellValue[])[],
  r: number,
  c: number,
): [number, number][] {
  const n = puzzle.n;
  const reg = puzzle.grid[r]![c]!;
  const out: [number, number][] = [];
  for (let rr = 0; rr < n; rr++) {
    for (let cc = 0; cc < n; cc++) {
      if (rr === r && cc === c) continue;
      if (board[rr]![cc] !== 0) continue;
      if (rr === r || cc === c || puzzle.grid[rr]![cc] === reg || (Math.abs(rr - r) <= 1 && Math.abs(cc - c) <= 1)) {
        out.push([rr, cc]);
      }
    }
  }
  return out;
}

export interface Hint {
  readonly r: number;
  readonly c: number;
  readonly kind: "mistake" | "plant";
  readonly message: string;
}

/** Point out a misplaced Bruh first; otherwise highlight the true Bruh in the tightest unplanted patch. */
export function findHint(puzzle: Puzzle, board: readonly (readonly CellValue[])[]): Hint | null {
  const n = puzzle.n;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (board[r]![c] === 2 && puzzle.solution[r] !== c) {
        const name = BIOMES[puzzle.grid[r]![c]!]!.name;
        return {
          r,
          c,
          kind: "mistake",
          message: `The Bruh in ${name} (row ${r + 1}) doesn’t belong there.`,
        };
      }
    }
  }

  let bestReg = -1;
  let bestCount = Number.POSITIVE_INFINITY;
  for (let reg = 0; reg < n; reg++) {
    let has = false;
    let open = 0;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (puzzle.grid[r]![c] !== reg) continue;
        if (board[r]![c] === 2) has = true;
        if (board[r]![c] === 0) open++;
      }
    }
    if (!has && open < bestCount) {
      bestCount = open;
      bestReg = reg;
    }
  }

  if (bestReg === -1) return null;
  for (let r = 0; r < n; r++) {
    const c = puzzle.solution[r]!;
    if (puzzle.grid[r]![c] === bestReg) {
      return {
        r,
        c,
        kind: "plant",
        message: `Try ${BIOMES[bestReg]!.name}, row ${r + 1}, column ${c + 1}.`,
      };
    }
  }
  return null;
}

/** Spoiler-free share text: shows day, time, hints, and the bloomed fruit strip without leaking coordinates. */
export function shareText(
  day: number,
  n: 7 | 8,
  elapsedMs: number,
  hints: number,
  address = "bruhs.io/orchard",
): string {
  const hintsLabel = hints === 0 ? "no hints" : hints === 1 ? "1 hint" : `${hints} hints`;
  const strip = BIOMES.slice(0, n)
    .map((b) => b.emoji)
    .join("");
  return `Orchard ${day}\n${clock(elapsedMs)}, ${hintsLabel}\n${strip}\n${address}`;
}
