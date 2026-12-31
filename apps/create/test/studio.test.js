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

test("the AI guide puts both steps before quick looks and starts with a multiline prompt", () => {
  const html = readFileSync("dist/index.html", "utf8");
  const guide = html.match(/<section id="guide".*?<\/section>/s)?.[0] ?? "";
  assert.match(guide, /aria-controls="ask" aria-pressed="true"/);
  assert.match(guide, /aria-controls="answer" aria-pressed="false"/);
  assert.match(guide, /<textarea [^>]*id="idea".*?id="suggest".*?id="reply".*?id="use".*?id="ideas"/s);
  assert.match(guide, /id="answer"[^>]* hidden/);
  assert.doesNotMatch(guide, /<details/);
});

test("preview backgrounds are visible together with only None selected by default", () => {
  const html = readFileSync("dist/index.html", "utf8");
  const scenes = html.match(/<section id="backgrounds".*?<\/section>/s)?.[0] ?? "";
  assert.match(scenes, /id="scenes" role="group" aria-labelledby="background-label"/);
  const options = scenes.match(/<button\b.*?<\/button>/gs) ?? [];
  assert.deepEqual(options.map((row) => row.replace(/<[^>]+>/g, "").trim()), ["None", "Day", "Night", "Grid"]);
  for (const [i, option] of options.entries()) {
    assert.ok(option.includes('aria-pressed="' + (i === 0) + '"'));
    assert.match(option, /<svg .*?icon-check/s);
  }
  assert.match(options[0], /value="3"/);
  assert.match(scenes, /Exports stay transparent/);
});

test("the studio shares one preview and one pair of panels across screen sizes", () => {
  const html = readFileSync("dist/index.html", "utf8");
  const dock = html.match(/<nav id="dock".*?<\/nav>/s)?.[0] ?? "";
  for (const id of ["library", "inspector"]) {
    const open = id === "library";
    assert.equal(html.split(`id="${id}"`).length, 2);
    assert.ok(dock.includes(`aria-controls="${id}" aria-expanded="${open}" aria-pressed="${open}"`));
  }
  assert.equal(html.match(/role="tab"/g)?.length, 6);
  assert.equal(html.match(/id="world"/g)?.length, 1);
  assert.match(html, /id="zoom-layer">\s*<g id="avatar"/);
  assert.match(html, /id="export" popovertarget="export-menu"/);
});
