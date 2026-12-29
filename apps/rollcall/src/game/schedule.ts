// Each bit represents one window, reading left to right from the top floor.
export const ALL = 0xfff;
export const count = (mask: number) => mask.toString(2).replaceAll("0", "").length;

export function generate(seed: number): number[] {
  const frames = Array<number>(12).fill(0);
  const random = (limit: number) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((seed * limit) / 4294967296);
  };
  for (let i = 0; i < 12; i++) {
    const a = random(12);
    const b = a + 5 + random(4);
    for (const t of [a, a + 1, b, b + 1, b + 1 + Number(random(6) === 0)]) {
      frames[t % 12] = frames[t % 12]! | (1 << i);
    }
  }
  return frames;
}
