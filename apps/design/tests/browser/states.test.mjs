// How the theme's classes behave in the states a specimen at rest doesn't show: pressed, busy, too long for the window,
// over a page that scrolls, and read from right to left. Run with: pnpm run build && pnpm run test:browser
import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";

const skip = findChrome() ? false : "no Chrome on this machine: set CHROME_PATH to run the browser tests";

/** Markup at the top of the page's main part, in place of whatever a test put there before. */
const put = (browser, html) =>
  browser.run(`(() => { document.querySelector("#probe")?.remove(); const box = document.createElement("div"); box.id = "probe"; box.innerHTML = ${JSON.stringify(html)}; document.querySelector("main").prepend(box); document.querySelector("[data-page-scroll]").scrollTop = 0; })()`);
/** Moves the pointer to the middle of an element, with a button held down or not. */
const point = async (browser, selector, type) => {
  const at = await browser.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
  await browser.send("Input.dispatchMouseEvent", { type, ...at, ...(type === "mouseMoved" ? {} : { button: "left", clickCount: 1 }) });
  await browser.sleep(60);
};

describe("states", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
    await desk.open("/surfaces");
  });
  after(() => desk?.close());

  test("every button looks different at rest, under the pointer and pressed", async () => {
    const look = () => desk.run(`(() => { const style = getComputedStyle(document.querySelector("#press")); return style.backgroundColor + " " + style.boxShadow; })()`);
    for (const tone of ["btn-primary", "btn-soft", "btn-outline", "btn-ghost", "btn-danger", "btn-soft-danger"]) {
      await put(desk, `<button type="button" id="press" class="btn ${tone}" style="transition: none">Save</button>`);
      await desk.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 2, y: 2 });
      await desk.sleep(60);
      const rest = await look();
      await point(desk, "#press", "mouseMoved");
      const hover = await look();
      await point(desk, "#press", "mousePressed");
      const pressed = await look();
      await point(desk, "#press", "mouseReleased");
      assert.equal(new Set([rest, hover, pressed]).size, 3, `${tone}: ${JSON.stringify({ rest, hover, pressed })}`);
    }
  });

  test("a busy button keeps its size and its name, shows a spinner and isn't faded", async () => {
    await put(desk, `<button type="button" id="busy" class="btn btn-primary"><span class="icon-check"></span>Save</button>`);
    const measure = () => desk.run(`(() => { const e = document.querySelector("#busy"); const r = e.getBoundingClientRect(); const s = getComputedStyle(e, "::before"); return { size: [r.width, r.height], spins: s.animationName, opacity: getComputedStyle(e).opacity, cursor: getComputedStyle(e).cursor }; })()`);
    const rest = await measure();
    await desk.run(`document.querySelector("#busy").setAttribute("aria-busy", "true"); document.querySelector("#busy").setAttribute("aria-disabled", "true")`);
    const busy = await measure();
    assert.deepEqual(busy.size, rest.size);
    assert.equal(rest.spins, "none");
    assert.equal(busy.spins, "bruhs-spin");
    assert.equal(busy.opacity, "1");
    assert.equal(busy.cursor, "progress");
    const { nodes } = await desk.send("Accessibility.getFullAXTree");
    assert.ok(nodes.some((node) => node.role?.value === "button" && node.name?.value === "Save" && node.properties.some((property) => property.name === "busy" && property.value.value)), "a screen reader no longer finds a busy button named Save");
  });

  test("a menu longer than the window scrolls inside it", async () => {
    await desk.open("/surfaces", { height: 600 });
    await put(desk, `<button type="button" id="opener" class="btn btn-soft" popovertarget="long">Open</button><div id="long" popover class="popover" role="menu" aria-label="Long">${'<button type="button" class="menu-item" role="menuitem">Row</button>'.repeat(60)}</div>`);
    await desk.click("#opener");
    await desk.sleep(300);
    const menu = await desk.run(`(() => { const e = document.querySelector("#long"); const r = e.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, height: r.height, scrolls: e.scrollHeight > e.clientHeight, window: innerHeight }; })()`);
    assert.ok(menu.top >= 0 && menu.bottom <= menu.window, JSON.stringify(menu));
    assert.ok(menu.height > 150 && menu.scrolls, JSON.stringify(menu));
    // A window with little room either way: the menu takes the room there is.
    await desk.run(`document.querySelector("#long").hidePopover(); document.querySelector("#probe").style.paddingTop = "160px"`);
    await desk.send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 460, deviceScaleFactor: 1, mobile: false });
    await desk.run(`document.querySelector("[data-page-scroll]").scrollTop = 0; document.querySelector("#opener").click()`);
    await desk.sleep(300);
    const low = await desk.run(`(() => { const r = document.querySelector("#long").getBoundingClientRect(); return { top: r.top, bottom: r.bottom, window: innerHeight }; })()`);
    assert.ok(low.top >= 0 && low.bottom <= low.window, JSON.stringify(low));
  });

  test("the page stays where it is behind an open dialog or sheet, and scrolls again after", async () => {
    for (const kind of ["dialog", "sheet"]) {
      await desk.open("/surfaces");
      await put(desk, `<dialog id="over" class="${kind}" aria-label="Over"><p class="p-6">Words</p></dialog>`);
      // Aim just inside the main column. The sidebar scrolls independently of the page.
      const x = await desk.run('document.querySelector("[data-page-main]").getBoundingClientRect().left + 24');
      const wheel = async () => {
        await desk.send("Input.dispatchMouseEvent", { type: "mouseWheel", x, y: 300, deltaX: 0, deltaY: 400 });
        await desk.sleep(500);
        return desk.run('document.querySelector("[data-page-scroll]").scrollTop');
      };
      await desk.run(`document.querySelector("#over").showModal()`);
      assert.equal(await wheel(), 0, `the page moved behind a ${kind}`);
      await desk.run(`document.querySelector("#over").close()`);
      await desk.sleep(400);
      // The first turn of the wheel after it can still belong to what was over the page.
      await wheel();
      assert.ok((await wheel()) > 0, `the page is still held after the ${kind} closed`);
    }
  });

  test("a long tooltip in a button breaks its lines, and Escape's mark hides it", async () => {
    await desk.open("/surfaces");
    const words = "Copies the address of this page, with the filter and the order you chose";
    await put(desk, `<button type="button" id="tipped" class="group relative btn btn-ghost btn-icon" aria-label="Copy link"><span class="icon-link-simple"></span><span role="tooltip" class="tooltip absolute top-full left-0">${words}</span></button>`);
    const tip = await desk.run(`(() => { const e = document.querySelector("#tipped .tooltip"); return { fits: e.scrollWidth <= e.clientWidth, tall: e.getBoundingClientRect().height > 30 }; })()`);
    assert.deepEqual(tip, { fits: true, tall: true });
    await desk.run(`document.querySelector("#tipped").setAttribute("data-tooltip-off", "")`);
    assert.equal(await desk.run(`getComputedStyle(document.querySelector("#tipped .tooltip")).visibility`), "hidden");
  });

  test("a file field and a slider are the theme's", async () => {
    await put(desk, `<input type="file" id="file" name="file" class="input" aria-label="Picture"><input type="range" id="size" name="size" class="range" aria-label="Size">`);
    const button = await desk.run(`(() => { const s = getComputedStyle(document.querySelector("#file"), "::file-selector-button"); return { gap: parseFloat(s.marginInlineEnd) > 0, round: s.borderTopLeftRadius, edge: s.borderTopWidth, family: s.fontFamily.includes("Argon") }; })()`);
    assert.deepEqual(button, { gap: true, round: "4px", edge: "0px", family: true });
    const range = await desk.run(`(() => { const e = document.querySelector("#size"); const s = getComputedStyle(e); return { wide: e.clientWidth > 600, accent: s.accentColor === getComputedStyle(document.documentElement).getPropertyValue("--role-accent-fill").trim() || s.accentColor !== "auto" }; })()`);
    assert.deepEqual(range, { wide: true, accent: true });
  });

  test("read from right to left, each part is on the side its reading starts from", async () => {
    await put(desk, `<div dir="rtl">
      <span class="select" id="select"><select aria-label="Fruit"><option>Lychee with a long name</option></select></span>
      <input type="checkbox" role="switch" class="toggle" id="off" aria-label="Off"><input type="checkbox" role="switch" class="toggle" id="on" aria-label="On" checked>
      <button type="button" class="menu-item" id="row">Row</button>
      <div class="prose"><ul id="list"><li>One</li></ul><blockquote id="quote">Words</blockquote></div>
      <table class="table"><caption>Files</caption><tbody><tr><td id="cell">One</td></tr></tbody></table>
      <details class="disclosure"><summary>More</summary><p id="told">Words</p></details>
    </div>`);
    const read = await desk.run(`(() => { const style = (selector, part) => getComputedStyle(document.querySelector(selector), part); const px = parseFloat; return {
      select: px(style("#select > select").paddingLeft) > px(style("#select > select").paddingRight),
      caret: px(style("#select", "::after").marginLeft) > 0 && px(style("#select", "::after").marginRight) === 0,
      off: px(style("#off", "::before").right) === 2,
      on: style("#on", "::before").translate.startsWith("-"),
      list: px(style("#list").paddingRight) > 0 && px(style("#list").paddingLeft) === 0,
      quote: px(style("#quote").borderRightWidth) === 2 && px(style("#quote").borderLeftWidth) === 0,
      told: px(style("#told").paddingRight) > 0 && px(style("#told").paddingLeft) === 0,
      row: style("#row").textAlign === "start", cell: style("#cell").textAlign === "start" }; })()`);
    assert.deepEqual(read, { select: true, caret: true, off: true, on: true, list: true, quote: true, told: true, row: true, cell: true });
  });

  test("a form says what is wrong when it is sent, moves focus there and clears each message once its field is right", async () => {
    await desk.open("/forms");
    // A press of the pointer, which also gives the page focus: without it a headless page holds none.
    const send = async () => { await desk.run(`document.querySelector('#account [type="submit"]').scrollIntoView({ block: "center" })`); await desk.click('#account [type="submit"]'); };
    const state = () => desk.run(`(() => { const of = (id) => { const field = document.getElementById(id); return [field.getAttribute("aria-invalid"), field.getAttribute("aria-describedby"), document.getElementById(id + "-error").checkVisibility()]; }; return { name: of("account-name"), email: of("account-email"), focus: document.activeElement.id }; })()`);
    const type = (id, words) => desk.run(`(() => { const field = document.getElementById(${JSON.stringify(id)}); field.value = ${JSON.stringify(words)}; field.dispatchEvent(new Event("input", { bubbles: true })); })()`);
    assert.deepEqual((await state()).name, [null, null, false]);
    await send();
    assert.deepEqual(await state(), { name: ["true", "account-name-error", true], email: ["true", "account-email-error", true], focus: "account-name" });
    await type("account-name", "Ada");
    assert.deepEqual((await state()).name, [null, null, false]);
    await type("account-email", "ada");
    await send();
    assert.equal((await state()).focus, "account-email");
    await type("account-email", "ada@example.com");
    await send();
    await desk.until(`document.querySelector(".toaster .toast p")?.textContent === "Account created"`);
  });

  test("a slider says its number", async () => {
    await desk.open("/forms");
    await desk.run(`(() => { const field = document.querySelector("#volume"); field.value = "25"; field.dispatchEvent(new Event("input", { bubbles: true })); })()`);
    assert.equal(await desk.run(`document.querySelector('output[for="volume"]').value`), "25%");
  });

  test("nothing moves sideways as a dialog opens, with a scroll bar that takes room, on a long page and on a short one", async () => {
    const bars = await launch({ scrollBars: true });
    try {
      for (const [page, long] of [["/surfaces", true], ["/surfaces", false]]) {
        await bars.open(page);
        await put(bars, `<dialog id="over" class="dialog" aria-label="Over"><p>Words</p></dialog>`);
        // Exercise the theme's window scroll lock independently of the site's scrolling layout.
        await bars.run('document.body.replaceChildren(document.querySelector("main")); document.body.removeAttribute("class")');
        // A short page: only what the test put there.
        if (!long) await bars.run(`document.body.replaceChildren(document.querySelector("#probe"))`);
        const room = () => bars.run(`(() => { const bar = innerWidth - document.documentElement.clientWidth; return { bar, body: document.body.getBoundingClientRect().width }; })()`);
        const before = await room();
        assert.equal(before.bar > 0, long, "the page's scroll bar is not what this test needs");
        await bars.run(`document.querySelector("#over").showModal()`);
        await bars.sleep(100);
        assert.equal((await room()).body, before.body, `a ${long ? "long" : "short"} page moved`);
      }
    } finally {
      await bars.close();
    }
  });

  test("on a phone, whose bars take no room, a sheet is as wide as the window", async () => {
    const phone = await launch();
    try {
      await phone.open("/surfaces", { width: 390, height: 844, touch: true });
      await put(phone, `<dialog id="over" class="sheet" aria-label="Over"><p>Words</p></dialog>`);
      await phone.run(`document.querySelector("#over").showModal()`);
      await phone.sleep(400);
      assert.equal(await phone.run(`document.querySelector("#over").getBoundingClientRect().width`), 390);
    } finally {
      await phone.close();
    }
  });
});
