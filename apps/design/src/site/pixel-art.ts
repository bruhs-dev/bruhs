/**
 * The guide's own example of pixel art, read from its words: the rows of letters, the table of what each letter is,
 * and the frame's CSS. The page draws what the guide prints, so the two can't drift. Pure: the caller hands in the
 * Markdown.
 */
export interface Drawing {
  readonly width: number;
  readonly height: number;
  readonly rows: readonly string[];
  readonly colors: ReadonlyMap<string, string>;
  /** One path per letter so two parts with the same color can change independently. */
  readonly paths: readonly { readonly color: string; readonly d: string }[];
  /** The colors a row of the table names together, light to dark. */
  readonly ramps: readonly (readonly string[])[];
}

/** What is inside the first fence of a language. */
export function fenced(markdown: string, language: string): string {
  const found = markdown.match(new RegExp(`^\`\`\`${language}\\n([\\s\\S]*?)^\`\`\`$`, "m"));
  if (!found) throw new Error(`The guide has no ${language} block to read here.`);
  return found[1].trimEnd();
}

/** `persimmon-300`, `-500` in one cell of the table are persimmon-300 and persimmon-500. */
function namesIn(cell: string): string[] {
  let fruit = "";
  return [...cell.matchAll(/`([\w-]+)`/g)].map(([, name]) => {
    if (name.startsWith("-")) return `${fruit}${name}`;
    fruit = name.replace(/-\d+$/, "");
    return name;
  });
}

export function drawingOf(markdown: string): Drawing {
  const rows = fenced(markdown, "text").split("\n");
  const colors = new Map<string, string>();
  const ramps: string[][] = [];
  for (const line of markdown.split("\n")) {
    const cells = line.split("|").map((cell) => cell.trim());
    if (cells.length !== 5 || !cells[1].startsWith("`")) continue;
    const [letters, names] = [namesIn(cells[1]), namesIn(cells[2])];
    if (letters.length !== names.length) throw new Error(`The table gives ${letters.length} letters and ${names.length} colors: ${line}`);
    letters.forEach((letter, at) => colors.set(letter, names[at]));
    ramps.push(names);
  }
  return { ...pixelPaths(rows, colors), ramps, rows, colors };
}

/** One grid reader for the guide's sprite and the site's larger illustrations. */
export function pixelPaths(rows: readonly string[], colors: ReadonlyMap<string, string>): Pick<Drawing, "width" | "height" | "paths"> {
  const width = rows[0].length;
  const paths = new Map([...colors].map(([letter, color]) => [letter, { color, d: "" }]));
  rows.forEach((row, y) => {
    if (row.length !== width) throw new Error(`Row ${y + 1} of the drawing is ${row.length} wide, not ${width}.`);
    for (const { 0: run, index: x } of row.matchAll(/([^.])\1*/g)) {
      const path = paths.get(run[0]);
      if (!path) throw new Error(`Row ${y + 1} of the drawing has a letter the table doesn't: ${run[0]}`);
      path.d += `M${x} ${y}h${run.length}v1h-${run.length}z`;
    }
  });
  return { width, height: rows.length, paths: [...paths.values()] };
}

/** The drawing as an SVG with hard edges, for decoration: what it shows is said in words beside it. */
export function drawingSvg({ width, height, paths }: Pick<Drawing, "width" | "height" | "paths">, size: number): string {
  const drawn = paths.map(({ color, d }) => `<path fill="var(--color-${color})" d="${d}"/>`).join("");
  return `<svg viewBox="0 0 ${width} ${height}" width="${size}" height="${(size * height) / width}" shape-rendering="crispEdges" aria-hidden="true">${drawn}</svg>`;
}
