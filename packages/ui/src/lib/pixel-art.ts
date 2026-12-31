/** Coordinates are zero-based, from the top left of the source drawing. */
export interface PixelFinding {
  kind: "isolated" | "outline" | "gap";
  x: number;
  y: number;
  letter: string;
  size: number;
}

/** Review candidates only. A glint or the hole through a handle may be intentional. */
export function checkPixels(
  rows: readonly string[],
  { ink = "k", maxGap = 2 }: { ink?: string | null; maxGap?: number } = {},
): PixelFinding[] {
  const width = rows[0]?.length;
  if (!width || rows.some(row => row.length !== width)) throw new Error("Expected a nonempty rectangular pixel grid.");
  const findings: PixelFinding[] = [];
  const seen = new Set<number>();
  const neighbors = (x: number, y: number) => [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]];
  rows.forEach((row, y) => {
    for (let x = 0; x < width; x++) {
      const letter = row[x];
      if (letter !== ".") {
        const edges = neighbors(x, y).map(([a, b]) => rows[b]?.[a] ?? ".");
        // Diagonal steps in a curve are connected too.
        const diagonal = [y - 1, y + 1].some(b => rows[b]?.[x - 1] === letter || rows[b]?.[x + 1] === letter);
        if (!diagonal && !edges.includes(letter)) findings.push({ kind: "isolated", x, y, letter, size: 1 });
        if (ink && letter !== ink && edges.includes(".")) findings.push({ kind: "outline", x, y, letter, size: 1 });
        continue;
      }
      // An empty region that reaches the edge is part of the background.
      if (seen.has(y * width + x)) continue;
      const region = [[x, y]];
      seen.add(y * width + x);
      let enclosed = true;
      for (const [cx, cy] of region) {
        for (const [a, b] of neighbors(cx, cy)) {
          const cell = rows[b]?.[a];
          if (cell === undefined) enclosed = false;
          if (cell !== "." || seen.has(b * width + a)) continue;
          seen.add(b * width + a);
          region.push([a, b]);
        }
      }
      if (enclosed && region.length <= maxGap) findings.push({ kind: "gap", x, y, letter, size: region.length });
    }
  });
  return findings;
}

type Point = readonly [x: number, y: number];
type Contacts = Readonly<Record<string, Point>>;

/** Mark a point in scene coordinates only while it should stay put. Omit a foot in flight. */
export function checkContacts(frames: readonly Contacts[], { loop = false } = {}) {
  const shifts: { frame: number; name: string; from: Point; to: Point }[] = [];
  frames.forEach((current, frame) => {
    const previous = frame ? frames[frame - 1] : loop ? frames.at(-1) : undefined;
    if (!previous) return;
    for (const [name, to] of Object.entries(current)) {
      if (!Object.hasOwn(previous, name)) continue;
      const from = previous[name];
      if (from[0] !== to[0] || from[1] !== to[1]) shifts.push({ frame, name, from, to });
    }
  });
  return shifts;
}
