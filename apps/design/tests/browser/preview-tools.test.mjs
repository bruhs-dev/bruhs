import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";

describe("shared previews", { skip: !findChrome() }, () => {
  let desk;
  before(async () => { desk = await launch(); });
  after(() => desk?.close());
  const preview = 'document.querySelector("[data-demo-preview]")';
  const link = async () => {
    await desk.click("[data-preview-link]");
    return new URL(await desk.run("window.__copied.at(-1)"));
  };

  test("a table link restores layout, appearance and choices without carrying custom text", async () => {
    await desk.open("/tables?unrelated=private");
    await desk.run(`(() => {
      for (const [id, value] of Object.entries({"play-density":"Compact", "play-selection":"Checkboxes", "play-caption":"private", "preview-width":"340px"})) {
        const control = document.getElementById(id);
        control.value = value;
        control.dispatchEvent(new Event("input", { bubbles:true }));
        control.dispatchEvent(new Event("change", { bubbles:true }));
      }
    })()`);
    await desk.click("[data-demo-appearance-toggle]");
    await desk.click('[data-demo-theme] [data-value="light"]');
    await desk.click("[data-demo-contrast]");
    const url = await link();
    assert.equal(url.hash, "#playground");
    assert.doesNotMatch(url.href, /private|caption|unrelated/);
    await desk.open(url.pathname + url.search + url.hash);
    assert.ok(await desk.run(`${preview}.matches('[data-theme="light"][data-contrast="more"]')`));
    assert.ok(await desk.run(`${preview}.querySelector(".table-compact input") !== null`));
    assert.match(await desk.run('document.querySelector("[data-demo-copy]").dataset.copyText'), /table-compact/);
    assert.equal(await desk.run('document.querySelector("#preview-width").value'), "340px");
    await desk.click('[data-preview-tools] [type="reset"]');
    await desk.until(`!${preview}.querySelector(".table-compact")`);
    assert.ok(await desk.run(`!${preview}.matches("[data-theme],[data-contrast]")`));
    assert.equal(await desk.run('document.querySelector("#preview-width").value'), "");
  });

  test("a shared scenario starts fresh and ignores unknown values", async () => {
    await desk.open("/settings?scenario=Fail+once&width=560px&theme=unknown&displayName=private#profile-settings");
    assert.equal(await desk.run('document.querySelector("#profile-name").value'), "Mai Nguyen");
    assert.equal(await desk.run(`${preview}.dataset.theme`), undefined);
    await desk.run('document.querySelector("#profile-name").value = "private"');
    const url = await link();
    assert.equal(url.searchParams.get("scenario"), "Fail once");
    assert.equal(url.hash, "#profile-settings");
    assert.doesNotMatch(url.href, /private|displayName|unknown/);
    await desk.open("/data-management?scenario=Load+error#project-list");
    assert.ok(await desk.run('document.querySelector("#projects [data-error]").checkVisibility()'));
    await desk.click("#projects [data-retry]");
    assert.equal(await desk.run('document.querySelector("#preview-scenario").value'), "Ready");
  });
});

describe("connected examples", { skip: !findChrome() }, () => {
  let desk;
  before(async () => { desk = await launch(); });
  after(() => desk?.close());

  test("a round trip opens the corresponding preset and keeps the links operable", async () => {
    await desk.open("/tables");
    await desk.click('[data-related-examples] a[href^="/data-management"]');
    await desk.until('location.hash === "#project-list" && !!document.querySelector("#projects:not(:disabled)")');
    await desk.until("!document.activeViewTransition");
    await desk.click('[data-related-examples] a[href^="/tables"]');
    await desk.until('location.hash === "#playground" && !!document.querySelector("[data-demo-preview] .checkbox")');
    await desk.until("!document.activeViewTransition");
    assert.equal(await desk.run('document.querySelector("#play-selection").value'), "Checkboxes");
    await desk.click("[data-preview-link]");
    assert.equal(new URL(await desk.run("window.__copied.at(-1)")).searchParams.get("selection"), "Checkboxes");
  });

  test("only recognized icons and presets are restored, and copy failure offers the clean link", async () => {
    await desk.open("/buttons?icon=pandan&state=Disabled&tone=invalid&label=private", {clipboard:"refuse"});
    assert.ok(await desk.run('document.querySelector("[data-demo-preview] .btn-primary:disabled .icon-pandan") !== null'));
    await desk.click("[data-preview-link]");
    await desk.until('!!document.querySelector("[data-copy-failed]:not([hidden])")');
    const result = await desk.run('document.querySelector("[data-copy-value]").textContent');
    assert.match(result, /icon=pandan/);
    assert.doesNotMatch(result, /invalid|private/);
  });

  test("toolbar and related links fit on a narrow touch screen with large text", async () => {
    await desk.open("/settings", { width:320, height:844, touch:true });
    await desk.click("[data-demo-appearance-toggle]", {touch:true});
    for (const size of [100, 200]) {
      await desk.run(`document.documentElement.style.fontSize = "${size}%"`);
      assert.deepEqual(await desk.run(`[...document.querySelectorAll("[data-preview-tools] :is(button,select), [data-related-examples] a")]
        .filter(el => {
          const target = getComputedStyle(el, el.matches(".segmented-item") ? "::before" : "::after");
          return Math.max(el.offsetWidth, parseFloat(target.width) || 0) < 44 ||
            Math.max(el.offsetHeight, parseFloat(target.height) || 0) < 44 || el.getBoundingClientRect().right > 320;
        })
        .map(el => el.outerHTML)`), []);
      assert.equal(await desk.run("document.documentElement.scrollWidth"), 320);
    }
  });
});
