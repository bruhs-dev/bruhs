import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";

describe("component playgrounds", { skip: !findChrome() }, () => {
  let desk;
  before(async () => { desk = await launch(); });
  after(() => desk?.close());

  const set = (name, value) => desk.run(`(() => {
    const field = document.getElementById("play-" + ${JSON.stringify(name)});
    field.value = ${JSON.stringify(value)};
    field.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  const preview = 'document.querySelector("[data-demo-preview]")';
  const code = () => desk.run('document.querySelector("[data-demo-code]").textContent');
  const copy = async () => {
    await desk.click("[data-demo-copy]");
    assert.equal(await desk.run("window.__copied.at(-1)"), await code());
  };

  test("button states, icon placement and accessible name travel together", async () => {
    await desk.open("/buttons");
    const original = await code();
    await set("tone", "Soft danger");
    await set("size", "Small");
    await set("icon", "pandan");
    await set("placement", "Before");
    await desk.until(`getComputedStyle(${preview}.querySelector(".icon-pandan")).maskImage !== "none"`);
    assert.match(await code(), /btn-soft-danger btn-sm pl-2"><span class="icon-pandan"><\/span> Save draft/);
    const resting = await code();
    for (const state of ["Hover", "Pressed", "Focused"]) {
      await set("state", state);
      assert.equal(await code(), resting);
    }
    assert.equal(await desk.run(`getComputedStyle(${preview}.querySelector("button")).outlineStyle`), "solid");
    await set("state", "Disabled");
    assert.match(await code(), / disabled>/);
    await set("state", "Loading");
    await set("placement", "Icon only");
    await set("label", 'Save "draft" & close');
    assert.match(await code(), /btn-icon" aria-label="Save &quot;draft&quot; &amp; close" aria-busy="true" aria-disabled="true"/);
    await copy();
    await set("icon", "not-an-icon");
    assert.doesNotMatch(await code(), /btn-icon|not-an-icon/);
    assert.equal(await desk.run('document.querySelector("#play-icon-error").hidden'), false);
    await desk.click("[data-demo-appearance-toggle]");
    await desk.click('[data-demo-theme] [data-value="light"]');
    await desk.click("[data-demo-contrast]");
    await desk.click('[data-preview-tools] [type="reset"]');
    assert.equal(await desk.run(`${preview}.matches("[data-theme],[data-contrast]")`), false);
    assert.equal(await code(), original);
  });

  test("simulated interactions look like the theme's actual button states", async () => {
    await desk.open("/buttons");
    await desk.send("CSS.enable");
    const { root } = await desk.send("DOM.getDocument");
    // Compare the resting colors at either end of the transition, never a frame in between.
    await desk.run('document.head.insertAdjacentHTML("beforeend", "<style>* { transition: none !important }</style>")');
    for (const tone of ["Primary", "Soft", "Outline", "Ghost", "Soft danger", "Danger"]) {
      await set("tone", tone);
      const selector = `section[aria-labelledby="tones-name"] [data-demo-preview] .btn-${tone.toLowerCase().replace(" ", "-")}`;
      const { nodeId } = await desk.send("DOM.querySelector", { nodeId: root.nodeId, selector });
      for (const [state, forcedPseudoClasses] of [["Default", []], ["Hover", ["hover"]], ["Pressed", ["hover", "active"]], ["Focused", ["focus", "focus-visible"]]]) {
        await desk.send("CSS.forcePseudoState", { nodeId, forcedPseudoClasses });
        await set("state", state);
        const [simulated, actual] = await desk.run(`[${preview}.querySelector("button"), document.querySelector('${selector}')].map(button => {
          const style = getComputedStyle(button);
          return [style.backgroundColor, style.color, style.boxShadow, style.outline, style.outlineOffset];
        })`);
        assert.deepEqual(simulated, actual, `${tone} ${state}`);
      }
    }
    await desk.send("CSS.disable");
  });

  test("fields keep typed values private and link the active help or error", async () => {
    await desk.open("/forms");
    await desk.run('document.querySelector("#example").value = "private"');
    await set("state", "Invalid");
    await set("error", "Enter <your> name & surname.");
    await set("required", "Optional");
    await set("type", "Textarea");
    const invalid = await code();
    assert.match(invalid, /textarea.*aria-invalid="true" aria-describedby="example-error"/);
    assert.match(invalid, /Enter &lt;your&gt; name &amp; surname\./);
    assert.doesNotMatch(invalid, /required|private|example-help/);
    assert.equal(await desk.run('document.querySelector("#example").value'), "private");
    await copy();
    await set("state", "Read only");
    await set("help", "");
    assert.match(await code(), / readonly/);
    assert.doesNotMatch(await code(), /aria-describedby|example-error|aria-invalid|required|optional/);
    assert.equal(await desk.run('document.querySelector("#play-required").disabled'), true);
    await set("state", "Default");
    assert.match(await code(), /optional/);
  });

  test("a feedback tone carries its role and icon into the live toast", async () => {
    await desk.open("/feedback");
    await set("tone", "Critical");
    assert.match(await code(), /alert tone-critical" role="alert"/);
    await set("kind", "Toast");
    await set("message", "Retry <img src=x>?");
    assert.match(await code(), /icon-warning-circle/);
    await desk.click("[data-show-toast]");
    assert.equal(await desk.run(`document.querySelector('.toaster .toast[role="alert"] p').textContent`), "Retry <img src=x>?");
    await set("tone", "Neutral");
    await set("iconMode", "None");
    assert.match(await code(), /class="toast" role="status">\s*<p>Retry &lt;img src=x&gt;\?<\/p>/);
    await copy();
  });

  test("large text fits the account form and its errors on a narrow screen", async () => {
    await desk.open("/forms", { width: 320, height: 800 });
    await desk.run('document.documentElement.style.fontSize = "200%"; document.querySelector("#account").requestSubmit()');
    assert.deepEqual(await desk.run(`[...document.querySelectorAll("#account, #account .field, #account button")]
      .filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.className)`), []);
  });

  test("a failed save keeps the data, blocks double submits and succeeds on retry", async () => {
    await desk.open("/forms");
    await desk.click("[data-account-outcome]");
    const form = 'document.querySelector("#account")';
    const button = `${form}.querySelector("button")`;
    await desk.run(`document.querySelector("#account-name").value = "Ada";
      document.querySelector("#account-email").value = "ada@example.com";
      ${form}.requestSubmit(); ${form}.requestSubmit()`);
    assert.equal(await desk.run(`${button}.matches('[aria-busy="true"][aria-disabled="true"]')`), true);
    await desk.until(`!${form}.querySelector(".alert").hidden`);
    assert.match(await desk.run(`${form}.querySelector(".alert").textContent`), /Your entries are still here/);
    assert.equal(await desk.run(`${button}.textContent`), "Try again");
    assert.equal(await desk.run(`document.querySelector("#account-email").value`), "ada@example.com");
    assert.equal(await desk.run(`${form}.closest("[data-demo]").querySelector("[data-demo-copy]").dataset.copyText.includes("aria-busy")`), false);
    await desk.click("#account button");
    await desk.until(`document.querySelector(".toaster .toast p")?.textContent === "Account created"`);
    assert.equal(await desk.run(`${button}.hasAttribute("aria-busy") || !${form}.querySelector(".alert").hidden`), false);
    assert.equal(await desk.run(`document.querySelector("#account-email").value`), "");
    assert.deepEqual(desk.logs, []);
  });

  test("badge marks follow the label and avatar initials keep the full name beside them", async () => {
    await desk.open("/badges");
    const start = await code();
    await set("tone", "Pandan");
    await set("style", "Outline");
    await set("mark", "None");
    assert.equal(await desk.run('document.querySelector("#play-position").disabled'), true);
    await set("mark", "Star");
    await set("position", "After");
    await set("label", "New <item>");
    assert.match(await code(), /badge tone-pandan badge-outline pr-1.*New &lt;item&gt; <span class="icon-star size-3.5"/);
    await copy();
    await set("kind", "Avatar");
    await set("person", "Mina Lane");
    await set("size", "Large");
    assert.match(await code(), /avatar avatar-lg" aria-hidden="true">ML<\/span>\s+Mina Lane/);
    await desk.click('[data-preview-tools] [type="reset"]');
    assert.equal(await code(), start);
  });

  test("navigation switches panels by keyboard and pages without leaving the demo", async () => {
    await desk.open("/navigation");
    await desk.click('[data-demo-preview] .disclosure summary');
    assert.doesNotMatch(await code(), / open>/);
    await set("kind", "Tabs");
    await desk.run('document.querySelector("#work-tab").focus()');
    await desk.key("ArrowRight");
    assert.equal(await desk.run("document.activeElement.id"), "team-tab");
    await set("label", "Shared projects");
    assert.match(await code(), /aria-controls="team-panel" aria-selected="true"/);
    await copy();
    await set("kind", "Pagination");
    await desk.click('[data-demo-preview] a[rel="next"]');
    assert.deepEqual(await desk.run('[location.search, document.querySelector("#play-page").value]'), ["", "3"]);
    assert.match(await code(), /21 to 30 of 30/);
    assert.doesNotMatch(await code(), /rel="next"/);
  });

  test("table selections and sorting survive layout changes and are copied together", async () => {
    await desk.open("/tables");
    await set("selection", "Checkboxes");
    await desk.click('[data-demo-preview] input[aria-label="Xcode"]');
    await desk.click("[data-demo-preview] th:last-child button");
    await set("density", "Compact");
    await set("rows", "4");
    assert.equal(await desk.run(`${preview}.querySelector("tbody tr td:last-child").textContent`), "12.4 GB");
    assert.match(await code(), /table-compact table-hover/);
    assert.match(await code(), /aria-sort="ascending"/);
    assert.match(await code(), /aria-selected="true">\s*<td.*aria-label="Xcode" checked/);
    await copy();
    await desk.click('[data-preview-tools] [type="reset"]');
    assert.doesNotMatch(await code(), /table-compact|checkbox|aria-selected/);
  });

  test("overlays open, close and restore focus to their own trigger", async () => {
    await desk.open("/overlays");
    await set("intent", "Danger");
    await set("dismiss", "Dismiss");
    await set("title", "Remove <folder>?");
    assert.match(await code(), /closedby="any"/);
    assert.match(await code(), /Remove &lt;folder&gt;\?/);
    assert.match(await code(), /btn-danger/);
    for (const kind of ["Dialog", "Sheet", "Command palette", "Menu"]) {
      await set("kind", kind);
      await desk.click("[data-demo-preview] > button");
      await desk.until(`${preview}.querySelector("dialog[open], :popover-open")`);
      if (kind === "Command palette") {
        await desk.type("arch");
        await desk.until('document.querySelector("#project-primary").hidden');
      }
      await desk.key("Escape");
      await desk.until(`!${preview}.querySelector("dialog[open], :popover-open")`);
      await desk.until(`document.activeElement === ${preview}.firstElementChild`);
    }
    await set("kind", "Tooltip");
    assert.match(await code(), /aria-describedby="project-hint"/);
    await copy();
  });

  test("edited code stays literal, gains keyboard scrolling and releases it on wrap", async () => {
    await desk.open("/code", { width: 390, height: 844 });
    await set("content", "<em>plain text</em> & " + "x".repeat(120));
    await desk.until(`${preview}.querySelector("pre[tabindex]")`);
    assert.match(await code(), /&lt;em&gt;plain text&lt;\/em&gt; &amp;/);
    assert.doesNotMatch(await code(), /data-scroll-focus/);
    await desk.run(`${preview}.querySelector("pre").focus()`);
    await desk.key("ArrowRight");
    await desk.until(`${preview}.querySelector("pre").scrollLeft > 0`);
    await set("overflow", "Wrap");
    assert.match(await code(), /whitespace-pre-wrap wrap-anywhere/);
    assert.equal(await desk.run(`${preview}.querySelector("pre").tabIndex`), -1);
    await set("kind", "Shortcut");
    await set("keys", "Ctrl+Shift+P");
    assert.equal((await code()).match(/<kbd/g).length, 3);
    await set("kind", "Key hints");
    await set("label", "LongAction".repeat(6));
    assert.ok(await desk.run(`${preview}.scrollWidth <= ${preview}.clientWidth`));
    await copy();
    assert.deepEqual(desk.logs, []);
  });
});
