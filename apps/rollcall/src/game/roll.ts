import { ALL, count, generate } from "./schedule.ts";
import { seeds } from "./seeds.ts";

export { ALL };
export const KEY = "bruhs:rollcall";
export const FIRST_DAY = "2026-12-28";
const start = Date.parse(FIRST_DAY + "T00:00:00Z");
export function dayNumber(date = new Date()) {
  return Math.max(1, 1 + (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - start) / 86400000);
}
export function label(day: number) {
  return new Date(start + (day - 1) * 86400000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function puzzle(day: number) {
  return generate(seeds[(day - 1) % seeds.length]!);
}

export interface Roll {
  shots: number[];
  first: number | null;
  retakes: number;
  late: boolean;
  hinted: boolean;
}
export type Days = Record<number, Roll>;
export const empty: Roll = { shots: [], first: null, retakes: 0, late: false, hinted: false };

export function covered(frames: number[], shots: number[]) {
  return shots.reduce((mask, t) => mask | frames[t]!, 0);
}

export function shoot(day: number, today: number, roll: Roll, t: number, slot: number): Roll {
  const frames = puzzle(day);
  const { shots } = roll;
  if (
    !frames[t] ||
    shots.includes(t) ||
    covered(frames, shots) === ALL ||
    !Number.isInteger(slot) ||
    slot < 0 ||
    slot >= 3 ||
    (shots.length < 3 && slot !== shots.length)
  )
    return roll;
  const held = covered(frames, shots.filter((_, i) => i !== slot));
  if ((frames[t]! & ~held) === 0) return roll;
  const next = [...shots];
  next[slot] = t;
  const justScored = shots.length === 2;
  return {
    ...roll,
    shots: next,
    first: justScored ? count(covered(frames, next)) : roll.first,
    late: justScored ? day !== today : roll.late,
    retakes: roll.retakes + Number(shots.length === 3),
  };
}

// Keep as many current photos as possible. Reveal only the next useful replacement.
export function hint(frames: number[], shots: number[]) {
  let best: number[] = [];
  let kept = -1;
  for (let a = 0; a < 10; a++)
    for (let b = a + 1; b < 11; b++)
      for (let c = b + 1; c < 12; c++) {
        const trial = [a, b, c];
        if (covered(frames, trial) !== ALL) continue;
        const same = trial.filter((t) => shots.includes(t)).length;
        if (same > kept) {
          best = trial;
          kept = same;
        }
      }
  // At least one frame in any solution must contain a guest still missing.
  const missing = ALL ^ covered(frames, shots);
  const moment = best.find((t) => frames[t]! & missing);
  if (moment === undefined) return null;
  return { moment, slot: shots.length < 3 ? shots.length : shots.findIndex((t) => !best.includes(t)) };
}

function valid(r: unknown): r is Roll {
  if (!r || typeof r !== "object") return false;
  const v = r as Partial<Roll>;
  return (
    Array.isArray(v.shots) &&
    v.shots.length <= 3 &&
    new Set(v.shots).size === v.shots.length &&
    v.shots.every((t) => Number.isInteger(t) && t >= 0 && t < 12) &&
    typeof v.hinted === "boolean" &&
    typeof v.late === "boolean" &&
    typeof v.retakes === "number" &&
    Number.isSafeInteger(v.retakes) &&
    v.retakes >= 0 &&
    (v.shots.length === 3
      ? typeof v.first === "number" && Number.isInteger(v.first) && v.first > 0 && v.first <= 12
      : v.first === null && v.retakes === 0 && !v.late)
  );
}

export function read(raw: string | null): Days {
  if (!raw) return {};
  try {
    const value = JSON.parse(raw);
    if (value?.v !== 1 || !value.days || typeof value.days !== "object" || Array.isArray(value.days)) return {};
    const days: Days = {};
    for (const [key, r] of Object.entries(value.days)) {
      const day = Number(key);
      if (Number.isSafeInteger(day) && day > 0 && valid(r)) days[day] = r;
    }
    return days;
  } catch {
    return {};
  }
}

export function streak(days: Days, today: number) {
  const played = (d: number) => days[d]?.first != null && !days[d]!.late;
  let d = played(today) ? today : today - 1;
  const end = d;
  while (played(d)) d--;
  return end - d;
}

export function shareText(day: number, roll: Roll) {
  const total = count(covered(puzzle(day), roll.shots));
  const steps = roll.retakes
    ? " to " + total + "/12 (" + roll.retakes + (roll.retakes === 1 ? " retake)" : " retakes)")
    : "";
  return (
    "Roll Call #" +
    day +
    "\n" +
    roll.first +
    "/12" +
    steps +
    (roll.hinted ? " with help" : "") +
    "\nbruhs.io/rollcall"
  );
}
