// The guide's pixel art example, read from its words. Plain JavaScript, so `astro check` leaves it alone.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { guideText } from "./guide-text.mjs";
import { cutGuide, expand } from "../src/site/guide.ts";
import { paints, palettes, reflections } from "../src/site/lantern.ts";
import { pageAt } from "../src/site/pages.ts";
import { checkContacts, checkPixels } from "@bruhs/theme/pixel-art";
import { materials, lightBead } from "../src/site/materials.ts";
import { shading, sketches } from "../src/site/persimmon.ts";
import { changes, frameCount, strong, windColors, windFrame } from "../src/site/wind.ts";
import { hop, landscape, plumage } from "../src/site/robin.ts";
import { lightsOff, shopper, storefront, street } from "../src/site/storefront.ts";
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

test("a drawing keeps one path per letter even when two letters share a color", () => {
  const drawing = drawingOf(sample("kk.\nabb"));
  assert.deepEqual(drawing.paths, [{ color: "bruh-eye", d: "M0 0h2v1h-2z" }, { color: "lychee-300", d: "M0 1h1v1h-1z" }, { color: "lychee-500", d: "M1 1h2v1h-2z" }]);
  assert.deepEqual(drawing.ramps, [["bruh-eye"], ["lychee-300", "lychee-500"]]);
  const paths = pixelPaths(["ab"], new Map([["a", "durian-300"], ["b", "durian-300"]])).paths;
  assert.deepEqual(paths.map(p => p.d), ["M0 0h1v1h-1z", "M1 0h1v1h-1z"]);
  assert.match(drawingSvg(drawing, 48), /^<svg viewBox="0 0 3 2" width="48" height="32" shape-rendering="crispEdges" aria-hidden="true"><path fill="var\(--color-bruh-eye\)"/);
});

test("the sketches isolate a scattered highlight, a dent and stripes on the same fruit", () => {
  const { rows, colors } = drawingOf(words("pixel-art/a-drawing"));
  const [clusters, curves, bands] = sketches(rows).map(s => s.rows);
  const outline = grid => grid.map(row => row.replace(/[a-z]/g, "#"));
  const highlights = grid => grid.join("").match(/c/g).length;
  for (const draft of [clusters, curves, bands]) {
    assert.equal(pixelPaths(draft, colors).width, 16);
    assert.deepEqual(draft.slice(0, 6), rows.slice(0, 6));
    assert.notDeepEqual(draft, rows);
  }
  assert.equal(highlights(clusters), highlights(rows));
  assert.deepEqual(clusters.map(row => row.replaceAll("c", "a")), rows.map(row => row.replaceAll("c", "a")));
  assert.notDeepEqual(outline(curves), outline(rows));
  assert.deepEqual(outline(bands), outline(rows));
  assert.ok(bands.some(row => row.includes("eeeeeeee")));
});

