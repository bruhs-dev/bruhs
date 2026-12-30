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

describe("writing for the behavior behind a control", { skip: !findChrome() }, () => {
  let browser;
  before(async () => { browser = await launch(); });
  after(() => browser?.close());

  // The same visible selection, recipient or file can call for different wording.
  const cases = {
    scope: [
      ["Selected rows", "Export 4 selected rows", "Export all 280 matches"],
      ["All matches", "Export all 280 matches", "Export 4 selected rows"],
    ],
    state: [
      ["Request pending", "Sending to Lee", "Sent to Lee"],
      ["Server accepted", "Sent to Lee", "Delivered to Lee"],
      ["Delivery receipt", "Delivered to Lee", "Read by Lee"],
    ],
    recovery: [
      ["Progress saved", "Resume upload", "Retry upload"],
      ["File kept, progress lost", "Retry upload", "Resume upload"],
      ["File too large", "Choose file", "Retry upload"],
    ],
  };

  test("arrow keys change only the relevant examples and the words read aloud", async () => {
    await browser.open("/writing");
    const shown = () => browser.run(`[...document.querySelectorAll("[data-writing]")].map(group => ({
      fact: group.querySelector(":checked").parentElement.innerText.trim(),
      sides: [...group.querySelectorAll("figure")].filter(node => node.checkVisibility()).map(node => [
        node.querySelector("[inert]").innerText,
        node.querySelector("figcaption .sr-only").textContent,
      ]),
    }))`);
    for (const [index, [section, variants]] of Object.entries(cases).entries()) {
      await browser.run(`document.querySelector('[name="writing/${section}"]:checked').focus()`);
      const before = await shown();
      for (const [step, [fact, good, bad]] of variants.entries()) {
        if (step) await browser.key("ArrowRight");
        const groups = await shown();
        const [{ fact: selected, sides }] = groups.splice(index, 1);
        assert.deepEqual(groups, before.filter((_, i) => i !== index));
        assert.equal(selected, fact);
        assert.equal(sides.length, 2);
        for (const [side, label] of [good, bad].entries()) {
          for (const words of sides[side]) assert.ok(words.includes(label), `${fact} needs ${label} in ${words}`);
        }
        if (step) assert.ok(await browser.run('document.activeElement.matches("input:checked:focus-visible")'));
      }
    }
  });

  test("each choice works by touch with scripts off and double text", async () => {
    await browser.open("/writing", { width: 320, height: 844, touch: true, script: false });
    await browser.run('document.documentElement.style.fontSize = "200%"');
    assert.ok(await browser.run("document.documentElement.scrollWidth <= 320"));
    for (const [section, variants] of Object.entries(cases)) {
      for (const [index, [fact, good]] of variants.entries()) {
        const selector = `[name="writing/${section}"][value="${index}"]`;
        await browser.click(selector, { touch: true });
        assert.ok(await browser.run(`(() => {
          const input = document.querySelector('${selector}');
          const group = input.closest("[data-writing]");
          const active = [...group.querySelectorAll("[data-case]")].filter(el => el.checkVisibility());
          return input.checked && input.parentElement.offsetHeight >= 44 && active.length === 1 &&
            active[0].querySelector("[inert]").innerText.includes("${good}") &&
            [group, ...group.querySelectorAll("figure, [inert], button")].every(el => el.scrollWidth <= el.clientWidth + 1);
        })()`), fact);
      }
    }
  });
});
