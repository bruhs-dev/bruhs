import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { cutGuide, expand } from "../src/site/guide.ts";
import { pageAt } from "../src/site/pages.ts";
import { fenced } from "../src/site/pixel-art.ts";
import { frames, step, turn } from "../src/site/turntable.ts";
import { bruh, persimmon, tree } from "../src/site/voxel-models.ts";
import { Model } from "../src/site/voxels.ts";
import { guideText } from "./guide-text.mjs";
import { decode } from "./browser/png.mjs";

const page = pageAt("/voxel-art");
const lessons = expand(page.guide, cutGuide(guideText).blocks).filter((block) => block.depth === 3);
const built = (path) => readFileSync(new URL(`../dist/${path}`, import.meta.url));

test("the voxel page, section links and plain text follow the package guide", () => {
  assert.deepEqual(lessons.map((block) => block.address), page.renders);
  for (const lesson of lessons) {
    assert.ok(built("voxel-art/index.html").includes(`id="${lesson.address.split("/")[1]}"`));
    assert.ok(built("voxel-art.md").includes(lesson.markdown));
  }
  assert.ok(built("agents.md").includes("[Voxel art](https://design.bruhs.dev/voxel-art.md)"));
});

test("the guide's widths make round layers and a cutout with the same front silhouette", () => {
  const recipe = lessons.find((b) => b.address.endsWith("from-pixels-to-voxels"));
  const widths = fenced(recipe.markdown, "text").split(/\s+/).map(Number);
  const fruit = [...persimmon(widths).cells.values()];
  const flat = [...persimmon(widths, true).cells.values()];
  for (const [y, width] of widths.entries()) {
    const layer = fruit.filter(({ at }) => at[1] === y);
    for (const axis of [0, 2]) assert.equal(new Set(layer.map(({ at }) => at[axis])).size, width);
    assert.ok(layer.length < width ** 2);
    assert.equal(flat.filter(({ at }) => at[1] === y).length, width);
  }
});

test("the Bruh has the guide's eye and mouth sizes on the outside of the ball", () => {
  const model = bruh(new Model(), [0, 0, 0], 24);
  const features = [...model.cells.values()].filter(({ paint }) => ["bruh-eye", "bruh-mouth"].includes(paint[0]));
  assert.equal(features.filter(({ paint }) => paint[0] === "bruh-eye").length, 6);
  assert.equal(features.filter(({ paint }) => paint[0] === "bruh-mouth").length, 10);
  for (const { at: [x, y, z] } of features) assert.ok(!model.cells.has([x, y, z + 1].join()));
});

test("a full turn uses every square in the strip once before returning to the back", () => {
  const { width, height } = decode(built("voxels/bruh.png"));
  assert.equal(width, frames * height);
  const positions = Array.from({ length: frames }, (_, i) => turn(-180 + i * step).position);
  assert.equal(new Set(positions).size, frames);
  assert.equal(turn(-180).position, turn(180).position);
  assert.equal(turn(0).label, "Facing you");
});

test("the orchard Bruh leaves four cubes between two eyes two cubes wide", () => {
  const cells = [...bruh(new Model(), [0, 0, 0], 16).cells.values()];
  const eyes = cells.filter(({ paint }) => paint[0] === "bruh-eye");
  assert.deepEqual(eyes.map(({ at }) => at[0]), [-4, -3, 2, 3]);
});

test("every branch, leaf and fruit connects to the trunk at every stage", () => {
  for (const stage of ["branches", "leaves", "fruit"]) {
    const model = tree(new Model(), stage);
    const remaining = new Set(model.cells.keys());
    const visit = [[10, 7, 10]];
    while (visit.length) {
      const [x, y, z] = visit.pop();
      if (!remaining.delete([x, y, z].join())) continue;
      visit.push([x - 1, y, z], [x + 1, y, z], [x, y - 1, z], [x, y + 1, z], [x, y, z - 1], [x, y, z + 1]);
    }
    assert.equal(remaining.size, 0, stage);
  }
});
