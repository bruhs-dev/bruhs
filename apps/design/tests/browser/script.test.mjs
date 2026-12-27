// What the theme's optional script does on a page: tabs, menus, where a popover opens where the browser can't place
// one, a dialog that closes on a press outside, a partly chosen box, and waiting for something to leave. Keys only,
// unless a test says otherwise. Run with: pnpm run build && pnpm run test:browser
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";

const skip = findChrome() ? false : "no Chrome on this machine: set CHROME_PATH to run the browser tests";
/** The module as a page can import it a second time, to reach its two functions. */
const MODULE = `data:text/javascript;base64,${readFileSync(new URL("../../../../packages/ui/src/script/index.mjs", import.meta.url)).toString("base64")}`;
const active = `(document.activeElement?.id || document.activeElement?.textContent.trim().replace(/\\s+/g, " ").slice(0, 24) || document.activeElement?.tagName)`;
/** Puts markup at the top of the page's own part, in a box a test can find. */
const put = (markup) => `(() => { const host = document.createElement("div"); host.id = "probe"; host.innerHTML = ${JSON.stringify(markup)}; document.querySelector("[data-page-main]").prepend(host); })()`;

describe("tabs, with the keyboard alone", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  const STATE = `JSON.stringify((() => { const list = document.querySelector('[data-page-main] [data-demo-preview] [role="tablist"]'); return { focus: ${active}, tabs: [...list.querySelectorAll('[role="tab"]')].map((tab) => [tab.id, tab.getAttribute("aria-selected"), tab.getAttribute("tabindex")]), shown: [...list.parentElement.querySelectorAll('[role="tabpanel"]')].filter((panel) => !panel.hidden).map((panel) => panel.id), selects: window.__selects }; })())`;
  /** Puts focus just before the demo's tab list and listens for the script's event. */
  const start = async () => {
    await desk.open("/navigation");
    await desk.run(`(() => { window.__selects = []; document.addEventListener("bruhs:select", (event) => window.__selects.push([event.target.getAttribute("role"), event.detail.item.id])); document.querySelector('#tabs a[href="#tabs"]').focus(); })()`);
    assert.equal(await desk.run(`document.activeElement.getAttribute("href")`), "#tabs", "focus is not on the Tabs section's own link");
  };
  const state = () => desk.run(STATE).then(JSON.parse);

  test("Tab reaches the chosen tab and no other, and Right chooses the next one and shows its panel", async () => {
    await start();
    await desk.key("Tab");
    assert.equal((await state()).focus, "tab-size");
    await desk.key("ArrowRight");
    const got = await state();
    assert.equal(got.focus, "tab-kind");
    assert.deepEqual(got.tabs, [["tab-size", "false", "-1"], ["tab-kind", "true", "0"], ["tab-age", "false", "-1"], ["tab-owner", "false", "-1"]]);
    assert.deepEqual(got.shown, ["panel-kind"]);
    // The list says what was chosen, once.
    assert.deepEqual(got.selects, [["tablist", "tab-kind"]]);
    // Tab leaves the list for the panel, and does not stop at another tab.
    await desk.key("Tab");
    assert.equal((await state()).focus, "panel-kind");
  });

  test("End, Home and the arrows pass over a tab that is disabled, and go round at each end", async () => {
    await start();
    await desk.key("Tab");
    await desk.key("End");
    assert.equal((await state()).focus, "tab-age", "End stopped on a disabled tab, or short of the last");
    await desk.key("ArrowRight");
    assert.equal((await state()).focus, "tab-size", "Right from the last tab did not go round to the first");
    await desk.key("ArrowLeft");
    assert.equal((await state()).focus, "tab-age", "Left from the first tab did not go round to the last");
    await desk.key("Home");
    const got = await state();
    assert.equal(got.focus, "tab-size");
    assert.deepEqual(got.shown, ["panel-size"]);
    assert.deepEqual(got.selects.map(([, id]) => id), ["tab-age", "tab-size", "tab-age", "tab-size"]);
  });

  test("a press chooses a tab too, and a press on a disabled tab or on the chosen one changes nothing", async () => {
    await start();
    await desk.click("#tab-age");
    assert.deepEqual((await state()).shown, ["panel-age"]);
    await desk.click("#tab-age");
    await desk.run(`document.getElementById("tab-owner").click()`);
    const got = await state();
    assert.deepEqual(got.shown, ["panel-age"]);
    assert.deepEqual(got.selects, [["tablist", "tab-age"]], "a press that changed nothing was announced");
  });

  test("a tab list that arrives after the page has loaded works with no second start", async () => {
    await start();
    await desk.run(`(() => { const host = document.createElement("div"); host.innerHTML = '<div class="tabs" role="tablist" aria-label="Late"><button type="button" class="tab" role="tab" id="late-a" aria-controls="late-panel-a" aria-selected="true">One</button><button type="button" class="tab" role="tab" id="late-b" aria-controls="late-panel-b" aria-selected="false" tabindex="-1">Two</button></div><div role="tabpanel" id="late-panel-a" aria-labelledby="late-a">A</div><div role="tabpanel" id="late-panel-b" aria-labelledby="late-b" hidden>B</div>'; document.querySelector("[data-page-main]").append(host); document.getElementById("late-a").focus(); })()`);
    await desk.key("ArrowRight");
    const got = JSON.parse(await desk.run(`JSON.stringify([${active}, document.getElementById("late-b").getAttribute("aria-selected"), document.getElementById("late-panel-a").hidden, document.getElementById("late-panel-b").hidden])`));
    assert.deepEqual(got, ["late-b", "true", true, false]);
  });

  test("an app that owns the choice is not fought: what the script wrote, written again, changes nothing, and a press the app prevents chooses nothing", async () => {
    await start();
    await desk.click("#tab-kind");
    // A framework renders the same attributes after the press. The script must have nothing left to say.
    const changes = await desk.run(`(async () => { const list = document.querySelector('[data-page-main] [data-demo-preview] [role="tablist"]'); const seen = []; const watch = new MutationObserver((records) => seen.push(...records.map((record) => record.attributeName))); watch.observe(list.parentElement, { attributes: true, subtree: true }); for (const tab of list.querySelectorAll('[role="tab"]')) { tab.setAttribute("aria-selected", tab.getAttribute("aria-selected")); tab.setAttribute("tabindex", tab.getAttribute("tabindex")); } await new Promise((done) => setTimeout(done, 80)); const mine = seen.length; seen.length = 0; document.getElementById("tab-kind").click(); await new Promise((done) => setTimeout(done, 80)); watch.disconnect(); return JSON.stringify({ mine, again: seen }); })()`).then(JSON.parse);
    assert.equal(changes.mine, 8, "the test's own writes were not seen");
    assert.deepEqual(changes.again, [], "a second press on the chosen tab wrote attributes again");
    // And an app that says no to a press is obeyed.
    await desk.run(`document.querySelector('[data-page-main] [data-demo-preview] [role="tablist"]').addEventListener("click", (event) => event.preventDefault(), { once: true })`);
    await desk.click("#tab-age");
    assert.deepEqual((await state()).shown, ["panel-kind"]);
  });

  test("going to another page and back leaves the document with the listeners it had, and the tabs still work", async () => {
    await start();
    const count = async () => Object.fromEntries(await Promise.all(["keydown", "click", "toggle"].map(async (type) => [type, await desk.listeners("document", type)])));
    const first = await count();
    await desk.click('[data-sidebar] a[href="/tables"]');
    await desk.until(`location.pathname === "/tables" && document.querySelector("h1")?.textContent.trim() === "Tables"`);
    // Back, by the history, which the router also answers: a press on a link is lost while one page crosses to the next.
    await desk.run("history.back()");
    await desk.until(`location.pathname === "/navigation" && Boolean(document.getElementById("tab-size"))`);
    assert.deepEqual(await count(), first);
    // A second copy of the module, as a page gets when two bundles each carry it, adds none either.
    await desk.run(`import(${JSON.stringify(MODULE)}).then(() => import(${JSON.stringify(`${MODULE}#again`)}))`);
    assert.deepEqual(await count(), first);
    await desk.run(`document.getElementById("tab-size").focus()`);
    await desk.key("ArrowRight");
    assert.deepEqual((await state()).shown, ["panel-kind"]);
  });
});

describe("tabs that share a panel, and tabs an app draws itself", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  test("tabs that share one panel leave it on show, whichever is chosen, and one with a panel of its own swaps with it", async () => {
    await desk.open("/navigation");
    await desk.run(put('<div role="tablist" aria-label="Shared"><button type="button" role="tab" id="s-a" aria-controls="s-one" aria-selected="true">A</button><button type="button" role="tab" id="s-b" aria-controls="s-one" aria-selected="false" tabindex="-1">B</button><button type="button" role="tab" id="s-c" aria-controls="s-one" aria-selected="false" tabindex="-1">C</button><button type="button" role="tab" id="s-d" aria-controls="s-two" aria-selected="false" tabindex="-1">D</button></div><div role="tabpanel" id="s-one">One</div><div role="tabpanel" id="s-two" hidden>Two</div>'));
    const shown = () => desk.run(`["s-one", "s-two"].filter((id) => !document.getElementById(id).hidden)`);
    await desk.click("#s-b");
    assert.deepEqual(await shown(), ["s-one"], "the second of the tabs that share a panel hid it");
    await desk.key("ArrowLeft");
    assert.deepEqual(await shown(), ["s-one"], "the first of them hid it");
    await desk.click("#s-d");
    assert.deepEqual(await shown(), ["s-two"]);
    await desk.key("ArrowLeft");
    assert.deepEqual(await shown(), ["s-one"], "the panel did not come back");
  });

  /**
   * What React does with `<div role="tabpanel" id={"app-panel-" + active}>`: it hears the press on the root of the
   * app, draws a moment later, writes only what differs from what it drew last, and so never takes off a `hidden` it
   * did not write. It draws no tabindex, so one that turns up is the script's. `later` is how long it waits to draw.
   */
  const app = (later) => `(() => {
    const names = ["a", "b", "c"];
    const root = document.createElement("div");
    root.id = "app";
    root.innerHTML = '<div role="tablist" aria-label="App">' + names.map((name) => '<button type="button" role="tab" id="app-' + name + '" aria-controls="app-panel-' + name + '" aria-selected="' + (name === "a") + '">' + name + '</button>').join("") + '</div><div role="tabpanel" id="app-panel-a">a</div>';
    const panel = root.lastElementChild;
    let drawn = "a";
    window.__selects = 0;
    root.addEventListener("bruhs:select", () => (window.__selects += 1));
    root.addEventListener("click", (event) => {
      const active = event.target.closest('[role="tab"]')?.textContent;
      if (!active) return;
      ${later}(() => {
        if (active === drawn) return;
        document.getElementById("app-" + drawn).setAttribute("aria-selected", "false");
        document.getElementById("app-" + active).setAttribute("aria-selected", "true");
        panel.id = "app-panel-" + active;
        panel.textContent = active;
        drawn = active;
      });
    });
    document.querySelector("[data-page-main]").prepend(root);
  })()`;
  const READ = `({ focus: document.activeElement.id, chosen: [...document.querySelectorAll('#app [aria-selected="true"]')].map((tab) => tab.id), panel: [document.querySelector("#app [role=tabpanel]").id, document.querySelector("#app [role=tabpanel]").hidden], tabindex: document.querySelectorAll("#app [tabindex]").length, selects: window.__selects })`;

  test("an app that draws the choice in a microtask is left alone, by a key as by a press", async () => {
    await desk.open("/navigation");
    await desk.run(app("queueMicrotask"));
    await desk.click("#app-b");
    assert.deepEqual(await desk.run(READ), { focus: "app-b", chosen: ["app-b"], panel: ["app-panel-b", false], tabindex: 0, selects: 0 });
    await desk.key("ArrowRight");
    assert.deepEqual(await desk.run(READ), { focus: "app-c", chosen: ["app-c"], panel: ["app-panel-c", false], tabindex: 0, selects: 0 }, "a key was taken for the script's own to choose with");
  });

  test("an app that draws the choice in a later task keeps the one panel it draws on show", async () => {
    await desk.open("/navigation");
    await desk.run(app("setTimeout"));
    const got = async () => {
      await desk.sleep(60);
      const { chosen, panel } = await desk.run(READ);
      return [chosen, panel];
    };
    await desk.click("#app-b");
    assert.deepEqual(await got(), [["app-b"], ["app-panel-b", false]]);
    await desk.key("ArrowRight");
    assert.deepEqual(await got(), [["app-c"], ["app-panel-c", false]]);
    await desk.key("Home");
    assert.deepEqual(await got(), [["app-a"], ["app-panel-a", false]]);
  });

  test("no page throws", () => assert.deepEqual(desk.logs, []));
});

