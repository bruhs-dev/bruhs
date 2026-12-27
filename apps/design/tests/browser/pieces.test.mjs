// The pieces most apps need beside the page itself: a copy button, a sidebar's mark, a palette row's actions, and a
// wait that shows late. Run with: pnpm run build && pnpm run test:browser
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";

const skip = findChrome() ? false : "no Chrome on this machine: set CHROME_PATH to run the browser tests";

describe("the copy button", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  const BUTTON = `[data-demo-preview] .btn-outline.copy-button`;
  const FROM = `[data-demo-preview] [data-copy-from="install"]`;
  /** A button's size and which of its two faces can be seen. */
  const faces = (selector) => desk.run(`(() => { const button = document.querySelector(${JSON.stringify(selector)}); const r = button.getBoundingClientRect(); const seen = (part) => getComputedStyle(button.querySelector(part)).visibility === "visible"; return { size: [r.width, r.height], idle: seen(".copy-idle"), done: seen(".copy-done") }; })()`);
  /** What a screen reader is told by the theme's own line, as each line gets its words. */
  const listen = () => desk.run(`(() => { window.__told = []; window.__tries = []; new MutationObserver((records) => { for (const record of records) { const line = record.target.closest?.('body > [role="status"]'); if (line?.textContent) window.__told.push(line.textContent); } }).observe(document.body, { subtree: true, childList: true }); document.addEventListener("bruhs:copy", (event) => window.__tries.push(event.detail)); })()`);

  test("a press copies the text, swaps the two faces without changing the button's size, and swaps them back", async () => {
    await desk.open("/buttons");
    await listen();
    const rest = await faces(BUTTON);
    assert.deepEqual([rest.idle, rest.done], [true, false]);
    await desk.click(BUTTON);
    const copied = await faces(BUTTON);
    assert.deepEqual([copied.idle, copied.done], [false, true]);
    assert.deepEqual(copied.size, rest.size, "the button changed size");
    // Once, though the site copies in ways of its own as well.
    assert.deepEqual(await desk.run("window.__copied"), ["pnpm add ./bruhs-theme.tgz"]);
    assert.deepEqual(await desk.run("window.__tries"), [{ ok: true, text: "pnpm add ./bruhs-theme.tgz" }]);
    assert.deepEqual(await desk.until("window.__told.length && window.__told"), ["Copied"]);
    await desk.until(`!document.querySelector(${JSON.stringify(BUTTON)}).hasAttribute("data-copied")`);
    assert.deepEqual(await faces(BUTTON), rest);
    // The line for a screen reader is not left in the page.
    await desk.until(`document.querySelectorAll('body > [role="status"][style*="clip-path"]').length === 0`);
  });

  test("a second press while it says Copied starts its moment over", async () => {
    await desk.open("/buttons");
    await desk.click(BUTTON);
    await desk.sleep(900);
    await desk.click(BUTTON);
    await desk.sleep(800);
    assert.equal((await faces(BUTTON)).done, true, "the first press's clock ended the second press's moment");
  });

  test("data-copy-from copies the words of the element it names", async () => {
    await desk.open("/buttons");
    await desk.click(FROM);
    assert.deepEqual(await desk.run("window.__copied"), ["pnpm add ./bruhs-theme.tgz"]);
  });

  test("when the browser refuses, the button doesn't say Copied, the words are selected and a toast says so", async () => {
    await desk.open("/buttons", { clipboard: "refuse" });
    await desk.click(FROM);
    const said = await desk.until(`document.querySelector(".toaster > .toast p")?.textContent`);
    assert.equal(said, "Couldn't copy. The text is selected.");
    assert.equal(await desk.run("getSelection().toString()"), "pnpm add ./bruhs-theme.tgz");
    assert.equal((await faces(FROM)).done, false);
    // With the text only in the attribute there is nothing to select, and the toast doesn't say there is.
    await desk.click(BUTTON);
    await desk.until(`[...document.querySelectorAll(".toaster > .toast p")].some((words) => words.textContent === "Couldn't copy. Select the text and copy it.")`);
  });

  /** Puts what is to be copied at the top of the page, and a button that names it, in a demo: the site has words of its own for its other buttons. */
  const from = (markup, more = "") => desk.run(`(() => { document.getElementById("probe")?.remove(); const host = document.createElement("div"); host.id = "probe"; host.setAttribute("data-demo-preview", ""); host.innerHTML = ${JSON.stringify(`${markup}<button type="button" id="probe-copy" data-copy-from="source"${more}>Copy</button>`)}; document.querySelector("[data-page-main]").prepend(host); window.__copied.length = 0; })()`);
  const press = async () => {
    await desk.click("#probe-copy");
    return desk.run("window.__copied");
  };

  test("data-copy-from on a field copies what is in the field", async () => {
    await desk.open("/buttons");
    await from('<input id="source" class="input" aria-label="Link" value="https://design.bruhs.dev" />');
    await desk.run(`document.getElementById("source").value += "/buttons"`);
    assert.deepEqual(await press(), ["https://design.bruhs.dev/buttons"]);
    await from('<textarea id="source" class="input" aria-label="Note">  one\n  two</textarea>');
    assert.deepEqual(await press(), ["  one\n  two"]);
    await from('<select id="source" class="select" aria-label="Size"><option value="s">Small</option><option value="l" selected>Large</option></select>');
    assert.deepEqual(await press(), ["l"]);
  });

  test("with nothing to copy, the clipboard is left as it was, and the button says it couldn't", async () => {
    await desk.open("/buttons");
    await desk.run(`window.__tries = []; document.addEventListener("bruhs:copy", (event) => window.__tries.push(event.detail))`);
    const empty = ['<p id="other">Words</p>', '<input id="source" class="input" aria-label="Link" value="" />', '<p id="source">\n  </p>'];
    for (const [at, markup] of empty.entries()) {
      await from(markup);
      assert.deepEqual(await press(), [], `an empty text was written over the clipboard: ${markup}`);
      assert.equal(await desk.run("window.__tries.length"), at + 1);
      assert.deepEqual(await desk.run("window.__tries.at(-1)"), { ok: false, text: "" });
      assert.equal(await desk.run(`document.getElementById("probe-copy").hasAttribute("data-copied")`), false);
      await desk.until(`document.querySelectorAll(".toaster > .toast").length === ${at + 1}`);
    }
    // And there is no selection to speak of.
    assert.deepEqual(await desk.run(`[...new Set([...document.querySelectorAll(".toaster > .toast p")].map((words) => words.textContent))]`), ["Couldn't copy. There is no text to copy."]);
    // The same for text an app hands over, now or on its way.
    const MODULE = `data:text/javascript;base64,${readFileSync(new URL("../../../../packages/ui/src/script/index.mjs", import.meta.url)).toString("base64")}`;
    assert.deepEqual(await desk.run(`import(${JSON.stringify(MODULE)}).then(async ({ copy }) => [await copy(""), await copy(Promise.resolve("")), await copy(Promise.resolve("late")), window.__copied])`), [false, false, true, ["late"]]);
  });

  test("what is copied from an element is what a person sees: its lines, a first line's indent, and none of what is hidden or can't be selected", async () => {
    await desk.open("/buttons");
    await desk.run(`getSelection().selectAllChildren(document.querySelector("h1"))`);
    await from('<p id="source">12 Hang Bac<br>Hoan Kiem<br>Hanoi</p>');
    assert.deepEqual(await press(), ["12 Hang Bac\nHoan Kiem\nHanoi"]);
    await from('<div id="source"><div>One</div><div>Two</div><div hidden>Three</div></div>');
    assert.deepEqual(await press(), ["One\nTwo"]);
    await from('<pre id="source">\n\n    if (ready) {\n      go();\n    }\n\n</pre>');
    assert.deepEqual(await press(), ["    if (ready) {\n      go();\n    }"]);
    await from('<div id="source">\n  <pre><code><span style="user-select:none;-webkit-user-select:none">1 </span>  const a = 1;\n<span style="user-select:none;-webkit-user-select:none">2 </span>  go(a);\n</code></pre></div>');
    assert.deepEqual(await press(), ["  const a = 1;\n  go(a);"]);
    // Where nothing can be selected, or nothing is drawn, the words are still the words.
    await from('<div style="user-select:none;-webkit-user-select:none"><p id="source">One<br>Two</p></div>');
    assert.deepEqual(await press(), ["One\nTwo"]);
    await from('<span id="source" hidden>\n      pnpm add ./bruhs-theme.tgz\n    </span>');
    assert.deepEqual(await press(), ["pnpm add ./bruhs-theme.tgz"]);
  });

  test("a press leaves what a person had selected as it was", async () => {
    await desk.open("/buttons");
    await from('<p id="source">One<br>Two</p>');
    await desk.run(`getSelection().selectAllChildren(document.querySelector("h1"))`);
    const words = await desk.run("getSelection().toString()");
    assert.ok(words);
    // By script: a real press puts a selection away itself.
    await desk.run(`document.getElementById("probe-copy").click()`);
    await desk.sleep(60);
    assert.deepEqual(await desk.run("[window.__copied, getSelection().toString()]"), [["One\nTwo"], words]);
    // With the keyboard, focus stays on the button.
    await desk.run(`document.getElementById("probe-copy").focus()`);
    await desk.key("Enter");
    assert.deepEqual(await desk.run("[window.__copied.length, document.activeElement.id]"), [2, "probe-copy"]);
    // And a button that keeps focus where it was, as a toolbar's does, leaves the caret in the field.
    await from('<textarea id="note" class="input" aria-label="Note">hello</textarea><p id="source">One<br>Two</p>', ' onmousedown="event.preventDefault()"');
    await desk.run(`(() => { const note = document.getElementById("note"); note.focus(); note.setSelectionRange(1, 3); })()`);
    assert.deepEqual(await press(), ["One\nTwo"]);
    assert.deepEqual(await desk.run(`(() => { const note = document.getElementById("note"); return [document.activeElement === note, note.selectionStart, note.selectionEnd]; })()`), [true, 1, 3]);
  });

  test("when the browser refuses, a field's text is selected in the field", async () => {
    await desk.open("/buttons", { clipboard: "refuse" });
    await from('<input id="source" class="input" aria-label="Link" value="https://design.bruhs.dev" />');
    await press();
    await desk.until(`document.querySelector(".toaster > .toast p")?.textContent === "Couldn't copy. The text is selected."`);
    assert.deepEqual(await desk.run(`(() => { const field = document.getElementById("source"); return [document.activeElement === field, field.selectionStart, field.selectionEnd === field.value.length]; })()`), [true, 0, true]);
    // A select holds no text a person can select, and the toast doesn't say it does.
    await from('<select id="source" class="select" aria-label="Size"><option>Small</option></select>');
    await press();
    await desk.until(`[...document.querySelectorAll(".toaster > .toast p")].some((words) => words.textContent === "Couldn't copy. Select the text and copy it.")`);
  });

  test("a copy button that can't be used copies nothing", async () => {
    await desk.open("/buttons");
    await from('<p id="source">Words</p>', ' aria-disabled="true"');
    assert.deepEqual(await press(), []);
    assert.equal(await desk.run(`document.querySelectorAll(".toast").length === 0 && !document.getElementById("probe-copy").hasAttribute("data-copied")`), true);
    await from('<p id="source">Words</p>', ' aria-disabled="false"');
    assert.deepEqual(await press(), ["Words"]);
  });

  test("an app that refuses the event says it in its own words, and the theme adds none", async () => {
    await desk.open("/buttons", { clipboard: "refuse" });
    await desk.run(`document.addEventListener("bruhs:copy", (event) => event.preventDefault())`);
    await desk.click(FROM);
    await desk.sleep(200);
    assert.equal(await desk.run(`document.querySelectorAll(".toast").length`), 0);
    assert.equal(await desk.run("getSelection().toString()"), "");
  });

  test("the site's own copy buttons keep their size, and a refusal is said in the site's note alone", async () => {
    await desk.open("/buttons");
    const OWN = "[data-demo] [data-demo-copy]";
    const rest = await faces(OWN);
    await desk.click(OWN);
    const copied = await faces(OWN);
    assert.equal(copied.done, true);
    assert.deepEqual(copied.size, rest.size);
    assert.equal(await desk.run("window.__copied.length"), 1, "one press copied twice");
    await desk.open("/buttons", { clipboard: "refuse" });
    await desk.click(OWN);
    await desk.until(`document.querySelector("[data-copy-failed]").checkVisibility()`);
    assert.equal(await desk.run(`document.querySelectorAll(".toaster > .toast").length`), 0, "the theme said it as well");
  });

  test("no page throws", () => assert.deepEqual(desk.logs, []));
});

