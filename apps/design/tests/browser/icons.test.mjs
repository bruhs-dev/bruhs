// The Icons page in a browser: what it draws and fetches, filtering, copying at each size/style/format, keyboard
// navigation, mobile layout, and forced colors. Run with: pnpm run build && pnpm run test:browser
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, before, describe, test } from "node:test";
import { drawingOf } from "../../../../packages/ui/src/lib/icons/table.mjs";
import { findChrome, launch } from "./drive.mjs";
import { decode } from "./png.mjs";

const skip = findChrome() ? false : "no Chrome on this machine: set CHROME_PATH to run the browser tests";
const table = (name) => JSON.parse(readFileSync(new URL(`../../../../packages/ui/src/lib/icons/${name}.json`, import.meta.url), "utf8"));
const core = table("core");
const tables = { bruhs: table("bruhs") };
/** An icon as the page copies it in SVG: what the theme draws at that size, sized, in the text's color. */
const svgOf = (name, size, fill = false) => {
  const drawing = drawingOf(tables, name, size, fill);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${drawing.box} ${drawing.box}" width="${size}" height="${size}" fill="currentColor">${drawing.paths.map((d) => `<path d="${d}"/>`).join("")}</svg>`;
};

const fetchedTables = `performance.getEntriesByType('resource').map((entry) => new URL(entry.name).pathname).filter((path) => path.startsWith('/icons/'))`;
const shown = `[...document.querySelectorAll('[data-page-main] [data-icon]')].filter((tile) => tile.offsetParent !== null)`;

async function pictureIn(desk, expression) {
  const box = JSON.parse(await desk.run(`(() => { const icon = (${expression}); icon.scrollIntoView({ block: "center", behavior: "instant" }); const r = icon.getBoundingClientRect(); return JSON.stringify({ x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height }); })()`));
  const { data } = await desk.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { ...box, scale: 4 } });
  return decode(Buffer.from(data, "base64"));
}
const near = (picture, [r, g, b]) => {
  let count = 0;
  for (let i = 0; i < picture.data.length; i += picture.channels) if (Math.abs(picture.data[i] - r) + Math.abs(picture.data[i + 1] - g) + Math.abs(picture.data[i + 2] - b) < 60) count += 1;
  return count;
};
const rgb = (color) => color.match(/\d+(?:\.\d+)?/g).slice(0, 3).map(Number);

