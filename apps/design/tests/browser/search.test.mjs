import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";

const field = "document.querySelector('[data-search-input]')";
const dialog = "document.querySelector('[data-search-dialog]')";
const selected = "document.querySelector('[data-search-results] [aria-selected=true]')";
const list = "document.querySelector('[data-search-results]')";
const history = "localStorage.getItem('bruhs-search-history')";
const fresh = { boot: "localStorage.removeItem('bruhs-search-history')" };
async function open(b) {
  await b.key("k", { meta: true });
  await b.until(`${dialog}.open && !${dialog}.getAnimations().length`);
  await b.until(`document.activeElement === ${field}`);
}

describe("the search palette", { skip: !findChrome() }, () => {
  let desk;
  before(async () => { desk = await launch(); });
  after(() => desk?.close());

  test("a completed search restores its filter and query, with visited pages separate", async () => {
    await desk.open("/forms?state=Invalid&label=private#playground", fresh);
    await open(desk);
    assert.match(await desk.run(selected + ".textContent"), /Authentication/);
    await desk.click('[data-search-scope="Patterns"]');
    await desk.type("retry uplod");
    await desk.until(selected + '?.textContent.includes("Retry upload")');
    await desk.key("Enter");
    await desk.until('document.querySelector("#preview-scenario")?.value === "Fail once"');
    await desk.until("!document.getAnimations().some(a => a.effect?.pseudoElement?.startsWith('::view-transition'))");
    await open(desk);
    assert.match(await desk.run(list + ".textContent"), /Recent searches.*retry uplod.*Recently visited.*Forms.*Suggested pages/);
    assert.doesNotMatch(await desk.run(history), /private|playground|Invalid|scenario/);
    await desk.key("Enter");
    await desk.until(selected + '?.textContent.includes("Retry upload")');
    assert.equal(await desk.run(field + ".value"), "retry uplod");
    assert.equal(await desk.run('document.querySelector("[data-search-scope][aria-pressed=true]").textContent'), "Patterns");
    await desk.click('[data-search-scope="Components"]');
    await desk.until('document.querySelector("[data-search-status]").textContent.includes("in Components")');
    assert.equal(await desk.run(field + ".value"), "retry uplod");
    await desk.click('[data-search-scope="All"]');
    await desk.until(selected + '?.textContent.includes("Retry upload")');
    await desk.key("Escape");
    await open(desk);
    await desk.click("[data-search-clear]");
    assert.equal(await desk.run(history), null);
    assert.doesNotMatch(await desk.run(list + ".textContent"), /Recent/);
    assert.equal(await desk.run("document.activeElement === " + field), true);
  });

  test("the same term can copy a token or an icon, and only committed searches persist", async () => {
    await desk.open("/settings", fresh);
    await open(desk);
    await desk.type("persimmon");
    await desk.click('[data-search-scope="Tokens"]');
    await desk.until(selected + '?.textContent.includes("persimmon-")');
    await desk.click('[data-search-scope="Icons"]');
    await desk.until(selected + '?.textContent.includes("icon-persimmon")');
    await desk.key("Enter");
    await desk.until("!" + dialog + ".open");
    assert.equal(await desk.run("window.__copied.at(-1)"), "icon-persimmon");
    await open(desk);
    await desk.type("unfinished");
    await desk.key("Escape");
    await desk.open("/tables");
    await open(desk);
    assert.match(await desk.run(selected + ".textContent"), /persimmon.*Icons/);
    assert.doesNotMatch(await desk.run(history), /unfinished/);
    await desk.key("Enter");
    await desk.until(selected + '?.textContent.includes("icon-persimmon")');
    assert.equal(await desk.run("window.__copied.length"), 0);
  });

  test("untrusted stored paths never become links, and blocked storage still allows search", async () => {
    await desk.open("/forms", { boot: `localStorage.setItem("bruhs-search-history", JSON.stringify({queries:[null, {query:"text",scope:"bad"}],paths:["//example.org","/forms","/settings"]}))` });
    await open(desk);
    assert.match(await desk.run(selected + ".textContent"), /Settings/);
    assert.doesNotMatch(await desk.run(list + ".textContent"), /example.org|Recent searches/);
    await desk.open("/settings", { boot: 'Object.defineProperty(window,"localStorage",{get(){throw new Error("blocked")}})' });
    await open(desk);
    assert.match(await desk.run(selected + ".textContent"), /Forms/);
    await desk.type("butotns");
    await desk.until(selected + '?.textContent.includes("Buttons")');
    await desk.key("Enter");
    await desk.until("location.pathname === '/buttons'");
  });
});

test("phone filters keep the query and use a native picker", { skip: !findChrome() }, async () => {
  const phone = await launch();
  try {
    await phone.open("/settings", { width: 320, height: 480, touch: true });
    await phone.click("[data-dock] [data-open-search]", { touch: true });
    await phone.until(dialog + ".open");
    await phone.run('document.documentElement.style.fontSize = "200%"');
    assert.equal(await phone.run(`getComputedStyle(${field}, "::placeholder").opacity`), "0", "the sample query would be cropped");
    await phone.type("form validaton");
    await phone.until(selected + '?.textContent.includes("Form validation")');
    await phone.run('document.querySelector("[data-search-filter]").focus()');
    await phone.key("ArrowDown");
    assert.equal(await phone.run('document.querySelector("[data-search-filter]").value'), "Components");
    assert.equal(await phone.run(field + ".value"), "form validaton");
    assert.ok(await phone.run(dialog + ".scrollWidth <= " + dialog + ".clientWidth"));
    await phone.click("[data-search-results] [aria-selected=true]", { touch: true });
    await phone.until('document.querySelector("#example")?.getAttribute("aria-invalid")==="true"');
  } finally { await phone.close(); }
});
