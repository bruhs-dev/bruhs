// A page whose text alone is made larger, as a browser's font size setting does: nothing may need a sideways scroll.
// Run with: pnpm run build && pnpm run test:browser
import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { pages } from "../../src/site/pages.ts";
import { findChrome, launch } from "./drive.mjs";

const skip = findChrome() ? false : "no Chrome on this machine: set CHROME_PATH to run the browser tests";

describe("with larger text", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  test("a band's name on Colors is the size its type role gives it, until the text is enlarged past the window", async () => {
    for (const width of [1280, 390]) {
      await desk.open("/colors", { width, height: 900 });
      const [name, role] = JSON.parse(await desk.run(`(() => { const probe = document.createElement("p"); probe.className = "text-display-sm"; document.body.append(probe); const size = (element) => getComputedStyle(element).fontSize; const both = JSON.stringify([size(document.getElementById("persimmon")), size(probe)]); probe.remove(); return both; })()`));
      assert.equal(name, role, `at ${width}px`);
    }
  });

  for (const [width, size] of [[1280, 200], [390, 200], [320, 150]]) {
    test(`no page scrolls sideways at ${width}px with text at ${size}%`, async () => {
      const wide = [];
      for (const page of pages) {
        await desk.open(page.path, { width, height: 900 });
        const [need, room] = JSON.parse(await desk.run(`document.documentElement.style.fontSize = "${size}%"; JSON.stringify([document.documentElement.scrollWidth, document.documentElement.clientWidth])`));
        if (need > room) wide.push(`${page.path} is ${need}px wide`);
      }
      assert.deepEqual(wide, []);
    });
  }
});
