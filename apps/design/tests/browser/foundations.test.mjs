// Foundations share a compact frame. Each reference keeps its own inspection and copy flows.
import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";

const skip = findChrome() ? false : "no Chrome on this machine: set CHROME_PATH to run the browser tests";
const visible = (selector) => `[...document.querySelectorAll('${selector}')].filter(item => item.checkVisibility())`;
const matches = visible("[data-rove] [data-filter]:not([data-dimmed])");

describe("Foundations", { skip }, () => {
  let desk;
  before(async () => { desk = await launch(); });
  after(() => desk?.close());

  test("the first three color bands and all five families fit on desktop and phone", async () => {
    for (const width of [1280, 390]) {
      for (const [path, selector, count] of [["/colors", "[data-band]", 3], ["/typography", "[aria-labelledby=families-name] [data-specimen]", 5]]) {
        await desk.open(path, { width, height: 800, touch: width === 390 });
        const shown = await desk.run(`${visible(selector)}.filter(item => item.getBoundingClientRect().bottom <= innerHeight).length`);
        assert.ok(shown >= count, `${path} at ${width}px shows ${shown}`);
      }
    }
  });

  test("a color search keeps the scale intact and supports typos, scope changes and keyboard navigation", async () => {
    await desk.open("/colors");
    await desk.key("/");
    await desk.type("oragne 500");
    await desk.until('document.querySelector("[data-token-similar]").checkVisibility()');
    assert.deepEqual(await desk.run(`${matches}.map(item => item.id)`), ["persimmon-500"]);
    assert.equal(await desk.run(`${visible("[data-shade]")}.length`), 11);
    await desk.key("ArrowDown");
    assert.equal(await desk.run("document.activeElement.id"), "persimmon-500");
    await desk.click("[data-token-scope=neutrals]");
    assert.equal(await desk.run('document.querySelector("[data-token-empty]").checkVisibility()'), true);
    await desk.click("[data-token-reset]");
    assert.equal(await desk.run(`${matches}.length`), 99);
    assert.equal(await desk.run('document.activeElement.matches("[data-filter-input]")'), true);
    await desk.type("#da7825");
    assert.deepEqual(await desk.run(`${matches}.map(item => item.id)`), ["persimmon-500"]);
  });

  test("a shade preview leaves the clipboard alone and closes when filtered out", async () => {
    await desk.open("/colors", { width: 390, height: 800, touch: true });
    await desk.click("[data-shade-preview]", { touch: true });
    await desk.click("#lychee-500", { touch: true });
    assert.equal(await desk.run(`${visible("[data-shade-panel] [data-format]")}.length`), 5);
    assert.deepEqual(await desk.run("window.__copied"), []);
    await desk.click("[data-token-scope=neutrals]", { touch: true });
    assert.equal(await desk.run(`${matches}.length`), 22);
    assert.equal(await desk.run('document.querySelector("#lychee-500").getAttribute("aria-expanded")'), "false");
    await desk.click("[data-shade-preview]", { touch: true });
    await desk.click("#longan-100", { touch: true });
    assert.equal(await desk.until("window.__copied.at(-1)"), "bg-longan-100");
  });

  test("a contents link reveals a hidden band even on a repeat visit", async () => {
    await desk.open("/colors");
    for (let visit = 0; visit < 2; visit++) {
      await desk.click("[data-token-scope=neutrals]");
      await desk.click('[data-contents] a[href="#persimmon"]');
      await desk.until('document.querySelector("#persimmon").checkVisibility() && location.hash === "#persimmon"');
      await desk.until('document.querySelector("#persimmon").getBoundingClientRect().top >= document.querySelector("[data-toolbar]").getBoundingClientRect().bottom');
    }
  });

  test("the tester edits both collections and keeps the sample while searching the scale", async () => {
    await desk.open("/typography");
    await desk.click("[data-token-scope=scale]");
    await desk.click("[data-type-tester]");
    await desk.type("Build 12");
    assert.equal(await desk.run(`${matches}.length`), 20);
    await desk.click("[data-filter-input]");
    await desk.type("caption");
    assert.deepEqual(await desk.run(`${matches}.map(item => item.id)`), ["text-label-sm"]);
    await desk.key("Escape");
    await desk.click("[data-token-scope=families]");
    assert.equal(await desk.run(`${matches}.length`), 5);
    assert.equal(await desk.run('[...document.querySelectorAll("[data-specimen]")].every(item => item.textContent === "Build 12")'), true);
    await desk.click("[data-set-format=variable]");
    await desk.click("#font-argon [data-specimen]");
    assert.equal(await desk.until("window.__copied.at(-1)"), "var(--font-argon)");
    await desk.open("/typography");
    assert.equal(await desk.run('document.querySelector("[data-type-tester]").value'), "Build 12");
    assert.deepEqual(desk.logs, []);
  });

  test("Roles groups every role section separately from tones and reveals filtered links", async () => {
    await desk.open("/roles");
    await desk.click("[data-token-scope=roles]");
    assert.equal(await desk.run(`${matches}.some(item => item.id === "scrollbar")`), true);
    assert.equal(await desk.run(`${matches}.some(item => item.id.startsWith("tone-"))`), false);
    await desk.click("[data-token-scope=tones]");
    assert.equal(await desk.run(`${matches}.length`), 12);
    await desk.click("[data-filter-input]");
    await desk.type("critcial");
    await desk.until('document.querySelector("[data-token-similar]").checkVisibility()');
    assert.ok(await desk.run(`${matches}.some(item => item.id === "tone-critical")`));
    await desk.click('[data-contents] a[href="#surfaces"]');
    await desk.until('document.querySelector("#canvas").checkVisibility()');
    assert.equal(await desk.run('document.querySelector("[data-filter-input]").value'), "");
  });

  test("Motion keeps the curve, slider and playback controls beside a filtered easing", async () => {
    await desk.open("/motion", { width: 390, touch: true });
    await desk.click("[data-token-scope=easings]", { touch: true });
    await desk.click("[data-filter-input]", { touch: true });
    await desk.type("exit");
    assert.deepEqual(await desk.run(`${matches}.map(item => item.id)`), ["ease-exit"]);
    const row = "[data-motion]:has(#ease-exit)";
    await desk.click(row + " [data-motion-play]", { touch: true });
    assert.equal(await desk.run(`document.querySelector("${row} [data-motion-scrub]").value`), "100");
    await desk.run(`document.querySelector("${row} [data-motion-scrub]").focus()`);
    await desk.key("ArrowLeft");
    assert.equal(await desk.run(`document.querySelector("${row} [data-motion-scrub]").value`), "99");
    await desk.click("[data-token-scope=enter-and-leave]", { touch: true });
    await desk.click("[data-filter-input]", { touch: true });
    await desk.key("Escape");
    assert.equal(await desk.run(`${matches}.length`), 8);
    assert.equal(await desk.run(`${visible("[data-enter-play]")}.length`), 4);
  });

  test("radius previews filter and copy as one row, including with no collection tabs", async () => {
    await desk.open("/radius");
    await desk.click("[data-set-format=value]");
    await desk.click("[data-filter-input]");
    await desk.type("8px");
    assert.deepEqual(await desk.run(`${matches}.map(item => item.id)`), ["rounded-grape"]);
    await desk.click("#rounded-grape .aspect-square");
    assert.equal(await desk.until("window.__copied.at(-1)"), "0.5rem");
    await desk.click("[data-filter-input]");
    await desk.type("zzz");
    await desk.click("[data-token-reset]");
    assert.equal(await desk.run(`${matches}.length`), 6);
  });

  test("Appearance changes the samples without changing the site", async () => {
    await desk.open("/appearance", { width: 390, touch: true });
    const samples = `${visible("[data-appearances] > [data-theme]")}.map(el => el.dataset.theme + "/" + el.dataset.contrast)`;
    const site = "document.documentElement.dataset.theme";
    const initial = await desk.run(site);
    assert.deepEqual(await desk.run(samples), ["dark/standard", "light/standard"]);
    await desk.click("[data-preview-theme=light]", { touch: true });
    await desk.click("[data-preview-contrast]", { touch: true });
    assert.deepEqual(await desk.run(samples), ["light/more"]);
    await desk.click("[data-preview-theme=both]", { touch: true });
    assert.deepEqual(await desk.run(samples), ["dark/more", "light/more"]);
    assert.equal(await desk.run(site), initial);
  });

  test("short references start with examples and expose the responsive spacing classes and surface classes", async () => {
    for (const route of ["surfaces", "spacing", "elevation"]) {
      await desk.open("/" + route, { width: 390, height: 800, touch: true });
      assert.equal(await desk.run('document.querySelector("[data-filter-input]")'), null);
      assert.ok(await desk.run('document.querySelector("[data-heading]").getBoundingClientRect().top < 150'));
      if (route === "spacing") {
        await desk.click("[data-rove] [role=row]:last-child button", { touch: true });
        assert.equal(await desk.until("window.__copied.at(-1)"), "gap-12 md:gap-16");
      }
      if (route === "elevation") {
        await desk.click('[data-copy-text="surface-card"]', { touch: true });
        assert.equal(await desk.until("window.__copied.at(-1)"), "surface-card");
      }
    }
    assert.deepEqual(desk.logs, []);
  });
});
