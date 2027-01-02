// What asks, what takes a file and what shows work, pressed as a person would.
import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";

const pause = (ms) => new Promise((done) => setTimeout(done, ms));

describe("the pieces that show work", { skip: !findChrome() }, () => {
  let desk;
  before(async () => { desk = await launch(); });
  after(() => desk?.close());

  const STOP = "#stop-import";
  const asking = () => desk.run(`document.querySelector("${STOP}").hasAttribute("data-asking")`);
  const heard = () => desk.run("window.heard");
  const listen = async () => {
    await desk.open("/buttons");
    await desk.run(`window.heard = 0; document.querySelector("${STOP}").addEventListener("click", () => window.heard++); 0`);
  };

  test("the first press asks, in the same width, and only the second is heard", async () => {
    await listen();
    const width = () => desk.run(`document.querySelector("${STOP}").getBoundingClientRect().width`);
    const resting = await width();
    await desk.click(STOP);
    assert.deepEqual([await asking(), await heard(), await width()], [true, 0, resting]);
    assert.equal(await desk.run(`getComputedStyle(document.querySelector("${STOP} .confirm-idle")).visibility`), "hidden");
    await pause(450);
    await desk.click(STOP);
    assert.deepEqual([await asking(), await heard()], [false, 1]);
  });

  test("a double press asks and doesn't answer", async () => {
    await listen();
    await desk.run(`(() => { const button = document.querySelector("${STOP}"); button.click(); button.click(); })()`);
    assert.deepEqual([await asking(), await heard()], [true, 0]);
  });

  test("Escape, a press elsewhere and focus moving on each take the question back", async () => {
    await listen();
    for (const leave of [() => desk.key("Escape"), () => desk.click("h1"), () => desk.run('document.querySelector("#discard-draft").focus()')]) {
      await desk.click(STOP);
      assert.equal(await asking(), true);
      await leave();
      assert.equal(await asking(), false);
    }
    assert.equal(await heard(), 0);
  });

  test("the keyboard asks and answers too", async () => {
    await listen();
    await desk.run(`document.querySelector("${STOP}").focus()`);
    await desk.key("Enter");
    assert.deepEqual([await asking(), await heard()], [true, 0]);
    await pause(450);
    await desk.key("Enter");
    assert.deepEqual([await asking(), await heard()], [false, 1]);
  });

  test("a drop area is marked while a file is over any of it, and never for dragged words", async () => {
    await desk.open("/forms");
    const marks = await desk.run(`(() => {
      const area = document.querySelector("label.drop-area");
      const input = area.querySelector("input");
      const files = new DataTransfer();
      files.items.add(new File(["x"], "receipt.pdf", { type: "application/pdf" }));
      const words = new DataTransfer();
      words.setData("text/plain", "hello");
      const send = (target, type, dataTransfer, relatedTarget = null) => {
        target.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer, relatedTarget }));
        return area.hasAttribute("data-drag");
      };
      return JSON.stringify([
        send(input, "dragover", words), send(input, "dragover", files), send(area, "dragleave", files, input),
        send(input, "dragleave", files, document.body), send(input, "dragover", files), send(input, "drop", files),
      ]);
    })()`);
    assert.deepEqual(JSON.parse(marks), [false, true, true, false, true, false]);
  });

  test("a drop area's input is what a press anywhere in it lands on", async () => {
    await desk.open("/forms");
    const hit = await desk.run(`(() => {
      const area = document.querySelector("label.drop-area");
      area.scrollIntoView({ block: "center", behavior: "instant" });
      const { left, top, width, height } = area.getBoundingClientRect();
      return [[6, 6], [width / 2, height / 2], [width - 6, height - 6]].every(([x, y]) => document.elementFromPoint(left + x, top + y) === area.querySelector("input"));
    })()`);
    assert.equal(hit, true);
  });

  const states = () => desk.run('[...document.querySelectorAll("#approval .step")].map((step) => step.dataset.state).join()');
  const scenario = (value) => desk.run(`(() => { const field = document.querySelector("#preview-scenario"); field.value = "${value}"; field.dispatchEvent(new Event("change", { bubbles: true })); })()`);

  test("an approval never takes focus by itself, keeps what is done when a step fails, and starts again from there", async () => {
    await desk.open("/approvals");
    assert.equal(await desk.run('document.activeElement.closest("#approval") === null'), true);
    await scenario("Fail once");
    await desk.click("#approval [data-always]");
    await desk.click("#approval [data-allow]");
    assert.match(await desk.run("document.activeElement.textContent"), /^Allowed by you at /);
    await desk.until('document.querySelector("#approval [data-retry]").hidden === false');
    assert.equal(await states(), "done,failed,waiting");
    assert.match(await desk.run('document.querySelector("#approval [role=alert]").textContent'), /No money was sent/);
    await desk.click("#approval [data-retry]");
    await desk.until('document.querySelector("#approval [role=status]").textContent !== ""');
    assert.equal(await states(), "done,done,done");
    assert.equal(await desk.run('document.querySelector("#approval [aria-current]")'), null);
    assert.ok(await desk.run('document.querySelector("#approval [data-rule]").checkVisibility()'));
  });

  test("a denied request does nothing and keeps its answer", async () => {
    await desk.open("/approvals");
    await desk.click("#approval [data-deny]");
    assert.match(await desk.run("document.activeElement.textContent"), /^Denied by you at /);
    assert.equal(await desk.run('document.querySelector("#approval .steps").checkVisibility()'), false);
    assert.equal(await desk.run('document.querySelector("#approval [role=status]").textContent'), "No money was sent.");
  });
});
