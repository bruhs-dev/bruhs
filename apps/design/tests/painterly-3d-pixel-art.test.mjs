import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { cutGuide, expand } from "../src/site/guide.ts";
import { pageAt } from "../src/site/pages.ts";
import { guideText } from "./guide-text.mjs";
import { decode } from "./browser/png.mjs";

const page = pageAt("/painterly-3d-pixel-art");
const built = (path) => readFileSync(new URL(`../dist${path}`, import.meta.url));

test("the clearing and all its lessons reach the site and the agent guides in order", () => {
  const [lead, ...lessons] = expand(page.guide, cutGuide(guideText).blocks);
  assert.deepEqual(lessons.map((block) => block.address), page.renders);
  const html = built(page.path + "/index.html");
  assert.ok(html.includes(lead.markdown));
  for (const lesson of lessons) {
    assert.ok(html.includes(`id="${lesson.address.split("/")[1]}"`));
    assert.ok(built(page.path + ".md").includes(lesson.markdown));
  }
  for (const index of ["/agents.md", "/llms.txt"]) {
    assert.ok(built(index).includes(`[${page.name}](https://design.bruhs.dev${page.path}.md)`));
  }
});

test("the still and the scene use the grid in the guide", () => {
  const { width, height } = decode(built("/clearing.png"));
  assert.ok(built(page.path + ".md").includes(`${width} by ${height}`));
  assert.ok(built(page.path + "/index.html").includes(`<canvas hidden width="${width}" height="${height}"`));
});
