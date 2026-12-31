// What the site knows of icons: what one copies as, and how a drawn icon is read back. Plain JavaScript, so
// `astro check` leaves it alone.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { dataUrl, drawingOf, svgOf } from "../../../packages/ui/src/lib/icons/table.mjs";
import { coreWords, drawnIcons, FACE_ICONS, FRUIT_ICONS, ICON_SIZES, iconClass, iconCopies, iconSvg, readMask } from "../src/site/icons.ts";
import { pageAt } from "../src/site/pages.ts";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const tables = { bruhs: read("../../../packages/ui/src/lib/icons/bruhs.json"), core: read("../../../packages/ui/src/lib/icons/core.json") };

test("an icon comes in three sizes, and 16 is the class alone", () => {
  assert.deepEqual(ICON_SIZES, [16, 20, 24]);
  assert.equal(iconClass("copy", 16), "icon-copy");
  assert.equal(iconClass("copy", 20), "icon-copy/20");
  assert.equal(iconClass("magnifying-glass", 24), "icon-magnifying-glass/24");
  assert.equal(iconClass("copy"), "icon-copy");
  assert.equal(iconClass("lock", 24, true), "icon-lock-fill/24");
});

test("an icon copies as its class, its markup, an SVG, its path data and its symbol", () => {
  const drawing = drawingOf(tables, "copy", 20);
  assert.deepEqual(iconCopies("copy", 20, drawing, "square.on.square"), {
    class: "icon-copy/20",
    html: '<span class="icon-copy/20"></span>',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20" fill="currentColor"><path d="${drawing.paths[0]}"/></svg>`,
    path: drawing.paths[0],
    swift: "square.on.square",
  });
});

test("an icon with no symbol copies no symbol, and one not drawn yet copies its class and markup", () => {
  assert.deepEqual(Object.keys(iconCopies("bruh", 16, drawingOf(tables, "bruh"))), ["class", "html", "svg", "path"]);
  assert.deepEqual(iconCopies("bruh", 24, undefined), { class: "icon-bruh/24", html: '<span class="icon-bruh/24"></span>' });
});

test("an SVG to paste is sized, filled with the text's color, and holds every path", () => {
  const svg = iconSvg({ box: 16, paths: ["M1 1h2", "M3 3h2"] }, 16);
  assert.equal(svg, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M1 1h2"/><path d="M3 3h2"/></svg>');
});

test("several paths copy as one piece of path data", () => {
  const copies = iconCopies("lock-fill", 16, { box: 16, paths: ["M1 1h2", "M3 3h2"] });
  assert.equal(copies.path, "M1 1h2 M3 3h2");
});

test("a drawn mask is read back as the drawing it was made from", () => {
  for (const name of ["copy", "x", "link-simple"]) {
    for (const size of ICON_SIZES) {
      const drawing = drawingOf(tables, name, size);
      assert.deepEqual(readMask(dataUrl(svgOf(drawing))), drawing, `${name} at ${size}`);
    }
  }
  const drawing = { box: 16, paths: ["M1 1h14v14H1z", "M4 4h8"] };
  const computed = `url("data:image/svg+xml,${encodeURIComponent(svgOf(drawing).replace(/"/g, "'"))}")`;
  assert.deepEqual(readMask(computed), drawing);
  for (const other of ["none", "", "url(x.svg)", 'url("data:image/png;base64,AAAA")']) assert.equal(readMask(other), undefined, other);
});

test("the drawn icons are the ones named, each as Bruhs draws it at each size, with fill cuts where drawn", () => {
  const core = drawnIcons(tables.bruhs, Object.keys(tables.core));
  assert.deepEqual(Object.keys(core), Object.keys(tables.core));
  for (const name of Object.keys(tables.core)) {
    for (const size of ICON_SIZES) assert.deepEqual(core[name][size], drawingOf(tables, name, size), `${name} at ${size}`);
  }
  assert.ok(core.lock.fill?.[24], "lock has a matched fill cut");
  assert.equal(core.check.fill, undefined, "check is outline-only");
  assert.ok(JSON.stringify(core).length < 250_000, `${JSON.stringify(core).length} bytes`);
  assert.throws(() => drawnIcons(tables.bruhs, ["no-such-icon"]), /no-such-icon/);
});

test("the faces and the fruits are every icon outside the core list, the fruits in the palette's order", () => {
  const alone = Object.keys(tables.bruhs).filter((name) => !(name in tables.core));
  assert.deepEqual([...FACE_ICONS, ...FRUIT_ICONS].toSorted(), alone.toSorted());
  assert.equal(FACE_ICONS[0], "bruh");
  assert.ok(FACE_ICONS.every((name) => name === "bruh" || name.startsWith("bruh-")));
  assert.deepEqual(FRUIT_ICONS, pageAt("/colors").sections.flatMap((section) => section.children.map((child) => child.id)));
  assert.equal(FRUIT_ICONS.length, 9);
});

test("the Core section's words say all icons are Bruhs' own drawings", () => {
  assert.equal(coreWords(144), "All 144 are Bruhs' own drawings, in one 1.5px stroke at 16, 20 and 24, with their straight edges on the pixel grid.");
});
