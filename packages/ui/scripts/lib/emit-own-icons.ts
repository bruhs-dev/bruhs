/**
 * Writes Bruhs' own drawings to the table the icon readers take: src/lib/icons/bruhs.json. Each drawing is run at 16,
 * 20 and 24. Palette fruits have an additional display drawing at 40.
 *
 *   { "<name>": { "16": ["<path data>"], "20": [...], "24": [...], "fill-16": [...] } }
 */
import { CORE, FILL } from "../icons/core.ts";
import { FACES } from "../icons/faces.ts";
import { FRUITS } from "../icons/fruits.ts";
import { type Draw, pathOf, type Size } from "../icons/pen.ts";

const SIZES: readonly Size[] = [16, 20, 24];

/** Each drawing at each size it has, by name. A fill cut joins its icon under `fill-<size>`. */
export function ownIcons(): Record<string, Record<string, string[]>> {
  const out: Record<string, Record<string, string[]>> = {};
  const add = (set: Record<string, Draw>, prefix: string, sizes = SIZES): void => {
    for (const [name, draw] of Object.entries(set)) {
      out[name] ??= {};
      for (const size of sizes) out[name][`${prefix}${size}`] = [pathOf(draw, size)];
    }
  };
  add(CORE, "");
  add(FILL, "fill-");
  // The icons no library has: the Bruh's faces and the fruits the palette is named for.
  add(FACES, "");
  add(FRUITS, "", [...SIZES, 40]);
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
}

/** The text of bruhs.json: one icon to a line, so a change to one drawing is one line of a diff. */
export function emitOwnIcons(): string {
  const icons = Object.entries(ownIcons());
  if (icons.length === 0) return "{}\n";
  return `{\n${icons.map(([name, cuts]) => `  ${JSON.stringify(name)}: ${JSON.stringify(cuts)}`).join(",\n")}\n}\n`;
}