describe("a press on something an app draws again as it is pressed", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());
  /** Swaps the pressed child for another before the document hears of the press, as a framework that swaps an icon does. */
  const SWAP = `((root) => root.addEventListener("click", (event) => { if (event.target.matches(".swap")) { window.__swapped = (window.__swapped ?? 0) + 1; event.target.replaceWith(event.target.cloneNode(true)); } }))`;
  const ICON = '<span class="swap" style="display:inline-block;width:40px;height:20px">x</span>';

  test("a copy button copies, a tab is chosen, and a menu opens on its first row, when the icon that was pressed is swapped", async () => {
    await desk.open("/navigation");
    await desk.run(put(`<button type="button" id="p-copy" data-copy-text="copied">${ICON}</button><div role="tablist" aria-label="Icons"><button type="button" role="tab" id="p-a" aria-controls="p-panel-a" aria-selected="true">A</button><button type="button" role="tab" id="p-b" aria-controls="p-panel-b" aria-selected="false" tabindex="-1">${ICON}</button></div><div role="tabpanel" id="p-panel-a">A</div><div role="tabpanel" id="p-panel-b" hidden>B</div><button type="button" id="p-open" popovertarget="p-menu">${ICON}</button><div id="p-menu" popover role="menu" aria-label="Probe"><button type="button" role="menuitem" id="p-row">Rename</button></div>`));
    await desk.run(`${SWAP}(document.getElementById("probe"))`);
    await desk.click("#p-copy .swap");
    assert.deepEqual(await desk.run("window.__copied"), ["copied"]);
    await desk.click("#p-b .swap");
    assert.deepEqual(await desk.run(`[document.getElementById("p-b").getAttribute("aria-selected"), document.getElementById("p-panel-b").hidden]`), ["true", false]);
    await desk.click("#p-open .swap");
    await desk.until(`document.getElementById("p-menu").matches(":popover-open")`);
    assert.equal(await desk.run("document.activeElement.id"), "p-row");
    assert.equal(await desk.run("window.__swapped"), 3, "the presses missed the icons, so this test holds nothing");
  });

  test("a palette closes on a press whether the app swaps the row's icon or the whole row, and stays for a row that can't be used", async () => {
    const press = async (row) => {
      await desk.open("/overlays");
      await desk.run(`document.getElementById("commands").showModal()`);
      await desk.until(`document.getElementById("commands").getAnimations().length === 0`);
      await desk.run(row);
      await desk.click("#command-folder");
      return desk.run(`document.getElementById("commands").open`);
    };
    const swap = (what) => `(() => { const row = document.getElementById("command-folder"); document.getElementById("command-list").addEventListener("click", () => { ${what} }); })()`;
    assert.equal(await press(swap(`row.replaceWith(row.cloneNode(true))`)), false, "the row was drawn again, and the palette stayed");
    assert.equal(await press(`(() => { const row = document.getElementById("command-folder"); row.innerHTML = '<span class="swap" style="flex:1">Choose</span>'; ${SWAP}(row); })()`), false, "the words were drawn again, and the palette stayed");
    assert.equal(await press(swap(`row.replaceWith(row.cloneNode(true))`).replace("(() => {", `(() => { document.getElementById("command-folder").setAttribute("aria-disabled", "true");`)), true);
  });

  test("a control inside another component's shadow tree is that component's, and what is marked off is left alone though its icon is swapped", async () => {
    await desk.open("/navigation");
    await desk.run(put(`<div id="p-shadow"></div><div data-bruhs="off"><button type="button" id="p-off" data-copy-text="off">${ICON}</button></div>`));
    await desk.run(`(() => { ${SWAP}(document.getElementById("probe")); const inside = document.getElementById("p-shadow").attachShadow({ mode: "open" }); inside.innerHTML = '<button type="button" data-copy-text="shadow">Press</button>'; inside.firstChild.click(); })()`);
    await desk.click("#p-off .swap");
    assert.deepEqual(await desk.run("window.__copied"), []);
  });

  test("no page throws", () => assert.deepEqual(desk.logs, []));
});

describe("a menu, with the keyboard alone", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  const open = async (id) => {
    await desk.run(`document.querySelector('[data-demo-preview] [popovertarget="${id}"]:not([popovertargetaction])').focus()`);
    await desk.key("Enter");
    await desk.until(`document.getElementById("${id}").matches(":popover-open") && document.getElementById("${id}").contains(document.activeElement)`);
  };
  const focus = () => desk.run(active);

  test("Enter on its button opens it with focus on the checked row, and Down, Up, Home and End move among the rows that can be used", async () => {
    await desk.open("/overlays");
    await open("format-menu");
    assert.equal(await focus(), "Class");
    await desk.key("ArrowDown");
    assert.equal(await focus(), "Variable");
    await desk.key("End");
    assert.equal(await focus(), "Hex", "End stopped on a disabled row, or short of the last");
    await desk.key("ArrowDown");
    assert.equal(await focus(), "Class", "Down from the last row did not go round");
    await desk.key("ArrowUp");
    assert.equal(await focus(), "Hex");
    await desk.key("Home");
    assert.equal(await focus(), "Class");
  });

  test("a letter jumps to the next row that starts with it, and Escape closes the menu and gives focus back to its button", async () => {
    await desk.open("/overlays");
    await open("format-menu");
    await desk.key("h");
    assert.equal(await focus(), "Hex");
    await desk.key("v");
    assert.equal(await focus(), "Variable");
    // No row starts with it, or the one that does can't be used: focus stays.
    await desk.key("z");
    await desk.key("s");
    assert.equal(await focus(), "Variable");
    await desk.key("Escape");
    await desk.until(`!document.getElementById("format-menu").matches(":popover-open")`);
    assert.equal(await desk.run(`document.activeElement.getAttribute("popovertarget")`), "format-menu");
  });

  test("a menu with nothing checked opens on its first row that can be used, and Enter on a row runs it and closes the menu", async () => {
    await desk.open("/overlays");
    await open("file-menu");
    assert.equal(await focus(), "Rename");
    await desk.key("ArrowDown");
    await desk.key("ArrowDown");
    assert.equal(await focus(), "Move to Trash", "Down stopped on a row that is disabled");
    await desk.key("Enter");
    await desk.until(`!document.getElementById("file-menu").matches(":popover-open")`);
    assert.equal(await desk.run(`document.activeElement.getAttribute("popovertarget")`), "file-menu", "focus did not go back to the button");
  });

  test("choosing a row of the second menu checks it, and the menu opens on that row next time", async () => {
    await desk.open("/overlays");
    await open("format-menu");
    await desk.key("ArrowDown");
    await desk.key("Enter");
    await desk.until(`!document.getElementById("format-menu").matches(":popover-open")`);
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify([...document.querySelectorAll("#format-menu [role=menuitemradio]")].map((row) => row.getAttribute("aria-checked")))`)), ["false", "true", "false", "false"]);
    await open("format-menu");
    assert.equal(await focus(), "Variable");
  });

  test("typing in a field inside a menu types, and jumps to no row", async () => {
    await desk.open("/overlays");
    await desk.run(`(() => { const host = document.createElement("div"); host.innerHTML = '<div role="menu" aria-label="Probe" class="popover static"><input id="menu-field" class="input input-sm" aria-label="Filter" /><button type="button" class="menu-item" role="menuitem">Duplicate</button></div>'; document.querySelector("[data-page-main]").prepend(host); document.getElementById("menu-field").focus(); })()`);
    await desk.key("d");
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify([document.activeElement.id, document.getElementById("menu-field").value])`)), ["menu-field", "d"]);
    // The arrows still move from the field to the rows.
    await desk.key("ArrowDown");
    assert.equal(await focus(), "Duplicate");
  });
});

describe("where a popover opens when the browser can't place it", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  // This Chrome can place a popover itself. It is told it can't, before the page's script asks, and the stylesheet's
  // own placing is taken off, which is what a browser without the feature never reads.
  const WITHOUT = `CSS.supports = new Proxy(CSS.supports, { apply: (target, self, args) => (/position-area/.test(args.join(" ")) ? false : Reflect.apply(target, self, args)) });`;
  const STRIP = `(() => { const style = document.createElement("style"); style.textContent = ".popover:popover-open { position-area: none !important; position-try-fallbacks: none !important; }"; document.head.append(style); })()`;
  const BOX = `((found) => { const r = found.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; })`;

  test("the script puts a menu 4px under the button that opened it, from the button's left edge, and it is never seen anywhere else", async () => {
    await desk.open("/overlays", { boot: WITHOUT });
    assert.equal(await desk.run(`CSS.supports("position-area: block-end")`), false);
    await desk.run(STRIP);
    // Every place the menu is painted while it opens, to catch one frame in the middle of the window.
    await desk.run(`(() => { window.__seen = []; const menu = document.getElementById("file-menu"); const watch = () => { if (menu.matches(":popover-open") && getComputedStyle(menu).visibility !== "hidden") { const r = menu.getBoundingClientRect(); window.__seen.push([Math.round(r.left), Math.round(r.top)]); } requestAnimationFrame(watch); }; requestAnimationFrame(watch); })()`);
    await desk.run(`document.querySelector('[data-demo-preview] [popovertarget="file-menu"]:not([popovertargetaction])').focus()`);
    await desk.key("Enter");
    await desk.until(`document.getElementById("file-menu").contains(document.activeElement)`);
    await desk.sleep(120);
    // A busy machine paints fewer frames in that time.
    await desk.until("window.__seen.length > 2");
    const got = JSON.parse(await desk.run(`JSON.stringify({ button: ${BOX}(document.querySelector('[data-demo-preview] [popovertarget="file-menu"]:not([popovertargetaction])')), menu: ${BOX}(document.getElementById("file-menu")), seen: window.__seen })`));
    assert.ok(Math.abs(got.menu.top - (got.button.bottom + 4)) < 0.6, `the menu starts at ${got.menu.top} under a button that ends at ${got.button.bottom}`);
    assert.ok(Math.abs(got.menu.left - got.button.left) < 0.6, `the menu starts at ${got.menu.left} across, and its button at ${got.button.left}`);
    assert.equal(got.menu.width, 256);
    assert.ok(got.seen.length > 2, "the menu was never seen");
    assert.equal(new Set(got.seen.map((place) => place.join())).size, 1, `the menu was painted in ${new Set(got.seen.map((place) => place.join())).size} places as it opened`);
  });

  test("it follows its button when the page scrolls, and opens above a button at the foot of the window, ending at its right edge", async () => {
    await desk.open("/overlays", { boot: WITHOUT });
    await desk.run(STRIP);
    await desk.click('[data-demo-preview] [popovertarget="file-menu"]:not([popovertargetaction])');
    await desk.until(`document.getElementById("file-menu").matches(":popover-open")`);
    await desk.run(`scrollBy({ top: 60, behavior: "instant" })`);
    await desk.sleep(120);
    const scrolled = JSON.parse(await desk.run(`JSON.stringify({ button: ${BOX}(document.querySelector('[data-demo-preview] [popovertarget="file-menu"]:not([popovertargetaction])')), menu: ${BOX}(document.getElementById("file-menu")) })`));
    assert.ok(Math.abs(scrolled.menu.top - (scrolled.button.bottom + 4)) < 0.6, `after a scroll the menu starts at ${scrolled.menu.top} under a button that ends at ${scrolled.button.bottom}`);
    await desk.key("Escape");
    try {
      await desk.run(`(() => { const host = document.createElement("div"); host.id = "low-probe"; host.innerHTML = '<button type="button" id="low-button" class="btn btn-soft" popovertarget="low-menu" style="position:fixed;bottom:12px;right:12px;z-index:99">More</button><div id="low-menu" popover class="popover w-64" role="menu" aria-label="More"><button type="button" class="menu-item" role="menuitem">Rename</button><button type="button" class="menu-item" role="menuitem">Duplicate</button></div>'; document.body.append(host); })()`);
      await desk.click("#low-button");
      await desk.until(`document.getElementById("low-menu").matches(":popover-open")`);
      await desk.sleep(120);
      const low = JSON.parse(await desk.run(`JSON.stringify({ button: ${BOX}(document.getElementById("low-button")), menu: ${BOX}(document.getElementById("low-menu")), window: [document.documentElement.clientWidth, innerHeight] })`));
      assert.ok(Math.abs(low.menu.bottom - (low.button.top - 4)) < 0.6, `at the foot of the window the menu ends at ${low.menu.bottom} over a button that starts at ${low.button.top}`);
      assert.ok(Math.abs(low.menu.right - low.button.right) < 0.6, `the menu ends at ${low.menu.right} across, and its button at ${low.button.right}`);
    } finally {
      await desk.run(`document.getElementById("low-probe")?.remove()`);
    }
  });

  test("a menu the script placed takes its placing off when it closes, so a demo's code is its markup again", async () => {
    await desk.open("/overlays", { boot: WITHOUT });
    await desk.run(STRIP);
    const written = await desk.run(`document.getElementById("file-menu").getAttribute("style")`);
    await desk.click('[data-demo-preview] [popovertarget="file-menu"]:not([popovertargetaction])');
    await desk.until(`document.getElementById("file-menu").matches(":popover-open")`);
    await desk.sleep(120);
    assert.notEqual(await desk.run(`document.getElementById("file-menu").style.top`), "", "the script did not place the menu");
    await desk.key("Escape");
    await desk.until(`!document.getElementById("file-menu").matches(":popover-open")`);
    await desk.sleep(200);
    assert.equal(await desk.run(`document.getElementById("file-menu").getAttribute("style")`), written);
    const code = await desk.run(`document.getElementById("file-menu").closest("[data-demo]").querySelector("[data-demo-copy]").dataset.copyText`);
    assert.doesNotMatch(code, /inset|margin: 0px|top: \d/, "the demo's code carries where the script put the menu");
  });

  test("a popover shown by a script alone, with no button that opened it, is left where the browser puts it", async () => {
    await desk.open("/overlays", { boot: WITHOUT });
    await desk.run(STRIP);
    const got = JSON.parse(await desk.run(`(async () => { const menu = document.getElementById("file-menu"); menu.showPopover(); await new Promise((done) => setTimeout(done, 150)); const out = { top: menu.style.top, left: menu.style.left }; menu.hidePopover(); return JSON.stringify(out); })()`));
    assert.deepEqual(got, { top: "", left: "" });
  });
});

