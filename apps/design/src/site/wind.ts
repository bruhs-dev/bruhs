// Uppercase letters are the distant valley. Keep their contrast below the near shore's.
export const valley = {
  A: "blueberry-300", B: "blueberry-200", C: "persimmon-100", D: "durian-50",
  E: "mangosteen-300", F: "mangosteen-400", G: "mangosteen-500",
};
export const strong = {
  E: "mangosteen-500", F: "mangosteen-700", G: "mangosteen-950",
};
export const windColors = {
  ...valley,
  k: "longan-950", b: "longan-700", o: "longan-900", m: "longan-500", n: "longan-300",
  j: "pandan-950", i: "pandan-800", h: "pandan-600", l: "pandan-400",
  u: "durian-300", s: "persimmon-500", r: "persimmon-800", t: "persimmon-300", w: "durian-100",
};

// One gust builds, dies down and briefly reverses. Sample it later across the lake.
const gust = [0, 1, 2, 3, 4, 4, 3, 2, 1, 0, -1, -2, -2, -1, 0, 0];
export const frameCount = gust.length;

// The weave, bands and diamond belong to cloth coordinates, even on a bent row.
const cloth = [
  "..krk..", "..ksk..", "krrrrrk", "rttttsr", "rsstssr", "rtssrsr", "rsstssr",
  "rtswssr", "rswuwsr", "rwusuwr", "rswuwsr", "rtswssr", "rsstssr", "rtssrsr",
  "rssrsrr", "rwwuuwr", "rssrssr", "rsr.rsr", "rr...rr", "r.....r",
];
const leaves = ["...lhh..", ".hhhi...", ".ii.hhlh", "ii..ihhi", "...ii.h.", "......i."];
const grass = ["....l....", "h...l....", ".h..h..l.", ".lh.h.l..", "..hlhh..h", "h.ihhhhi.", ".hihihi..", "..iiiii.."];

/** Composite from the same still on every step. A . leaves the layer underneath intact. */
export function windFrame(still: readonly string[], frame: number, shared: boolean): string[] {
  const rows = still.map(row => [...row]);
  const push = (delay: number, independent = delay) =>
    gust[(frame + frameCount - (shared ? delay : independent)) % frameCount];
  function place(x: number, y: number, line: string) {
    for (let i = 0; i < line.length; i++) if (line[i] !== ".") rows[y][x + i] = line[i];
  }

  for (const [x, y] of [[16, 6], [41, 4], [3, 17], [102, 0]]) {
    leaves.forEach((line, row) => place(x + Math.round(push(0, 9) * row / 9), y + row, line));
  }
  cloth.forEach((line, row) => {
    const force = push(1 + Math.floor(row / 8));
    place(32 + Math.round(force * row / 14), 10 + row, line);
  });
  for (const [x, y, width] of [[51, 39, 7], [65, 41, 5], [46, 43, 4], [78, 45, 9], [55, 48, 8], [68, 50, 3]]) {
    const force = push(3 + y % 2, 11 + y % 2);
    place(x + force, y, "D".repeat(width + force));
  }
  for (const [x, y] of [[10, 41], [24, 43], [4, 47], [39, 48], [82, 46], [96, 41], [100, 47]]) {
    const force = push(x < 50 ? 1 : 4, x < 50 ? 6 : 0);
    grass.forEach((line, row) => place(x + Math.round(force * (7 - row) / 10), y + row, line));
  }
  return rows.map(row => row.join(""));
}

export function changes(previous: readonly string[], current: readonly string[]): string[] {
  return current.map((row, y) => [...row].map((c, x) => previous[y][x] === c ? "." : "x").join(""));
}
