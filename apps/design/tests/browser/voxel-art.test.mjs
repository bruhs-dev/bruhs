import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";

describe("voxel art", { skip: !findChrome() && "Requires Chrome" }, () => {
  let browser;
  before(async () => { browser = await launch(); });
  after(() => browser?.close());

  test("the keyboard turns the Bruh, reaches the same back from both ends and resets the face", async () => {
    await browser.open("/voxel-art");
    const position = () => browser.run('getComputedStyle(document.querySelector("[data-turntable]")).objectPosition');
    const start = await position();
    await browser.run('document.querySelector("#turn").focus()');
    await browser.key("ArrowRight");
    assert.notEqual(await position(), start);
    assert.equal(await browser.run('document.querySelector("#turn").getAttribute("aria-valuetext")'), "15 degrees left");
    assert.equal(await browser.run('document.activeElement.matches("#turn:focus-visible")'), true);
    await browser.key("Home");
    const back = await position();
    await browser.key("End");
    assert.equal(await position(), back);
    await browser.key("Tab");
    await browser.key("Enter");
    assert.equal(await browser.run('document.querySelector("#turn").value'), "0");
    assert.equal(await browser.run('document.querySelector("[data-degrees]").textContent'), "Facing you");
    assert.notEqual(await position(), back);
  });

  test("a still view of each study survives without scripts", async () => {
    await browser.open("/voxel-art", { script: false });
    assert.equal(await browser.run('document.querySelectorAll("[data-study] img:not([hidden]), [data-turntable]").length'), 5);
    assert.equal(await browser.run('document.querySelector("#turn").offsetWidth'), 0);
  });

  test("the silhouette comparison works by touch without the page script", async () => {
    await browser.open("/voxel-art", { width: 390, touch: true, script: false });
    const filters = () => browser.run('Array.from(document.querySelectorAll("[data-tree] img"), img => getComputedStyle(img).filter)');
    await browser.click("[data-silhouettes]", { touch: true });
    assert.deepEqual(await filters(), Array(3).fill("brightness(0)"));
    await browser.click("[data-silhouettes]", { touch: true });
    assert.deepEqual(await filters(), Array(3).fill("none"));
  });

  test("touch changes camera and lighting independently, including with reduced motion", async () => {
    await browser.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    await browser.open("/voxel-art", { width: 320, height: 720, touch: true });
    for (const mode of ["low", "isometric", "flat", "lit"]) {
      await browser.click(`[data-mode="${mode}"]`, { touch: true });
      const count = mode === "low" || mode === "isometric" ? 1 : 3;
      assert.equal(await browser.run(`document.querySelectorAll('img[data-example="${mode}"]:not([hidden])').length`), count);
      assert.ok(await browser.run(`document.querySelector('[data-mode="${mode}"]').matches('[aria-pressed="true"]')`));
    }
    assert.ok(await browser.run('document.querySelector("img[data-example=isometric]").offsetWidth > 0'));
    assert.ok(await browser.run('Array.from(document.querySelectorAll("[data-mode], #turn, [data-front]")).every(b => b.offsetWidth >= 44 && b.offsetHeight >= 44)'));
    assert.ok(await browser.run('Array.from(document.querySelectorAll("img[src^=\'/voxels/\']")).every(img => img.naturalWidth > 0)'));
    await browser.run('document.documentElement.style.fontSize = "200%"');
    assert.ok(await browser.run('document.documentElement.scrollWidth <= innerWidth'));
    assert.ok(await browser.run('Array.from(document.querySelectorAll("[data-mode], [data-front]")).every(b => b.scrollWidth <= b.clientWidth)'));
    assert.deepEqual(browser.logs, []);
  });
});