describe("a palette row's actions", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  const STATE = `(() => { const palette = document.getElementById("commands"); const menu = document.getElementById("scan-actions"); const at = document.activeElement; const row = palette.querySelector('[aria-selected="true"]').getBoundingClientRect(); const box = menu.getBoundingClientRect(); return { open: palette.open, menu: menu.matches(":popover-open"), focus: at === palette.querySelector("input") ? "field" : at.textContent.trim(), marked: palette.querySelector('[aria-selected="true"]').id, gap: box.top - row.bottom, start: box.left - row.left }; })()`;
  const start = async (options) => {
    await desk.open("/overlays", options);
    await desk.click(`[data-demo-preview] button[onclick*="commands"]`);
    await desk.until(`document.getElementById("commands").open && document.getElementById("commands").getAnimations().length === 0`);
  };

  test("Right opens them under the marked row with focus on the first, and Left and Escape go back to the field", async () => {
    await start();
    await desk.key("ArrowRight");
    const opened = await desk.run(STATE);
    assert.deepEqual([opened.open, opened.menu, opened.focus], [true, true, "Repeat every week"]);
    assert.ok(Math.abs(opened.gap - 4) < 0.6 && Math.abs(opened.start) < 0.6, `the menu is ${opened.gap}px under the row and ${opened.start}px from its start`);
    await desk.key("ArrowDown");
    assert.equal((await desk.run(STATE)).focus, "Add to the menu bar");
    for (const back of ["ArrowLeft", "Escape"]) {
      if (back === "Escape") await desk.key("ArrowRight");
      await desk.key(back);
      const left = await desk.run(STATE);
      assert.deepEqual([left.open, left.menu, left.focus, left.marked], [true, false, "field", "command-scan"], `after ${back}`);
    }
  });

  test("Right moves the caret while there are letters after it, and does nothing on a row with no actions", async () => {
    await start();
    await desk.type("scan");
    await desk.run(`document.querySelector("#commands input").setSelectionRange(0, 0)`);
    await desk.key("ArrowRight");
    assert.equal((await desk.run(STATE)).menu, false, "the menu opened from the middle of what was typed");
    await desk.key("End");
    await desk.key("ArrowRight");
    assert.equal((await desk.run(STATE)).menu, true);
    await desk.key("ArrowLeft");
    await desk.key("ArrowUp");
    const last = await desk.run(STATE);
    assert.notEqual(last.marked, "command-scan");
    await desk.key("ArrowRight");
    assert.equal((await desk.run(STATE)).menu, false);
  });

  test("an action closes the menu and the palette, and gives focus back to what opened it", async () => {
    await start();
    await desk.key("ArrowRight");
    await desk.key("Enter");
    await desk.until(`!document.getElementById("commands").open`);
    assert.equal(await desk.run(`document.getElementById("scan-actions").matches(":popover-open")`), false);
    assert.equal(await desk.run("document.activeElement.textContent"), "Open commands");
    assert.equal(await desk.until(`document.querySelector(".toaster > .toast p")?.textContent`), "You chose Repeat every week");
  });

  test("an action marked data-keep-open leaves the palette open, and an app can refuse the menu", async () => {
    await start();
    await desk.run(`document.querySelector('#scan-actions [role="menuitem"]').setAttribute("data-keep-open", "")`);
    await desk.key("ArrowRight");
    await desk.key("Enter");
    const kept = await desk.run(STATE);
    assert.deepEqual([kept.open, kept.menu, kept.focus], [true, false, "field"]);
    await desk.run(`document.addEventListener("bruhs:actions", (event) => { window.__asked = [event.detail.item.id, event.detail.menu.id]; event.preventDefault(); })`);
    await desk.key("ArrowRight");
    assert.deepEqual(await desk.run("window.__asked"), ["command-scan", "scan-actions"]);
    assert.equal((await desk.run(STATE)).menu, false);
  });

  test("a press on a row, and on a row of a plain list, throws nothing", async () => {
    await start();
    await desk.click("#command-light");
    await desk.until(`!document.getElementById("commands").open`);
    await desk.run(`document.querySelector("[data-page-main]").insertAdjacentHTML("afterbegin", '<div role="listbox"><button id="plain" type="button" role="option">One</button></div>')`);
    await desk.click("#plain");
    assert.deepEqual(desk.logs, []);
  });

  /** Opens search on a query and waits for its rows. */
  const find = async (query, options) => {
    await desk.open("/colors", options);
    await desk.key("k", { meta: true });
    await desk.until("document.querySelector('[data-search-dialog]').open");
    await desk.type(query);
    await desk.until("document.querySelectorAll('[data-search-results] [role=option]').length > 0");
  };
  const ACTIONS = `[...document.querySelectorAll("#search-actions [role=menuitem]")].map((item) => item.querySelector("span").textContent)`;

  test("search lists every format of a token, the chosen one first, and copies in another without changing the choice", async () => {
    await find("lychee-500", { storage: { "bruhs-format": "hex" } });
    assert.equal(await desk.run(`document.querySelector("[data-search-actions-hint]").hidden`), false);
    await desk.key("ArrowRight");
    const actions = await desk.run(ACTIONS);
    assert.equal(actions[0], "Copy Hex");
    assert.equal(actions.at(-1), "Open the page");
    assert.deepEqual([...actions].sort(), [...new Set(actions)].sort(), "a format is listed twice");
    assert.ok(actions.includes("Copy Variable"));
    await desk.run(`document.querySelector('[data-search-copy="variable"]').focus()`);
    await desk.key("Enter");
    assert.deepEqual(await desk.run("window.__copied"), ["var(--color-lychee-500)"]);
    assert.match(await desk.run(`document.querySelector('[data-search-results] [aria-selected="true"] [data-side]').textContent`), /Copied var\(--color-lychee-500\)/);
    await desk.until("!document.querySelector('[data-search-dialog]').open");
    assert.equal(await desk.run("localStorage.getItem('bruhs-format')"), "hex");
    await desk.run("localStorage.clear(); sessionStorage.clear()");
  });

  test("search's last action opens the page, and a row that only opens has no actions", async () => {
    await find("accent-soft-text");
    await desk.key("ArrowRight");
    await desk.key("ArrowUp");
    await desk.key("Enter");
    await desk.until("!document.querySelector('[data-search-dialog]').open && location.pathname === '/roles'");
    await find("motion rules");
    assert.equal(await desk.run(`document.querySelector("[data-search-actions-hint]").hidden`), true);
    await desk.key("ArrowRight");
    assert.equal(await desk.run(`document.getElementById("search-actions").matches(":popover-open")`), false);
    await desk.key("Escape");
  });

  test("no page throws", () => assert.deepEqual(desk.logs, []));
});