test("the leaves cast six pixels of shadow without changing the shape or the form shadow", () => {
  const { rows } = drawingOf(words("pixel-art/a-drawing"));
  const [flat, form, finished] = shading(rows).map(stage => stage.rows);
  assert.deepEqual(new Set(flat.join("")), new Set(".kag"));
  assert.deepEqual(finished, rows);
  const edits = changes(form, finished);
  assert.equal(edits.join("").match(/x/g).length, 6);
  edits.forEach((line, y) => [...line].forEach((mark, x) => {
    if (mark === "x") {
      assert.equal(form[y][x], "a");
      assert.equal(finished[y][x], "e");
      assert.equal(finished[y - 1][x], "k");
    }
  }));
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

test("the fruit shop fits the shopper, reuses its windows and keeps the sign independent of the lights", () => {
  const sign = drawingOf(words("pixel-art/a-drawing"));
  const layers = storefront(sign.rows);
  const colors = new Map([...sign.colors, ...Object.entries(street)]);
  for (const rows of Object.values(layers)) {
    const art = pixelPaths(rows, colors);
    assert.deepEqual([art.width, art.height], [96, 60]);
    assert.ok(!checkPixels(rows, { ink: null }).some(finding => finding.kind === "gap"));
  }
  for (const token of [...colors.values(), ...Object.values(lightsOff)]) assert.ok(tokens.colors[token], token);
  const { shop, awning, stock } = layers;
  assert.ok(shop.every(row => !row.includes(".")));
  assert.deepEqual(shop.slice(28, 46).map(row => row.slice(14, 38)), shop.slice(28, 46).map(row => row.slice(58, 82)));
  assert.notDeepEqual(stock.map(row => row.slice(14, 38)), stock.map(row => row.slice(58, 82)));
  assert.equal(awning[27][20], "d", "the cast shadow belongs to the awning");
  assert.equal(shop[27][20], "t", "the wall continues behind it");
  assert.equal(shopper.length, 16);
  assert.equal(shop[29][48], "f", "lintel");
  assert.ok(shop.slice(30, 34).every(row => /^[RL]{14}$/.test(row.slice(41, 55))));
  shopper.forEach((row, y) => [...row].forEach((letter, x) => {
    if (letter !== ".") assert.equal(shop[y + 34][x + 42], letter);
  }));
  assert.equal(shop[50][45], "T", "lit pavement under the left foot");
  for (const key of sign.colors.keys()) assert.ok(!(key in lightsOff));
  for (const key of ["P", "T"]) assert.equal(lightsOff[key], street.E, "light disappears into the pavement");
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
  const anchors = [];
  const area = pose => pose.rows.join("").replaceAll(".", "").length;
  for (const pose of poses) {
    // Keep the silhouette within half a body row of its resting area, even in a crouch.
    assert.ok(Math.abs(area(pose) - area(poses[0])) <= 10, pose.name);
    assert.equal(pixelPaths(pose.rows, new Map(Object.entries(plumage))).width, 24);
    const touching = [];
    pose.rows.forEach((row, dy) => [...row].forEach((c, dx) => {
      if (c === ".") return;
      const x = dx + 39, y = dy + pose.y;
      assert.equal(perch[y][x], ".", pose.name);
      if (perch[y + 1][x] !== ".") touching.push(x);
    }));
    anchors.push(touching.length ? { left: [touching[0], pose.y + pose.rows.length - 1], right: [touching.at(-1), pose.y + pose.rows.length - 1] } : {});
    if (touching.length) {
      assert.deepEqual(touching, [49, 50, 51, 54, 55, 56]);
      contacts.push(pose.name);
    }
  }
  assert.deepEqual(checkContacts(anchors, { loop: true }), []);
  assert.deepEqual(contacts, ["Rest", "Crouch", "Land", "Settle"]);
});

test("the four stray highlights disappear while the single dark leaf tip stays", () => {
  const { rows } = drawingOf(words("pixel-art/a-drawing"));
  assert.deepEqual(checkPixels(rows), [{ kind: "isolated", letter: "n", x: 14, y: 4, size: 1 }]);
  const draft = checkPixels(sketches(rows)[0].rows);
  assert.deepEqual(draft.filter(f => f.kind === "isolated" && f.letter === "c").map(f => [f.x, f.y]),
    [[1, 6], [3, 8], [1, 10], [5, 11]]);
});

test("the light crosses each bead without gaps, exposed fill or a moving contour", () => {
  for (const bead of materials) {
    const mask = rows => rows.join("").replace(/[abcde]/g, "_");
    assert.deepEqual(lightBead(bead, 0), bead.rows);
    assert.notDeepEqual(lightBead(bead, 8), bead.rows);
    for (let step = 0; step <= 8; step++) {
      const rows = lightBead(bead, step);
      assert.equal(mask(rows), mask(bead.rows));
      assert.deepEqual(checkPixels(rows).filter(f => f.kind !== "isolated"), []);
      if (bead.name === "Gold") {
        assert.equal(rows[4].indexOf("eeeee"), 4 + Math.round(3 * step / 8));
        assert.equal(rows.join("").split("e").length, 10);
      }
    }
  }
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