describe("a dialog that a press outside closes, a partly chosen box, and waiting for a leaving", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  const DIALOG = `(() => { document.getElementById("any-probe")?.remove(); const dialog = document.createElement("dialog"); dialog.id = "any-probe"; dialog.className = "dialog"; dialog.setAttribute("closedby", "any"); dialog.setAttribute("aria-label", "Probe"); dialog.innerHTML = '<p>Words</p><button type="button" class="btn btn-soft" id="any-inside">Inside</button>'; document.body.append(dialog); dialog.showModal(); })()`;

  test("a press outside a dialog that asks for it closes the dialog, and a press inside does not", async () => {
    await desk.open("/overlays");
    await desk.run(DIALOG);
    await desk.until(`document.getElementById("any-probe").open && document.getElementById("any-probe").getAnimations().length === 0`);
    await desk.click("#any-inside");
    assert.equal(await desk.run(`document.getElementById("any-probe").open`), true, "a press inside closed the dialog");
    // A press on the scrim, well clear of the dialog.
    await desk.send("Input.dispatchMouseEvent", { type: "mousePressed", x: 20, y: 20, button: "left", clickCount: 1 });
    await desk.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: 20, y: 20, button: "left", clickCount: 1 });
    await desk.until(`!document.getElementById("any-probe").open`);
    await desk.run(`document.getElementById("any-probe").remove()`);
  });

  /**
   * Presses made by script, which the browser's own closing never acts on, so what happens is the theme's doing alone:
   * one inside the dialog, one on its scrim that an app refuses, and one on its scrim that it lets through.
   */
  const PRESSES = `(async () => {
    const dialog = document.createElement("dialog"); dialog.className = "dialog"; dialog.setAttribute("closedby", "any"); dialog.setAttribute("aria-label", "Probe"); dialog.innerHTML = "<p>Words</p>"; document.body.append(dialog); dialog.showModal();
    const press = (x, y) => { for (const type of ["pointerdown", "click"]) dialog.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y })); };
    const box = dialog.getBoundingClientRect();
    const out = { known: "closedBy" in HTMLDialogElement.prototype };
    press(box.left + 20, box.top + 20);
    out.inside = dialog.open;
    dialog.addEventListener("cancel", (event) => event.preventDefault(), { once: true });
    press(8, 8);
    out.refused = dialog.open;
    // A drag that began on something else and ended on the scrim is no press on the scrim.
    document.body.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
    dialog.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, clientX: 8, clientY: 8 }));
    out.dragged = dialog.open;
    press(8, 8);
    out.closed = !dialog.open;
    dialog.remove();
    return JSON.stringify(out);
  })()`;

  test("where the browser does not close such a dialog, the script does: on a press outside, unless an app says no", async () => {
    // This Chrome closes one itself. It is made to say it can't before the page's script asks.
    await desk.open("/overlays", { boot: "delete HTMLDialogElement.prototype.closedBy;" });
    assert.deepEqual(JSON.parse(await desk.run(PRESSES)), { known: false, inside: true, refused: true, dragged: true, closed: true });
  });

  test("where the browser closes such a dialog itself, the script stands aside", async () => {
    await desk.open("/overlays");
    assert.deepEqual(JSON.parse(await desk.run(PRESSES)), { known: true, inside: true, refused: true, dragged: true, closed: false });
  });

  test("a box marked partly chosen is, when the page loads and when one arrives or is marked later", async () => {
    await desk.open("/forms");
    const got = JSON.parse(
      await desk.run(`(async () => {
        const first = document.querySelector("[data-demo-preview] input[data-indeterminate]");
        const out = { atLoad: first.indeterminate };
        const host = document.createElement("div");
        host.innerHTML = '<label class="choice"><input type="checkbox" class="checkbox" id="late-some" data-indeterminate /><span>Late</span></label><input type="checkbox" class="checkbox" id="late-plain" aria-label="Plain" />';
        document.querySelector("[data-page-main]").append(host);
        await new Promise((done) => setTimeout(done, 60));
        out.added = [document.getElementById("late-some").indeterminate, document.getElementById("late-plain").indeterminate];
        document.getElementById("late-plain").setAttribute("data-indeterminate", "");
        document.getElementById("late-some").removeAttribute("data-indeterminate");
        await new Promise((done) => setTimeout(done, 60));
        out.marked = [document.getElementById("late-some").indeterminate, document.getElementById("late-plain").indeterminate];
        host.remove();
        return JSON.stringify(out);
      })()`),
    );
    assert.deepEqual(got, { atLoad: true, added: [true, false], marked: [false, true] });
  });

  test("leave() waits for a leaving animation to end and no longer, and is over at once with nothing to play", async () => {
    await desk.open("/motion");
    const got = JSON.parse(
      await desk.run(`(async () => {
        const { leave } = await import(${JSON.stringify(MODULE)});
        const style = document.createElement("style");
        style.textContent = "@keyframes probe-out { to { opacity: 0 } } @keyframes probe-turn { to { rotate: 360deg } } .probe-leaves[data-leaving] { animation: probe-out 200ms both } .probe-turns { animation: probe-turn 1s linear infinite } .probe-held[data-leaving] { animation: probe-out 200ms both paused }";
        document.head.append(style);
        const make = (name) => { const box = document.createElement("div"); box.className = name; box.textContent = name; document.querySelector("[data-page-main]").append(box); return box; };
        const timed = async (box) => { const from = performance.now(); const value = await leave(box); return { took: performance.now() - from, value, marked: box.hasAttribute("data-leaving"), opacity: getComputedStyle(box).opacity }; };
        const out = { leaves: await timed(make("probe-leaves")), plain: await timed(make("probe-plain")), turns: await timed(make("probe-turns")) };
        // An animation whose clock stands still, as every animation's does in a page nobody is looking at in Safari.
        out.held = await Promise.race([timed(make("probe-held")), new Promise((done) => setTimeout(() => done({ took: Infinity }), 2000))]);
        for (const box of document.querySelectorAll(".probe-leaves, .probe-plain, .probe-turns, .probe-held")) box.remove();
        style.remove();
        return JSON.stringify(out);
      })()`),
    );
    assert.ok(got.leaves.took >= 180 && got.leaves.took < 600, `a 200ms leaving was waited on for ${got.leaves.took.toFixed(0)}ms`);
    assert.deepEqual([got.leaves.marked, got.leaves.opacity, got.leaves.value === undefined || got.leaves.value === null], [true, "0", true]);
    assert.ok(got.plain.took < 50, `with nothing to play it took ${got.plain.took.toFixed(0)}ms`);
    assert.equal(got.plain.marked, true);
    // Something that turns for ever of its own accord never ends: the leaving does not wait on it.
    assert.ok(got.turns.took < 50, `an endless animation held the leaving for ${got.turns.took.toFixed(0)}ms`);
    // And one that never moves is waited on for its own length, not for ever.
    assert.ok(got.held.took >= 200 && got.held.took < 700, `a leaving held still was waited on for ${got.held.took === null || got.held.took === Infinity ? "ever" : got.held.took.toFixed(0) + "ms"}`);
  });

  test("with reduced motion a named leaving is over at once", async () => {
    await desk.send("Emulation.setEmulatedMedia", { media: "", features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    try {
      await desk.open("/motion");
      const took = await desk.run(`(async () => { const { leave } = await import(${JSON.stringify(MODULE)}); const box = document.createElement("div"); box.className = "toast"; box.textContent = "Saved"; document.querySelector("[data-page-main]").append(box); const from = performance.now(); await leave(box); const took = performance.now() - from; box.remove(); return took; })()`);
      assert.ok(took < 50, `it took ${took.toFixed(0)}ms`);
    } finally {
      await desk.send("Emulation.setEmulatedMedia", { media: "", features: [] });
    }
  });
});