describe("the Icons page, in a browser", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  async function open(options = {}) {
    await desk.open("/icons", options);
    await desk.run("localStorage.clear(); sessionStorage.clear()");
    await desk.open("/icons", options);
  }
  const type = async (text) => {
    await desk.run(`document.querySelector('[data-filter-input]').focus()`);
    await desk.type(text);
  };

  test("shows all 161 Bruhs icons at once and fetches nothing for them", async () => {
    await open();
    assert.equal(await desk.run(`${shown}.length`), 161);
    assert.deepEqual(await desk.run(fetchedTables), []);
    const drawn = await desk.run(`${shown}.map((tile) => { const picture = tile.querySelector('[data-draw]'); const style = getComputedStyle(picture); return [picture.getBoundingClientRect().width, style.maskImage.startsWith('url("data:image/svg+xml')]; })`);
    for (const [width, masked] of drawn) assert.deepEqual([width, masked], [24, true]);
  });

  test("the first row and a single search result are visible without scrolling", async () => {
    const inView = (id) => desk.run(`(() => {
      const tile = document.getElementById("${id}").getBoundingClientRect();
      return tile.height > 0 && tile.top >= document.querySelector("[data-toolbar]").getBoundingClientRect().bottom && tile.bottom <= innerHeight;
    })()`);
    for (const width of [1280, 390]) {
      await open({ width, height: 800 });
      assert.ok(await inView("icon-magnifying-glass"), `first row at ${width}px`);
      await type("wrench");
      assert.ok(await inView("icon-wrench"), `search result at ${width}px`);
      await desk.key("ArrowDown");
      assert.equal(await desk.run("document.activeElement.id"), "icon-wrench");
    }
  });

  test("a search from deep in the grid brings the result back under the pinned controls", async () => {
    await open();
    await desk.run('document.getElementById("icon-longan").scrollIntoView()');
    await type("wrench");
    assert.ok(await desk.run(`(() => {
      const tile = document.getElementById("icon-wrench").getBoundingClientRect();
      return tile.top >= document.querySelector("[data-toolbar]").getBoundingClientRect().bottom && tile.bottom <= innerHeight;
    })()`));
    await desk.type("xyz");
    const empty = 'document.querySelector("[data-icons-empty]").offsetHeight > 0';
    assert.equal(await desk.run(empty), true);
    await desk.key("Escape");
    assert.equal(await desk.run(empty), false);
    assert.equal(await desk.run(`${shown}.length`), 161);
  });

  test("collections preserve the search and the guide returns to the same results", async () => {
    await open();
    const collection = (id) => desk.click(`[data-filter-scope="${id}"]`);
    await collection("core");
    await type("arrow");
    const names = () => desk.run(`${shown}.map((tile) => tile.dataset.icon)`);
    const coreArrows = await names();
    assert.ok(coreArrows.includes("arrow-left") && coreArrows.every((name) => name in core));
    assert.deepEqual(await desk.run(fetchedTables), []);
    await desk.click('a[href="#usage"]');
    await desk.until('document.getElementById("writing-one").offsetHeight && !document.getElementById("library").offsetHeight');
    await desk.click('a[href="#library"]');
    await desk.until('document.getElementById("library").offsetHeight');
    assert.deepEqual(await names(), coreArrows);
    await collection("all");
    assert.deepEqual(await names(), coreArrows);
  });

  test("at double text size the examples fit and the controls can scroll out of the way", async () => {
    for (const width of [320, 1280]) {
      await desk.open("/icons", { width });
      const [overflow, position] = await desk.run(`document.documentElement.style.fontSize = "200%";
        [document.documentElement.scrollWidth - innerWidth, getComputedStyle(document.querySelector("[data-toolbar]")).position]`);
      assert.equal(overflow, 0, `at ${width}px`);
      assert.notEqual(position, "sticky", `at ${width}px`);
    }
  });

  test("the grid shows the SF Symbol label only when copying that format", async () => {
    await open();
    const label = () => desk.run("document.getElementById('icon-copy').innerText.trim()");
    assert.equal(await label(), "copy");
    await desk.click('[data-set-format="swift"]');
    assert.equal(await label(), "square.on.square");
    assert.equal(await desk.run("document.getElementById('icon-bruh').innerText.trim()"), "bruh");
    await desk.click('[data-set-format="class"]');
    assert.equal(await label(), "copy");
  });

  test("filtering reuses the bundled icon metadata and shows accurate match counts", async () => {
    await open();
    await type("arrow");
    assert.deepEqual(await desk.run(fetchedTables), []);
    const names = await desk.run(`${shown}.map((tile) => tile.dataset.icon)`);
    const coreArrows = Object.keys(core).filter((name) => name.includes("arrow") || core[name].includes("arrow"));
    assert.equal(await desk.run(`document.querySelector('[data-filter-count]').textContent`), `${names.length} of 161`);
    assert.deepEqual([...names].sort(), [...coreArrows].sort());
  });

  test("search ranks actions and misspellings, then restores the original categories", async () => {
    await open();
    const order = await desk.run(`${shown}.map(tile => tile.id)`);
    for (const [term, first] of [["home", "house"], ["settings", "gear"], ["search", "magnifying-glass"], ["edit", "pencil"], ["delete", "trash"], ["save", "floppy-disk"], ["icon-copy", "copy"], ["setitngs", "gear"]]) {
      await type(term);
      await desk.until(`${shown}[0]?.dataset.icon === "${first}"`);
      assert.equal(await desk.run('document.querySelector("[data-similar]").checkVisibility()'), term === "setitngs");
      assert.equal(await desk.run('document.querySelectorAll("[data-icon-category]:not([hidden])").length'), 0);
      await desk.key("Escape");
    }
    assert.deepEqual(await desk.run(`${shown}.map(tile => tile.id)`), order);
    assert.deepEqual(await desk.run(fetchedTables), []);
    assert.equal(await desk.run('performance.getEntriesByType("resource").some(entry => entry.name.endsWith("/search.json"))'), false);
  });

  test("Preview compares optical sizes and fill cuts without changing quick copy", async () => {
    await open();
    await desk.click("[data-preview-mode]");
    await type("heart");
    await desk.key("ArrowDown");
    await desk.key("Enter");
    await desk.until('document.querySelector("[data-icon-preview]").open && !document.querySelector("[data-preview-options]").hidden');
    assert.deepEqual(await desk.run("window.__copied"), []);
    assert.deepEqual(await desk.run(`[...document.querySelectorAll('[data-preview-size] [data-draw]')].map(el => el.offsetWidth)`), [16, 20, 24]);
    await desk.click('[data-preview-style="fill"]');
    await desk.click('[data-preview-size="16"]');
    for (const [format, expected] of [["class", "icon-heart-fill"], ["svg", svgOf("heart", 16, true)], ["swift", "heart"]]) {
      await desk.click(`[data-preview-row="${format}"] button`);
      assert.equal(await desk.run("window.__copied.at(-1)"), expected);
    }
    assert.equal(await desk.run('document.querySelector("[data-preview-feedback]").textContent'), "Copied");
    await desk.key("Escape");
    assert.equal(await desk.run("document.activeElement.id"), "icon-heart");
    await desk.click("[data-preview-mode]");
    await desk.click("#icon-heart");
    assert.equal(await desk.run("window.__copied.at(-1)"), "icon-heart/24");
  });

  test("a failed preview keeps its drawing and lets the user close it and copy", async () => {
    await open({ block: ["*/icons/core.json"] });
    await desk.click("[data-preview-mode]");
    await desk.click("#icon-house");
    await desk.until('document.querySelector("[data-preview-status]").textContent.includes("try again")');
    assert.equal(await desk.run('document.querySelector("[data-preview-options]").hidden'), true);
    await desk.key("Escape");
    await desk.click("[data-preview-mode]");
    await desk.click("#icon-house");
    assert.equal(await desk.run("window.__copied.at(-1)"), "icon-house/24");
  });

  test("a tile copies its class, and what else it copies is the drawing on the screen", async () => {
    await open();
    await desk.click("#icon-copy");
    assert.equal(await desk.until("window.__copied.at(-1)"), "icon-copy/24");
    await desk.click('[data-set-format="html"]');
    await desk.click("#icon-copy");
    assert.equal(await desk.until("window.__copied.length === 2 && window.__copied.at(-1)"), '<span class="icon-copy/24"></span>');
    await desk.click('[data-set-format="svg"]');
    await desk.click("#icon-copy");
    const svg = await desk.until("window.__copied.length === 3 && window.__copied.at(-1)");
    assert.equal(svg, svgOf("copy", 24));
    assert.equal(await desk.run(`new DOMParser().parseFromString(window.__copied.at(-1), 'image/svg+xml').querySelector('parsererror') === null`), true);
    await desk.click('[data-set-format="path"]');
    await desk.click("#icon-copy");
    assert.equal(await desk.until("window.__copied.length === 4 && window.__copied.at(-1)"), drawingOf(tables, "copy", 24).paths.join(" "));
    await desk.click('[data-set-format="swift"]');
    await desk.click("#icon-copy");
    assert.equal(await desk.until("window.__copied.length === 5 && window.__copied.at(-1)"), "square.on.square");
    assert.deepEqual(await desk.run(fetchedTables), []);
  });

  test("switching size changes the drawing and copy, and is remembered across visits", async () => {
    await open();
    await desk.click('[data-set-icon-size="16"]');
    await desk.until(`document.querySelector('#icon-copy [data-draw]').dataset.draw === '16'`);
    assert.deepEqual(await desk.run(fetchedTables), ["/icons/core.json"]);
    await desk.click("#icon-copy");
    assert.equal(await desk.until("window.__copied.at(-1)"), "icon-copy");
    await desk.click('[data-set-format="svg"]');
    await desk.click("#icon-copy");
    assert.equal(await desk.until("window.__copied.length === 2 && window.__copied.at(-1)"), svgOf("copy", 16));
    await desk.open("/icons");
    await desk.until(`document.querySelector('#icon-copy [data-draw]').dataset.draw === '16'`);
    assert.equal(await desk.run(`document.querySelector('[data-set-icon-size="16"]').getAttribute('aria-pressed')`), "true");
    await desk.click('[data-set-icon-size="24"]');
    await desk.until(`document.querySelector('#icon-copy [data-draw]').dataset.draw === '24'`);
    await desk.click('[data-set-format="path"]');
    await desk.click("#icon-copy");
    assert.equal(await desk.until("window.__copied.at(-1)"), drawingOf(tables, "copy", 24).paths.join(" "));
    await desk.run("localStorage.clear()");
  });

  test("a drawing of Bruhs' own is drawn at every size, on a grid of that size, and copied as drawn", async () => {
    await open();
    const mask = `getComputedStyle(document.querySelector('#icon-check [data-draw]')).maskImage`;
    assert.match(await desk.run(mask), /viewBox='0 0 24 24'/);
    for (const size of [16, 20, 24]) {
      await desk.click(`[data-set-icon-size="${size}"]`);
      await desk.until(`document.querySelector('#icon-check [data-draw]').dataset.draw === '${size}'`);
      assert.match(await desk.run(mask), new RegExp(`viewBox='0 0 ${size} ${size}'`), `at ${size} the page draws another drawing`);
    }
    await desk.click('[data-set-format="svg"]');
    await desk.click("#icon-check");
    assert.equal(await desk.until("window.__copied.at(-1)"), svgOf("check", 24));
    await desk.run("localStorage.clear()");
  });

  test("the Brand collection shows the 16 faces and fruits, and Fill shows the 46 matched Bruhs fill cuts", async () => {
    await open();
    await desk.click('[data-filter-scope="brand"]');
    assert.equal(await desk.run(`${shown}.length`), 16);
    await desk.click('[data-set-icon-style="fill"]');
    await desk.until(`document.querySelector('#icon-lock [data-draw]').hasAttribute('data-draw-fill')`);
    // Brand icons have no fill cut, so Fill switches to Core and shows the 46 icons with matched Bruhs fill cuts.
    assert.equal(await desk.run(`${shown}.length`), 46);
    await desk.click("#icon-lock");
    assert.equal(await desk.until("window.__copied.at(-1)"), "icon-lock-fill/24");
    await desk.click('[data-set-icon-style="outline"]');
    await desk.until(`!document.querySelector('#icon-lock [data-draw]').hasAttribute('data-draw-fill')`);
    assert.equal(await desk.run(`${shown}.length`), 145);
  });

  test("a face and a fruit are drawn at every size from drawings of their own, and copy as their class", async () => {
    await open();
    await desk.click('[data-filter-scope="brand"]');
    const mask = (name) => `getComputedStyle(document.querySelector('#icon-${name} [data-draw]')).maskImage`;
    await desk.click('[data-set-icon-size="16"]');
    await desk.until(`document.querySelector('#icon-durian [data-draw]').dataset.draw === '16'`);
    for (const name of ["bruh-dead", "durian"]) assert.match(await desk.run(mask(name)), /viewBox='0 0 16 16'/, name);
    await desk.click('[data-set-icon-size="24"]');
    await desk.until(`document.querySelector('#icon-durian [data-draw]').dataset.draw === '24'`);
    for (const name of ["bruh-dead", "durian"]) assert.match(await desk.run(mask(name)), /viewBox='0 0 24 24'/, name);
    await desk.click("#icon-bruh-dead");
    assert.equal(await desk.until("window.__copied.at(-1)"), "icon-bruh-dead/24");
    await desk.click('[data-set-format="svg"]');
    await desk.click("#icon-durian");
    assert.equal(await desk.until("window.__copied.length === 2 && window.__copied.at(-1)"), svgOf("durian", 24));
    await desk.click('[data-set-format="swift"]');
    await desk.click("#icon-durian");
    assert.equal(await desk.until("window.__copied.length === 3 && window.__copied.at(-1)"), "icon-durian/24");
    assert.deepEqual(await desk.run(fetchedTables), ["/icons/core.json"]);
    await desk.run("localStorage.clear()");
  });

  test("the filter finds the faces by the Bruh's name, and a fruit by its own", async () => {
    await open();
    await type("bruh");
    assert.deepEqual(await desk.run(`${shown}.map((tile) => tile.dataset.icon)`), ["bruh", "bruh-sad", "bruh-dead", "bruh-wink", "bruh-happy", "bruh-asleep", "bruh-surprised"]);
    await desk.run(`(() => { const field = document.querySelector('[data-filter-input]'); field.value = ''; field.dispatchEvent(new Event('input', { bubbles: true })); })()`);
    await type("mangosteen");
    await desk.until(`${shown}.length === 1`);
    assert.deepEqual(await desk.run(`${shown}.map((tile) => tile.dataset.icon)`), ["mangosteen"]);
  });

  test("a face at work in an empty state is drawn at the size it is given", async () => {
    await open();
    await desk.click('a[href="#usage"]');
    await desk.until('document.getElementById("writing-one").offsetHeight');
    const face = `document.querySelector('#writing-one').closest('section').querySelector('[data-demo-preview] .icon-bruh-asleep\\\\/24')`;
    const box = await desk.run(`(() => { const r = ${face}.getBoundingClientRect(); return [r.width, r.height, getComputedStyle(${face}).maskImage.includes("viewBox='0 0 24 24'")]; })()`);
    assert.deepEqual(box, [40, 40, true]);
  });

  test("on the Colors page each fruit is drawn beside its color's name, in that color", async () => {
    await desk.open("/colors");
    for (const name of ["lychee", "persimmon", "durian", "pandan", "blueberry", "mangosteen", "dragonfruit", "rambutan", "longan"]) {
      const fruit = `document.querySelector('#${name} [class^="icon-${name}"]')`;
      const [width, height, masked, ink, heading, type] = await desk.run(`(() => { const style = getComputedStyle(${fruit}); const box = ${fruit}.getBoundingClientRect(); const name = getComputedStyle(document.querySelector('#${name}')); return [box.width, box.height, style.maskImage.includes("viewBox='0 0 40 40'"), style.backgroundColor, name.color, parseFloat(name.fontSize)]; })()`);
      assert.ok(masked, name);
      assert.ok(Math.abs(width - type) < 0.5 && Math.abs(height - width) < 0.01, `${name}'s fruit is ${width} by ${height} beside a name set at ${type}px`);
      const shade = await desk.run(`(() => { const probe = document.createElement('span'); probe.style.color = 'var(--color-${name}-700)'; document.body.append(probe); const color = getComputedStyle(probe).color; probe.remove(); return color; })()`);
      assert.equal(ink, shade, `${name}'s fruit is not in its color`);
      assert.notEqual(ink, heading);
    }
    const picture = await pictureIn(desk, `document.querySelector('#lychee [class^="icon-lychee"]')`);
    const ink = rgb(await desk.run(`(() => { const canvas = document.createElement('canvas'); const context = canvas.getContext('2d'); context.fillStyle = getComputedStyle(document.querySelector('#lychee [class^="icon-lychee"]')).backgroundColor; context.fillRect(0, 0, 1, 1); return 'rgb(' + [...context.getImageData(0, 0, 1, 1).data].slice(0, 3).join(', ') + ')'; })()`));
    assert.ok(near(picture, ink) > 200, "the lychee is not drawn in its color");
  });

  test("search finds a face, draws it from the page's own file, and Enter copies its class", async () => {
    await desk.open("/colors");
    await desk.run("localStorage.clear()");
    await desk.key("k", { meta: true });
    await desk.until(`document.querySelector('[data-search-dialog]')?.open`);
    await desk.type("bruh-wink");
    const row = `[...document.querySelectorAll('[data-search-results] [role="option"]')].find((option) => option.textContent.includes('bruh-wink'))`;
    await desk.until(row);
    await desk.until(`getComputedStyle(${row}.querySelector('[data-draw]')).maskImage.startsWith('url("data:image/svg+xml')`);
    assert.match(await desk.run(`getComputedStyle(${row}.querySelector('[data-draw]')).maskImage`), /viewBox='0 0 16 16'/);
    assert.deepEqual(await desk.run(fetchedTables), ["/icons/core.json"]);
    await desk.key("Enter");
    assert.equal(await desk.until("window.__copied.at(-1)"), "icon-bruh-wink");
  });

  test("arrows move through the grid, and Enter copies", async () => {
    await open();
    await desk.run(`document.getElementById('icon-magnifying-glass').focus()`);
    await desk.key("ArrowRight");
    assert.equal(await desk.run("document.activeElement.id"), "icon-house");
    await desk.key("ArrowDown");
    const below = await desk.run(`(() => { const from = document.getElementById('icon-house').getBoundingClientRect(); const to = document.activeElement.getBoundingClientRect(); return [document.activeElement.dataset.icon !== 'house', Math.abs(to.left - from.left) < 2, to.top > from.top]; })()`);
    assert.deepEqual(below, [true, true, true]);
    await desk.key("Home");
    assert.equal(await desk.run("document.activeElement.id"), "icon-magnifying-glass");
    await desk.key("Enter");
    assert.equal(await desk.until("window.__copied.at(-1)"), "icon-magnifying-glass/24");
    assert.deepEqual(await desk.run(`[...document.querySelectorAll('[data-page-main] [data-rove]')].filter((group) => !group.hidden).map((group) => group.querySelectorAll('[data-icon][tabindex="0"]').length)`), [1]);
  });

  test("F changes what Enter copies from the focused icon", async () => {
    await desk.open("/icons", { width: 1024 });
    await desk.click('[data-toolbar] [data-set-format="class"]');
    await desk.run('document.querySelector("#icon-archive").focus()');
    await desk.key("f");
    await desk.key("Enter");
    assert.equal(await desk.until("window.__copied.at(-1)"), '<span class="icon-archive/24"></span>');
    await desk.run("localStorage.clear()");
  });

  test("an icon's address opens the page on it and scrolls it into view", async () => {
    const inSight = `(() => { const box = document.activeElement.getBoundingClientRect(); return box.top >= 0 && box.bottom <= innerHeight; })()`;
    await desk.open("/colors");
    await desk.open("/icons#icon-magnifying-glass", { width: 1024, height: 600 });
    assert.equal(await desk.until("document.activeElement?.id"), "icon-magnifying-glass");
    assert.deepEqual(await desk.run(fetchedTables), []);
    await desk.run(`location.hash = '#icon-longan'`);
    assert.equal(await desk.until(`document.activeElement?.id === 'icon-longan' && document.activeElement.id`), "icon-longan");
    assert.equal(await desk.run(inSight), true, "the icon is focused out of sight");
  });

  test("an outline-only icon link clears incompatible filters", async () => {
    await open();
    await desk.click('[data-set-icon-style="fill"]');
    await desk.until(`${shown}.length === 46`);
    await type("heart");
    await desk.run("location.hash = '#icon-arrow-left'");
    await desk.until("document.activeElement.id === 'icon-arrow-left'");
    assert.equal(await desk.run(`${shown}.length`), 161);
    await desk.key("Enter");
    assert.deepEqual(await desk.run("window.__copied"), ["icon-arrow-left/24"]);
  });

  test("search finds a core icon, draws it, and Enter copies its class", async () => {
    await desk.open("/colors");
    await desk.run("localStorage.clear()");
    await desk.key("k", { meta: true });
    await desk.until(`document.querySelector('[data-search-dialog]')?.open`);
    await desk.type("magnifying");
    const row = `[...document.querySelectorAll('[data-search-results] [role="option"]')].find((option) => option.textContent.includes('magnifying-glass'))`;
    await desk.until(row);
    await desk.until(`getComputedStyle(${row}.querySelector('[data-draw]')).maskImage.startsWith('url("data:image/svg+xml')`);
    assert.match(await desk.run(`getComputedStyle(${row}.querySelector('[data-draw]')).maskImage`), /viewBox='0 0 16 16'/);
    assert.deepEqual(await desk.run(fetchedTables), ["/icons/core.json"]);
    assert.equal(await desk.run(`${row}.getAttribute('aria-selected')`), "true");
    await desk.key("Enter");
    assert.equal(await desk.until("window.__copied.at(-1)"), "icon-magnifying-glass");
  });

  test("in search, an icon's picture sits on the middle of its row, under the icon in the field", async () => {
    await desk.open("/colors");
    await desk.key("k", { meta: true });
    await desk.until(`document.querySelector('[data-search-dialog]')?.open`);
    await desk.type("magnifying");
    const row = `[...document.querySelectorAll('[data-search-results] [role="option"]')].find((option) => option.textContent.includes('magnifying-glass'))`;
    await desk.until(row);
    await desk.until(`getComputedStyle(${row}.querySelector('[data-draw]')).maskImage.startsWith('url("data:image/svg+xml')`);
    const [off, out] = await desk.run(`(() => { const option = ${row}; const picture = option.querySelector('[data-draw]').getBoundingClientRect(); const name = option.children[1].getBoundingClientRect(); const field = option.closest('[data-search-dialog]').querySelector('.palette-field [class*="icon-"]').getBoundingClientRect(); return [(picture.top + picture.bottom) / 2 - (name.top + name.bottom) / 2, picture.left - field.left]; })()`);
    assert.ok(Math.abs(off) <= 1, `the picture is ${off}px off the middle of the words beside it`);
    assert.equal(out, 0, `the picture starts ${out}px to the right of the icon in the field`);
  });

  test("in search, an icon whose drawing has not come shows nothing where it will be, not a block of ink", async () => {
    await desk.open("/colors", { block: ["*/icons/core.json"] });
    await desk.key("k", { meta: true });
    await desk.until(`document.querySelector('[data-search-dialog]')?.open`);
    await desk.type("magnifying");
    const row = `[...document.querySelectorAll('[data-search-results] [role="option"]')].find((option) => option.textContent.includes('magnifying-glass'))`;
    await desk.until(row);
    await desk.sleep(400);
    const place = `${row}.querySelector('[data-draw]')`;
    const [width, ink] = await desk.run(`[(${place}).getBoundingClientRect().width, getComputedStyle(${place}).color]`);
    assert.equal(width, 16);
    const picture = await pictureIn(desk, place);
    const painted = near(picture, rgb(await desk.run(`(() => { const probe = document.createElement('canvas').getContext('2d'); probe.fillStyle = ${JSON.stringify(ink)}; probe.fillRect(0, 0, 1, 1); return 'rgb(' + [...probe.getImageData(0, 0, 1, 1).data].slice(0, 3).join(', ') + ')'; })()`)));
    assert.ok(painted < picture.width * picture.height * 0.02, `${painted} of ${picture.width * picture.height} pixels are inked with no drawing to show`);
  });

  test("the size control works in a browser that refuses to store anything", async () => {
    const { identifier } = await desk.send("Page.addScriptToEvaluateOnNewDocument", { source: `Object.defineProperty(window, "localStorage", { configurable: true, get() { throw new DOMException("refused", "SecurityError"); } });` });
    try {
      await desk.open("/icons");
      assert.equal(await desk.run(`(() => { try { return typeof localStorage; } catch { return "refused"; } })()`), "refused");
      await desk.click('[data-set-icon-size="24"]');
      await desk.until(`document.querySelector('#icon-copy [data-draw]').dataset.draw === '24'`);
      assert.deepEqual(await desk.run(`[...document.querySelectorAll('[data-set-icon-size]')].map((button) => button.getAttribute('aria-pressed'))`), ["false", "false", "true"]);
      await desk.click('[data-set-icon-size="16"]');
      await desk.until(`document.querySelector('#icon-copy [data-draw]').dataset.draw === '16'`);
    } finally {
      await desk.send("Page.removeScriptToEvaluateOnNewDocument", { identifier });
    }
  });

  test("a size that can't be fetched leaves the control on the size that is drawn, and says so beside it", async () => {
    await desk.open("/icons", { block: ["*/icons/core.json"] });
    await desk.run("localStorage.clear()");
    await desk.open("/icons", { block: ["*/icons/core.json"] });
    await desk.click('[data-set-icon-size="20"]');
    await desk.until(`document.querySelector('[data-icon-size-failed]')?.hidden === false`);
    assert.deepEqual(await desk.run(`[...document.querySelectorAll('[data-set-icon-size]')].map((button) => button.getAttribute('aria-pressed'))`), ["false", "false", "true"]);
    assert.equal(await desk.run(`document.querySelector('#icon-copy [data-draw]').dataset.draw`), "24");
    assert.equal(await desk.run(`document.querySelector('[data-icon-size-failed]').getAttribute('role')`), "alert");
    assert.equal(await desk.run(`localStorage.getItem('bruhs-icon-size')`), null);
    const gap = await desk.run(`(() => { const said = document.querySelector('[data-icon-size-failed]').getBoundingClientRect(); const control = document.querySelector('[data-icon-sizes]').getBoundingClientRect(); return [said.width > 0, said.top >= 0 && said.bottom <= innerHeight, Math.abs(said.top - control.top) < 80]; })()`);
    assert.deepEqual(gap, [true, true, true]);
  });

  test("a size utility on an icon wins, in either order, and an icon in a narrow row keeps its size", async () => {
    await open();
    const widths = await desk.run(`(() => {
      const host = document.createElement('div');
      host.innerHTML = '<span class="icon-copy size-6"></span><span class="size-6 icon-copy/20"></span><div style="display:flex;width:40px"><span class="icon-copy"></span><span style="white-space:nowrap">a label far too long for its row</span></div><span class="icon-copy hidden"></span>';
      document.body.append(host);
      const out = [...host.querySelectorAll('[class*="icon-"]')].map((icon) => icon.getBoundingClientRect().width);
      host.remove();
      return out;
    })()`);
    assert.deepEqual(widths, [24, 24, 16, 0]);
  });

  test("collection and size choices stay in sight on a narrow touch screen at double text size", async () => {
    await open({ width: 320, height: 800, touch: true });
    const clipped = await desk.run(`document.documentElement.style.fontSize = "200%";
      [...document.querySelectorAll("[data-filter-scope], [data-set-icon-size]")].filter(button => {
        const box = button.getBoundingClientRect();
        const parent = button.parentElement.getBoundingClientRect();
        return box.width < 44 || box.left < Math.max(0, parent.left) || box.right > Math.min(innerWidth, parent.right);
      }).map(button => button.innerText)`);
    assert.deepEqual(clipped, []);
  });

  test("a brand preview on a small touch screen offers only supported options", async () => {
    await open({ width: 320, height: 700, touch: true });
    for (const selector of ["[data-preview-mode]", '[data-filter-scope="brand"]', "#icon-bruh"]) await desk.click(selector, { touch: true });
    await desk.until('document.querySelector("[data-icon-preview]").open && !document.querySelector("[data-preview-options]").hidden');
    assert.equal(await desk.run(`document.querySelector('[data-preview-row="swift"]').hidden && document.querySelector('[data-preview-styles]').hidden`), true);
    assert.equal(await desk.run(`document.querySelector('[data-icon-preview]').scrollWidth <= document.querySelector('[data-icon-preview]').clientWidth`), true);
    await desk.click('[data-preview-row="class"] button', { touch: true });
    assert.deepEqual(await desk.run("window.__copied"), ["icon-bruh/24"]);
    await desk.click('[aria-label="Close preview"]', { touch: true });
    assert.equal(await desk.run("document.querySelector('[data-icon-preview]').open"), false);
  });

  test("on a phone every tile is large enough to press, and the page does not scroll sideways", async () => {
    await desk.open("/icons", { width: 390, height: 844, touch: true });
    const [small, wide] = await desk.run(`[${shown}.filter((tile) => { const box = tile.getBoundingClientRect(); return box.width < 44 || box.height < 44; }).length, document.documentElement.scrollWidth - document.documentElement.clientWidth]`);
    assert.equal(small, 0);
    assert.equal(wide, 0);
    const control = await desk.run(`(() => { const size = document.querySelector('[data-set-icon-size="20"]'); size.scrollIntoView({ block: "center" }); const box = size.getBoundingClientRect(); return [box.width >= 44, ...[-21.9, 21.9].map((by) => document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2 + by) === size)]; })()`);
    assert.deepEqual(control, [true, true, true]);
  });
});

