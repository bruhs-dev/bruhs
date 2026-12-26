// The guide's pixel art example, read from its words. Plain JavaScript, so `astro check` leaves it alone.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { guideText } from "./guide-text.mjs";
import { cutGuide, expand } from "../src/site/guide.ts";
import { drawingOf, drawingSvg, fenced } from "../src/site/pixel-art.ts";

const { blocks } = cutGuide(guideText);
const words = (address) => expand([address], blocks)[0].markdown;
const tokens = JSON.parse(readFileSync(new URL("../../../packages/ui/src/lib/tokens.json", import.meta.url), "utf8"));
const sample = (rows, table = "| `k` | `bruh-eye` | Ink |\n| `a`, `b` | `lychee-300`, `-500` | Fruit |") => `\`\`\`text\n${rows}\n\`\`\`\n\n${table}\n`;

test("the guide's drawing is on a 16 by 16 grid, in eight colors the palette has", () => {
  const drawing = drawingOf(words("pixel-art/a-drawing"));
  assert.deepEqual([drawing.width, drawing.height], [16, 16]);
  assert.equal(drawing.paths.length, 8);
  for (const { color, d } of drawing.paths) {
    assert.ok(tokens.colors[color], `the palette has no ${color}`);
    assert.ok(d, `${color} is in the table and not in the drawing`);
  }
});

test("a drawing is one path for each color, of runs a pixel tall", () => {
  const drawing = drawingOf(sample("kk.\nabb"));
  assert.deepEqual(drawing.paths, [{ color: "bruh-eye", d: "M0 0h2v1h-2z" }, { color: "lychee-300", d: "M0 1h1v1h-1z" }, { color: "lychee-500", d: "M1 1h2v1h-2z" }]);
  assert.deepEqual(drawing.ramps, [["bruh-eye"], ["lychee-300", "lychee-500"]]);
  assert.match(drawingSvg(drawing, 48), /^<svg viewBox="0 0 3 2" width="48" height="32" shape-rendering="crispEdges" aria-hidden="true"><path fill="var\(--color-bruh-eye\)"/);
});

test("a drawing with a fault stops the build", () => {
  assert.throws(() => drawingOf(sample("kk.\nab")), /Row 2 of the drawing is 2 wide, not 3/);
  assert.throws(() => drawingOf(sample("kz")), /a letter the table doesn't: z/);
  assert.throws(() => drawingOf(sample("k", "| `k`, `a` | `bruh-eye` | Ink |")), /2 letters and 1 colors/);
  assert.throws(() => drawingOf("no fence"), /no text block/);
});

test("the frame's CSS names only colors the palette has", () => {
  const css = fenced(words("pixel-art/frames"), "css");
  const named = [...css.matchAll(/var\(--color-([\w-]+)\)/g)].map(([, name]) => name);
  assert.ok(named.length);
  for (const name of named) assert.ok(tokens.colors[name], `the palette has no ${name}`);
});