describe("toasts", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  /**
   * Opens the Feedback page with the module's two functions in reach, and nothing moving unless a test asks. The
   * site writes a corner of its own, clear of its bars. It is taken out unless a test asks for it, so that what the
   * script does for a page with none is what is held.
   */
  const SITES = `document.querySelector("body > .toaster:not([popover])")`;
  const start = async ({ motion = false, route = "/feedback", own = false } = {}) => {
    await desk.send("Emulation.setEmulatedMedia", { media: "", features: motion ? [] : [{ name: "prefers-reduced-motion", value: "reduce" }] });
    await desk.open(route);
    if (!own) await desk.run(`${SITES}?.remove()`);
    await desk.run(`import(${JSON.stringify(MODULE)}).then((script) => { window.toast = script.toast; window.__ran = []; })`);
  };
  const SHOWN = `[...document.querySelectorAll(".toaster > .toast")].map((toast) => toast.querySelector("p").textContent)`;
  const shown = () => desk.run(`JSON.stringify(${SHOWN})`).then(JSON.parse);
  const wait = (ms) => desk.sleep(ms);

  test("the first toast makes the corner, a region named Notifications, and is a status with its words in a paragraph", async () => {
    await start();
    assert.equal(await desk.run(`document.querySelectorAll(".toaster").length`), 0);
    await desk.run(`window.__first = toast("Link copied")`);
    const got = JSON.parse(await desk.run(`JSON.stringify((() => { const corner = document.querySelector(".toaster"); const made = corner.firstElementChild; return { corner: [corner.parentElement.tagName, corner.getAttribute("role"), corner.getAttribute("aria-label"), corner.children.length], toast: [made.className, made.getAttribute("role"), made.children.length, made.firstElementChild.tagName, made.textContent], handle: Object.keys(window.__first) }; })())`));
    assert.deepEqual(got.corner, ["BODY", "region", "Notifications", 1]);
    assert.deepEqual(got.toast, ["toast", "status", 1, "P", "Link copied"]);
    assert.deepEqual(got.handle, ["dismiss"]);
  });

  test("a tone is its class and an icon is its class, and a critical toast is an alert", async () => {
    await start();
    await desk.run(`toast("Couldn't save the scan", { tone: "tone-critical", icon: "icon-warning-circle" }); toast("Moved 3 files to the Trash", { tone: "tone-normal", icon: "icon-check" })`);
    const got = JSON.parse(await desk.run(`JSON.stringify([...document.querySelectorAll(".toaster > .toast")].map((made) => [made.className, made.getAttribute("role"), made.firstElementChild.className, getComputedStyle(made.firstElementChild).color !== getComputedStyle(made).color]))`));
    assert.deepEqual(got, [["toast tone-critical", "alert", "icon-warning-circle", true], ["toast tone-normal", "status", "icon-check", true]]);
  });

  test("words that hold markup are shown as words", async () => {
    await start();
    await desk.run(`toast('<img src=x onerror="window.__ran.push(1)"> <b>bold</b>')`);
    const got = JSON.parse(await desk.run(`JSON.stringify([document.querySelector(".toaster .toast p").children.length, document.querySelector(".toaster .toast p").textContent, window.__ran])`));
    assert.deepEqual(got, [0, '<img src=x onerror="window.__ran.push(1)"> <b>bold</b>', []]);
  });

  test("three show at once and the rest wait their turn, in order", async () => {
    await start();
    await desk.run(`window.__made = ["One", "Two", "Three", "Four", "Five"].map((words) => toast(words, { duration: 0 }))`);
    assert.deepEqual(await shown(), ["One", "Two", "Three"]);
    await desk.run(`window.__made[1].dismiss()`);
    await desk.until(`${SHOWN}.join() === "One,Three,Four"`);
    // One that is still waiting can be taken out of the line, and never shows.
    await desk.run(`window.__made[4].dismiss(); window.__made[0].dismiss()`);
    await wait(150);
    assert.deepEqual(await shown(), ["Three", "Four"]);
  });

  test("a toast leaves by itself: after 5 seconds, 10 with an action, or the time it is given", async () => {
    await start();
    // The clock is read, not waited for: what a toast would wait is on it for the test to see.
    await desk.run(`window.__waits = []; const real = window.setTimeout; window.setTimeout = (run, ms, ...rest) => { if (ms >= 300) window.__waits.push(Math.round(ms)); return real(run, ms, ...rest); }; toast("Plain"); toast("With an action", { action: { label: "Undo", run() {} } }); toast("Short", { duration: 400 });`);
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify(window.__waits)`)), [5000, 10000, 400]);
    await desk.until(`${SHOWN}.join() === "Plain,With an action"`);
  });

  test("its clock stops while the pointer is on it, and goes on with what was left when the pointer goes", async () => {
    await start();
    await desk.run(`toast("Stay a while", { duration: 500 })`);
    const at = JSON.parse(await desk.run(`JSON.stringify((() => { const r = document.querySelector(".toaster .toast").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })())`));
    await wait(200);
    await desk.send("Input.dispatchMouseEvent", { type: "mouseMoved", ...at });
    await wait(700);
    assert.deepEqual(await shown(), ["Stay a while"], "a toast left from under the pointer");
    await desk.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 5, y: 5 });
    // 300ms were left of its 500: it is still there shortly after, and gone soon after that.
    await wait(120);
    assert.deepEqual(await shown(), ["Stay a while"], "the clock started again from nothing, or never stopped");
    await desk.until(`${SHOWN}.length === 0`, { timeout: 1500 });
  });

  test("its clock stops while the page is hidden", async () => {
    await start();
    await desk.run(`toast("While you were away", { duration: 400 }); Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange"));`);
    await wait(800);
    assert.deepEqual(await shown(), ["While you were away"], "a toast left while nobody could see it");
    await desk.run(`Object.defineProperty(document, "hidden", { configurable: true, get: () => false }); document.dispatchEvent(new Event("visibilitychange"));`);
    await desk.until(`${SHOWN}.length === 0`, { timeout: 1500 });
  });

  test("a toast made while the page is hidden waits for it to be seen", async () => {
    await start();
    await desk.run(`Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); toast("Made unseen", { duration: 300 });`);
    await wait(700);
    assert.deepEqual(await shown(), ["Made unseen"]);
    await desk.run(`Object.defineProperty(document, "hidden", { configurable: true, get: () => false }); document.dispatchEvent(new Event("visibilitychange"));`);
    await desk.until(`${SHOWN}.length === 0`, { timeout: 1500 });
  });

  test("with the keyboard alone: Tab reaches its action, focus holds it there, Enter runs the action, and focus goes back where it was", async () => {
    await start();
    await desk.run(`toast("Message deleted", { icon: "icon-trash", duration: 500, action: { label: "Undo", run() { window.__ran.push("undo"); } } })`);
    // The corner is the last thing in the page, so Tab from the last thing before it reaches the toast.
    await desk.run(`(() => { const all = [...document.querySelectorAll("a[href], button, input, select, textarea, [tabindex]")].filter((found) => !found.closest(".toaster") && found.tabIndex >= 0 && !found.disabled && found.checkVisibility()); window.__before = all.at(-1); window.__before.focus(); })()`);
    await desk.key("Tab");
    assert.equal(await desk.run(`document.activeElement.closest(".toast") ? document.activeElement.textContent : document.activeElement.tagName`), "Undo");
    await wait(800);
    assert.deepEqual(await shown(), ["Message deleted"], "a toast left while focus was on its action");
    await desk.key("Enter");
    await desk.until(`${SHOWN}.length === 0`);
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify(window.__ran)`)), ["undo"]);
    assert.equal(await desk.run(`document.activeElement === window.__before`), true, "focus was lost when the toast left");
  });

  test("one that stays has a close button named Dismiss, drawn as a cross, and dismissing twice does nothing more", async () => {
    await start();
    await desk.run(`window.__stays = toast("The scan found 214 GB to clear", { duration: 0 })`);
    await wait(300);
    const got = JSON.parse(await desk.run(`JSON.stringify((() => { const made = document.querySelector(".toaster .toast"); const close = made.querySelector("button"); const cross = getComputedStyle(close, "::before"); return { label: close.getAttribute("aria-label"), text: close.textContent, type: close.type, cross: [cross.content, cross.width, cross.maskImage.startsWith("url(")], last: made.lastElementChild === close }; })())`));
    assert.deepEqual(got, { label: "Dismiss", text: "", type: "button", cross: ['""', "16px", true], last: true });
    await desk.click(".toaster .toast button");
    await desk.until(`${SHOWN}.length === 0`);
    assert.equal(await desk.run(`(() => { try { window.__stays.dismiss(); window.__stays.dismiss(); return "quiet"; } catch (error) { return String(error); } })()`), "quiet");
  });

  test("an action that throws still takes its toast away, and a duration that is no length of time stays with a way out", async () => {
    await start();
    await desk.run(`window.__errors = []; addEventListener("error", (event) => { window.__errors.push(event.message); event.preventDefault(); }); toast("Message deleted", { action: { label: "Undo", run() { throw new Error("no message to put back"); } } })`);
    await desk.click(".toaster .toast button");
    await desk.until(`${SHOWN}.length === 0`);
    assert.match(JSON.parse(await desk.run(`JSON.stringify(window.__errors)`)).join(), /no message to put back/, "the error was swallowed");
    // Less than nothing, or not a number at all: it stays, and can be dismissed.
    await desk.run(`toast("Minus one", { duration: -1 }); toast("Not a number", { duration: Number.NaN })`);
    await wait(300);
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify([...document.querySelectorAll(".toaster > .toast")].map((made) => [made.querySelector("p").textContent, made.querySelector("button")?.getAttribute("aria-label") ?? null]))`)), [["Minus one", "Dismiss"], ["Not a number", "Dismiss"]]);
  });

  test("a page's own corner is used where it stands, with its own name and its own word for Dismiss", async () => {
    await start();
    await desk.run(`(() => { const corner = document.createElement("div"); corner.className = "toaster"; corner.id = "own-corner"; corner.setAttribute("role", "region"); corner.setAttribute("aria-label", "Mitteilungen"); corner.dataset.dismiss = "Schließen"; document.querySelector("[data-page-main]").append(corner); toast("Gespeichert", { duration: 0 }); })()`);
    const got = JSON.parse(await desk.run(`JSON.stringify([document.querySelectorAll(".toaster").length, document.querySelector("#own-corner .toast button").getAttribute("aria-label"), document.getElementById("own-corner").getAttribute("aria-label")])`));
    assert.deepEqual(got, [1, "Schließen", "Mitteilungen"]);
  });

  test("a toast shows after the router has changed the page, in a corner made again", async () => {
    await start();
    await desk.run(`toast("Before", { duration: 0 })`);
    await desk.click('[data-sidebar] a[href="/tables"]');
    await desk.until(`location.pathname === "/tables" && document.querySelector("h1")?.textContent.trim() === "Tables"`);
    // The corner the script made went with the old page. The new page's own is taken out as well, so the script has
    // to make one again.
    await desk.run(`${SITES}?.remove(); toast("After", { duration: 0 })`);
    const got = JSON.parse(await desk.run(`JSON.stringify([document.querySelectorAll(".toaster").length, document.querySelector(".toaster").isConnected, ${SHOWN}])`));
    // The toast that was on show came with the page's change, as it would in an app that keeps its corner.
    assert.deepEqual(got, [1, true, ["Before", "After"]]);
  });

  test("the site's own corner holds its toasts clear of the key bar on a desktop and of the mobile header, and the next page has one too", async () => {
    await start({ own: true });
    assert.equal(await desk.run(`document.querySelectorAll(".toaster").length`), 1, "the site writes no corner of its own");
    await desk.run(`toast("Link copied", { duration: 0 })`);
    const CLEAR = (bar) => `JSON.stringify((() => { const made = document.querySelector(".toaster > .toast").getBoundingClientRect(); const bar = document.querySelector(${JSON.stringify(bar)}).getBoundingClientRect(); return { shown: bar.height > 0, gap: Math.round(bar.top > made.top ? bar.top - made.bottom : made.top - bar.bottom), inside: made.bottom <= innerHeight && made.right <= innerWidth && made.left >= 0 }; })())`;
    const wide = JSON.parse(await desk.run(CLEAR("[data-key-bar]")));
    assert.ok(wide.shown && wide.inside && wide.gap >= 8, `on a desktop the toast is ${wide.gap}px above the key bar`);
    // The router brings the next page's corner, and a toast made there goes into it.
    await desk.click('[data-sidebar] a[href="/tables"]');
    await desk.until(`location.pathname === "/tables" && document.querySelector("h1")?.textContent.trim() === "Tables"`);
    await desk.run(`toast("After", { duration: 0 })`);
    // The toast that was on show came along into the next page's corner.
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify([document.querySelectorAll(".toaster").length, ${SHOWN}])`)), [1, ["Link copied", "After"]]);
    // On a phone, in a browser of its own: touch stays on for as long as a browser lives.
    const phone = await launch();
    try {
      await phone.open("/feedback", { width: 390, height: 844, touch: true });
      await phone.run(`import(${JSON.stringify(MODULE)}).then((script) => script.toast("Link copied", { duration: 0 }))`);
      const narrow = JSON.parse(await phone.run(CLEAR("[data-dock-pill]")));
      assert.ok(narrow.shown && narrow.inside && narrow.gap >= 8, `on a phone the toast is ${narrow.gap}px below the header`);
    } finally {
      await phone.close();
    }
  });

  test("toasts in a corner that is taken away come back in one made again, three at once still, and the line behind them still moves", async () => {
    await start();
    await desk.run(`window.__made = ["One", "Two", "Three", "Four", "Five"].map((words) => toast(words, { duration: 0 }))`);
    assert.deepEqual(await shown(), ["One", "Two", "Three"]);
    // What a router does to a corner the script made: it goes with the rest of the page, and nothing dismisses the
    // toasts that were in it. One made in the same breath waits behind the ones that were waiting.
    await desk.run(`document.querySelector(".toaster").remove(); window.__made.push(toast("Six", { duration: 0 }))`);
    assert.deepEqual(await shown(), ["One", "Two", "Three"]);
    assert.equal(await desk.run(`document.querySelectorAll(".toaster").length`), 1);
    await desk.run(`window.__made[0].dismiss(); window.__made[1].dismiss(); window.__made[2].dismiss()`);
    await desk.until(`${SHOWN}.join() === "Four,Five,Six"`);
  });

  test("a status's words are kept from a screen reader for a moment, so that it has a change to say, and an alert's are not", async () => {
    await start();
    const HIDDEN = `JSON.stringify([...document.querySelectorAll(".toaster > .toast p")].map((words) => words.getAttribute("aria-hidden")))`;
    // Made and read in one turn of the page, so the moment has not passed.
    const first = await desk.run(`(() => { toast("Link copied", { duration: 0 }); toast("Couldn't save the scan", { tone: "tone-critical", duration: 0 }); return ${HIDDEN}; })()`);
    assert.deepEqual(JSON.parse(first), ["true", null]);
    // What a person sees does not wait.
    assert.deepEqual(await shown(), ["Link copied", "Couldn't save the scan"]);
    await desk.until(`${HIDDEN} === "[null,null]"`);
  });

  test("a corner written into a page for show, where it stands in the flow, is left alone", async () => {
    await start({ route: "/appearance" });
    const before = await desk.run(`document.querySelectorAll(".toaster").length + ":" + document.querySelectorAll(".toaster .toast").length`);
    assert.match(before, /^[1-9]\d*:[1-9]/, "the page shows no corner of its own any more, so this test holds nothing");
    await desk.run(`toast("Saved", { duration: 0 })`);
    const got = JSON.parse(await desk.run(`JSON.stringify((() => { const made = [...document.querySelectorAll(".toast")].find((found) => found.textContent === "Saved"); const corner = made.parentElement; return [corner.parentElement.tagName, corner.matches(":popover-open"), getComputedStyle(corner).position, document.querySelectorAll(".toaster").length + ":" + document.querySelectorAll(".toaster .toast").length]; })())`));
    const [corners, toasts] = before.split(":").map(Number);
    assert.deepEqual(got, ["BODY", true, "fixed", `${corners + 1}:${toasts + 1}`]);
  });

  test("a corner written inside a dialog is passed over while the dialog is closed, and used while it is open, where its toasts can be pressed", async () => {
    await start();
    await desk.run(`(() => { const dialog = document.createElement("dialog"); dialog.id = "inside-probe"; dialog.className = "dialog"; dialog.setAttribute("aria-label", "Probe"); dialog.innerHTML = '<p>Words</p><div class="toaster" role="region" aria-label="Notifications"></div>'; document.body.prepend(dialog); })()`);
    const WHERE = (words) => `(() => { const made = [...document.querySelectorAll(".toast")].find((found) => found.querySelector("p").textContent === ${JSON.stringify(words)}); return made ? [made.closest("dialog")?.id ?? "page", made.parentElement.matches(":popover-open")] : null; })()`;
    // Closed, its corner can't be seen, so a toast goes to the page's.
    await desk.run(`toast("Outside", { duration: 0 })`);
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify(${WHERE("Outside")})`)), ["page", true]);
    // Open, a toast goes inside it, where nothing is inert.
    await desk.run(`document.getElementById("inside-probe").showModal(); window.__undone = 0; toast("Inside", { duration: 0, action: { label: "Undo", run() { window.__undone += 1; } } })`);
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify(${WHERE("Inside")})`)), ["inside-probe", true]);
    await wait(100);
    // The toast that was on the page came into the dialog too, and stands first. The one made here is last.
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify([...document.querySelectorAll("#inside-probe .toaster > .toast p")].map((words) => words.textContent))`)), ["Outside", "Inside"]);
    await desk.click("#inside-probe .toast:last-child button");
    await desk.until(`window.__undone === 1`);
    await desk.run(`document.getElementById("inside-probe").close(); document.getElementById("inside-probe").remove()`);
  });

  test("a toast made while a dialog is open goes inside that dialog, where it is read out, can be pressed and holds its clock, and the dialog is left as it was when it closes", async () => {
    await start({ own: true });
    await desk.run(`(() => { const dialog = document.createElement("dialog"); dialog.id = "in-probe"; dialog.className = "dialog"; dialog.setAttribute("aria-label", "Probe"); dialog.setAttribute("closedby", "any"); dialog.innerHTML = "<p>Words</p>"; document.body.append(dialog); dialog.showModal(); window.__undone = 0; toast("Message deleted", { duration: 600, action: { label: "Undo", run() { window.__undone += 1; } } }); })()`);
    const WHERE = `JSON.stringify((() => { const made = document.querySelector(".toaster > .toast"); const corner = made?.parentElement; return made ? { dialog: made.closest("dialog")?.id ?? null, corner: [corner.className, corner.getAttribute("role"), corner.getAttribute("aria-label"), corner.matches(":popover-open")], corners: document.querySelectorAll(".toaster").length } : null; })())`;
    const inside = JSON.parse(await desk.run(WHERE));
    // The corner the script made in the dialog stands where the page's own does, by the page's own classes.
    const pageCorner = await desk.run(`document.querySelector("body > .toaster").className`);
    assert.deepEqual(inside, { dialog: "in-probe", corner: [pageCorner, "region", "Notifications", true], corners: 2 });
    // Nothing in an open dialog is out of reach, so it is in the tree a screen reader reads.
    const { nodes } = await desk.send("Accessibility.getFullAXTree");
    assert.ok(nodes.some((node) => !node.ignored && node.name?.value === "Undo" && node.role?.value === "button"), "the toast's action is not in the accessibility tree");
    // The pointer resting on it holds its clock.
    const at = JSON.parse(await desk.run(`JSON.stringify((() => { const r = document.querySelector(".toaster > .toast p").getBoundingClientRect(); return { x: Math.round(r.left + 10), y: Math.round(r.top + r.height / 2) }; })())`));
    await desk.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: at.x - 4, y: at.y - 2 });
    await desk.send("Input.dispatchMouseEvent", { type: "mouseMoved", ...at });
    await wait(900);
    assert.deepEqual(await shown(), ["Message deleted"], "a toast in a dialog left while the pointer was on it");
    // A press on its action runs the action, and does not pass through to close the dialog.
    await desk.click(".toaster > .toast button");
    await desk.until(`window.__undone === 1 && ${SHOWN}.length === 0`);
    assert.equal(await desk.run(`document.getElementById("in-probe").open`), true, "the press closed the dialog");
    // The corner the script made is taken out when it empties, and when the dialog closes nothing of the script's is left in it.
    assert.equal(await desk.run(`document.querySelectorAll("#in-probe .toaster").length`), 0);
    await desk.run(`document.getElementById("in-probe").close(); document.getElementById("in-probe").remove()`);
  });

  test("toasts on show go into a dialog that opens and come back out when it closes, or when it is taken away while open, and stay on show", async () => {
    await start({ own: true });
    await desk.run(`toast("One", { duration: 0 }); toast("Two", { duration: 0 })`);
    const HOME = `JSON.stringify([...document.querySelectorAll(".toaster > .toast")].map((made) => [made.querySelector("p").textContent, made.closest("dialog")?.id ?? "page", made.parentElement.matches(":popover-open"), made.getAnimations().length]))`;
    assert.deepEqual(JSON.parse(await desk.run(HOME)).map((row) => row.slice(0, 3)), [["One", "page", true], ["Two", "page", true]]);
    await desk.run(`(() => { const dialog = document.createElement("dialog"); dialog.id = "move-probe"; dialog.className = "dialog"; dialog.setAttribute("aria-label", "Probe"); dialog.innerHTML = "<p>Words</p>"; document.body.append(dialog); dialog.showModal(); })()`);
    await desk.until(`document.querySelectorAll("#move-probe .toaster > .toast").length === 2`);
    // In the dialog, in the order they were made, and none of them enters again.
    assert.deepEqual(JSON.parse(await desk.run(HOME)), [["One", "move-probe", true, 0], ["Two", "move-probe", true, 0]]);
    await desk.run(`document.getElementById("move-probe").close()`);
    await desk.until(`document.querySelectorAll("#move-probe .toast").length === 0 && ${SHOWN}.length === 2`);
    assert.deepEqual(JSON.parse(await desk.run(HOME)).map((row) => row.slice(0, 3)), [["One", "page", true], ["Two", "page", true]]);
    assert.equal(await desk.run(`document.querySelectorAll("#move-probe .toaster").length`), 0, "the script left a corner in the app's dialog");
    // Taken out of the page while open, as a framework does when it drops a dialog: its toasts are not lost with it.
    await desk.run(`document.getElementById("move-probe").showModal()`);
    await desk.until(`document.querySelectorAll("#move-probe .toaster > .toast").length === 2`);
    await desk.run(`document.getElementById("move-probe").remove()`);
    await desk.until(`${SHOWN}.length === 2`);
    assert.deepEqual(JSON.parse(await desk.run(HOME)).map((row) => row.slice(0, 3)), [["One", "page", true], ["Two", "page", true]]);
    // One that was dismissed while it was in the dialog does not come back.
    await desk.run(`(() => { const dialog = document.createElement("dialog"); dialog.id = "gone-probe"; dialog.className = "dialog"; dialog.setAttribute("aria-label", "Probe"); dialog.innerHTML = "<p>Words</p>"; document.body.append(dialog); dialog.showModal(); window.__three = toast("Three", { duration: 0 }); })()`);
    await desk.until(`document.querySelectorAll("#gone-probe .toaster > .toast").length === 3`);
    await desk.run(`window.__three.dismiss(); document.getElementById("gone-probe").remove()`);
    await wait(300);
    assert.deepEqual(await shown(), ["One", "Two"]);
  });

  test("F8 moves focus to the newest toast's button, or to the corner when no toast has one, and does nothing when there is no toast", async () => {
    await start({ own: true });
    await desk.run(`(() => { window.__keys = []; addEventListener("keydown", (event) => { if (event.key === "F8") setTimeout(() => window.__keys.push(event.defaultPrevented)); }); window.__before = document.querySelector('[data-demo-preview] [data-toast="plain"]'); window.__before.focus(); })()`);
    await desk.key("F8");
    await wait(50);
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify([window.__keys, document.activeElement === window.__before])`)), [[false], true], "with no toast F8 was taken from the page");
    // A toast that leaves by itself and has no action holds no button, so the corner takes focus.
    await desk.run(`toast("Link copied", { duration: 60000 })`);
    await desk.key("F8");
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify([document.activeElement.className.split(" ")[0], document.activeElement.getAttribute("role"), document.activeElement.tabIndex])`)), ["toaster", "region", -1]);
    // With a toast that has an action: its button, and its clock stops there.
    await desk.run(`window.__before.focus(); window.__ran = []; toast("Message deleted", { duration: 500, action: { label: "Undo", run() { window.__ran.push("undo"); } } })`);
    await desk.key("F8");
    assert.equal(await desk.run(`document.activeElement.textContent`), "Undo");
    await wait(800);
    assert.ok((await shown()).includes("Message deleted"), "the toast left while focus was on its action");
    await desk.key("Enter");
    await desk.until(`!${SHOWN}.includes("Message deleted")`);
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify([window.__ran, document.activeElement === window.__before])`)), [["undo"], true], "focus did not go back where it came from");
  });

  test("with two dialogs open a toast goes in the one on top, the last opened, wherever it stands in the page, and back to the other when it closes", async () => {
    await start({ own: true });
    await desk.run(`(() => { for (const id of ["dlg-first", "dlg-second"]) { const dialog = document.createElement("dialog"); dialog.id = id; dialog.className = "dialog"; dialog.setAttribute("aria-label", id); dialog.innerHTML = "<p>Words</p>"; document.body.append(dialog); } document.getElementById("dlg-second").showModal(); })()`);
    // Opened and used in one breath, as an app's own function does.
    await desk.run(`document.getElementById("dlg-first").showModal(); toast("Saved", { duration: 0 })`);
    const WHERE = `[...document.querySelectorAll(".toaster > .toast")].map((made) => made.closest("dialog")?.id ?? "page")`;
    assert.deepEqual(await desk.run(WHERE), ["dlg-first"], "the toast is under the dialog on top");
    assert.equal(await desk.run(`document.querySelectorAll("#dlg-second .toaster").length`), 0, "a corner was left in the dialog under it");
    // The line a screen reader is told goes there too. A button in a demo is one the site leaves to the script.
    await desk.run(`document.getElementById("dlg-first").insertAdjacentHTML("beforeend", '<div data-demo-preview><button type="button" id="dlg-copy" data-copy-text="copied">Copy</button></div>')`);
    await desk.click("#dlg-copy");
    assert.equal(await desk.run(`[...document.querySelectorAll('[role="status"][style*="clip-path"]')].map((line) => line.closest("dialog")?.id ?? "page").join()`), "dlg-first");
    await desk.run(`document.getElementById("dlg-first").close()`);
    await desk.until(`${WHERE}.join() === "dlg-second"`);
    // Opened again, it is on top again, and so is the other when it is the one opened again.
    await desk.run(`document.getElementById("dlg-first").showModal()`);
    await desk.until(`${WHERE}.join() === "dlg-first"`);
    await desk.run(`document.getElementById("dlg-second").close(); document.getElementById("dlg-second").showModal()`);
    await desk.until(`${WHERE}.join() === "dlg-second"`);
    await desk.run(`for (const id of ["dlg-first", "dlg-second"]) document.getElementById(id).close()`);
    await desk.until(`${WHERE}.join() === "page"`);
  });

  test("a duration of Infinity, or one longer than a browser can count, keeps a toast until it is dismissed", async () => {
    await start();
    await desk.run(`toast("For ever", { duration: Infinity }); toast("For a year or thirty", { duration: 1e12 })`);
    await wait(300);
    assert.deepEqual(await shown(), ["For ever", "For a year or thirty"]);
    assert.deepEqual(await desk.run(`[...document.querySelectorAll(".toaster > .toast button")].map((button) => button.getAttribute("aria-label"))`), ["Dismiss", "Dismiss"]);
  });

  test("F8 with a toast that has no button holds its clock while its corner has focus, and focus goes back where it was", async () => {
    await start({ own: true });
    const BEFORE = `[data-demo-preview] [data-toast="plain"]`;
    const at = () => desk.run(`document.activeElement === document.querySelector(${JSON.stringify(BEFORE)}) ? "before" : document.activeElement.className.split(" ")[0]`);
    await desk.run(`document.querySelector(${JSON.stringify(BEFORE)}).focus(); window.__made = toast("Link copied", { duration: 500 })`);
    await desk.key("F8");
    assert.equal(await at(), "toaster");
    await wait(900);
    assert.deepEqual(await shown(), ["Link copied"], "the toast left while focus was on its corner");
    // One that arrives while focus is there waits as well.
    await desk.run(`toast("And another", { duration: 300 })`);
    await wait(700);
    assert.deepEqual(await shown(), ["Link copied", "And another"]);
    // F8 again goes back, and the clocks go on.
    await desk.key("F8");
    assert.equal(await at(), "before");
    await desk.until(`${SHOWN}.length === 0`, { timeout: 2500 });
    // Taken away by the app while focus is on the corner, the last toast gives focus back as it leaves.
    await desk.run(`window.__made = toast("Uploading", { duration: 60000 })`);
    await desk.key("F8");
    assert.equal(await at(), "toaster");
    await desk.run(`window.__made.dismiss()`);
    await desk.until(`${SHOWN}.length === 0`);
    assert.equal(await at(), "before", "focus was lost with the last toast");
  });

  test("F8, then Tab to a button that came later, still goes back to where focus was before the toasts", async () => {
    await start({ own: true });
    await desk.run(`document.querySelector('[data-demo-preview] [data-toast="plain"]').focus(); toast("Link copied", { duration: 60000 })`);
    await desk.key("F8");
    await desk.run(`toast("Message deleted", { duration: 60000, action: { label: "Undo", run() {} } })`);
    await desk.key("Tab");
    assert.equal(await desk.run("document.activeElement.textContent"), "Undo");
    await desk.key("Enter");
    await desk.until(`!${SHOWN}.includes("Message deleted")`);
    assert.equal(await desk.run(`document.activeElement.dataset.toast`), "plain");
  });

  test("a toast made while a dialog is open is drawn over the dialog's scrim, not under it", async () => {
    await start();
    await desk.run(`toast("Before the dialog", { duration: 0 })`);
    await desk.run(`(() => { const dialog = document.createElement("dialog"); dialog.id = "over-probe"; dialog.className = "dialog"; dialog.setAttribute("aria-label", "Probe"); dialog.innerHTML = "<p>Words</p>"; document.body.append(dialog); dialog.showModal(); toast("Saved", { duration: 0 }); })()`);
    await wait(200);
    const got = JSON.parse(await desk.run(`JSON.stringify((() => { const made = [...document.querySelectorAll(".toaster > .toast")].at(-1); const corner = made.parentElement; const r = made.getBoundingClientRect(); const probe = document.createElement("span"); probe.style.backgroundColor = "var(--role-surface-floating)"; document.body.append(probe); const c = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d"); c.fillStyle = getComputedStyle(probe).backgroundColor; c.fillRect(0, 0, 1, 1); probe.remove(); return { open: corner.matches(":popover-open"), box: { x: r.left + scrollX + 4, y: r.top + scrollY + 4, width: 6, height: 6 }, floating: [...c.getImageData(0, 0, 1, 1).data].slice(0, 3), count: corner.children.length }; })())`));
    assert.equal(got.open, true, "the corner is not in the top layer");
    assert.equal(got.count, 2);
    const { data } = await desk.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { ...got.box, scale: 1 } });
    const { decode } = await import("./png.mjs");
    const pixel = decode(Buffer.from(data, "base64")).at(3, 3).slice(0, 3);
    assert.ok(pixel.every((channel, at) => Math.abs(channel - got.floating[at]) <= 3), `the toast's own fill is ${got.floating}, and what is painted there is ${pixel}: it is under the scrim`);
    await desk.run(`document.getElementById("over-probe").close(); document.getElementById("over-probe").remove()`);
  });

  test("the page's buttons make live toasts", async () => {
    await start({ motion: true });
    await desk.click('[data-demo-preview] [data-toast="undo"]');
    await desk.until(`${SHOWN}.length === 1`);
    const got = JSON.parse(await desk.run(`JSON.stringify((() => { const made = document.querySelector(".toaster .toast"); return [made.firstElementChild.className, made.querySelector("p").textContent, made.querySelector("button").textContent, made.getAnimations().map((animation) => animation.animationName)]; })())`));
    assert.deepEqual(got.slice(0, 3), ["icon-trash", "Message deleted", "Undo"]);
    await desk.click(".toaster .toast button");
    await desk.until(`${SHOWN}.length === 0`);
  });
});