describe("a sidebar, a wait and a line of keys", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  test("the mark is a fill and medium weight, draws no bar, and moves no word", async () => {
    await desk.open("/navigation");
    await desk.run("document.fonts.ready");
    const READ = `[...document.querySelectorAll("[data-demo-preview] .sidebar-item")].map((link) => { const s = getComputedStyle(link); return { on: link.getAttribute("aria-current") === "page", fill: s.backgroundColor, weight: s.fontWeight, bar: getComputedStyle(link, "::before").content, box: [link.getBoundingClientRect().width, link.getBoundingClientRect().height] }; })`;
    const before = await desk.run(READ);
    assert.deepEqual(before.map((link) => link.on), [false, true, false, false]);
    assert.equal(before[1].weight, "500");
    assert.notEqual(before[1].fill, before[0].fill);
    assert.ok(before.every((link) => link.bar === "none"));
    await desk.click("[data-demo-preview] .sidebar-item");
    await desk.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 2, y: 2 });
    await desk.sleep(300);
    const after = await desk.run(READ);
    assert.deepEqual(after.map((link) => link.on), [true, false, false, false]);
    assert.equal(after[0].fill, before[1].fill);
    assert.deepEqual(after.map((link) => link.box), before.map((link) => link.box));
  });

  test("a wait holds its room and shows nothing for 200ms, then shows", async () => {
    await desk.open("/feedback");
    const got = await desk.run(`(async () => {
      const box = document.querySelector("[data-demo-preview] .show-late");
      const read = () => [getComputedStyle(box).visibility, box.getBoundingClientRect().height > 0];
      await Promise.all(box.getAnimations().map((animation) => animation.finished));
      const shown = read();
      document.querySelector('[data-demo-play=".show-late"]').click();
      const [animation] = box.getAnimations();
      animation.pause();
      animation.currentTime = 190;
      const early = read();
      animation.currentTime = 200;
      const late = read();
      animation.play();
      return { shown, early, late };
    })()`);
    assert.deepEqual(got, { shown: ["visible", true], early: ["hidden", true], late: ["visible", true] });
  });

  test("two caps of one key sit closer than a cap and its word, in the line of keys and at the foot of the window", async () => {
    await desk.open("/code");
    const got = await desk.run(`["[data-demo-preview] .key-hints", '[data-key-bar] [data-keys-for="pages"]'].map((line) => { const [first, second] = [...document.querySelector(line).querySelectorAll("span:first-child > kbd")].map((cap) => cap.getBoundingClientRect()); return [getComputedStyle(document.querySelector(line)).display, Math.round(second.left - first.right)]; })`);
    assert.deepEqual(got, [["flex", 2], ["flex", 2]]);
  });

  test("no page throws", () => assert.deepEqual(desk.logs, []));
});

