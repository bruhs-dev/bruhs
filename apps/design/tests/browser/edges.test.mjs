// Where things start, from the window's left edge: the header, the sidebar, the bar of keys and the page between them, and
// what a demo sets back. Run with: pnpm run build && pnpm run test:browser
import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";

const skip = findChrome() ? false : "no Chrome on this machine: set CHROME_PATH to run the browser tests";

describe("one left edge", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  /** Fails unless all of these start on one line: the first word in each of `words`, and the box of each of `boxes`. */
  const lineUp = async (words, boxes = []) => {
    const got = JSON.parse(
      await desk.run(`(() => {
        const find = (selector) => document.querySelector(selector) ?? (() => { throw new Error("Nothing matches " + selector); })();
        const wordOf = (item) => {
          // A walker's own filter is a callback, which a page with its script off won't run.
          const texts = document.createTreeWalker(item, NodeFilter.SHOW_TEXT);
          let text = texts.nextNode();
          while (!text.data.trim()) text = texts.nextNode();
          const range = document.createRange();
          range.setStart(text, text.data.search(/\\S/));
          range.setEnd(text, text.data.length);
          return range;
        };
        return JSON.stringify([...${JSON.stringify(words)}.map((selector) => [selector, wordOf(find(selector))]), ...${JSON.stringify(boxes)}.map((selector) => [selector, find(selector)])].map(([selector, item]) => [selector, item.getBoundingClientRect()]).map(([selector, box]) => [selector, box.width > 0 ? Math.round(box.left * 10) / 10 : "not shown"]));
      })()`),
    );
    assert.deepEqual(got, got.map(([selector]) => [selector, got[0][1]]));
    assert.equal(typeof got[0][1], "number");
  };

  test("on a wide window the brand and the first key at the foot stand over the sidebar's words, and the search field over the page's", async () => {
    await desk.open("/buttons", { width: 1440, height: 900 });
    await lineUp([".sidebar-heading", ".sidebar-item"], ["[data-header] svg", '[data-key-bar] [data-keys-for="pages"] .kbd']);
    await lineUp(["[data-page-main] h1", "[data-page-main] h2", "[data-page-main] section > p"], ["[data-open-search]", "[data-page-main] [data-demo]"]);
  });

  for (const width of [390, 768]) {
    test(`at ${width}px the brand and the list of pages at the foot start where the page's words do`, async () => {
      // The list is there for a browser with no script.
      await desk.open("/buttons", { width, height: 900, script: false });
      await lineUp(["[data-page-main] h1", "[data-page-main] h2", "[data-page-main] section > p", "#pages p", "#pages a"], ["[data-phone-header] svg"]);
    });
  }

  test("a table in long text starts where the text does, on a phone too", async () => {
    for (const width of [1440, 390]) {
      await desk.open("/start", { width, height: 900 });
      await lineUp(["[data-page-main] h1", "[data-page-main] section h3", "[data-page-main] .prose table th", "[data-page-main] .prose table tbody td"]);
    }
  });

  test("on a phone the size of an icon starts where the filter over it does", async () => {
    await desk.open("/icons", { width: 390, height: 900 });
    await lineUp(["[data-page-main] h1", "#icon-size"], ["[data-filter-input]"]);
  });

  test("a breadcrumb, a list and a table that are set back start where the words around them do", async () => {
    await desk.open("/spacing");
    const demo = "section:has(> #left-edge) [data-demo-preview]";
    await lineUp([`${demo} h3`, `${demo} .breadcrumb a`, `${demo} .list-row`, `${demo} th`, `${demo} td`]);
  });
});
