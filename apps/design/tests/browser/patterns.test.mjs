import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";

describe("workflow patterns", { skip: !findChrome() }, () => {
  let desk;
  before(async () => { desk = await launch(); });
  after(() => desk?.close());

  const element = selector => `document.querySelector(${JSON.stringify(selector)})`;
  const read = (selector, property) => desk.run(`${element(selector)}.${property}`);
  const set = (selector, value) => desk.run(`(() => {
    const field = ${element(selector)};
    field.value = ${JSON.stringify(value)};
    field.dispatchEvent(new Event(field.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
  })()`);
  const scenario = value => set("#preview-scenario", value);
  const reset = () => desk.click("[data-preview-tools] [type=reset]");
  const submit = "#profile [type=submit]";

  test("save validates, rejects duplicate requests and preserves the draft on failure", async () => {
    await desk.open("/settings");
    assert.ok(await read(submit, "disabled"));
    await set("#profile-name", "  ");
    await desk.click(submit);
    assert.equal(await desk.run("document.activeElement.id"), "profile-name");
    assert.equal(await read("#profile-name", 'getAttribute("aria-describedby")'), "profile-name-error");
    await set("#profile-name", "Lin");
    await desk.click("#profile .toggle");
    await scenario("Fail once");
    await desk.click(submit);
    assert.ok(await read(submit, 'matches("[aria-busy=true][aria-disabled=true]")'));
    await desk.run('document.querySelector("#profile").requestSubmit()');
    await desk.until('document.querySelector("#profile [role=alert]:not([hidden])") !== null');
    assert.equal(await read("#profile-name", "value"), "Lin");
    assert.equal(await read(submit, "textContent"), "Try again");
    await desk.click(submit);
    await desk.until('document.querySelector("#profile [role=status]").textContent === "Changes saved"');
    await set("#profile-name", "Draft");
    await desk.click("#profile .toggle");
    await desk.click("#profile [type=button]");
    assert.equal(await read("#profile-name", "value"), "Lin");
    assert.equal(await read("#profile .toggle", "checked"), false);
    assert.ok(await read(submit, "disabled"));
    assert.doesNotMatch(await read("[data-demo-copy]", "dataset.copyText"), /Draft|Lin/);
    await reset();
    assert.equal(await read("#profile-name", "value"), "Mai Nguyen");
    assert.equal(await read("#profile .toggle", "checked"), true);
  });

  test("filter and sort apply to all projects, selection only to visible rows", async () => {
    await desk.open("/data-management");
    const first = "#projects tbody tr:not([hidden])";
    await desk.click(first + " input");
    assert.ok(await read("#projects thead input", "indeterminate"));
    await desk.click("[data-next]");
    assert.ok(await read("[data-bulk]", "disabled"));
    assert.equal(await read("[data-range]", "textContent"), "5 to 8 of 8");
    await desk.click("#projects th:last-child button");
    assert.equal(await read(first + " td:last-child", "textContent"), "5");
    await desk.click("#projects th:last-child button");
    assert.equal(await read(first + " td:last-child", "textContent"), "46");
    await set("#project-query", "ORCH");
    assert.equal(await read("[data-range]", "textContent"), "1 to 1 of 1");
    await desk.click("#projects thead input");
    assert.equal(await read("[data-bulk]", "textContent"), "Archive (1)");
    await desk.click("[data-bulk]");
    assert.ok(await read("[data-empty]", "checkVisibility()"));
    await desk.click(".toast button");
    assert.ok(await read("[data-results]", "checkVisibility()"));
    await set("#project-query", "");
    await desk.click("#projects thead input");
    assert.equal(await read("[data-bulk]", "textContent"), "Archive (4)");
    await desk.click("[data-bulk]");
    await set("#project-view", "archived");
    assert.equal(await read("[data-range]", "textContent"), "1 to 4 of 6");
    await desk.click("#projects thead input");
    await desk.click("[data-bulk]");
    assert.equal(await read("[data-range]", "textContent"), "1 to 2 of 2");
    await reset();
    assert.equal(await read("[data-range]", "textContent"), "1 to 4 of 8");
  });

  test("a failed load keeps the query and a search without matches has a way back", async () => {
    await desk.open("/data-management");
    await set("#project-query", "Grove");
    await scenario("Loading");
    assert.ok(await read("#projects [data-loading]", "checkVisibility()"));
    await scenario("Load error");
    await desk.click("#projects [data-retry]");
    assert.equal(await read("#project-query", "value"), "Grove");
    assert.equal(await read("[data-range]", "textContent"), "1 to 1 of 1");
    await scenario("No matches");
    await desk.click("#projects [data-clear]");
    assert.equal(await read("#project-query", "value"), "");
    assert.equal(await read("[data-range]", "textContent"), "1 to 4 of 8");
  });

  test("trash can be undone, permanent deletion supports cancellation, retry and focus recovery", async () => {
    await desk.open("/destructive-actions");
    await desk.click("[data-trash]");
    await desk.click(".toast button");
    assert.ok(await read("[data-trash]", "checkVisibility()"));
    await desk.click("[data-trash]");
    await desk.click("[data-restore]");
    await scenario("Fail once");
    await desk.click("[data-trash]");
    await desk.click("[data-delete]");
    assert.ok(await read("[data-cancel]", 'matches(":focus")'));
    await desk.key("Escape");
    assert.ok(await read("[data-delete]", 'matches(":focus")'));
    await desk.key("Enter");
    await desk.click("[data-confirm]");
    await desk.until('document.querySelector("#removal dialog[open] [role=alert]:not([hidden])") !== null');
    await desk.click("[data-confirm]");
    await desk.until('document.querySelector("#removal [data-result]:focus") !== null');
    assert.equal(await read("[data-project]", "hidden"), true);
    await reset();
    assert.ok(await read("[data-trash]", "checkVisibility()"));
  });

  test("account access validates, retries, switches tasks and keeps private text out of the sample", async () => {
    await desk.open("/authentication");
    const send = "#access [type=submit]";
    await set("#access-email", "broken");
    await desk.click(send);
    assert.ok(await read("#access-email", 'matches(":focus[aria-invalid=true]")'));
    await set("#access-email", "lin@example.com");
    await set("#access-password", "sample-private-draft");
    await desk.click("[data-reveal]");
    assert.equal(await read("#access-password", "type"), "text");
    await scenario("Fail once");
    await desk.click(send);
    assert.equal(await read("#access-password", "type"), "password");
    assert.ok(await read(send, 'matches("[aria-busy=true]")'));
    await desk.until('document.querySelector("#access [role=alert]:not([hidden])") !== null');
    assert.doesNotMatch(await read("[data-demo-copy]", "dataset.copyText"), /lin@example|sample-private/);
    await desk.click(send);
    await desk.until('document.querySelector("#access h3").textContent === "Signed in"');
    await desk.click('#access [data-mode=login]');
    await desk.click('#access [data-mode=register]');
    assert.equal(await read("#access-email", "value"), "lin@example.com");
    assert.equal(await read("#access-password", "value"), "");
    assert.equal(await read("#access-password", "autocomplete"), "new-password");
    await set("#access-password", "registration-sample");
    await desk.click(send);
    await desk.until('document.querySelector("#access h3").textContent === "Account created"');
    await desk.click('#access [data-mode=login]');
    await desk.click('#access [data-mode=recover]');
    assert.ok(await read("#access-password", "disabled"));
    await desk.click(send);
    await desk.until('document.querySelector("#access h3").textContent.includes("reset link")');
    assert.ok(await read("#access h3", 'matches(":focus")'));
  });

  test("setup keeps choices across steps and a failed creation", async () => {
    await desk.open("/onboarding");
    const advance = () => desk.click("#setup [type=submit]");
    const back = () => desk.click("#setup [type=button]");
    await advance();
    assert.ok(await read("#workspace-name", 'matches(":focus[aria-invalid=true]")'));
    await set("#workspace-name", "  New <Studio>  ");
    await advance();
    assert.ok(await read("#setup h3", 'matches(":focus")'));
    await set("#workspace-layout", "Board");
    await desk.click("#setup [name=examples]");
    await back();
    assert.equal(await read("#workspace-name", "value"), "New <Studio>");
    await advance();
    await advance();
    assert.equal(await read("#setup progress", "value"), 3);
    assert.deepEqual(await desk.run('[...document.querySelectorAll("#setup dd")].map(el => el.textContent)'), ["New <Studio>", "Board", "No"]);
    await scenario("Fail once");
    await advance();
    assert.ok(await read("#setup [type=button]", "disabled"));
    await desk.until('document.querySelector("#setup [role=alert]:not([hidden])") !== null');
    await advance();
    await desk.until('document.querySelector("#setup h3").textContent === "New <Studio> is ready"');
    await reset();
    assert.equal(await read("#setup progress", "value"), 1);
  });

  test("project search supports keyboard selection, recent results, empty and failed searches", async () => {
    await desk.open("/search");
    const input = "#find-project";
    await desk.click(input);
    await desk.type("or");
    assert.equal(await read("#project-options", "childElementCount"), 3);
    await desk.key("ArrowDown");
    await desk.key("ArrowDown");
    assert.equal(await read(input, 'getAttribute("aria-activedescendant")'), "project-options-1");
    await desk.key("Escape");
    assert.equal(await read(input, "value"), "or");
    assert.equal(await read(input, 'getAttribute("aria-expanded")'), "false");
    assert.ok(!await read(input, 'hasAttribute("aria-activedescendant")'));
    await desk.key("ArrowUp");
    await desk.key("Enter");
    assert.equal(await read("#finder h3", "textContent"), "Forest survey");
    await desk.click("#finder [data-detail] button");
    assert.equal(await read("#project-options button", "textContent"), "Forest survey");
    await set(input, "xyz");
    assert.equal(await read("#finder [role=status]", "textContent"), "No matching projects.");
    await desk.click("#finder [data-recover]");
    await set(input, "Trail");
    await scenario("Loading");
    assert.ok(await read("#project-options", "hidden"));
    await scenario("Load error");
    await desk.click("#finder [data-recover]");
    assert.equal(await read(input, "value"), "Trail");
    await desk.click("#project-options button");
    assert.equal(await read("#finder h3", "textContent"), "Trail map");
    await reset();
    assert.equal(await read("#project-options button", "textContent"), "Orchard");
  });

  test("file drops validate, retry the same file and cancel without a late completion", async () => {
    await desk.open("/file-uploads");
    const drop = (type, size) => desk.run(`(() => {
      const files = new DataTransfer();
      files.items.add(new File([new Uint8Array(${size})], "sample <plan>.txt", { type: "${type}" }));
      document.querySelector("#upload [data-drop]").dispatchEvent(new DragEvent("drop", {dataTransfer: files, bubbles: true}));
    })()`);
    await drop("application/zip", 10);
    assert.match(await read("#upload [role=alert]", "textContent"), /PNG/);
    await drop("text/plain", 5000001);
    assert.match(await read("#upload [role=alert]", "textContent"), /5 MB/);
    await scenario("Fail once");
    await drop("text/plain", 42);
    await desk.until('document.querySelector("#upload progress").value > 0');
    await desk.until('!document.querySelector("#upload [data-retry]").hidden');
    assert.equal(await read("#upload [data-name]", "textContent"), "sample <plan>.txt");
    assert.match(await read("#upload [role=alert]", "textContent"), /starts from the beginning/);
    assert.equal(await read("#upload [data-retry]", "textContent"), "Retry upload");
    assert.equal(await read("#upload progress", "value"), 50);
    // Read synchronously before the simulator reports its first 5% tick.
    assert.equal(await desk.run(`document.querySelector("#upload [data-retry]").click();
      document.querySelector("#upload progress").value`), 0);
    assert.equal(await read("#upload [data-name]", "textContent"), "sample <plan>.txt");
    await desk.until('document.querySelector("#upload [role=status]").textContent === "Upload complete"');
    assert.equal(await read("#upload progress", "value"), 100);
    await desk.click("#upload [data-stop]");
    await desk.click("#upload [data-sample]");
    await desk.click("#upload [data-stop]");
    await desk.sleep(250);
    assert.equal(await read("#upload [role=status]", "textContent"), "Upload canceled");
    assert.ok(await read("#upload [data-pick]", 'matches(":focus")'));
    await desk.click("#upload [data-sample]");
    await reset();
    assert.ok(await read("#upload [data-transfer]", "hidden"));
  });


  test("preview width keeps edits, and copying returns the original standalone example", async () => {
    for (const path of ["/settings", "/data-management", "/destructive-actions", "/approvals", "/authentication", "/onboarding", "/search", "/file-uploads"]) {
      await desk.open(path);
      const root = "[data-demo-preview] > :first-child";
      if (path === "/settings") await set("#profile-name", "Private");
      for (const width of ["340px", "560px"]) {
        await set("#preview-width", width);
        assert.equal(await read(root, "offsetWidth"), parseInt(width, 10));
      }
      if (path === "/settings") assert.equal(await read("#profile-name", "value"), "Private");
      for (const selector of ["[data-demo-copy]", "[data-demo-script] [data-copy-text]"]) {
        await desk.click(selector);
        const text = await desk.run("window.__copied.at(-1)");
        assert.equal(text, await read(selector, 'closest(".grid").querySelector("pre").textContent'));
        assert.doesNotMatch(text, /Private|data-pattern-controls/);
      }
      await reset();
      assert.equal(await read(root, "style.maxWidth"), "");
    }
  });
});

