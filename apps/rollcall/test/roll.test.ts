import test from "node:test";
import assert from "node:assert/strict";
import { signature, solutions } from "../scripts/quality.ts";
import { puzzle, covered, shoot, empty, read, shareText, dayNumber, streak, hint } from "../src/game/roll.ts";
import { seeds } from "../src/game/seeds.ts";
import { ALL, count } from "../src/game/schedule.ts";

test("every daily puzzle needs three photos and has distinct, reachable solutions", () => {
  const seen = new Set<string>();
  assert.equal(seeds.length, 365);
  for (let day = 1; day <= 365; day++) {
    const f = puzzle(day);
    assert.equal(new Set(f).size, 12);
    assert(f.every((x) => count(x) >= 3 && count(x) <= 7));
    const { wins, bestPair, near } = solutions(f);
    assert(bestPair <= 10 && near >= 10);
    const weekday = (day - 1) % 7;
    assert(
      weekday < 3
        ? wins.length >= 4 && wins.length <= 6 && wins.some((w) => w.includes(0))
        : weekday < 6
          ? wins.length === 2 || wins.length === 3
          : wins.length === 1,
    );
    const key = signature(f);
    assert(!seen.has(key));
    seen.add(key);
    let roll = empty;
    for (let i = 0; i < 3; i++) {
      const step = hint(f, roll.shots)!;
      roll = shoot(day, day, roll, step.moment, step.slot);
    }
    assert.equal(roll.first, 12);
  }
  assert.deepEqual(puzzle(366), puzzle(1));
});

test("the first roll is permanent, no duplicate photos, hints finish a near miss", () => {
  let r = shoot(1, 1, empty, 0, 0);
  assert.equal(shoot(1, 1, r, 0, 1), r);
  assert.equal(shoot(1, 1, r, 2, 0), r);
  r = shoot(1, 1, r, 3, 1);
  r = shoot(1, 1, r, 2, 2);
  const first = r.first!;
  assert(first < 12);
  const help = hint(puzzle(1), r.shots)!;
  r = shoot(1, 2, r, help.moment, help.slot);
  assert.equal(r.first, first);
  assert.equal(covered(puzzle(1), r.shots), ALL);
  assert.equal(shoot(1, 2, r, 7, 1), r);
  assert.equal(r.late, false);
  assert.equal(r.retakes, 1);
  assert.match(shareText(1, r), /12\/12 \(1 retake\)/);
});

test("local midnight, archives, streaks and malformed saves", () => {
  assert.equal(dayNumber(new Date(2026, 11, 28, 23, 59)), 1);
  assert.equal(dayNumber(new Date(2026, 11, 29, 0)), 2);
  assert.equal(dayNumber(new Date(2027, 2, 15)) - dayNumber(new Date(2027, 2, 14)), 1);
  const played = [0, 3, 8].reduce((r, t, i) => shoot(1, 1, r, t, i), empty);
  const late = [0, 1, 2].reduce((r, t, i) => shoot(2, 3, r, t, i), empty);
  assert.equal(late.late, true);
  const saved = read(
    JSON.stringify({ v: 1, days: { 1: played, 2: late, 3: { ...played, shots: [1, 1, 1] }, 4: null } }),
  );
  assert.deepEqual(saved, { 1: played, 2: late });
  assert.equal(streak(saved, 2), 1);
  assert.equal(streak(saved, 3), 0);
  assert.deepEqual(read("bad"), {});
});

test("a hint always offers a usable exposure, even with overlapping photos", () => {
  for (let day = 1; day <= seeds.length; day++) {
    const frames = puzzle(day);
    for (let a = 0; a < 12; a++) {
      for (let b = a + 1; b < 12; b++) {
        for (let c = b + 1; c <= 12; c++) {
          const shots = c === 12 ? [a, b] : [a, b, c];
          if (covered(frames, shots) === ALL) continue;
          const roll = { ...empty, shots, first: shots.length === 3 ? count(covered(frames, shots)) : null };
          const step = hint(frames, shots)!;
          assert.notEqual(shoot(day, day, roll, step.moment, step.slot), roll, "day " + day + " shots " + shots);
        }
      }
    }
  }
});
