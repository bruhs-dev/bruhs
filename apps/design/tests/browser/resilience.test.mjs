// Regression checks for the examples as shipped, including text enlargement independently of page zoom.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";

const skip = findChrome() ? false : "Requires Chrome";
const guide = readFileSync(new URL("../../../../packages/ui/AGENTS.md", import.meta.url), "utf8");
const phone = { width: 390, height: 844, touch: true };
const tap = { touch: true };

describe("using the examples with large text, touch and a keyboard", { skip }, () => {
  let browser;
  before(async () => {
    browser = await launch();
    await browser.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  });
  after(() => browser?.close());

  test("both actions fit, scroll into reach and Cancel gives focus back without submitting", async () => {
    await browser.open("/overlays", phone);
    for (const width of [320, 375, 390, 430]) {
      await browser.send("Emulation.setDeviceMetricsOverride", { width, height: 844, deviceScaleFactor: 1, mobile: true });
      for (const percent of [100, 150, 200]) {
        for (const id of ["trash", "rename"]) {
          const result = await browser.run(`(() => {
            document.documentElement.style.fontSize = "${percent}%";
            const dialog = document.getElementById("${id}");
            const trigger = dialog.previousElementSibling;
            trigger.focus();
            trigger.click();
            const [cancel, confirm] = dialog.querySelectorAll("button");
            const focus = document.activeElement === (dialog.querySelector("[autofocus]") ?? cancel);
            const label = confirm.textContent;
            function reachable(button) {
              button.scrollIntoView({block: "nearest"});
              const r = button.getBoundingClientRect(), box = dialog.getBoundingClientRect();
              return r.left >= box.left && r.right <= box.right && r.top >= box.top && r.bottom <= box.bottom
                && button.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
            }
            const fit = reachable(confirm) && reachable(cancel);
            confirm.textContent = "Papierkorb endgültig leeren";
            const translated = reachable(confirm) && reachable(cancel);
            confirm.textContent = label;
            cancel.click();
            return [focus, fit, translated, !dialog.open, dialog.returnValue, document.activeElement === trigger];
          })()`);
          assert.deepEqual(result, [true, true, true, true, "", true], `${id} at ${width}px / ${percent}%`);
        }
      }
    }
    await browser.send("Emulation.setDeviceMetricsOverride", { width: 320, height: 844, deviceScaleFactor: 1, mobile: true });
    await browser.click('[popovertarget="file-menu"]', tap);
    await browser.until('document.querySelector("#file-menu:popover-open") !== null');
    assert.ok(await browser.run(`(() => {
      const menu = document.querySelector("#file-menu");
      const box = menu.getBoundingClientRect();
      return box.left >= 0 && box.right <= innerWidth && menu.scrollWidth <= menu.clientWidth;
    })()`));
  });

  test("the page fits at 320px with doubled text and the code scrolls from its own Tab stop", async () => {
    for (const route of ["/typography", "/code"]) {
      await browser.open(route, { ...phone, width: 320 });
      await browser.run('document.documentElement.style.fontSize = "200%"; document.fonts.ready.then(() => true)');
      const overflow = await browser.run(`[...document.querySelectorAll("html, [data-page-scroll], main")].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.tagName)`);
      assert.deepEqual(overflow, [], route);
    }
    await browser.run(`(() => {
      const before = document.createElement("button");
      document.querySelector("pre.code-block").before(before);
      before.focus();
    })()`);
    await browser.key("Tab");
    assert.ok(await browser.run('document.activeElement.matches("pre.code-block[tabindex]")'));
    await browser.key("ArrowRight");
    await browser.until("document.activeElement.scrollLeft > 0");
    await browser.key("ArrowLeft");
    await browser.until("document.activeElement.scrollLeft === 0");
    await browser.run('document.documentElement.style.fontSize = "100%"');
    await browser.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await browser.until('!document.querySelector("pre.code-block").hasAttribute("tabindex")');
  });

  test("at the desktop breakpoint the page fits even with doubled text", async () => {
    for (const route of ["/code", "/typography"]) {
      await browser.open(route, { width: 1024 });
      await browser.run('document.documentElement.style.fontSize = "200%"; document.fonts.ready.then(() => true)');
      assert.ok(await browser.run(`[...document.querySelectorAll("html, [data-page-scroll]")].every(e => e.scrollWidth <= e.clientWidth)`), route);
    }
  });

  test("doubled text keeps the type filter and sample controls inside their columns", async () => {
    // The sidebar appears at 1024px and the contents column takes more space at 1280px.
    for (const width of [1024, 1280]) {
      await browser.open("/typography", { width });
      await browser.run('document.documentElement.style.fontSize = "200%"; document.fonts.ready.then(() => true)');
      const overflow = await browser.run(`[...document.querySelectorAll("main, [data-toolbar], [data-specimen-of=joined-symbols] li")]
        .filter(e => e.scrollWidth > e.clientWidth).map(e => e.tagName)`);
      assert.deepEqual(overflow, [], `Typography at ${width}px`);
    }
  });

  test("the guide's standalone pagination wraps and the meter has a visible name and value", async () => {
    const example = (start) => guide.slice(guide.indexOf(start)).split("\n```")[0];
    const examples = example('<nav class="flex flex-wrap items-center justify-between gap-4" aria-label="Pages of orders">') + example('<label for="used">');
    await browser.open("/feedback", { ...phone, width: 320 });
    const got = await browser.run(`(() => {
      document.documentElement.style.fontSize = "200%";
      document.body.innerHTML = ${JSON.stringify(examples)};
      const meter = document.querySelector("meter");
      return [meter.labels[0].textContent, meter.value, meter.nextElementSibling.textContent,
        [...document.querySelectorAll("nav a")].filter(a => a.getBoundingClientRect().right <= innerWidth).length];
    })()`);
    assert.deepEqual(got, ["Disk space", 983, "983 GB of 995 GB used. Almost full.", 2]);
  });

  test("a pointer can cross the gap to a tooltip, then Escape hides it", async () => {
    await browser.open("/overlays");
    const button = 'document.querySelector("button:has(.tooltip)")';
    await browser.run(`${button}.scrollIntoView({block:"center"})`);
    const move = (x, y) => browser.send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
    const box = await browser.run(`${button}.getBoundingClientRect().toJSON()`);
    const x = box.x + box.width / 2;
    await move(x, box.y + 10);
    const tip = `${button}.querySelector(".tooltip")`;
    await browser.until(`getComputedStyle(${tip}).opacity === "1"`);
    const y = await browser.run(`${tip}.getBoundingClientRect().y + ${tip}.offsetHeight / 2`);
    for (let at = box.y; at > y; at -= 2) await move(x, at);
    await move(x, y);
    assert.ok(await browser.run(`document.elementFromPoint(${x}, ${y}) === ${tip} && getComputedStyle(${tip}).opacity === "1"`));
    await browser.key("Escape");
    await browser.until(`getComputedStyle(${tip}).visibility === "hidden" || getComputedStyle(${tip}).opacity === "0"`);
  });

  test("Tab in either direction dismisses a menu even from a middle row", async () => {
    await browser.open("/overlays");
    for (const shift of [false, true]) {
      await browser.run('document.querySelector(\'[popovertarget="file-menu"]\').focus()');
      await browser.key("Enter");
      await browser.until('document.activeElement.closest("#file-menu") !== null');
      await browser.key("ArrowDown");
      await browser.key("Tab", { shift });
      assert.ok(await browser.run('!document.querySelector("#file-menu:popover-open") && !document.activeElement.closest("#file-menu")'));
    }
  });

  test("filtering, reopening and tapping a different command keep selection and actions together", async () => {
    await browser.open("/overlays", phone);
    const show = 'document.getElementById("commands").showModal()';
    const state = `(() => {
      const field = document.querySelector("#commands input");
      return [field.ariaExpanded, field.getAttribute("aria-activedescendant"), document.getElementById("command-list").hidden];
    })()`;
    await browser.run(show);
    await browser.type("zzzx");
    assert.deepEqual(await browser.run(state), ["false", null, true]);
    await browser.key("Escape");
    await browser.run(show);
    await browser.until('document.querySelector("#commands input").ariaExpanded === "true"');
    assert.deepEqual(await browser.run(state), ["true", "command-scan", false]);
    await browser.click("#command-folder", tap);
    await browser.until('document.querySelector("#scan-actions:popover-open [data-run]") === document.activeElement');
    assert.deepEqual(await browser.run(state), ["true", "command-folder", false]);
    await browser.click("#scan-actions [data-run]", tap);
    await browser.until('!document.querySelector("#commands").open && [...document.querySelectorAll(".toast")].some(t => t.textContent.includes("Scan a folder"))');
    await browser.run(show);
    await browser.click("#command-scan", tap);
    await browser.click("#scan-actions button:not([data-run])", tap);
    await browser.until('[...document.querySelectorAll(".toast")].some(t => t.textContent.includes("Repeat every week"))');
  });

  test("search offers both copy and navigation on touch without links inside options", async () => {
    await browser.open("/forms", phone);
    await browser.key("k", { meta: true });
    await browser.type("lychee-500");
    const row = "[data-search-results] [data-actions]";
    await browser.until(`!!document.querySelector("${row}")`);
    assert.equal(await browser.run('document.querySelectorAll("[role=option] :is(a,button)").length'), 0);
    await browser.click(row, tap);
    await browser.until('!!document.querySelector("#search-actions:popover-open [data-search-visit]")');
    await browser.click('[data-search-copy="variable"]', tap);
    assert.deepEqual(await browser.run("window.__copied"), ["var(--color-lychee-500)"]);
  });

  test("the script leaves an opted-out checkbox and menu alone at startup and after changes", async () => {
    await browser.open("/navigation", { block: ["*/_astro/*.js"] });
    const script = readFileSync(new URL("../../../../packages/ui/dist/bruhs.js", import.meta.url)).toString("base64");
    await browser.run(`document.body.innerHTML = ["own","theme"].map(id =>
      '<button id="trigger-' + id + '" popovertarget="menu-' + id + '">Open</button>' +
      '<div id="' + id + '"' + (id === "own" ? ' data-bruhs="off"' : '') + '>' +
      '<input type="checkbox" data-indeterminate><div role="menu" popover id="menu-' + id + '">' +
      '<button role="menuitem">Action</button></div></div>').join("");
      import("data:text/javascript;base64,${script}").then(() => true)`);
    for (const id of ["own", "theme"]) {
      const flags = await browser.run(`(async () => {
        const host = document.getElementById("${id}");
        host.insertAdjacentHTML("beforeend", '<input type="checkbox" data-indeterminate><input type="checkbox">');
        host.lastChild.toggleAttribute("data-indeterminate");
        await Promise.resolve();
        return [...host.querySelectorAll("input")].map(box => box.indeterminate);
      })()`);
      assert.deepEqual(flags, Array(3).fill(id === "theme"));
      await browser.click("#trigger-" + id);
      assert.equal(await browser.run('document.activeElement.getAttribute("role") === "menuitem"'), id === "theme");
      await browser.key("Escape");
    }
  });

  test("a failed retry clears Copied and a late previous success cannot bring it back", async () => {
    await browser.open("/buttons");
    const state = await browser.run(`(async () => {
      const button = document.querySelector("main [data-copy-text]");
      const events = [];
      const writes = [];
      navigator.clipboard.writeText = () => new Promise((resolve, reject) => writes.push({resolve, reject}));
      button.addEventListener("bruhs:copy", e => events.push(e.detail.ok));
      const tick = () => new Promise(resolve => setTimeout(resolve, 0));
      button.click();
      await tick();
      writes[0].resolve();
      await tick();
      const first = button.hasAttribute("data-copied");
      button.click();
      await tick();
      writes[1].reject();
      await tick();
      const second = button.hasAttribute("data-copied");
      button.click();
      button.click();
      await tick();
      writes[3].reject();
      await tick();
      writes[2].resolve();
      await tick();
      return [first, second, button.hasAttribute("data-copied"), events];
    })()`);
    assert.deepEqual(state, [true, false, false, [true, false, false]]);
  });

  test("the copied HTML and script work without the site's demo handlers", async () => {
    for (const [route, id, attribute] of [["/overlays", "format-menu", "aria-checked"], ["/forms", "views", "aria-pressed"], ["/forms", "folders"]]) {
      await browser.open(route);
      await browser.run(`(() => {
        const demo = document.getElementById("${id}").closest("[data-demo]");
        const frame = document.createElement("iframe");
        document.body.append(frame);
        const doc = frame.contentDocument;
        doc.body.innerHTML = demo.querySelector("[data-demo-copy]").dataset.copyText;
        const script = doc.createElement("script");
        script.textContent = demo.querySelector("[data-demo-script] [data-copy-text]").dataset.copyText;
        doc.body.append(script);
        window.example = doc.getElementById("${id}");
      })()`);
      if (attribute) {
        assert.deepEqual(await browser.run(`(() => {
          const choices = [...example.querySelectorAll("button")];
          choices[1].click();
          return choices.filter(b => b.getAttribute("${attribute}") === "true").map(b => choices.indexOf(b));
        })()`), [1]);
      } else {
        assert.deepEqual(await browser.run(`(() => {
          const [all, first, second] = example.querySelectorAll("input");
          const state = () => [all.hasAttribute("data-indeterminate"), all.checked, first.checked, second.checked];
          const results = [state()];
          for (const box of [all, all, first]) { box.click(); results.push(state()); }
          return results;
        })()`), [[true, false, true, false], [false, true, true, true], [false, false, false, false], [true, false, true, false]]);
        await browser.run('document.querySelector("#folders [name=all]").click()');
        assert.deepEqual(await browser.run('[...document.querySelectorAll("#folders input")].map(b => b.checked && !b.indeterminate && !b.hasAttribute("data-indeterminate"))'), [true, true, true]);
      }
    }
  });

  test("the pages threw no errors", () => assert.deepEqual(browser.logs, []));
});