describe("workflow patterns on a phone", { skip: !findChrome() }, () => {
  let phone;
  before(async () => { phone = await launch(); });
  after(() => phone?.close());

  test("appearance controls fit at 200% text and the contrast button can still be tapped", async () => {
    await phone.open("/settings", { width: 320, height: 844, touch: true });
    await phone.click("[data-demo-appearance-toggle]", { touch: true });
    await phone.run('document.documentElement.style.fontSize = "200%"');
    const demo = 'document.querySelector("[data-demo]")';
    assert.ok(await phone.run(`${demo}.scrollWidth <= ${demo}.clientWidth`));
    await phone.click("[data-demo-contrast]", { touch: true });
    assert.ok(await phone.run('document.querySelector("[data-demo-preview]").hasAttribute("data-contrast")'));
  });

  test("the overflow cue follows a reset project table and disappears with the table", async () => {
    await phone.open("/data-management", { width: 320, height: 844, touch: true });
    await phone.run('document.documentElement.style.fontSize = "200%"');
    const track = 'document.querySelector("[data-demo-preview] + [data-scroll-track]")';
    await phone.until(`${track} !== null`);
    await phone.click("[data-preview-tools] [type=reset]", { touch: true });
    await phone.until(`${track} !== null`, { timeout: 1500 });
    await phone.run('document.querySelector("#preview-scenario").value = "Loading"; document.querySelector("#preview-scenario").dispatchEvent(new Event("change"))');
    await phone.until(`${track} === null`);
  });
});
