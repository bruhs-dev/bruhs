import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { pages } from "../../src/site/pages.ts";
import { findChrome, launch } from "./drive.mjs";

const examples = pages.filter(page => page.group === "Components" || page.group === "Patterns");
const visible = `[...document.querySelectorAll("[data-comparison] figure")].filter(el => el.checkVisibility())`;
const labels = `${visible}.map(el => el.querySelector("strong").textContent)`;
const captions = `${visible}.map(el => el.querySelector("figcaption").textContent)`;
const pictures = `${visible}.map(el => el.querySelector("[inert]").innerHTML)`;

describe("interactive design guidance", { skip: !findChrome() }, () => {
  let desk;
  before(async () => { desk = await launch(); });
  after(() => desk?.close());

  for (const page of examples) {
    test(page.name + " compares both designs and switches scenarios without changing the playground", async () => {
      await desk.open(page.path);
      const original = await desk.run('document.querySelector("[data-demo-copy]").dataset.copyText');
      const pattern = page.group === "Patterns";
      if (pattern) {
        await desk.run(`(() => {
          const scenario = document.querySelector("#preview-scenario");
          scenario.selectedIndex = 1;
          scenario.dispatchEvent(new Event("change", { bubbles: true }));
        })()`);
      }
      assert.deepEqual(await desk.run(labels), ["Do.", "Don't."]);
      const before = await desk.run(captions);
      const samples = await desk.run(pictures);
      assert.notEqual(samples[0], samples[1]);
      await desk.click('[data-comparison] [value="prefer"]');
      assert.deepEqual(await desk.run(labels), ["Do."]);
      await desk.key("ArrowRight");
      assert.deepEqual(await desk.run(labels), ["Don't."]);
      await desk.run('document.querySelector("[data-comparison] select").value = "alternate"');
      await desk.click('[data-comparison] [value="both"]');
      assert.deepEqual(await desk.run(labels), ["Do.", "Don't."]);
      assert.notDeepEqual(await desk.run(pictures), samples);
      const after = await desk.run(captions);
      for (const i of [0, 1]) assert.notEqual(after[i], before[i]);
      assert.equal(await desk.run('document.querySelector("[data-demo-copy]").dataset.copyText'), original);
      if (pattern) assert.equal(await desk.run('document.querySelector("#preview-scenario").selectedIndex'), 1);
    });
  }
});

describe("comparison controls on a phone", { skip: !findChrome() }, () => {
  let phone;
  before(async () => { phone = await launch(); });
  after(() => phone?.close());

  for (const path of ["/forms", "/file-uploads"]) {
    test(path + " switches views with scripts off", async () => {
      await phone.open(path, { width: 390, height: 844, touch: true, script: false });
      await phone.click('[data-comparison] [value="avoid"]', { touch: true });
      assert.deepEqual(await phone.run(labels), ["Don't."]);
      await phone.click('[data-comparison] [value="prefer"]', { touch: true });
      assert.deepEqual(await phone.run(labels), ["Do."]);
    });
  }

  test("both scenarios fit a narrow screen at double text size", async () => {
    for (const page of examples) {
      await phone.open(page.path, { width: 320, height: 844, touch: true });
      await phone.run('document.documentElement.style.fontSize = "200%"');
      for (const value of ["initial", "alternate"]) {
        await phone.run(`document.querySelector("[data-comparison] select").value = "${value}"`);
        assert.deepEqual(await phone.run(labels), ["Do.", "Don't."]);
        assert.deepEqual(await phone.run(`[...document.querySelectorAll("[data-comparison], [data-comparison] :is(figure, fieldset, [inert], figcaption)")]
          .filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.outerHTML.slice(0,90))`), [], page.path + " " + value);
      }
    }
  });
});
