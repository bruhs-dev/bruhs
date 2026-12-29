/** Local browser save under `bruhs:orchard` (shared across `bruhs.io` so the hub can read all streaks). */
import type { BoardState, CellValue } from "./rules.ts";

export const SAVE_KEY = "bruhs:orchard";

export interface DaySave {
  /** Flattened `n * n` cell values (`0` empty, `1` peg, `2` bruh). */
  cells: CellValue[];
  elapsedMs: number;
  hints: number;
  solved: boolean;
  /** True when solved as a past day (counts as completed, does not extend the daily streak). */
  late: boolean;
}

export interface SavePrefs {
  sound: boolean;
  autoMark: boolean;
  showFruitGuide: boolean;
  tapMode: "cycle" | "plant";
}

export interface Save {
  v: 1;
  days: Record<string, DaySave>;
  prefs: SavePrefs;
}

export const defaultPrefs = (): SavePrefs => ({
  sound: true,
  autoMark: false,
  showFruitGuide: false,
  tapMode: "cycle",
});

export const emptySave = (): Save => ({
  v: 1,
  days: {},
  prefs: defaultPrefs(),
});

export function flattenBoard(board: readonly (readonly CellValue[])[]): CellValue[] {
  const out: CellValue[] = [];
  for (const row of board) for (const cell of row) out.push(cell);
  return out;
}

export function inflateBoard(cells: readonly CellValue[], n: number): BoardState | null {
  if (cells.length !== n * n) return null;
  const board: BoardState = [];
  for (let r = 0; r < n; r++) {
    const row: CellValue[] = [];
    for (let c = 0; c < n; c++) {
      const v = cells[r * n + c];
      if (v !== 0 && v !== 1 && v !== 2) return null;
      row.push(v);
    }
    board.push(row);
  }
  return board;
}

export function decodeSave(raw: string | null): Save {
  if (!raw) return emptySave();
  try {
    const parsed = JSON.parse(raw) as Partial<Save>;
    if (!parsed || parsed.v !== 1 || typeof parsed.days !== "object" || parsed.days === null) {
      return emptySave();
    }
    const prefs: SavePrefs = {
      sound: typeof parsed.prefs?.sound === "boolean" ? parsed.prefs.sound : true,
      autoMark: typeof parsed.prefs?.autoMark === "boolean" ? parsed.prefs.autoMark : false,
      showFruitGuide: parsed.prefs?.showFruitGuide === true,
      tapMode: parsed.prefs?.tapMode === "plant" ? "plant" : "cycle",
    };
    const days: Record<string, DaySave> = {};
    for (const [k, d] of Object.entries(parsed.days)) {
      if (!d || !Array.isArray(d.cells)) continue;
      days[k] = {
        cells: d.cells.map((v) => (v === 1 || v === 2 ? v : 0)),
        elapsedMs: typeof d.elapsedMs === "number" && d.elapsedMs >= 0 ? d.elapsedMs : 0,
        hints: typeof d.hints === "number" && d.hints >= 0 ? Math.floor(d.hints) : 0,
        solved: Boolean(d.solved),
        late: Boolean(d.late),
      };
    }
    return { v: 1, days, prefs };
  } catch {
    return emptySave();
  }
}

export function sameDaySave(a: DaySave | undefined, b: DaySave | undefined): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  return (
    a.solved === b.solved &&
    a.late === b.late &&
    a.hints === b.hints &&
    a.elapsedMs === b.elapsedMs &&
    a.cells.length === b.cells.length &&
    a.cells.every((v, i) => v === b.cells[i])
  );
}

/** One session per tab. Keep gestures responsive while waiting for the shared save lock. */
export function createSaveSession(storage?: Pick<Storage, "getItem" | "setItem">) {
  let memoryOnly = false;
  function read(fallback: Save): Save {
    if (memoryOnly) return fallback;
    try {
      return decodeSave((storage ?? localStorage).getItem(SAVE_KEY));
    } catch {
      memoryOnly = true;
      return fallback;
    }
  }

  let base = read(emptySave());
  let snapshot = base;
  let pending: Promise<void> | undefined;
  let pendingPrefs: Partial<SavePrefs> = {};
  const pendingDays = new Set<number>();
  const listeners = new Set<() => void>();

  function publish(next: Save) {
    snapshot = next;
    for (const listener of listeners) listener();
  }

  function refresh() {
    // A pending commit reads the latest save itself. Keep its original comparison base.
    if (pending) return;
    base = read(base);
    publish(base);
  }

  function commit() {
    const latest = read(base);
    const next = { ...latest, days: { ...latest.days }, prefs: { ...latest.prefs, ...pendingPrefs } };
    let changed = Object.keys(pendingPrefs).length > 0;
    for (const day of pendingDays) {
      // First writer wins for a day. Never combine two boards or replay a stale undo/clear.
      if (!sameDaySave(base.days[day], latest.days[day])) continue;
      next.days[day] = snapshot.days[day]!;
      changed = true;
    }
    if (changed && !memoryOnly) {
      try {
        (storage ?? localStorage).setItem(SAVE_KEY, JSON.stringify(next));
      } catch {
        // Quota and private-mode failures should still allow play in this tab.
        memoryOnly = true;
      }
    }
    pendingDays.clear();
    pendingPrefs = {};
    pending = undefined;
    base = next;
    publish(next);
  }

  function schedule(next: Save) {
    // Coalesce edits made before the lock is granted (e.g. multiple cells in one drag).
    pending ??= Promise.resolve()
      .then(() => (memoryOnly || !navigator.locks ? commit() : navigator.locks.request(SAVE_KEY, commit)))
      .catch((error: unknown) => {
        // A denied lock request can still use the same read/compare/write fallback.
        if (!pending) throw error;
        commit();
      });
    publish(next);
    return pending;
  }

  return {
    getSnapshot: () => snapshot,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    refresh,
    updateDay(day: number, record: DaySave) {
      if (snapshot.days[day]?.solved) return pending ?? Promise.resolve();
      pendingDays.add(day);
      return schedule({ ...snapshot, days: { ...snapshot.days, [day]: record } });
    },
    updatePref<K extends keyof SavePrefs>(key: K, value: SavePrefs[K]) {
      pendingPrefs[key] = value;
      return schedule({ ...snapshot, prefs: { ...snapshot.prefs, [key]: value } });
    },
  };
}

/** Days in a row solved on their own day, ending today (or yesterday if today isn't finished yet). */
export function streak(save: Save, today: number): number {
  const onTime = (d: number) => {
    const rec = save.days[String(d)];
    return Boolean(rec?.solved && !rec.late);
  };
  let cur = onTime(today) ? today : today - 1;
  let count = 0;
  while (cur >= 1 && onTime(cur)) {
    count++;
    cur--;
  }
  return count;
}

export function bestStreak(save: Save): number {
  const onTimeDays = Object.entries(save.days)
    .filter(([, rec]) => rec.solved && !rec.late)
    .map(([k]) => Number(k))
    .filter((n) => Number.isInteger(n) && n >= 1)
    .sort((a, b) => a - b);

  let best = 0;
  let run = 0;
  let prev = -999;
  for (const d of onTimeDays) {
    run = d === prev + 1 ? run + 1 : 1;
    if (run > best) best = run;
    prev = d;
  }
  return best;
}

export function totalSolved(save: Save): number {
  return Object.values(save.days).filter((d) => d.solved).length;
}