describe("the pieces under a finger and in forced colors", { skip }, () => {
  test("a sidebar's links are 44px, and no keys are named where there are none to press", async () => {
    const phone = await launch();
    try {
      const size = { width: 390, height: 844, touch: true };
      await phone.open("/navigation", size);
      assert.deepEqual(await phone.run(`[...new Set([...document.querySelectorAll("[data-demo-preview] .sidebar-item")].map((link) => link.getBoundingClientRect().height))]`), [44]);
      await phone.open("/code", size);
      assert.equal(await phone.run(`getComputedStyle(document.querySelector("[data-demo-preview] .key-hints")).display`), "none");
    } finally {
      await phone.close();
    }
  });

  test("forced colors drop the fill, so the current place takes a frame", async () => {
    const forced = await launch({ args: ["--force-high-contrast"] });
    try {
      await forced.open("/navigation");
      assert.equal(await forced.run("matchMedia('(forced-colors: active)').matches"), true, "this Chrome is not forcing colors, so this proves nothing");
      const frames = await forced.run(`[...document.querySelectorAll("[data-demo-preview] .sidebar-item")].map((link) => { const s = getComputedStyle(link, "::after"); return s.content === "none" ? "none" : "frame"; })`);
      assert.deepEqual(frames, ["none", "frame", "none", "none"]);
    } finally {
      await forced.close();
    }
  });
});
