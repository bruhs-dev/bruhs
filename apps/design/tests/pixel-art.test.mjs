// The guide's pixel art example, read from its words. Plain JavaScript, so `astro check` leaves it alone.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { guideText } from "./guide-text.mjs";
import { cutGuide, expand } from "../src/site/guide.ts";
import { paints, palettes, reflections } from "../src/site/lantern.ts";
import { pageAt } from "../src/site/pages.ts";
import { materials } from "../src/site/materials.ts";
import { changes, frameCount, strong, windColors, windFrame } from "../src/site/wind.ts";
import { hop, landscape, plumage } from "../src/site/robin.ts";
import { drawingOf, drawingSvg, fenced, pixelPaths } from "../src/site/pixel-art.ts";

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

test("each lantern palette paints every letter with a theme color", () => {
  const rows = readFileSync(new URL("../src/data/lantern.txt", import.meta.url), "utf8").trim().split("\n");
  const letters = new Set(rows.join(""));
  assert.deepEqual(letters, new Set(Object.keys(paints)));
  for (const colors of Object.values(paints)) {
    assert.equal(colors.length, palettes.length);
    for (const color of colors) assert.ok(tokens.colors[color], color);
  }
  assert.equal(new Set(Object.values(paints).map((colors) => colors[palettes.indexOf("Values")])).size, 4);
});

test("the reflection has six different poses with gaps between the lit rows", () => {
  assert.equal(new Set(reflections.map((rows) => rows.join(""))).size, 6);
  for (const rows of reflections) {
    assert.ok(rows.every((row, i) => i % 2 ? /^\.+$/.test(row) : /^[.GO]+$/.test(row) && /[GO]/.test(row)));
  }
});

test("the site's outline and plain text cover every pixel art lesson in guide order", () => {
  const page = pageAt("/pixel-art");
  const lessons = expand(page.guide, blocks).filter((block) => block.depth === 3);
  assert.deepEqual(lessons.map((block) => block.address), page.renders);
  const markup = readFileSync(new URL("../dist/pixel-art/index.html", import.meta.url), "utf8");
  const text = readFileSync(new URL("../dist/pixel-art.md", import.meta.url), "utf8");
  for (const lesson of lessons) {
    assert.ok(markup.includes(`id="${lesson.address.split("/")[1]}"`), lesson.title);
    assert.ok(text.includes(lesson.markdown), lesson.title);
  }
});

const grid = (name) => readFileSync(new URL(`../src/data/${name}.txt`, import.meta.url), "utf8").trim().split("\n");

test("the three robins are distinct native drawings and all use theme shades", () => {
  for (const width of [16, 24, 32]) {
    const rows = grid(`robin-${width}`);
    const drawing = pixelPaths(rows, new Map(Object.entries(plumage)));
    assert.deepEqual([drawing.width, drawing.height], [width, width]);
    for (const path of drawing.paths) assert.ok(tokens.colors[path.color]);
    assert.ok(rows.at(-1).includes("k"), "feet touch the baseline");
  }
  assert.ok(!grid("robin-16").join("").includes("h"));
  assert.ok(grid("robin-32").join("").includes("h"));
});

test("the valley fills the frame and the perch continues behind the flowers", () => {
  const valley = grid("valley");
  const perch = grid("perch");
  const flowers = grid("flowers");
  for (const rows of [valley, perch, flowers]) {
    const drawing = pixelPaths(rows, new Map(Object.entries(landscape)));
    assert.deepEqual([drawing.width, drawing.height], [112, 56]);
    for (const path of drawing.paths) assert.ok(tokens.colors[path.color]);
  }
  assert.ok(!valley.join("").includes("."));
  assert.ok(perch.some((row, y) => [...row].some((c, x) => c !== "." && flowers[y][x] !== ".")));
});

test("the robin clears the branch in flight and lands on the same two feet", () => {
  const poses = hop(grid("robin-24"));
  const perch = grid("perch");
  assert.equal(new Set(poses.map(p => p.rows.join(""))).size, 7);
  const contacts = [];
  for (const pose of poses) {
    assert.equal(pixelPaths(pose.rows, new Map(Object.entries(plumage))).width, 24);
    const touching = [];
    pose.rows.forEach((row, dy) => [...row].forEach((c, dx) => {
      if (c === ".") return;
      const x = dx + 39, y = dy + pose.y;
      assert.equal(perch[y][x], ".", pose.name);
      if (perch[y + 1][x] !== ".") touching.push(x);
    }));
    if (touching.length) {
      assert.deepEqual(touching, [49, 50, 51, 54, 55, 56]);
      contacts.push(pose.name);
    }
  }
  assert.deepEqual(contacts, ["Rest", "Crouch", "Land", "Settle"]);
});

test("five 16px beads share one contour and differ even on the same ramp", () => {
  assert.equal(materials.length, 5);
  const masks = new Set();
  const patterns = new Set();
  for (const { rows, shades } of materials) {
    const colors = new Map([..."kabcde"].map((letter, i) => [letter, i ? shades[i - 1] : "bruh-eye"]));
    const drawing = pixelPaths(rows, colors);
    assert.deepEqual([drawing.width, drawing.height], [16, 16]);
    for (const { color } of drawing.paths) assert.ok(tokens.colors[color], color);
    masks.add(rows.join("").replace(/[abcde]/g, "_"));
    patterns.add(rows.join(""));
  }
  assert.equal(masks.size, 1);
  assert.equal(patterns.size, 5);
});

test("both wind timings loop with a fixed knot and a pattern attached to the hem", () => {
  const still = grid("wind");
  const paints = new Map(Object.entries(windColors));
  for (const color of [...paints.values(), ...Object.values(strong)]) assert.ok(tokens.colors[color], color);
  for (const shared of [true, false]) {
    const first = windFrame(still, 0, shared);
    assert.deepEqual(first, windFrame(still, frameCount, shared));
    const positions = new Set();
    for (let i = 0; i < frameCount; i++) {
      const frame = windFrame(still, i, shared);
      const { width, height } = pixelPaths(frame, paints);
      assert.deepEqual([width, height], [112, 56]);
      assert.equal(frame[10].slice(34, 37), "krk");
      assert.ok(frame[25].includes("rwwuuwr"));
      positions.add(frame[25].indexOf("rwwuuwr"));
    }
    assert.ok(positions.size >= 5);
  }
  assert.notDeepEqual(windFrame(still, 4, true), windFrame(still, 4, false));
});

test("the comparison marks newly covered and uncovered pixels", () => {
  assert.deepEqual(changes(["AABA", "AAAB"], ["ABAA", "AAAB"]), [".xx.", "...."]);
});
