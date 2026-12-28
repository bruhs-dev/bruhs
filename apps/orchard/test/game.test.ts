import assert from "node:assert/strict";
import test from "node:test";
import { boardSizeForDay, clock, dayNumber, FIRST_DAY, isWeekend, months, shortDate } from "../src/game/calendar.ts";
import { allPatchesConnected, countSolutions, humanSolveScore } from "../src/game/generator.ts";
import { analyzeBoard, autoPegTargets, emptyBoard, findHint, shareText } from "../src/game/rules.ts";
import { bestStreak, decodeSave, emptySave, flattenBoard, inflateBoard, streak, totalSolved } from "../src/game/save.ts";
import { DAILY_SEEDS, puzzleForDay } from "../src/game/seeds.ts";

test("calendar maps day 1 to FIRST_DAY and schedules 7x7 weekdays, 8x8 weekends", () => {
  // 2026-12-28 is a Monday
  assert.equal(dayNumber(new Date(2026, 11, 28), FIRST_DAY), 1);
  assert.equal(isWeekend(1), false);
  assert.equal(boardSizeForDay(1), 7);
  // Day 6 = Saturday 2027-01-02, Day 7 = Sunday 2027-01-03
  assert.equal(isWeekend(6), true);
  assert.equal(boardSizeForDay(6), 8);
  assert.equal(isWeekend(7), true);
  assert.equal(boardSizeForDay(7), 8);
  // Day 8 = Monday 2027-01-04
  assert.equal(isWeekend(8), false);
  assert.equal(boardSizeForDay(8), 7);
  assert.equal(shortDate(1), "December 28");
  assert.equal(clock(42_000), "0:42");
  assert.equal(clock(3_665_000), "1:01:05");
  const m = months(6);
  assert.equal(m.length, 2);
  assert.equal(m[0]?.name, "January 2027");
  assert.deepEqual(m[0]?.days, [6, 5]);
  assert.equal(m[1]?.name, "December 2026");
  assert.deepEqual(m[1]?.days, [4, 3, 2, 1]);
});

test("every pre-verified daily board has a single unique solution, connected patches, and pure logical solve", () => {
  assert.ok(DAILY_SEEDS.length >= 90, "expected at least 90 pre-verified daily seeds");
  // Check the first 30 days exhaustively plus a weekend sample across the table
  const sample = [...Array.from({ length: 30 }, (_, i) => i + 1), 45, 60, 90, DAILY_SEEDS.length];
  for (const day of sample) {
    const p = puzzleForDay(day);
    assert.equal(p.n, boardSizeForDay(day), `day ${day} size`);
    assert.equal(allPatchesConnected(p.grid), true, `day ${day} patches must be orthogonally connected`);
    const { count, solution } = countSolutions(p.grid, 2);
    assert.equal(count, 1, `day ${day} must have exactly 1 solution`);
    assert.deepEqual(solution, p.solution, `day ${day} stored solution matches solver`);
    assert.ok(humanSolveScore(p.grid) > 0, `day ${day} must be solvable by pure deduction`);
  }
});

test("analyzeBoard detects row, column, patch, and diagonal touching conflicts and win state", () => {
  const p = puzzleForDay(1);
  const b = emptyBoard(p.n);

  // Diagonal touch conflict
  b[0]![0] = 2;
  b[1]![1] = 2;
  let info = analyzeBoard(p, b);
  assert.equal(info.isWin, false);
  assert.equal(info.badCells.has("0,0"), true);
  assert.equal(info.badCells.has("1,1"), true);
  assert.match(info.reason, /touch/i);

  // Exact solution wins cleanly
  const winBoard = emptyBoard(p.n);
  p.solution.forEach((c, r) => {
    winBoard[r]![c] = 2;
  });
  info = analyzeBoard(p, winBoard);
  assert.equal(info.isWin, true);
  assert.equal(info.badCells.size, 0);
  assert.equal(info.donePatches.size, p.n);
});

test("autoPegTargets marks row, column, patch, and diagonal neighbors only on empty cells", () => {
  const p = puzzleForDay(1);
  const b = emptyBoard(p.n);
  b[0]![2] = 2;
  const targets = autoPegTargets(p, b, 0, 2);
  const set = new Set(targets.map(([r, c]) => `${r},${c}`));
  assert.equal(set.has("0,2"), false);
  assert.equal(set.has("0,0"), true);
  assert.equal(set.has("3,2"), true);
  assert.equal(set.has("1,1"), true);
  assert.equal(set.has("1,3"), true);
});

test("findHint flags misplaced Bruhs first, then points to a valid remaining Bruh", () => {
  const p = puzzleForDay(1);
  const b = emptyBoard(p.n);
  const wrongCol = (p.solution[0]! + 1) % p.n;
  b[0]![wrongCol] = 2;
  const mistake = findHint(p, b);
  assert.equal(mistake?.kind, "mistake");
  assert.equal(mistake?.r, 0);
  assert.equal(mistake?.c, wrongCol);

  b[0]![wrongCol] = 0;
  const next = findHint(p, b);
  assert.equal(next?.kind, "plant");
  assert.ok(next !== null);
  assert.equal(p.solution[next.r], next.c);
});

test("shareText stays spoiler-free and reflects board size and hints", () => {
  assert.equal(
    shareText(1, 7, 42_000, 0),
    "Orchard 1\n0:42, no hints\n🟩🟨🩷🟦🟧🟥🟪\nbruhs.io/orchard",
  );
  assert.equal(
    shareText(6, 8, 95_000, 1),
    "Orchard 6\n1:35, 1 hint\n🟩🟨🩷🟦🟧🟥🟪🟫\nbruhs.io/orchard",
  );
});

test("save encoding, flattening, and streak math ignore late solves", () => {
  const b = emptyBoard(7);
  b[0]![2] = 2;
  b[1]![1] = 1;
  const flat = flattenBoard(b);
  assert.deepEqual(inflateBoard(flat, 7), b);

  const save = emptySave();
  save.days["1"] = { cells: flat, elapsedMs: 30_000, hints: 0, solved: true, late: false };
  save.days["2"] = { cells: flat, elapsedMs: 40_000, hints: 0, solved: true, late: true };
  save.days["3"] = { cells: flat, elapsedMs: 25_000, hints: 0, solved: true, late: false };
  save.days["4"] = { cells: flat, elapsedMs: 22_000, hints: 0, solved: true, late: false };

  assert.equal(totalSolved(save), 4);
  assert.equal(streak(save, 4), 2);
  assert.equal(streak(save, 5), 2); // today not yet solved, yesterday holds the streak
  assert.equal(streak(save, 6), 0); // missed day 5
  assert.equal(bestStreak(save), 2);

  const roundTripped = decodeSave(JSON.stringify(save));
  assert.deepEqual(roundTripped, save);
});
