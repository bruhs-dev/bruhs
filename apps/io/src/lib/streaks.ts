import { ALL, covered, dayNumber as rollDay, puzzle, read, streak as rollStreak } from "rollcall/game";

/**
 * Reads shared same-origin localStorage saves so the bruhs.io hub
 * shows every game's live daily progress and streak without loading the playable screens.
 */

const DAY_MS = 86_400_000;

export const LONGIDUDE_KEY = "bruhs:longidude";
export const LONGIDUDE_FIRST_DAY = "2026-12-22";
export const LONGIDUDE_EDITION = 3;
export const LONGIDUDE_QUESTIONS = 7;

export const ORCHARD_KEY = "bruhs:orchard";
export const ORCHARD_FIRST_DAY = "2026-12-28";

export type GameState = "ready" | "progress" | "done";

export interface GameSummary {
  readonly state: GameState;
  readonly status: string;
  readonly streak: number;
  readonly cta: string;
}

export function dayNumber(now: Date, first: string): number {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((today - Date.parse(`${first}T00:00:00Z`)) / DAY_MS) + 1;
}

export function clock(ms: number): string {
  const all = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(all / 3600);
  const minutes = Math.floor(all / 60) % 60;
  const seconds = all % 60;
  const two = (n: number) => String(n).padStart(2, "0");
  return hours > 0 ? `${hours}:${two(minutes)}:${two(seconds)}` : `${minutes}:${two(seconds)}`;
}

export function untilTomorrow(now: Date): number {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime();
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** Summarize Longidude's daily status and streak from raw `bruhs:longidude` JSON. */
export function readLongidude(raw: string | null, now = new Date()): GameSummary {
  const today = dayNumber(now, LONGIDUDE_FIRST_DAY);
  if (!raw) return { state: "ready", status: "Two voyages waiting", streak: 0, cta: "Play" };

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { state: "ready", status: "Two voyages waiting", streak: 0, cta: "Play" };
  }
  if (!isRecord(parsed) || parsed["v"] !== LONGIDUDE_EDITION || !isRecord(parsed["days"])) {
    return { state: "ready", status: "Two voyages waiting", streak: 0, cta: "Play" };
  }

  const days = parsed["days"];
  const finishedOnTime = (d: number): boolean => {
    const rec = days[String(d)];
    if (!isRecord(rec)) return false;
    const late = Array.isArray(rec["late"]) ? rec["late"] : [];
    for (const way of ["east", "west"] as const) {
      const rounds = rec[way];
      if (Array.isArray(rounds) && rounds.length >= LONGIDUDE_QUESTIONS && !late.includes(way)) {
        return true;
      }
    }
    return false;
  };

  let cur = finishedOnTime(today) ? today : today - 1;
  let streakCount = 0;
  while (cur >= 1 && finishedOnTime(cur)) {
    streakCount++;
    cur--;
  }

  const todayRec = days[String(today)];
  let doneWays = 0;
  let startedWays = 0;
  if (isRecord(todayRec)) {
    for (const way of ["east", "west"] as const) {
      const rounds = todayRec[way];
      if (!Array.isArray(rounds)) continue;
      if (rounds.length >= LONGIDUDE_QUESTIONS) doneWays++;
      else if (rounds.length > 0) startedWays++;
    }
  }

  if (doneWays === 2) {
    return { state: "done", status: "Both voyages sailed", streak: streakCount, cta: "View result" };
  }
  if (doneWays === 1) {
    return { state: "progress", status: "1 of 2 voyages sailed", streak: streakCount, cta: "Sail other way" };
  }
  if (startedWays > 0) {
    return { state: "progress", status: "Voyage under way", streak: streakCount, cta: "Continue" };
  }
  return { state: "ready", status: "Two voyages waiting", streak: streakCount, cta: "Play" };
}

/** Summarize Orchard's daily status and streak from raw `bruhs:orchard` JSON. */
export function readOrchard(raw: string | null, now = new Date()): GameSummary {
  const today = Math.max(1, dayNumber(now, ORCHARD_FIRST_DAY));
  const weekend = (() => {
    const d = new Date(Date.parse(`${ORCHARD_FIRST_DAY}T00:00:00Z`) + (today - 1) * DAY_MS).getUTCDay();
    return d === 0 || d === 6;
  })();
  const defaultStatus = weekend ? "8×8 Full Grove" : "7×7 Daily";

  if (!raw) return { state: "ready", status: defaultStatus, streak: 0, cta: "Play" };

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { state: "ready", status: defaultStatus, streak: 0, cta: "Play" };
  }
  if (!isRecord(parsed) || parsed["v"] !== 1 || !isRecord(parsed["days"])) {
    return { state: "ready", status: defaultStatus, streak: 0, cta: "Play" };
  }

  const days = parsed["days"];
  const onTime = (d: number): boolean => {
    const rec = days[String(d)];
    return isRecord(rec) && rec["solved"] === true && rec["late"] !== true;
  };

  let cur = onTime(today) ? today : today - 1;
  let streakCount = 0;
  while (cur >= 1 && onTime(cur)) {
    streakCount++;
    cur--;
  }

  const todayRec = days[String(today)];
  if (isRecord(todayRec)) {
    if (todayRec["solved"] === true) {
      const elapsed = typeof todayRec["elapsedMs"] === "number" ? todayRec["elapsedMs"] : 0;
      return {
        state: "done",
        status: `Solved in ${clock(elapsed)}`,
        streak: streakCount,
        cta: "View bloom",
      };
    }
    if (Array.isArray(todayRec["cells"]) && todayRec["cells"].some((v) => v === 1 || v === 2)) {
      return { state: "progress", status: "In progress", streak: streakCount, cta: "Continue" };
    }
  }

  return { state: "ready", status: defaultStatus, streak: streakCount, cta: "Play" };
}

export function readRollCall(raw: string | null, now = new Date()): GameSummary {
  const days = read(raw);
  const today = rollDay(now);
  const roll = days[today];
  const streak = rollStreak(days, today);
  if (roll?.first != null) {
    const solved = covered(puzzle(today), roll.shots) === ALL;
    return {
      state: "done",
      status: solved ? "Portrait saved" : "First score " + roll.first + "/12",
      cta: solved ? "View portrait" : "Retake",
      streak,
    };
  }
  if (roll?.shots.length) return { state: "progress", status: roll.shots.length + " of 3 photos", cta: "Continue", streak };
  return { state: "ready", status: "Daily photo", cta: "Play", streak };
}