describe("an icon in forced colors", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch({ args: ["--force-high-contrast"] });
  });
  after(() => desk?.close());

  const pictureOf = (selector) => pictureIn(desk, `document.querySelector(${JSON.stringify(selector)})`);

  test("is still drawn, in the color the system gives the text around it", async () => {
    await desk.open("/icons");
    assert.equal(await desk.run("matchMedia('(forced-colors: active)').matches"), true, "this Chrome is not forcing colors, so this proves nothing");
    for (const [selector, parent] of [["[data-demo-preview] .btn-outline .icon-copy", "[data-demo-preview] .btn-outline"], ["#icon-copy [data-draw]", "#icon-copy"]]) {
      await desk.run(`location.hash = "${selector.startsWith("[data-demo") ? "usage" : "library"}"`);
      await desk.until(`document.querySelector(${JSON.stringify(selector)}).offsetWidth`);
      const [text, ground] = await desk.run(`[getComputedStyle(document.querySelector(${JSON.stringify(parent)})).color, getComputedStyle(document.body).backgroundColor]`);
      const picture = await pictureOf(selector);
      const ink = near(picture, rgb(text));
      assert.ok(ink > picture.width * picture.height * 0.08, `${selector} has ${ink} pixels of the text's color ${text} out of ${picture.width * picture.height}`);
      assert.notDeepEqual(rgb(text), rgb(ground), "the text is the color of the page, so this proves nothing");
    }
  });

  test("with a color class of its own, takes the color forced on the text around it", async () => {
    await desk.open("/icons?contrast#usage");
    const selector = "[data-demo-preview] .icon-check.text-status-normal";
    const [fill, text, ground] = await desk.run(`(() => { const icon = document.querySelector(${JSON.stringify(selector)}); return [getComputedStyle(icon).backgroundColor, getComputedStyle(icon.parentElement).color, getComputedStyle(document.body).backgroundColor]; })()`);
    assert.deepEqual(rgb(fill), rgb(text), `the icon is filled with ${fill}, and the system gave the text around it ${text}`);
    assert.notDeepEqual(rgb(text), rgb(ground), "the text is the color of the page, so this proves nothing");
    const picture = await pictureOf(selector);
    const ink = near(picture, rgb(text));
    assert.ok(ink > picture.width * picture.height * 0.04, `the check has ${ink} pixels of the text's color ${text} out of ${picture.width * picture.height}`);
  });
});
