import { ALL, count } from "../src/game/schedule.ts";

export function solutions(frames: number[]) {
  const wins: number[][] = [];
  let near = 0;
  let bestPair = 0;
  for (let a = 0; a < 12; a++) {
    for (let b = a + 1; b < 12; b++) {
      const pair = frames[a]! | frames[b]!;
      bestPair = Math.max(bestPair, count(pair));
      for (let c = b + 1; c < 12; c++) {
        const total = pair | frames[c]!;
        if (total === ALL) wins.push([a, b, c]);
        else if (count(total) === 11) near++;
      }
    }
  }
  return { wins, near, bestPair };
}

// Treat a different starting time, reversal or window shuffle as the same day.
export function signature(frames: number[]) {
  const variants: string[] = [];
  for (const order of [frames, frames.toReversed()]) {
    for (let offset = 0; offset < 12; offset++) {
      const appearances = Array.from({ length: 12 }, (_, j) =>
        order.reduce((bits, _, i) => bits | (((order[(offset + i) % 12]! >> j) & 1) << i), 0),
      );
      variants.push(appearances.sort((a, b) => a - b).join(","));
    }
  }
  return variants.sort()[0]!;
}
