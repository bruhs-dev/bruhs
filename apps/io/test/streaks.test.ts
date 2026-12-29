import assert from "node:assert/strict";
import test from "node:test";
import { LONGIDUDE_EDITION, readLongidude, readOrchard, readRollCall } from "../src/lib/streaks.ts";

const DEC_28 = new Date(2026, 11, 28, 12, 0, 0); // Day 7 of Longidude, Day 1 of Orchard

test("readLongidude handles empty, partial, finished, and streaked saves", () => {
  assert.equal(readLongidude(null, DEC_28).state, "ready");
  assert.equal(readLongidude("not json", DEC_28).state, "ready");

  const seven = Array.from({ length: 7 }, () => ({ name: "cat", points: 80 }));
  const partial = JSON.stringify({
    v: LONGIDUDE_EDITION,
    muted: false,
    days: {
      "6": { east: seven, west: [] },
      "7": { east: seven, west: [{ name: "dog", points: 70 }] },
    },
  });
  const res1 = readLongidude(partial, DEC_28);
  assert.equal(res1.state, "progress");
  assert.equal(res1.status, "1 of 2 voyages sailed");
  assert.equal(res1.streak, 2);

  const done = JSON.stringify({
    v: LONGIDUDE_EDITION,
    muted: false,
    days: {
      "6": { east: seven, west: seven },
      "7": { east: seven, west: seven },
    },
  });
  const res2 = readLongidude(done, DEC_28);
  assert.equal(res2.state, "done");
  assert.equal(res2.streak, 2);
});

test("readOrchard handles empty, in-progress, solved, and late saves", () => {
  const empty = readOrchard(null, DEC_28);
  assert.equal(empty.state, "ready");
  assert.equal(empty.status, "7×7 Daily");
  assert.equal(empty.streak, 0);

  const inProgress = JSON.stringify({
    v: 1,
    prefs: { sound: true, autoMark: false, tapMode: "cycle" },
    days: {
      "1": { cells: [2, 0, 0], elapsedMs: 12_000, hints: 0, solved: false, late: false },
    },
  });
  assert.equal(readOrchard(inProgress, DEC_28).state, "progress");

  const solved = JSON.stringify({
    v: 1,
    prefs: { sound: true, autoMark: false, tapMode: "cycle" },
    days: {
      "1": { cells: [2], elapsedMs: 51_000, hints: 0, solved: true, late: false },
    },
  });
  const res = readOrchard(solved, DEC_28);
  assert.equal(res.state, "done");
  assert.equal(res.status, "Solved in 0:51");
  assert.equal(res.streak, 1);

  // Weekend day 6 (2027-01-02) shows 8x8 Full Grove
  const sat = new Date(2027, 0, 2, 12, 0, 0);
  assert.equal(readOrchard(null, sat).status, "8×8 Full Grove");
});

test("Roll Call counts the first score and keeps retakes available until the portrait", () => {
  const save = (shots: number[], first: number | null, retakes = 0) =>
    JSON.stringify({ v: 1, days: { 1: { shots, first, retakes, late: false, hinted: false } } });
  assert.equal(readRollCall(null, DEC_28).state, "ready");
  assert.equal(readRollCall(save([0], null), DEC_28).state, "progress");
  const scored = readRollCall(save([0, 1, 2], 9), DEC_28);
  assert.equal(scored.state, "done");
  assert.equal(scored.cta, "Retake");
  assert.equal(scored.streak, 1);
  assert.equal(readRollCall(save([0, 3, 8], 9, 1), DEC_28).cta, "View portrait");
});
