import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { bruhFeatures, brandColors } from "@bruhs/theme/brand";
import { avatar, face } from "../src/lib/vector.js";
import { initial, ink, names, yellow } from "../src/lib/model.js";
import { brief, propose, presets } from "../src/lib/guide.js";

test("the original and small faces track the shared logo geometry", () => {
  assert.equal(yellow, brandColors.base);
  for (const [index, variant] of ["original", "left", "right"].entries()) {
    for (const cut of ["small", "large"]) {
      const expected = bruhFeatures(300, 300, 300, { variant, cut })
        .map(({ cx, cy, rx, ry, fill }) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`)
        .join("");
      assert.equal(face(index, ink, cut === "small"), expected);
    }
  }
});

test("every built-in style renders on the same round body", () => {
  for (const layer of ["Face", "Hats", "Extras"]) {
    for (const i of names[layer].keys()) {
      const state = initial();
      state[layer].i = i;
      const svg = avatar(state, new Map());
      assert.ok(svg.startsWith(`<circle cx="300" cy="300" r="300" fill="${yellow}"/>`));
      assert.doesNotMatch(svg, /NaN|undefined|<script/);
    }
  }
});

test("the order of suggested settings never overwrites custom colors", () => {
  const state = initial();
  const settings = { hatColor: ink, extraColor: yellow, hat: "Crown", extra: "Stars" };
  const first = propose(state, JSON.stringify(settings));
  const reversed = propose(state, JSON.stringify(Object.fromEntries(Object.entries(settings).reverse())));
  assert.deepEqual(first, reversed);
  assert.equal(first.draft.Hats.c, ink);
  assert.equal(first.draft.Extras.c, yellow);
  assert.deepEqual(state, initial());
});

test("the prompt excludes local images and marks, and previews keep both", () => {
  const state = initial();
  state.Image.id = 123456;
  state.lines.push({ d: "M10 10", c: ink, w: 5 });
  assert.doesNotMatch(brief(state, true, "New hat"), /123456|M10 10/);
  for (const [, look] of presets) {
    const { draft } = propose(state, JSON.stringify(look));
    assert.deepEqual(draft.Image, state.Image);
    assert.deepEqual(draft.lines, state.lines);
  }
});

test("the AI guide rejects malformed or executable settings", () => {
  for (const text of [
    "no JSON",
    "null",
    "[]",
    "{}",
    '{"hat":"bad"}',
    '{"color":"url(x)"}',
    '{"face":[]}',
    '{"Image":"secret"}',
  ]) {
    assert.throws(() => propose(initial(), text));
  }
});

test("the static build loads shared components, local scripts and styles under the production policy", () => {
  const html = readFileSync("dist/index.html", "utf8");
  assert.doesNotMatch(html, /<style\b|<script(?![^>]* src="\/_astro\/)/);
  assert.match(html, /<script [^>]*src="\/_astro\//);
  assert.match(html, /rel="stylesheet" href="\/_astro\//);
  assert.equal(html.match(/btn-primary/g)?.length, 1);
  for (const name of ["segmented-item", "surface-card", "input", "popover", "menu-item", "disclosure"]) {
    assert.ok(html.includes(`class="${name}`), name);
  }
  assert.ok(readFileSync("dist/fonts/MonaspaceArgonVariable.woff2").length > 0);
});

test("Create Bruh has a consistent name in the editor, browser, link previews and install manifest", () => {
  const html = readFileSync("dist/index.html", "utf8");
  const manifest = JSON.parse(readFileSync("dist/manifest.webmanifest", "utf8"));
  assert.equal(manifest.name, "Create Bruh");
  assert.equal(manifest.short_name, manifest.name);
  assert.match(html, /<title>Create Bruh \| Bruhs<\/title>/);
  assert.match(html, /property="og:title" content="Create Bruh"/);
  const heading = html.match(/<h1\b[^>]*>(.*?)<\/h1>/s)?.[1];
  assert.equal(heading?.replace(/<[^>]+>/g, "").trim(), manifest.name);
});

test("Randomize keeps its accessible name when only the die is visible", () => {
  const html = readFileSync("dist/index.html", "utf8");
  const button = html.match(/<button id="randomize"[^>]*>.*?<\/button>/s)?.[0] ?? "";
  assert.match(button, /aria-label="Randomize"/);
  assert.match(button, /class="icon-dice\/20"/);
  assert.match(button, /<span>Randomize<\/span>/);
});

test("each export action pairs its format with the matching Bruhs file icon", () => {
  const html = readFileSync("dist/index.html", "utf8");
  const rows = html.match(/<button [^>]*role="menuitem"[^>]*>.*?<\/button>/gs);
  assert.equal(rows.length, 2);
  for (const [index, format] of ["png", "svg"].entries()) {
    assert.ok(rows[index].includes(`class="icon-file-${format}/20"`));
    assert.ok(rows[index].includes(`Save ${format.toUpperCase()}`));
  }
});

test("the preview background is a single-choice Bruhs popover with a transparent default", () => {
  const html = readFileSync("dist/index.html", "utf8");
  assert.match(html, /id="backdrop"[^>]*popovertarget="background-menu"[^>]*aria-haspopup="menu"/);
  assert.match(html, /id="background-menu"[^>]*popover[^>]*role="menu"/);
  const rows = html.match(/<button [^>]*role="menuitemradio"[^>]*>.*?<\/button>/gs);
  assert.equal(rows.length, 4);
  assert.equal(rows.filter((row) => row.includes('aria-checked="true"')).length, 1);
  assert.match(rows[0], /aria-checked="true".*No background/s);
  for (const row of rows) {
    assert.match(row, /popovertarget="background-menu" popovertargetaction="hide"/);
    assert.match(row, /icon-check/);
  }
});

test("the studio shares one preview and one pair of panels across screen sizes", () => {
  const html = readFileSync("dist/index.html", "utf8");
  for (const id of ["library", "inspector"]) {
    assert.equal(html.split(`id="${id}"`).length, 2);
    assert.ok(html.includes(`aria-controls="${id}"`));
  }
  assert.equal(html.match(/role="tab"/g)?.length, 6);
  assert.equal(html.match(/id="world"/g)?.length, 1);
  assert.match(html, /id="zoom-layer">\s*<g id="avatar"/);
  assert.match(html, /id="export" popovertarget="export-menu"/);
});