describe("the command palette, with the keyboard alone", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  const open = async () => {
    await desk.open("/overlays");
    await desk.run(`(() => { window.__marks = []; document.addEventListener("bruhs:select", (event) => window.__marks.push([event.target.className, event.detail.item.id])); document.querySelector('[data-demo-preview] button[onclick*="commands"]').focus(); })()`);
    await desk.key("Enter");
    await desk.until(`document.getElementById("commands").open && document.getElementById("commands").getAnimations().length === 0`);
  };
  const STATE = `JSON.stringify((() => { const palette = document.getElementById("commands"); const field = palette.querySelector("input"); const rows = [...palette.querySelectorAll('[role="option"]')]; return { open: palette.open, focus: document.activeElement === field ? "field" : (document.activeElement.id || document.activeElement.tagName), value: field.value, shown: rows.filter((row) => !row.hidden).map((row) => row.id.replace("command-", "")), marked: rows.filter((row) => row.getAttribute("aria-selected") === "true").map((row) => row.id.replace("command-", "")), names: field.getAttribute("aria-activedescendant"), headings: [...palette.querySelectorAll(".palette-heading")].filter((heading) => !heading.hidden).map((heading) => heading.textContent), status: palette.querySelector(".palette-status").textContent, list: !palette.querySelector(".palette-list").hidden }; })())`;
  const state = () => desk.run(STATE).then(JSON.parse);
  const ALL = ["scan", "folder", "last", "pause", "dark", "light", "system", "contrast"];

  test("it opens with focus in its field, every row on show and the first marked", async () => {
    await open();
    const got = await state();
    assert.deepEqual([got.focus, got.value, got.shown, got.marked, got.names], ["field", "", ALL, ["scan"], "command-scan"]);
    assert.deepEqual(got.headings, ["Scan", "Appearance"]);
  });

  test("typing leaves the rows that hold every word typed, in their own words or their keywords, and hides a group with none left", async () => {
    await open();
    await desk.type("scan");
    let got = await state();
    assert.deepEqual(got.shown, ["scan", "folder", "last", "pause"]);
    assert.deepEqual(got.headings, ["Scan"]);
    assert.deepEqual(got.marked, ["scan"]);
    // Two words: both must be there, in any order.
    await desk.type(" last");
    got = await state();
    assert.deepEqual([got.shown, got.marked, got.names], [["last"], ["last"], "command-last"]);
    // A word that is only in a row's keywords finds it.
    await desk.run(`(() => { const field = document.querySelector("#commands input"); field.value = "night"; field.dispatchEvent(new Event("input", { bubbles: true })); })()`);
    got = await state();
    assert.deepEqual([got.shown, got.headings], [["dark"], ["Appearance"]]);
    // What is left is what a person sees: every other row takes no room.
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify([...document.querySelectorAll('#commands [role="option"]')].filter((row) => row.getClientRects().length).map((row) => row.id.replace("command-", "")))`)), ["dark"]);
  });

  test("what matches nothing says so, with what was typed cut at 40 characters, and the list takes no room", async () => {
    await open();
    const long = "zzz".repeat(20);
    await desk.run(`(() => { const field = document.querySelector("#commands input"); field.value = ${JSON.stringify(long)}; field.dispatchEvent(new Event("input", { bubbles: true })); })()`);
    const got = await state();
    assert.deepEqual([got.shown, got.marked, got.names, got.list], [[], [], null, false]);
    assert.equal(got.status, `Nothing matches ${long.slice(0, 40)}.`);
    // And it comes back when something matches again.
    await desk.run(`(() => { const field = document.querySelector("#commands input"); field.value = ""; field.dispatchEvent(new Event("input", { bubbles: true })); })()`);
    const back = await state();
    assert.deepEqual([back.shown, back.status, back.list, back.marked], [ALL, "", true, ["scan"]]);
  });

  test("Down and Up move the mark through the rows on show and round at each end, and focus never leaves the field", async () => {
    await open();
    await desk.key("ArrowDown");
    let got = await state();
    assert.deepEqual([got.marked, got.names, got.focus], [["folder"], "command-folder", "field"]);
    await desk.key("ArrowUp");
    await desk.key("ArrowUp");
    got = await state();
    assert.deepEqual([got.marked, got.focus], [["contrast"], "field"], "Up from the first row did not go round to the last");
    await desk.key("ArrowDown");
    assert.deepEqual((await state()).marked, ["scan"]);
    // The list says where the mark went, each time it moved.
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify(window.__marks.map(([list, id]) => [list, id.replace("command-", "")]))`)), [["palette-list", "folder"], ["palette-list", "scan"], ["palette-list", "contrast"], ["palette-list", "scan"]]);
    // Among what a query leaves, too.
    await desk.type("scan");
    await desk.key("ArrowUp");
    assert.deepEqual((await state()).marked, ["pause"]);
  });

  test("Enter presses the marked row, the palette closes, and focus goes back to the button that opened it", async () => {
    await open();
    await desk.run(`window.__pressed = []; document.getElementById("commands").addEventListener("click", (event) => { const row = event.target.closest('[role="option"]'); if (row) window.__pressed.push(row.id); })`);
    await desk.key("ArrowDown");
    await desk.key("Enter");
    await desk.until(`!document.getElementById("commands").open`);
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify(window.__pressed)`)), ["command-folder"]);
    assert.equal(await desk.run(`document.activeElement.getAttribute("onclick")`), "commands.showModal()", "focus did not go back to the button");
    // Opened again, it has forgotten the last time.
    await desk.key("Enter");
    await desk.until(`document.getElementById("commands").open`);
    const got = await state();
    assert.deepEqual([got.value, got.shown, got.marked], ["", ALL, ["scan"]]);
  });

  test("Enter on the close button closes the palette and presses no row", async () => {
    await open();
    await desk.run(`window.__pressed = []; document.getElementById("commands").addEventListener("click", (event) => { const row = event.target.closest('[role="option"]'); if (row) window.__pressed.push(row.id); })`);
    await desk.key("Tab");
    assert.equal(await desk.run(`document.activeElement.getAttribute("aria-label")`), "Esc, close");
    await desk.key("Enter");
    await desk.until(`!document.getElementById("commands").open`);
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify(window.__pressed)`)), []);
  });

  test("a row that is a link a router takes over still closes the palette", async () => {
    await open();
    // What a router's link does: it prevents the press and goes where the link leads itself.
    await desk.run(`document.getElementById("command-folder").addEventListener("click", (event) => event.preventDefault())`);
    await desk.key("ArrowDown");
    await desk.key("Enter");
    await desk.until(`!document.getElementById("commands").open`);
  });

  test("Enter that ends a word being composed presses no row", async () => {
    await open();
    await desk.run(`window.__pressed = []; document.getElementById("commands").addEventListener("click", (event) => { const row = event.target.closest('[role="option"]'); if (row) window.__pressed.push(row.id); })`);
    // Safari sends the key that ends a composition as code 229, and says no composition is going on.
    await desk.run(`document.querySelector("#commands input").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", keyCode: 229, bubbles: true, cancelable: true }))`);
    await desk.sleep(100);
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify([window.__pressed, document.getElementById("commands").open])`)), [[], true]);
  });

  test("a row that a class hides is passed by the keys, and is never pressed", async () => {
    await open();
    await desk.run(`window.__pressed = []; document.getElementById("commands").addEventListener("click", (event) => { const row = event.target.closest('[role="option"]'); if (row) window.__pressed.push(row.id); }); document.getElementById("command-folder").classList.add("hidden")`);
    assert.equal(await desk.run(`getComputedStyle(document.getElementById("command-folder")).display`), "none", "the site's stylesheet has no hidden utility, so this test holds nothing");
    await desk.key("ArrowDown");
    assert.deepEqual((await state()).marked, ["last"]);
    await desk.key("ArrowUp");
    await desk.key("ArrowUp");
    assert.deepEqual((await state()).marked, ["contrast"]);
  });

  test("while it closes it stays a column, as it was open", async () => {
    await open();
    const got = JSON.parse(await desk.run(`JSON.stringify((() => { const palette = document.getElementById("commands"); const tall = palette.getBoundingClientRect().height; palette.close(); const style = getComputedStyle(palette); return { display: style.display, direction: style.flexDirection, taller: palette.getBoundingClientRect().height > tall + 1 }; })())`));
    assert.notEqual(got.display, "none", "the palette is gone the moment it closes, so this test holds nothing");
    assert.deepEqual([got.direction, got.taller], ["column", false]);
  });

  test("Escape closes it and gives focus back, and with nothing marked Enter does nothing", async () => {
    await open();
    await desk.type("zzz");
    await desk.key("Enter");
    assert.equal((await state()).open, true);
    await desk.key("Escape");
    await desk.until(`!document.getElementById("commands").open`);
    assert.equal(await desk.run(`document.activeElement.getAttribute("onclick")`), "commands.showModal()");
  });

  test("a row that says to keep the palette open does, and focus stays in the field", async () => {
    await open();
    await desk.run(`document.getElementById("command-contrast").setAttribute("data-keep-open", "")`);
    await desk.key("ArrowUp");
    await desk.key("Enter");
    await desk.sleep(150);
    const got = await state();
    assert.deepEqual([got.open, got.focus, got.marked], [true, "field", ["contrast"]]);
    // With the pointer too: a press on the row leaves the palette open and puts focus back in the field.
    await desk.click("#command-contrast");
    const after = await state();
    assert.deepEqual([after.open, after.focus], [true, "field"]);
  });

  test("a press on a row that can't be used leaves the palette open, and the keys pass that row by", async () => {
    await open();
    await desk.run(`document.getElementById("command-pause").setAttribute("aria-disabled", "true")`);
    await desk.click("#command-pause");
    await desk.sleep(100);
    assert.equal((await state()).open, true, "a press on a row that can't be used closed the palette");
    for (const _ of [1, 2, 3]) await desk.key("ArrowDown");
    assert.deepEqual((await state()).marked, ["dark"]);
  });

  test("a finger that drags across the rows moves no mark", async () => {
    // In a browser of its own: touch stays on for as long as a browser lives.
    const phone = await launch();
    try {
      await phone.open("/overlays", { width: 390, height: 844, touch: true });
      await phone.click('[data-demo-preview] button[onclick*="commands"]', { touch: true });
      await phone.until(`document.getElementById("commands").open && document.getElementById("commands").getAnimations().length === 0`);
      const at = JSON.parse(await phone.run(`JSON.stringify((() => { const r = document.getElementById("command-last").getBoundingClientRect(); return { x: Math.round(r.left + 60), y: Math.round(r.top + r.height / 2) }; })())`));
      await phone.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [at] });
      await phone.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: at.x + 4, y: at.y + 3 }] });
      await phone.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: at.x + 9, y: at.y + 6 }] });
      await phone.send("Input.dispatchTouchEvent", { type: "touchCancel", touchPoints: [] });
      await phone.sleep(100);
      assert.equal(await phone.run(`[...document.querySelectorAll('#commands [role="option"]')].filter((row) => row.getAttribute("aria-selected") === "true").map((row) => row.id).join()`), "command-scan");
    } finally {
      await phone.close();
    }
  });

  test("moving the pointer over a row marks it, and a row that scrolls under a pointer at rest is left alone", async () => {
    await open();
    const at = JSON.parse(await desk.run(`JSON.stringify((() => { const r = document.getElementById("command-light").getBoundingClientRect(); return { x: r.left + 40, y: r.top + r.height / 2 }; })())`));
    await desk.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: at.x - 6, y: at.y - 3 });
    await desk.send("Input.dispatchMouseEvent", { type: "mouseMoved", ...at });
    await desk.sleep(80);
    assert.deepEqual((await state()).marked, ["light"]);
    // The keys move the mark away. The pointer has not moved, so it does not take the mark back.
    await desk.key("ArrowDown");
    await desk.sleep(80);
    assert.deepEqual((await state()).marked, ["system"]);
  });

  test("a palette that asks for a key opens and closes on Command or Control and that key, and one that asks for none does not", async () => {
    await desk.open("/overlays");
    await desk.run(`(() => { const palette = document.getElementById("commands").cloneNode(true); palette.id = "keyed"; palette.setAttribute("data-hotkey", "j"); for (const found of palette.querySelectorAll("[id]")) found.id = "keyed-" + found.id; document.body.append(palette); })()`);
    await desk.key("j", { meta: true });
    await desk.until(`document.getElementById("keyed").open`);
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify([document.getElementById("commands").open, document.getElementById("keyed").matches(":modal"), document.activeElement === document.querySelector("#keyed input")])`)), [false, true, true]);
    await desk.key("j", { ctrl: true });
    await desk.until(`!document.getElementById("keyed").open`);
    // The letter by itself types, and opens nothing.
    await desk.key("j");
    assert.equal(await desk.run(`document.getElementById("keyed").open`), false);
  });

  /** An empty palette that asks to be filtered, open, with what the page does to it afterwards on the clock. */
  const EMPTY = `(() => { const palette = document.createElement("dialog"); palette.id = "late"; palette.className = "dialog palette"; palette.setAttribute("data-filter", ""); palette.setAttribute("aria-label", "Late"); palette.innerHTML = '<div class="palette-field"><input type="text" aria-label="Search" /></div><div class="palette-list" role="listbox" aria-label="Late"></div><p class="palette-status" role="status"></p>'; document.body.append(palette); palette.showModal(); })()`;
  const ROWS = (names) => `(() => { document.querySelector("#late .palette-list").innerHTML = ${JSON.stringify(names.map((name) => `<button type="button" class="menu-item" role="option" tabindex="-1">${name}</button>`).join(""))}; })()`;
  const LATE = `(() => { const palette = document.getElementById("late"); const rows = [...palette.querySelectorAll('[role="option"]')]; return { shown: rows.filter((row) => row.getClientRects().length).map((row) => row.textContent), marked: rows.filter((row) => row.getAttribute("aria-selected") === "true").map((row) => row.textContent), status: palette.querySelector(".palette-status").textContent, named: Boolean(palette.querySelector("input").getAttribute("aria-activedescendant")) }; })()`;

  test("a palette opened with no rows says nothing, and shows its rows when they arrive", async () => {
    await desk.open("/overlays");
    await desk.run(EMPTY);
    await desk.sleep(80);
    assert.deepEqual(await desk.run(LATE), { shown: [], marked: [], status: "", named: false });
    // What the app says there meanwhile is left until the rows come.
    await desk.run(`document.querySelector("#late .palette-status").textContent = "Loading"`);
    await desk.sleep(80);
    assert.equal((await desk.run(LATE)).status, "Loading");
    await desk.run(ROWS(["Hanoi", "Hue", "Da Nang"]));
    await desk.sleep(80);
    assert.deepEqual(await desk.run(LATE), { shown: ["Hanoi", "Hue", "Da Nang"], marked: ["Hanoi"], status: "", named: true });
    // Emptied again with nothing typed: still nothing to say.
    await desk.run(ROWS([]));
    await desk.sleep(80);
    assert.deepEqual(await desk.run(LATE), { shown: [], marked: [], status: "", named: false });
  });

  test("rows that arrive while something is typed are filtered, and the mark stays on a row that is still there", async () => {
    await desk.open("/overlays");
    await desk.run(EMPTY);
    await desk.type("h");
    assert.equal((await desk.run(LATE)).status, "Nothing matches h.");
    await desk.run(ROWS(["Da Nang", "Hanoi", "Hue"]));
    await desk.sleep(80);
    assert.deepEqual(await desk.run(LATE), { shown: ["Hanoi", "Hue"], marked: ["Hanoi"], status: "", named: true });
    await desk.key("ArrowDown");
    await desk.run(`document.querySelector("#late .palette-list").insertAdjacentHTML("afterbegin", '<button type="button" class="menu-item" role="option" tabindex="-1">Hoi An</button><button type="button" class="menu-item" role="option" tabindex="-1">Dalat</button>')`);
    await desk.sleep(80);
    assert.deepEqual(await desk.run(LATE), { shown: ["Hoi An", "Hanoi", "Hue"], marked: ["Hue"], status: "", named: true });
  });

  test("2,000 rows added in one go are filtered at once, and the script's own writes set nothing off again", async () => {
    await desk.open("/overlays");
    await desk.run(EMPTY);
    await desk.type("row 19");
    const names = Array.from({ length: 2000 }, (_, at) => `Row ${at}`);
    const got = await desk.run(`(async () => {
      const palette = document.getElementById("late");
      const list = palette.querySelector(".palette-list");
      let reads = 0;
      const own = Object.getOwnPropertyDescriptor(Node.prototype, "textContent");
      Object.defineProperty(Node.prototype, "textContent", { ...own, get() { reads += 1; return own.get.call(this); } });
      const from = performance.now();
      for (const name of ${JSON.stringify(names)}) { const row = document.createElement("button"); row.type = "button"; row.className = "menu-item"; row.setAttribute("role", "option"); row.append(name); list.append(row); }
      await new Promise((done) => setTimeout(done));
      const took = performance.now() - from;
      let late = 0;
      const watch = new MutationObserver((records) => (late += records.length));
      watch.observe(palette, { subtree: true, childList: true, attributes: true });
      await new Promise((done) => setTimeout(done, 200));
      watch.disconnect();
      Object.defineProperty(Node.prototype, "textContent", own);
      return { took, late, reads, shown: [...list.children].filter((row) => !row.hidden).length };
    })()`);
    assert.equal(got.shown, names.filter((name) => name.includes("19")).length);
    assert.equal(got.late, 0, "the palette went on changing with nobody touching it");
    assert.ok(got.reads < 4100, `the rows' words were read ${got.reads} times`);
    assert.ok(got.took < 1500, `it took ${got.took.toFixed(0)}ms`);
  });

  const keyed = (more = "") => `(() => { const palette = document.getElementById("commands").cloneNode(true); palette.id = "keyed"; palette.setAttribute("data-hotkey", "j"); for (const found of palette.querySelectorAll("[id]")) found.id = "keyed-" + found.id; document.body.append(palette); window.__toggles = 0; new MutationObserver(() => (window.__toggles += 1)).observe(palette, { attributes: true, attributeFilter: ["open"] }); ${more} })()`;
  const PRESS = (init) => `(() => { const event = new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ctrlKey: true, ...${JSON.stringify(init)} }); document.body.dispatchEvent(event); const got = [document.getElementById("keyed").open, event.defaultPrevented]; document.getElementById("keyed").close(); return got; })()`;

  test("a palette marked data-bruhs off opens on no key, and one beside it with the same key still does", async () => {
    await desk.open("/overlays");
    await desk.run(keyed(`const off = palette.cloneNode(true); off.id = "off-keyed"; const host = document.createElement("div"); host.setAttribute("data-bruhs", "off"); host.append(off); palette.before(host);`));
    await desk.key("j", { meta: true });
    assert.deepEqual(await desk.run(`[document.getElementById("off-keyed").open, document.getElementById("keyed").open]`), [false, true]);
    await desk.run(`document.getElementById("keyed").remove()`);
    const taken = await desk.run(`(() => { const event = new KeyboardEvent("keydown", { key: "j", ctrlKey: true, bubbles: true, cancelable: true }); document.body.dispatchEvent(event); return [document.getElementById("off-keyed").open, event.defaultPrevented]; })()`);
    assert.deepEqual(taken, [false, false]);
  });

  test("Command and a palette's key held down opens it once, and the browser is kept from the keys that repeat", async () => {
    await desk.open("/overlays");
    await desk.run(keyed());
    await desk.run(`window.__kept = []; addEventListener("keydown", (event) => window.__kept.push(event.defaultPrevented))`);
    const held = { key: "j", code: "KeyJ", windowsVirtualKeyCode: 74, modifiers: 4 };
    for (let at = 0; at < 4; at++) await desk.send("Input.dispatchKeyEvent", { type: "rawKeyDown", ...held, autoRepeat: at > 0 });
    await desk.send("Input.dispatchKeyEvent", { type: "keyUp", ...held });
    await desk.sleep(80);
    assert.deepEqual(await desk.run(`[document.getElementById("keyed").open, window.__toggles, window.__kept]`), [true, 1, [true, true, true, true]]);
  });

  test("a palette's key works on a keyboard that types another script, and is the letter typed on one that only moves the letters about", async () => {
    await desk.open("/overlays");
    await desk.run(keyed());
    // The key that is J on an American keyboard types this on a Russian and a Greek one.
    assert.deepEqual(await desk.run(PRESS({ key: "о", code: "KeyJ" })), [true, true]);
    assert.deepEqual(await desk.run(PRESS({ key: "ξ", code: "KeyJ" })), [true, true]);
    // On Dvorak the letter j is where C is, and the key that is J here types h.
    assert.deepEqual(await desk.run(PRESS({ key: "j", code: "KeyC" })), [true, true]);
    assert.deepEqual(await desk.run(PRESS({ key: "h", code: "KeyJ" })), [false, false]);
    // A sign, or a letter with a mark, where J is here is that sign's key: Dvorak has a quote on Q, and AZERTY é on 2.
    assert.deepEqual(await desk.run(PRESS({ key: "'", code: "KeyJ" })), [false, false]);
    assert.deepEqual(await desk.run(PRESS({ key: "é", code: "KeyJ" })), [false, false]);
  });

  test("a palette whose app draws its rows is not filtered, and its keys still work", async () => {
    await desk.open("/overlays");
    await desk.run(`(() => { const palette = document.getElementById("commands"); palette.removeAttribute("data-filter"); palette.showModal(); })()`);
    await desk.until(`document.getElementById("commands").open`);
    await desk.type("scan");
    const got = await state();
    assert.deepEqual(got.shown, ALL, "the script hid rows of a palette that did not ask it to");
    await desk.key("ArrowDown");
    assert.deepEqual((await state()).marked, ["folder"]);
  });

  test("when an app redraws the rows of an open palette, the first is marked and the field names it, and a row the app marked is left marked", async () => {
    await desk.open("/overlays");
    await desk.run(`(() => { const palette = document.getElementById("commands"); palette.removeAttribute("data-filter"); palette.showModal(); })()`);
    await desk.until(`document.getElementById("commands").open`);
    const READ = `JSON.stringify((() => { const rows = [...document.querySelectorAll('#command-list [role="option"]')]; const field = document.querySelector("#commands input"); const at = rows.findIndex((row) => row.getAttribute("aria-selected") === "true"); return { marked: rows.map((row) => row.getAttribute("aria-selected")), named: at >= 0 && rows[at].id !== "" && field.getAttribute("aria-activedescendant") === rows[at].id, focus: document.activeElement === field }; })())`;
    // What a framework does after a query: other rows, none of them marked, and no ids.
    const row = (words, more = "") => `<button type="button" class="menu-item" role="option" tabindex="-1"${more}>${words}</button>`;
    await desk.run(`document.getElementById("command-list").innerHTML = ${JSON.stringify(row("First result") + row("Second result"))}`);
    await desk.until(`document.querySelector('#command-list [aria-selected="true"]')`);
    assert.deepEqual(JSON.parse(await desk.run(READ)), { marked: ["true", "false"], named: true, focus: true });
    await desk.key("ArrowDown");
    assert.deepEqual(JSON.parse(await desk.run(READ)).marked, ["false", "true"]);
    // An app that marks a row itself is not corrected: the field is told which one.
    await desk.run(`document.getElementById("command-list").innerHTML = ${JSON.stringify(row("First result") + row("Second result") + row("Third result", ' aria-selected="true"'))}`);
    await desk.until(`document.querySelector("#commands input").getAttribute("aria-activedescendant") === document.querySelector('#command-list [role="option"]:last-child').id && document.querySelector('#command-list [role="option"]:last-child').id !== ""`);
    assert.deepEqual(JSON.parse(await desk.run(READ)), { marked: ["false", "false", "true"], named: true, focus: true });
  });
});

