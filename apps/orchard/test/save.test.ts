import assert from "node:assert/strict";
import test from "node:test";
import { createSaveSession, type DaySave, emptySave, SAVE_KEY } from "../src/game/save.ts";

function sharedStorage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem(key: string, value: string) {
      values.set(key, value);
    },
  };
}

const peg: DaySave = {
  cells: [1, ...Array<0>(48).fill(0)],
  elapsedMs: 1500,
  hints: 0,
  solved: false,
  late: false,
};

test("the fruit guide is opt-in for new and existing saves and stays set across reloads", async () => {
  const storage = sharedStorage();
  assert.equal(createSaveSession(storage).getSnapshot().prefs.showFruitGuide, false);

  const prefs = { sound: false, tapMode: "plant", autoMark: true };
  storage.setItem(SAVE_KEY, JSON.stringify({ v: 1, days: { "1": peg }, prefs }));
  const tab = createSaveSession(storage);
  assert.equal(tab.getSnapshot().prefs.showFruitGuide, false);
  await tab.updatePref("showFruitGuide", true);

  const reload = createSaveSession(storage);
  assert.deepEqual(reload.getSnapshot().prefs, { ...prefs, showFruitGuide: true });
  assert.deepEqual(reload.getSnapshot().days["1"], peg);
  await reload.updatePref("showFruitGuide", false);
  assert.equal(createSaveSession(storage).getSnapshot().prefs.showFruitGuide, false);
});

test("muting a stale tab preserves the board and other preferences after reload", async () => {
  const storage = sharedStorage();
  const a = createSaveSession(storage);
  const b = createSaveSession(storage);
  await a.updateDay(1, peg);
  await a.updatePref("tapMode", "plant");
  await b.updatePref("sound", false);

  const reload = createSaveSession(storage).getSnapshot();
  assert.deepEqual(reload.days["1"], peg);
  assert.deepEqual(reload.prefs, { sound: false, tapMode: "plant", autoMark: false, showFruitGuide: false });
  assert.deepEqual(b.getSnapshot(), reload);
});

test("a stale board edit preserves preferences, other days and existing v1 saves", async () => {
  const storage = sharedStorage();
  const existing = emptySave();
  existing.days["1"] = { ...peg, solved: true, late: true };
  storage.setItem(SAVE_KEY, JSON.stringify(existing));
  const a = createSaveSession(storage);
  const b = createSaveSession(storage);
  const weekend = { ...peg, cells: Array<0>(64).fill(0) };
  await b.updatePref("autoMark", true);
  await b.updateDay(6, weekend);
  await a.updateDay(2, peg);

  const reload = createSaveSession(storage).getSnapshot();
  assert.deepEqual(reload.days, { ...existing.days, "2": peg, "6": weekend });
  assert.equal(reload.prefs.autoMark, true);
  assert.deepEqual(a.getSnapshot(), reload);
});

test("same-day edits reject stale boards, including stale clear and hint-only conflicts", async () => {
  const storage = sharedStorage();
  const a = createSaveSession(storage);
  const b = createSaveSession(storage);
  const planted: DaySave = { ...peg, cells: [2, ...peg.cells.slice(1)] };
  await a.updateDay(1, peg);
  await b.updateDay(1, planted);
  assert.deepEqual(b.getSnapshot().days["1"], peg);

  const hinted = { ...peg, hints: 1 };
  await a.updateDay(1, hinted);
  await b.updateDay(1, planted);
  assert.deepEqual(b.getSnapshot().days["1"], hinted);

  const solved = { ...planted, solved: true, hints: 1 };
  await a.updateDay(1, solved);
  const cleared = { ...peg, cells: Array<0>(49).fill(0) };
  await b.updateDay(1, cleared);
  assert.deepEqual(createSaveSession(storage).getSnapshot().days["1"], solved);
  await b.updateDay(1, cleared);
  assert.deepEqual(b.getSnapshot().days["1"], solved);
  assert.deepEqual(createSaveSession(storage).getSnapshot().days["1"], solved);
});

test("clear works until the winning move, even while the win is pending", async () => {
  const storage = sharedStorage();
  const tab = createSaveSession(storage);
  const cleared = { ...peg, cells: Array<0>(49).fill(0) };
  await tab.updateDay(1, peg);
  await tab.updateDay(1, cleared);
  assert.deepEqual(tab.getSnapshot().days["1"], cleared);

  const solved = { ...peg, solved: true, late: true, hints: 2 };
  const win = tab.updateDay(1, solved);
  const clear = tab.updateDay(1, cleared);
  assert.deepEqual(tab.getSnapshot().days["1"], solved);
  await Promise.all([win, clear]);
  assert.deepEqual(createSaveSession(storage).getSnapshot().days["1"], solved);
});

test("refresh picks up remote changes, and rapid local edits keep the final board", async () => {
  const storage = sharedStorage();
  const a = createSaveSession(storage);
  const b = createSaveSession(storage);
  const second: DaySave = { ...peg, cells: [1, 1, ...peg.cells.slice(2)] };
  await Promise.all([a.updateDay(1, peg), a.updateDay(1, second), b.updatePref("sound", false)]);
  a.refresh();
  b.refresh();
  assert.deepEqual(a.getSnapshot(), b.getSnapshot());
  assert.equal(a.getSnapshot().prefs.sound, false);
  assert.deepEqual(a.getSnapshot().days["1"], second);
});

test("a pending stale edit cannot replace the winner when a storage event arrives", async () => {
  const storage = sharedStorage();
  const a = createSaveSession(storage);
  const b = createSaveSession(storage);
  await a.updateDay(1, peg);

  const edit = b.updateDay(1, { ...peg, cells: [0, 2, ...peg.cells.slice(2)] });
  const mute = b.updatePref("sound", false);
  b.refresh();
  await Promise.all([edit, mute]);

  const reload = createSaveSession(storage).getSnapshot();
  assert.deepEqual(reload.days["1"], peg);
  assert.equal(reload.prefs.sound, false);
  assert.deepEqual(b.getSnapshot(), reload);
});

test("storage failure keeps subsequent gameplay and preferences in memory", async () => {
  const tab = createSaveSession({
    getItem: () => null,
    setItem() {
      throw new Error("Quota exceeded");
    },
  });
  await tab.updateDay(1, peg);
  await tab.updatePref("sound", false);
  tab.refresh();
  assert.deepEqual(tab.getSnapshot().days["1"], peg);
  assert.equal(tab.getSnapshot().prefs.sound, false);
});
