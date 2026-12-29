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

  test("opening a shade keeps its formats and contrast samples inside the page at double text size", async () => {
    for (const width of [320, 390, 1280]) {
      await desk.open("/colors", { width, height: 844, touch: true });
      await desk.run('document.documentElement.style.fontSize = "200%"');
      await desk.click("#dragonfruit-500", { touch: true });
      await desk.until('document.querySelector("#dragonfruit-500").getAttribute("aria-expanded") === "true"');
      const fits = await desk.run(`(() => {
        const page = document.querySelector("[data-page-scroll]");
        const panel = document.querySelector("[data-shade-panel]:not([hidden])");
        return page.scrollWidth <= page.clientWidth && panel.scrollWidth <= panel.clientWidth;
      })()`);
      assert.ok(fits, `at ${width}px`);
    }
  });

  test("Show and Copy stay separate when the text doubles on a phone", async () => {
    for (const path of ["/forms", "/pixel-art", "/start"]) {
      await desk.open(path, { width: 390, height: 844, touch: true });
      const rows = await desk.run(`document.documentElement.style.fontSize = "200%";
        [...document.querySelectorAll("[data-demo] details:has([data-scroll]), [data-snippet] details")].map(details => {
          const show = details.querySelector("summary").getBoundingClientRect();
          const copy = details.parentElement.querySelector("[data-copy-text]").getBoundingClientRect();
          return show.width > 0 && copy.width > 0 && (show.right <= copy.left || show.bottom <= copy.top);
        })`);
      assert.ok(rows.length && rows.every(Boolean), path);
    }
  });

  test("navigation examples keep the links and order count inside their panels at double text size", async () => {
    await desk.open("/navigation", { width: 320, height: 844, touch: true });
    await desk.run('document.documentElement.style.fontSize = "200%"');
    for (const name of ["Example", "Shop"]) {
      const panel = `document.querySelector('[data-demo-preview] nav[aria-label="${name}"]').closest("[data-demo]")`;
      assert.ok(await desk.run(`${panel}.scrollWidth <= ${panel}.clientWidth`), name);
    }
  });

  test("the shortcuts close button fits a phone at double text size", async () => {
    await desk.open("/colors", { width: 390, height: 844, touch: true });
    await desk.run('document.documentElement.style.fontSize = "200%"');
    await desk.key("?");
    const dialog = 'document.querySelector("[data-keys-dialog]")';
    await desk.until(`${dialog}.open && ${dialog}.getAnimations().length === 0`);
    assert.ok(await desk.run(`${dialog}.scrollWidth <= ${dialog}.clientWidth`));
    await desk.click("[data-keys-dialog] button", { touch: true });
    await desk.until(`!${dialog}.open`);
  });

  test("the header and icon sizes fit a touch screen at double text size", async () => {
    for (const width of [390, 1024, 1280]) {
      await desk.open("/icons", { width, height: 900, touch: true });
      const [need, room] = await desk.run(`document.documentElement.style.fontSize = "200%";
        [document.documentElement.scrollWidth, document.documentElement.clientWidth]`);
      assert.ok(need <= room, `icons needs ${need}px at ${width}px`);
      if (width >= 1024) {
        const fits = await desk.run(`(() => {
          const button = document.querySelector("[data-header] [data-open-search]");
          return button.clientWidth >= button.scrollWidth && button.clientWidth >= 44;
        })()`);
        assert.ok(fits, `Search fits at ${width}px`);
      }
    }
  });

  test("reference rows stack when enlarged sidebars leave too little room for columns", async () => {
    for (const [path, selector] of [["/roles", "#canvas"], ["/script", "[data-script-row]"], ["/surfaces", '[aria-labelledby="divided-grid-name"] ul']]) {
      await desk.open(path, { width: 1280 });
      const layout = () => desk.run(`(() => {
        const cells = [...document.querySelector('${selector}').children].map(cell => cell.getBoundingClientRect());
        return {
          stacked: cells.slice(1).every((cell, i) => cell.top >= cells[i].bottom),
          across: cells.slice(1).every((cell, i) => cell.left >= cells[i].right),
          rail: document.querySelector("aside").checkVisibility(),
          fold: document.querySelector("[data-contents-inline]").checkVisibility(),
        };
      })()`);
      assert.deepEqual(await layout(), { stacked: false, across: true, rail: true, fold: false }, path);
      await desk.run('document.documentElement.style.fontSize = "200%"');
      assert.deepEqual(await layout(), { stacked: true, across: false, rail: false, fold: true }, path);
    }
  });

  test("static examples keep labels and controls inside the figure at double text size", async () => {
    for (const path of ["/buttons", "/forms", "/writing"]) {
      await desk.open(path, { width: 320, touch: true });
      const fits = await desk.run(`(() => {
        document.documentElement.style.fontSize = "200%";
        const figures = [...document.querySelectorAll("[data-pair] figure")];
        return figures.length >= 2 && figures.every(figure => figure.scrollWidth <= figure.clientWidth &&
          [...figure.querySelectorAll("button")].every(button => button.scrollWidth <= button.clientWidth));
      })()`);
      assert.ok(fits, path);
    }
  });

  test("the missing page keeps both its default and suggested links inside a narrow screen", async () => {
    for (const [path, target] of [["/404", "/"], ["/destructive-actionz", "/destructive-actions"]]) {
      await desk.open(path, { width: 320, touch: true });
      await desk.until(`document.querySelector("[data-not-found-action]").pathname === "${target}"`);
      assert.ok(await desk.run(`(() => {
        document.documentElement.style.fontSize = "200%";
        const link = document.querySelector("[data-not-found-action]");
        const rect = link.getBoundingClientRect();
        return rect.left > 0 && rect.right < innerWidth && link.scrollWidth <= link.clientWidth;
      })()`), path);
    }
  });

  test("a wrapped section title keeps its link alongside the words", async () => {
    await desk.open("/bruhs", { width: 390, touch: true });
    assert.ok(await desk.run(`(() => {
      const heading = document.querySelector("#expressions-and-palettes");
      const title = heading.firstElementChild.getBoundingClientRect();
      const link = heading.querySelector("a").getBoundingClientRect();
      return link.left >= title.right && link.top < title.bottom && link.bottom > title.top;
    })()`));
  });

  for (const [width, size] of [[1280, 200], [390, 200], [320, 150], [320, 200]]) {
    test(`no page scrolls sideways at ${width}px with text at ${size}%`, async () => {
      const wide = [];
      for (const page of pages) {
        await desk.open(page.path, { width, height: 900 });
        const overflow = await desk.run(`(() => {
          document.documentElement.style.fontSize = "${size}%";
          const scroller = document.querySelector("[data-page-scroll]");
          return Math.max(document.documentElement.scrollWidth - document.documentElement.clientWidth, scroller.scrollWidth - scroller.clientWidth);
        })()`);
        if (overflow > 0) wide.push(`${page.path} overflows by ${overflow}px`);
      }
      assert.deepEqual(wide, []);
    });
  }
});