describe("Escape and a tooltip", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());
  // Shown the way the guide's recipe shows one, by styles of the test's own: the page's stylesheet has only the
  // utilities its pages name.
  const STYLE = "<style>.tip-probe { position: relative } .tip-probe > .tooltip { position: absolute; top: 100%; opacity: 0 } .tip-probe:hover > .tooltip, .tip-probe:focus-visible > .tooltip, .tip-probe:has(:focus-visible) > .tooltip { opacity: 1 }</style>";
  const TIP = (id) => `<button type="button" class="btn btn-ghost btn-icon tip-probe" id="${id}" aria-label="Copy link">x<span role="tooltip" class="tooltip" id="${id}-tip">Copy link</span></button>`;
  const off = () => desk.run(`[...document.querySelectorAll("[data-tooltip-off]")].map((holder) => holder.id)`);
  const move = async (x, y) => {
    await desk.send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
    await desk.sleep(60);
  };
  const over = async (id) => {
    const at = await desk.run(`(() => { const r = document.getElementById("${id}").getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
    await move(...at);
    assert.equal(await desk.run(`getComputedStyle(document.getElementById("${id}-tip")).opacity`), "1", "the tooltip isn't showing, so this test holds nothing");
  };

  test("it puts away one the pointer shows, until the pointer has left, and does nothing where none shows", async () => {
    await desk.open("/overlays");
    await desk.run(put(STYLE + TIP("tip-a") + TIP("tip-b")));
    await move(5, 5);
    await desk.key("Escape");
    assert.deepEqual(await off(), []);
    await over("tip-a");
    await desk.key("Escape");
    assert.deepEqual(await off(), ["tip-a"]);
    await over("tip-b");
    assert.deepEqual(await off(), [], "it is still off after the pointer has left");
    // Another key puts nothing away.
    await desk.key("ArrowDown");
    assert.deepEqual(await off(), []);
  });

  test("it puts away one that focus shows, until focus has left, though the pointer passes over it meanwhile", async () => {
    await desk.open("/overlays");
    await desk.run(put(STYLE + `<button type="button" id="tip-before">Before</button>` + TIP("tip-a") + `<span class="tip-probe" id="tip-wrap"><button type="button" id="tip-in">In</button><span role="tooltip" class="tooltip" id="tip-wrap-tip">Around</span></span>`));
    await move(5, 5);
    await desk.run(`document.getElementById("tip-before").focus()`);
    await desk.key("Tab");
    assert.equal(await desk.run(active), "tip-a");
    await desk.key("Escape");
    assert.deepEqual(await off(), ["tip-a"]);
    await over("tip-a");
    await move(5, 5);
    assert.deepEqual(await off(), ["tip-a"], "the pointer brought back what focus was still holding away");
    // The element around the bubble may be a wrapper, with what takes focus inside it.
    await desk.key("Tab");
    assert.deepEqual([await desk.run(active), await off()], ["tip-in", []]);
    await desk.key("Escape");
    assert.deepEqual(await off(), ["tip-wrap"]);
    await desk.run(`document.getElementById("tip-before").focus()`);
    await desk.sleep(60);
    assert.deepEqual(await off(), []);
  });

  test("Escape still closes the dialog a tooltip is in, and what is marked off or stands in the page for show is left alone", async () => {
    await desk.open("/overlays");
    await desk.run(put(`${STYLE}<dialog class="dialog" id="tip-dialog" aria-label="Probe">${TIP("tip-in-dialog")}</dialog><div data-bruhs="off">${TIP("tip-off")}</div><div id="tip-shown"><button type="button" id="tip-shown-button">Shown</button><span class="tooltip">Always on show</span></div>`));
    await move(5, 5);
    await desk.run(`document.getElementById("tip-shown").scrollIntoView({ block: "center" })`);
    await desk.key("Escape");
    assert.deepEqual(await off(), []);
    await over("tip-off");
    await desk.key("Escape");
    assert.deepEqual(await off(), []);
    await desk.run(`document.getElementById("tip-dialog").showModal()`);
    await desk.until(`document.getElementById("tip-dialog").getAnimations().length === 0`);
    await over("tip-in-dialog");
    await desk.key("Escape");
    await desk.until(`!document.getElementById("tip-dialog").open`);
  });

  test("no page throws", () => assert.deepEqual(desk.logs, []));
});

describe("beside what an app or another library does", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());
  const add = (markup) => desk.run(`(() => { const host = document.createElement("div"); host.innerHTML = ${JSON.stringify(markup)}; document.querySelector("[data-page-main]").prepend(host); })()`);

  test("a popover an app places itself stays where it was put when the page scrolls, and one an app hides stays hidden", async () => {
    await desk.open("/overlays");
    await desk.run(`window.__errors = []; addEventListener("error", (event) => window.__errors.push(event.message))`);
    await add('<button type="button" id="own-opener" popovertarget="own-popover">Own</button><div id="own-popover" popover style="position: fixed; inset: auto; top: 300px; left: 500px; margin: 0">An app\'s own</div>');
    await desk.click("#own-opener");
    await desk.until(`document.getElementById("own-popover").matches(":popover-open")`);
    const WHERE = `JSON.stringify((() => { const popover = document.getElementById("own-popover"); const r = popover.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), popover.style.top, popover.style.left]; })())`;
    assert.deepEqual(JSON.parse(await desk.run(WHERE)), [500, 300, "300px", "500px"]);
    await desk.run(`scrollBy(0, 200)`);
    await desk.sleep(200);
    assert.deepEqual(JSON.parse(await desk.run(WHERE)), [500, 300, "300px", "500px"], "the script moved a popover it did not place");
    // Shown out of sight, as an app does to measure one before it places it.
    await desk.run(`(() => { const hidden = document.createElement("div"); hidden.id = "own-hidden"; hidden.popover = "manual"; hidden.style.visibility = "hidden"; hidden.textContent = "Measured first"; document.body.append(hidden); hidden.showPopover(); })()`);
    await desk.sleep(200);
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify([document.getElementById("own-hidden").style.visibility, window.__errors])`)), ["hidden", []]);
  });

  test("where the browser can't place one, the script still moves only a popover that carries the class and was opened by its button", async () => {
    await desk.open("/overlays", { boot: `const supports = CSS.supports.bind(CSS); CSS.supports = (...args) => (String(args[0]).includes("position-area") ? false : supports(...args));` });
    await desk.run(`window.__errors = []; addEventListener("error", (event) => window.__errors.push(event.message))`);
    await add('<button type="button" id="own-opener" popovertarget="own-popover">Own</button><div id="own-popover" popover style="position: fixed; inset: auto; top: 300px; left: 500px; margin: 0">An app\'s own</div>');
    await desk.click("#own-opener");
    await desk.until(`document.getElementById("own-popover").matches(":popover-open")`);
    await desk.run(`scrollBy(0, 200)`);
    await desk.sleep(200);
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify((() => { const popover = document.getElementById("own-popover"); const r = popover.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), popover.style.top, window.__errors]; })())`)), [500, 300, "300px", []]);
  });

  test("a list an app shows while a field has focus leaves focus in the field, and so does a menu that opens with focus already inside it", async () => {
    await desk.open("/overlays");
    await add('<input id="combo" type="text" class="input" role="combobox" aria-expanded="false" aria-controls="combo-list" aria-label="City" /><div id="combo-list" popover="manual" class="popover" role="listbox" aria-label="Cities"><div class="menu-item" role="option" tabindex="-1" aria-selected="false">Hanoi</div><div class="menu-item" role="option" tabindex="-1" aria-selected="false">Hue</div></div>');
    await desk.run(`document.getElementById("combo").focus(); document.getElementById("combo-list").showPopover()`);
    await desk.sleep(200);
    assert.equal(await desk.run(`document.activeElement.id`), "combo", "showing a list took focus out of its field");
    await desk.run(`document.getElementById("combo-list").hidePopover()`);
    await add('<button type="button" id="find-opener" popovertarget="find-menu">Find</button><div id="find-menu" popover class="popover" role="menu" aria-label="Find"><input id="find-field" type="text" class="input" aria-label="Find a row" autofocus /><button type="button" class="menu-item" role="menuitem">Rename</button></div>');
    await desk.click("#find-opener");
    await desk.until(`document.getElementById("find-menu").matches(":popover-open")`);
    await desk.sleep(150);
    assert.equal(await desk.run(`document.activeElement.id`), "find-field", "a menu that opens on its own field lost focus to a row");
  });

  test("a tab and a row that a class hides are passed by the keys", async () => {
    await desk.open("/navigation");
    await add('<div class="tabs" role="tablist" aria-label="Hidden one"><button type="button" class="tab" role="tab" id="hid-a" aria-controls="hid-panel-a" aria-selected="true">One</button><button type="button" class="tab hidden" role="tab" id="hid-b" aria-controls="hid-panel-b" aria-selected="false" tabindex="-1">Two</button><button type="button" class="tab" role="tab" id="hid-c" aria-controls="hid-panel-c" aria-selected="false" tabindex="-1">Three</button></div><div role="tabpanel" id="hid-panel-a" aria-labelledby="hid-a">A</div><div role="tabpanel" id="hid-panel-b" aria-labelledby="hid-b" hidden>B</div><div role="tabpanel" id="hid-panel-c" aria-labelledby="hid-c" hidden>C</div>');
    assert.equal(await desk.run(`getComputedStyle(document.getElementById("hid-b")).display`), "none", "the site's stylesheet has no hidden utility, so this test holds nothing");
    await desk.run(`document.getElementById("hid-a").focus()`);
    await desk.key("ArrowRight");
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify([document.activeElement.id, document.getElementById("hid-b").getAttribute("aria-selected"), document.getElementById("hid-panel-b").hidden, document.getElementById("hid-panel-c").hidden])`)), ["hid-c", "false", true, false]);
    await desk.open("/overlays");
    await add('<div id="hid-menu" role="menu" aria-label="Rows"><button type="button" class="menu-item" role="menuitem" id="row-a">Alpha</button><button type="button" class="menu-item hidden" role="menuitem" id="row-b">Beta</button><button type="button" class="menu-item" role="menuitem" id="row-c">Gamma</button></div>');
    await desk.run(`document.getElementById("row-a").focus()`);
    await desk.key("ArrowDown");
    assert.equal(await desk.run(`document.activeElement.id`), "row-c", "Down stopped at a row that is not drawn");
    await desk.key("b");
    assert.equal(await desk.run(`document.activeElement.id`), "row-c", "a letter went to a row that is not drawn");
  });

  test("a box marked partly chosen with the word false is not partly chosen", async () => {
    await desk.open("/forms");
    // React writes a false value of a data attribute out as that word.
    await add('<input type="checkbox" class="checkbox" id="said-false" data-indeterminate="false" aria-label="Said false" />');
    await desk.sleep(80);
    const got = JSON.parse(await desk.run(`(async () => { const box = document.getElementById("said-false"); const out = [box.indeterminate]; box.setAttribute("data-indeterminate", "true"); await new Promise((done) => setTimeout(done, 60)); out.push(box.indeterminate); box.setAttribute("data-indeterminate", "false"); await new Promise((done) => setTimeout(done, 60)); out.push(box.indeterminate); return JSON.stringify(out); })()`));
    assert.deepEqual(got, [false, true, false]);
  });

  test("what sits inside an element marked data-bruhs off is another's to run: no key and no press of the script's reaches it", async () => {
    await desk.open("/navigation");
    await add('<div data-bruhs="off"><div role="tablist" aria-label="Another library"><button type="button" role="tab" id="off-a" aria-controls="off-panel-a" aria-selected="true">One</button><button type="button" role="tab" id="off-b" aria-controls="off-panel-b" aria-selected="false" tabindex="-1">Two</button></div><div role="tabpanel" id="off-panel-a">A</div><div role="tabpanel" id="off-panel-b" hidden>B</div><ul role="listbox" id="off-list" tabindex="0" aria-label="Kept on the list" aria-activedescendant="off-one"><li role="option" id="off-one" aria-selected="true">Apple</li><li role="option" id="off-two" tabindex="-1" aria-selected="false">Banana</li></ul></div>');
    await desk.run(`document.getElementById("off-a").focus()`);
    await desk.key("ArrowRight");
    await desk.click("#off-b");
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify([document.getElementById("off-a").getAttribute("aria-selected"), document.getElementById("off-b").getAttribute("aria-selected"), document.getElementById("off-panel-b").hidden])`)), ["true", "false", true]);
    // A list that keeps focus on itself and names its row: a letter of the script's would have moved focus onto a row.
    await desk.run(`document.getElementById("off-list").focus()`);
    await desk.key("b");
    await desk.key("ArrowDown");
    assert.equal(await desk.run(`document.activeElement.id`), "off-list");
  });

  test("a press on a row of the kitchen sink's palette leaves that specimen on the page", async () => {
    await desk.open("/appearance");
    const SINK = `document.querySelector('[data-page-main] dialog.palette[open]')`;
    assert.equal(await desk.run(`Boolean(${SINK})`), true, "the page shows no open palette any more, so this test holds nothing");
    await desk.run(`${SINK}.setAttribute("data-probe", "")`);
    await desk.click('dialog.palette[data-probe] [role="option"]');
    await desk.sleep(150);
    assert.equal(await desk.run(`document.querySelector("dialog.palette[data-probe]").open`), true, "a press on a row closed the specimen for good");
  });
});

describe("the file a page loads, by itself", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());
  const FILE = new URL("../../../../packages/ui/dist/bruhs.js", import.meta.url);

  test("dist/bruhs.js works a tab list, marks a box and makes a toast on a page that runs no other script", async () => {
    // The site's own scripts are kept out, so nothing has started the bundled copy before this one.
    await desk.open("/navigation", { block: ["*/_astro/*.js"] });
    assert.equal(await desk.run(`document[Symbol.for("bruhs.script")] === undefined`), true, "the site's copy of the script ran, so this test would hold that one");
    await desk.run(`import(${JSON.stringify(`data:text/javascript;base64,${readFileSync(FILE).toString("base64")}`)}).then((script) => { window.shipped = script; })`);
    await desk.until(`typeof window.shipped?.toast === "function"`);
    await desk.run(`document.querySelector('[data-demo-preview] [role="tab"][aria-selected="true"]').focus()`);
    const TABS = `JSON.stringify([...document.querySelectorAll('[data-demo-preview] [role="tablist"]')[0].querySelectorAll('[role="tab"]')].map((tab) => tab.getAttribute("aria-selected")))`;
    const before = JSON.parse(await desk.run(TABS));
    await desk.key("ArrowRight");
    const after = JSON.parse(await desk.run(TABS));
    assert.notDeepEqual(after, before, "Right chose no tab");
    assert.equal(after.filter((chosen) => chosen === "true").length, 1);
    await desk.run(`(() => { const box = Object.assign(document.createElement("input"), { type: "checkbox", id: "shipped-some" }); box.setAttribute("data-indeterminate", ""); document.body.append(box); window.shipped.toast("Link copied", { duration: 0 }); })()`);
    await desk.sleep(100);
    assert.deepEqual(JSON.parse(await desk.run(`JSON.stringify([document.getElementById("shipped-some").indeterminate, [...document.querySelectorAll(".toaster > .toast")].map((made) => made.textContent), document.querySelector(".toaster").getAttribute("aria-label")])`)), [true, ["Link copied"], "Notifications"]);
  });
});

