// What long text does around the things an author puts in it: a component, a block inside a list item, a word too
// long for its line. Run with: pnpm run build && pnpm run test:browser
import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";

const skip = findChrome() ? false : "no Chrome on this machine: set CHROME_PATH to run the browser tests";

describe("long text, in a browser", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
    await desk.open("/typography");
  });
  after(() => desk?.close());

  /**
   * Puts markup into the page, reads from it with an expression that is given the host element as `host`, and takes it
   * out again. The host is 358px wide: the text column of a phone.
   */
  async function inPage(markup, expression) {
    return JSON.parse(
      await desk.run(`(() => {
        const host = document.createElement('div');
        host.style.cssText = 'position:absolute;left:0;top:0;width:358px';
        host.innerHTML = ${JSON.stringify(markup)};
        document.body.append(host);
        const px = (value) => Number.parseFloat(value);
        const style = (selector) => getComputedStyle(host.querySelector(selector));
        try { return JSON.stringify((${expression})(host, style, px)); } finally { host.remove(); }
      })()`),
    );
  }

  test("a button that is a link looks inside long text as it does outside", async () => {
    const read = `(host, style) => ['[data-in]', '[data-out]'].map((selector) => { const s = style(selector); return [s.color, s.backgroundColor, s.textDecorationLine]; })`;
    const [inside, outside] = await inPage('<div class="prose"><p><a data-in class="btn btn-primary" href="#">Get started</a></p></div><p><a data-out class="btn btn-primary" href="#">Get started</a></p>', read);
    assert.deepEqual(inside, outside);
    // A plain link still takes the look of a link.
    const [plain] = await inPage('<div class="prose"><p><a data-in href="#">Read on</a></p></div><p data-out></p>', read);
    assert.equal(plain[2], "underline");
    assert.notEqual(plain[0], inside[0]);
  });

  test("a list that is a component keeps its own shape inside long text", async () => {
    const read = `(host, style) => ['[data-in]', '[data-out]'].map((selector) => { const s = style(selector); return [s.display, s.flexDirection, s.listStyleType, s.paddingLeft, s.rowGap, s.maxWidth]; })`;
    const [inside, outside] = await inPage('<div class="prose"><ul data-in class="segmented"><li class="segmented-item">Day</li><li class="segmented-item">Week</li></ul></div><ul data-out class="segmented"><li class="segmented-item">Day</li><li class="segmented-item">Week</li></ul>', read);
    assert.deepEqual(inside, outside);
    // A plain list is still a list of the text.
    const [plain] = await inPage('<div class="prose"><ul data-in><li>One</li></ul></div><p data-out></p>', read);
    assert.deepEqual(plain.slice(1, 3), ["column", "disc"]);
  });

  test("a small answer keeps to three sizes, wherever its code is", async () => {
    const markup = `<div class="prose prose-sm"><h1>One <code>a</code></h1><h2>Two <code>b</code></h2><h3>Three <code>c</code></h3><h4>Four <code>d</code></h4>
      <p>Text <code>e</code></p><ul><li>Item <code>f</code></li></ul><blockquote>Quote <code>g</code></blockquote><pre><code>h</code></pre>
      <table><thead><tr><th>Head <code>i</code></th></tr></thead><tbody><tr><td>Cell <code>j</code></td></tr></tbody></table></div>`;
    const sizes = await inPage(markup, `(host) => [...host.querySelectorAll('.prose *')].map((element) => getComputedStyle(element).fontSize)`);
    assert.deepEqual([...new Set(sizes)].sort(), ["12px", "14px", "18px"]);
  });

  test("a block inside a list item or a quote keeps a space of its own, smaller than the text's", async () => {
    // The small size, where the space between the text's own blocks is 16px.
    const markup = `<div class="prose prose-sm">
      <p>Do this.</p>
      <ol data-loose>
        <li><span>Run it</span><div data-after-words class="code-block">pnpm dev</div><span>and wait.</span></li>
        <li><p data-first>One paragraph.</p><p data-second>And another.</p></li>
        <li>Then this<pre data-pre><code>ls</code></pre></li>
      </ol>
      <ul data-tight><li>One</li><li>Two</li></ul>
      <blockquote><p data-quote-first>A quote.</p><p data-quote-second>Its second paragraph.</p></blockquote>
    </div>`;
    const got = await inPage(
      markup,
      `(host, style, px) => ({
        top: px(style('.prose > ol').marginTop),
        afterWords: [px(style('[data-after-words]').marginTop), px(style('[data-after-words]').marginBottom)],
        first: px(style('[data-first]').marginTop),
        second: px(style('[data-second]').marginTop),
        pre: px(style('[data-pre]').marginTop),
        loose: px(style('[data-loose]').rowGap),
        tight: px(style('[data-tight]').rowGap),
        quote: [px(style('[data-quote-first]').marginTop), px(style('[data-quote-second]').marginTop)],
        // What is seen: from the foot of the words to the head of the block under them.
        seen: host.querySelector('[data-after-words]').getBoundingClientRect().top - host.querySelector('[data-loose] span').getBoundingClientRect().bottom,
      })`,
    );
    assert.equal(got.top, 16, "the text's own blocks are not 16px apart, so the rest proves nothing");
    assert.deepEqual(got.afterWords, [8, 8], "a block after bare words in a list item");
    assert.equal(got.first, 0, "the first paragraph of a list item");
    assert.equal(got.second, 8, "the second paragraph of a list item");
    assert.equal(got.pre, 8, "a pre in a list item");
    assert.deepEqual(got.quote, [0, 8], "the paragraphs of a quote");
    // A list whose items hold blocks sets them further apart than the blocks inside them, and a plain list stays close.
    assert.equal(got.loose, 12);
    assert.equal(got.tight, 7);
    assert.ok(got.seen >= 6, `a block sits ${got.seen}px under the words above it`);
  });

  test("a long name in code breaks at the end of its line, outside long text too", async () => {
    const [wide, room] = await inPage(`<p>Import it from <code class="code-inline">${"@bruhs/theme/icons".repeat(4)}</code>.</p>`, `(host) => [host.scrollWidth, host.clientWidth]`);
    assert.ok(wide <= room, `the line is ${wide}px wide in ${room}px`);
  });

  test("a table's first column starts where the text does, a heading where its column does, and one Markdown aligns stays aligned", async () => {
    const got = await inPage('<div class="prose"><table><thead><tr><th>Piece</th><th align="right">Size</th></tr></thead><tbody><tr><td>A long enough cell</td><td align="right">12</td></tr></tbody></table></div>', '(host) => [...host.querySelectorAll("th")].map((cell) => { const range = document.createRange(); range.selectNodeContents(cell); const words = range.getBoundingClientRect(); const box = cell.getBoundingClientRect(); return [Math.round(words.left - box.left), Math.round(box.right - words.right)]; })');
    assert.equal(got[0][0], 0, "the first heading does not start where the text around the table does");
    assert.equal(got[1][1], 14, "the heading Markdown set to the right is not there");
  });

  test("a link in a table's first column keeps its whole focus ring, inside the box that scrolls", async () => {
    // The box cuts off what is drawn past its edge, and the column's words start where the text around it does.
    // Chrome without a window has no focus, and so no ring, before its first key.
    await desk.key("Tab");
    for (const [dir, side] of [["ltr", "left"], ["rtl", "right"]]) {
      const [ring, room, words, text] = await inPage(
        `<div class="prose" dir="${dir}"><p>Text</p><div data-scroll><table><tbody><tr><td><a href="#row">Row</a></td></tr></tbody></table></div></div>`,
        `(host, style, px) => { const link = host.querySelector("a"); link.focus({ focusVisible: true }); const edge = (item) => { const range = document.createRange(); range.selectNodeContents(host.querySelector(item)); return range.getBoundingClientRect().${side}; }; const { outlineStyle, outlineWidth, outlineOffset } = style("a"); return [outlineStyle === "none" ? 0 : px(outlineWidth) + px(outlineOffset), Math.abs(edge("a") - host.querySelector("[data-scroll]").getBoundingClientRect().${side}), edge("a"), edge("p")]; }`,
      );
      assert.ok(ring > 0, "the link drew no ring");
      assert.ok(room >= ring, `${dir}: the ring reaches ${ring}px past the words, and the box ends ${room}px past them`);
      assert.equal(words, text, `${dir}: the words don't start where the text does`);
    }
  });

  test("a table whose cells span rows keeps each column's words on one line", async () => {
    // Under a cell that spans rows, the first cell in the markup is in the second column.
    const got = await inPage('<div class="prose"><table><tbody><tr><td rowspan="2">Apps</td><td>Xcode</td></tr><tr><td>Figma</td></tr></tbody></table></div>', '(host) => [...host.querySelectorAll("td")].map((cell) => { const range = document.createRange(); range.selectNodeContents(cell); return range.getBoundingClientRect().left; })');
    assert.equal(got[2], got[1], `the second row's words start ${got[1] - got[2]}px to the left of the first's`);
    // An editor writes a span of one on every cell, which spans nothing.
    const [words, text] = await inPage('<div class="prose"><p>Text</p><table><tbody><tr><td rowspan="1" colspan="1">Apps</td></tr></tbody></table></div>', '(host) => ["td", "p"].map((name) => { const range = document.createRange(); range.selectNodeContents(host.querySelector(name)); return range.getBoundingClientRect().left; })');
    assert.equal(words, text, "a table with a span of one does not start where the text does");
  });

  test("a word too long for its line breaks, in a heading as in a paragraph", async () => {
    const word = "packages/ui/src/styles/".repeat(8);
    const widths = await inPage(`<div class="prose"><h2>${word}</h2><p>${word}</p><ul><li>${word}</li></ul><blockquote><p>${word}</p></blockquote></div>`, `(host) => [host.scrollWidth, host.clientWidth]`);
    assert.ok(widths[0] <= widths[1], `the text is ${widths[0]}px wide in a column of ${widths[1]}px`);
  });

  test("a pre inside a code block takes its frame from the code block, and a bare pre from long text", async () => {
    const read = `(host, style) => ['[data-in] pre', '[data-bare]'].map((selector) => { const s = style(selector); return [s.boxShadow, s.paddingLeft, s.borderTopLeftRadius]; })`;
    const [inBlock, bare] = await inPage('<div class="prose"><div data-in class="code-block" style="padding:0"><pre><code>one frame</code></pre></div><pre data-bare><code>one frame</code></pre></div>', read);
    assert.deepEqual(inBlock, ["none", "0px", "0px"], "the pre takes a second frame inside the code block's");
    assert.notEqual(bare[0], "none", "a bare pre has no frame");
    assert.equal(bare[1], "20px");
  });
});
