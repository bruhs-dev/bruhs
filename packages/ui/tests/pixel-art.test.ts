import { test } from "node:test";
import assert from "node:assert/strict";
import { checkContacts, checkPixels } from "../src/lib/pixel-art.ts";

test("a lone glint is a candidate, diagonal strokes are connected", () => {
  assert.deepEqual(checkPixels(["a..", ".a.", "..b"], { ink: null }), [
    { kind: "isolated", letter: "b", x: 2, y: 2, size: 1 },
  ]);
  for (const grid of [[], [""], ["aa", "a"]]) assert.throws(() => checkPixels(grid), /rectangular/);
});

test("flag exposed fill at a broken rim, including the canvas boundary", () => {
  const rows = ["ii.ii", "iaaai", "iiaii"];
  assert.deepEqual(checkPixels(rows, { ink: "i" }).filter(f => f.kind === "outline").map(f => [f.x, f.y]), [[2, 1], [2, 2]]);
});

test("report each small enclosed gap once, ignoring open channels and larger cutouts", () => {
  const rows = [".kkkkkkk", "k..k...k", "kkkkkkkk"];
  assert.deepEqual(checkPixels(rows), [{ kind: "gap", letter: ".", x: 1, y: 1, size: 2 }]);
  assert.equal(checkPixels(rows, { maxGap: 3 }).length, 2);
  assert.deepEqual(checkPixels(["kk.kk", "k...k", "kkkkk"], { maxGap: 8 }), []);
});

test("an anchor can move after release, but a one-frame shift and the loop seam are reported", () => {
  const frames = [{ toe: [2, 3] }, {}, { toe: [4, 3] }, { toe: [4, 4] }, { toe: [4, 3] }] as const;
  assert.deepEqual(checkContacts(frames).map(f => f.frame), [3, 4]);
  assert.deepEqual(checkContacts(frames, { loop: true })[0], { frame: 0, name: "toe", from: [4, 3], to: [2, 3] });
});
