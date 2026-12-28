import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";

const path = "/painterly-3d-pixel-art";
const canvas = 'document.querySelector("forest-clearing canvas")';
const wind = 'document.querySelector("[name=Wind]")';
const position = 'document.querySelector("[data-position]").textContent';
// Keep a frame available for pixel comparisons after Chrome presents it.
const keepFrame = `
  const get = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function(type, options) {
    return get.call(this, type, type === "webgl2" ? { ...options, preserveDrawingBuffer: true } : options);
  };
`;

describe("the forest clearing", { skip: !findChrome() && "Requires Chrome" }, () => {
  let browser;
  before(async () => {
    browser = await launch({ args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"] });
  });
  after(() => browser?.close());

  test("keyboard movement, attack and reset work with the wind stopped", async () => {
    await browser.open(path, { boot: keepFrame });
    await browser.until(`!${canvas}.hidden`);
    await browser.run(`${canvas}.scrollIntoView({block: "center"})`);
    assert.equal(await browser.run(`${wind}.checked`), true);
    await browser.run(`window.first = ${canvas}.toDataURL(); true`);
    await browser.until(`${canvas}.toDataURL() !== first`);
    await browser.run(`${wind}.click(); ${canvas}.focus(); window.still = ${canvas}.toDataURL(); true`);
    await browser.sleep(150);
    assert.ok(await browser.run(`${canvas}.toDataURL() === still`));
    await browser.key("ArrowRight");
    await browser.until(`${canvas}.toDataURL() !== still`);
    assert.ok(await browser.run(`${canvas}.matches(":focus-visible")`));
    assert.match(await browser.run(position), /center/);
    await browser.key(" ");
    assert.match(await browser.run(position), /swing/);
    await browser.key("Tab");
    assert.ok(await browser.run('document.activeElement.matches("[data-attack]")'));
    await browser.key("Tab");
    await browser.key("Enter");
    assert.equal(await browser.run(`${wind}.checked`), true);
    assert.match(await browser.run(position), /path/);
    assert.deepEqual(browser.logs, []);
  });

  test("touch and reduced motion keep a still pose, with independent light, grass and pixel density", async () => {
    await browser.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    await browser.open(path, { width: 320, height: 720, touch: true, boot: keepFrame });
    await browser.until(`!${canvas}.hidden`);
    assert.equal(await browser.run(`${wind}.checked`), false);
    await browser.click("forest-clearing canvas", { touch: true });
    assert.match(await browser.run(position), /center/);
    await browser.run(`window.idle = ${canvas}.toDataURL(); true`);
    await browser.click("[data-attack]", { touch: true });
    assert.ok(await browser.run(`${canvas}.toDataURL() !== idle`));
    await browser.until(`${canvas}.toDataURL() === idle`);
    for (const name of ["Grass", "Dappled light", "Bigger pixels"]) {
      const control = `[name="${name}"]`;
      await browser.click(control, { touch: true });
      assert.ok(await browser.run(`${canvas}.toDataURL() !== idle`), name);
      assert.equal(await browser.run(`${canvas}.width`), name === "Bigger pixels" ? 192 : 384);
      await browser.click(control, { touch: true });
      assert.ok(await browser.run(`${canvas}.toDataURL() === idle`), name);
    }
    assert.ok(await browser.run('Array.from(document.querySelectorAll("forest-clearing button, forest-clearing label")).every(b => b.offsetWidth >= 44 && b.offsetHeight >= 44)'));
    await browser.run('document.documentElement.style.fontSize = "200%"');
    assert.ok(await browser.run("document.documentElement.scrollWidth <= innerWidth"));
    assert.deepEqual(browser.logs, []);
  });

  test("the same still replaces the scene without JavaScript or WebGL", async () => {
    for (const options of [{ script: false }, { boot: "HTMLCanvasElement.prototype.getContext = () => null" }]) {
      await browser.open(path, options);
      if (options.boot) await browser.until('document.querySelector("[data-message]").textContent.includes("WebGL")');
      assert.equal(await browser.run('document.querySelector("forest-clearing img:not([hidden])").naturalWidth'), 384);
      assert.equal(await browser.run('document.querySelector("[data-attack]").offsetWidth'), 0);
    }
  });
});
