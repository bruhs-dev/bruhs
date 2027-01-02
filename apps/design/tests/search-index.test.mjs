// The search index and searching it. Plain JavaScript, so `astro check` leaves it alone.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { guideText } from "./guide-text.mjs";
import { gzipSync } from "node:zlib";
import { CLASS_PAGES, classesIn, UTILITY_PAGES, utilitiesIn } from "../src/site/classes.ts";
import { cutGuide, outlineOf } from "../src/site/guide.ts";
import { pages } from "../src/site/pages.ts";
import { buildIndex, search } from "../src/site/search-index.ts";
import { FACE_ICONS, FRUIT_ICONS } from "../src/site/icons.ts";
import { allTokens } from "../src/site/tokens.ts";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const file = JSON.parse(read("../../../packages/ui/src/lib/tokens.json"));
const guide = cutGuide(guideText);
const changelog = read("../../../packages/ui/CHANGELOG.md");
const classes = classesIn(read("../../../packages/ui/src/styles/components.css"));
const core = JSON.parse(read("../../../packages/ui/src/lib/icons/core.json"));
const icons = [...Object.entries(core).map(([name, symbol]) => ({ name, symbol })), ...[...FACE_ICONS, ...FRUIT_ICONS].map((name) => ({ name }))];
const utilities = utilitiesIn(read("../../../packages/ui/src/styles/base.css") + read("../../../packages/ui/src/styles/roles.css"));
const index = buildIndex({ pages, blocks: guide.blocks, changelog, tokens: allTokens(file), classes, utilities, icons });
const of = (kind) => index.filter((record) => record.k === kind);
const groupOf = (results, kind) => results.find((group) => group.kind === kind)?.results ?? [];

test("ordinary names for a control or technique lead to the relevant example", () => {
  for (const [query, url] of Object.entries({
    microcopy: "/writing#scope",
    "message delivery": "/writing#state",
    "resume upload": "/writing#recovery",
    "forgot password": "/authentication#account-access",
    wizard: "/onboarding#workspace-setup",
    typeahead: "/search#project-search",
    "drag and drop": "/file-uploads#upload-a-file",
    "loading button": "/buttons#busy",
    "sound effects": "/feedback#sound-and-haptics",
    vibration: "/feedback#sound-and-haptics",
    modal: "/overlays#dialog",
    drawer: "/overlays#sheet",
    dropdown: "/forms#select",
    "attack arc": "/painterly-3d-pixel-art#wind-and-impact",
    "pixel density": "/painterly-3d-pixel-art#camera-and-grid",
    isometric: "/voxel-art#the-orchard",
    parallax: "/pixel-art#layering",
    storefront: "/pixel-art#environment-art",
    scrolling: "/start#scroll-bars",
    "drop down": "/forms#select",
    accordion: "/navigation#disclosure",
    "range input": "/forms#slider",
    "check boxes": "/forms#checkbox",
    a11y: "/accessibility#accessibility",
  })) assert.equal(search(index, query)[0]?.results[0]?.u, url, query);
});

test("task searches open the matching state, including common alternate wording", () => {
  for (const [url, queries] of [
    ["/settings?example=Editing#unsaved-edits", ["unsaved changes", "unsaved settings changes"]],
    ["/settings?scenario=Fail+once#profile-settings", ["save failed", "retry saving", "failed save"]],
    ["/file-uploads?scenario=Fail+once#upload-a-file", ["retry upload", "upload failed", "How do I retry a failed upload?"]],
    ["/destructive-actions?example=Delete+forever#removal-choices", ["confirm delete", "delete forever", "permanent deletion"]],
    ["/destructive-actions?example=Move+to+trash#removal-choices", ["undo delete", "move to trash"]],
    ["/forms?state=Invalid#playground", ["form validation", "invalid input", "field error"]],
    ["/feedback?tone=Critical#playground", ["error message", "show an error message"]],
    ["/search?scenario=No+matches#project-search", ["no results", "NO MATCHES", "empty search results"]],
    ["/search?scenario=Load+error#project-search", ["load error", "search failed", "retry search"]],
    ["/data-management?scenario=No+matches#project-list", ["empty table", "no rows"]],
    ["/tables?selection=Checkboxes#playground", ["row selection", "select table rows"]],
    ["/authentication?example=Check+inbox#password-recovery", ["reset email", "check inbox"]],
    ["/onboarding?example=Review#step-progress", ["review setup", "onboarding review"]],
  ]) {
    for (const query of queries) {
      const first = search(index, query)[0]?.results[0];
      assert.equal(first?.u, url, query);
      assert.equal(first.k, "example");
      assert.equal(first.c, undefined);
    }
  }
  assert.equal(search(index, "retry upload bananas").length, 0);
  assert.equal(search(index, "field-error")[0].results[0].c.class, "field-error");
  for (const example of of("example")) {
    assert.equal(search(index, example.n)[0].results[0].u, example.u, example.n);
  }
});

test("finds the theme's 93 component classes, once each, before the forced-colors block", () => {
  assert.equal(classes.length, 93);
  assert.equal(new Set(classes).size, 93);
  assert.deepEqual(classes.slice(0, 3), ["btn", "btn-sm", "btn-icon"]);
});

test("every class has a section of a page that exists", () => {
  assert.deepEqual(Object.keys(CLASS_PAGES).sort(), [...classes].sort());
  for (const [name, address] of Object.entries(CLASS_PAGES)) {
    const [path, id] = address.split("#");
    const page = pages.find((entry) => entry.path === path);
    assert.ok(page, `${name}: ${path}`);
    assert.ok(outlineOf(page, guide.blocks).some((entry) => entry.id === id), `${name}: ${address}`);
  }
});

test("has a record for every page, section, token, class and core icon", () => {
  const sections = pages.filter((page) => page.kind !== "home").flatMap((page) => outlineOf(page, guide.blocks, changelog).flatMap((entry) => [entry, ...(entry.children ?? [])]));
  assert.equal(of("page").length, pages.length);
  assert.equal(of("section").length, sections.length);
  assert.equal(of("token").length, allTokens(file).length);
  assert.equal(of("class").length, 93 + utilities.length);
  // The 147 core icons, the seven faces and the nine fruits.
  assert.equal(of("icon").length, 163);
});

test("an icon record is found by its name, its class and its symbol, and copies as either", () => {
  assert.deepEqual(of("icon").find((record) => record.n === "magnifying-glass"), { k: "icon", n: "magnifying-glass", a: ["icon-magnifying-glass", "magnifyingglass", "search", "find", "lookup"], h: "Icons", u: "/icons#icon-magnifying-glass", c: { class: "icon-magnifying-glass", swift: "magnifyingglass" } });
  // By the word someone would type, by the class as it is written, and by the Mac's name for it.
  for (const query of ["magnifying", "icon-magnifying-glass", "magnifyingglass", "find", "search"]) assert.equal(groupOf(search(index, query), "icon")[0]?.n, "magnifying-glass", query);
  // An icon whose symbol is its own name says it once.
  assert.deepEqual(of("icon").find((record) => record.n === "key").a, ["icon-key"]);
});

test("workspace icons are searchable by the task and link to their preview", () => {
  const queries = {
    raster: "file-png", vector: "file-svg",
    randomize: "dice", shuffle: "dice",
    smartphone: "device-mobile", branch: "git-branch", "pull request": "git-pull-request", "git diff": "file-diff",
    reasoning: "brain", cmd: "command", plugin: "plug", "directory tree": "folder-tree", "add user": "user-plus", "open book": "book-open",
  };
  for (const [query, name] of Object.entries(queries)) {
    const first = groupOf(search(index, query), "icon")[0];
    assert.equal(first?.u, `/icons#icon-${name}`, query);
    assert.equal(first.c.class, `icon-${name}`);
  }
});

test("a face and a fruit are found by name and by class, and copy as their class alone", () => {
  // Neither has an SF Symbol, so neither copies one.
  assert.deepEqual(of("icon").find((record) => record.n === "bruh-wink"), { k: "icon", n: "bruh-wink", a: ["icon-bruh-wink"], h: "Icons", u: "/icons#icon-bruh-wink", c: { class: "icon-bruh-wink" } });
  // A fruit shares its name with its color's section, and is marked as the one that follows.
  assert.deepEqual(of("icon").find((record) => record.n === "lychee"), { k: "icon", n: "lychee", a: ["icon-lychee"], h: "Icons", u: "/icons#icon-lychee", c: { class: "icon-lychee" }, s: 1 });
  // Icons sharing a name with a page section (`bruh`, `file`, and the nine palette fruits) follow that section in search.
  assert.deepEqual(of("icon").filter((record) => record.s).map((record) => record.n).toSorted(), ["bruh", "file", ...FRUIT_ICONS].toSorted());
  assert.equal(groupOf(search(index, "bruh-wink"), "icon")[0]?.n, "bruh-wink");
  assert.equal(groupOf(search(index, "icon-lychee"), "icon")[0]?.n, "lychee");
  // The fruit is found by the color's name too. The name is the color's first: its section leads, and the fruit follows.
  assert.equal(groupOf(search(index, "lychee"), "icon")[0]?.n, "lychee");
  assert.deepEqual(search(index, "lychee").map((group) => group.kind).slice(0, 2), ["section", "icon"]);
  // Only a shared name gives way. Where an icon and a section fit a query equally by their starts, the icon still
  // leads, as it did before the fruits were icons.
  for (const query of ["che", "chec", "cod", "lin", "tex"]) {
    const kinds = search(index, query).map((group) => group.kind);
    assert.ok(kinds.includes("icon") && kinds.includes("section"), `${query} finds no icon and section to order`);
    assert.ok(kinds.indexOf("icon") < kinds.indexOf("section"), `${query} leads with ${kinds[0]}`);
  }
  // A group holds six unless asked for more, and there are seven faces.
  assert.deepEqual(groupOf(search(index, "bruh", 10), "icon").map((record) => record.n).toSorted(), [...FACE_ICONS].toSorted());
  assert.equal(search(index, "bruh").find((group) => group.kind === "icon").total, 7);
});

test("every record points at a page in the list", () => {
  for (const record of index) assert.ok(pages.some((page) => page.path === new URL(record.u, "https://design.bruhs.dev").pathname), `${record.n}: ${record.u}`);
});

test("a token record carries its copies, a swatch and where it lives", () => {
  const shade = of("token").find((record) => record.n === "persimmon-500");
  assert.deepEqual(shade, {
    k: "token",
    n: "persimmon-500",
    a: ["bg-persimmon-500", "var(--color-persimmon-500)", "oklch(0.670 0.151 55.28)", "#da7825", "BruhsPalette.persimmon500"],
    h: "Colors",
    u: "/colors#persimmon-500",
    c: { class: "bg-persimmon-500", variable: "var(--color-persimmon-500)", value: "oklch(0.670 0.151 55.28)", hex: "#da7825", swift: "BruhsPalette.persimmon500" },
    w: "var(--color-persimmon-500)",
  });
  const role = of("token").find((record) => record.n === "accent-fill");
  assert.deepEqual([role.h, role.u, role.w], ["Roles", "/roles#accent-fill", "var(--role-accent-fill)"]);
  assert.deepEqual(of("token").find((record) => record.n === "duration-fast").u, "/motion#duration-fast");
  assert.equal("w" in of("token").find((record) => record.n === "duration-fast"), false);
});

test("a class record copies as its class", () => {
  assert.deepEqual(of("class").find((record) => record.n === "btn-soft"), { k: "class", n: "btn-soft", h: "Buttons", u: "/buttons#tones", c: { class: "btn-soft" } });
});

test("a whole number finds its shade first", () => {
  assert.equal(groupOf(search(index, "pers 500"), "token")[0].n, "persimmon-500");
  assert.equal(groupOf(search(index, "pers 50"), "token")[0].n, "persimmon-50");
});

test("soft finds four roles, two classes and the Soft section of Badges", () => {
  const results = search(index, "soft");
  assert.deepEqual(groupOf(results, "token").map((record) => record.n).sort(), ["accent-soft", "accent-soft-text", "danger-soft", "danger-soft-text"]);
  assert.deepEqual(groupOf(results, "class").map((record) => record.n), ["btn-soft", "btn-soft-danger"]);
  assert.deepEqual(groupOf(results, "section").map((record) => [record.n, record.h]), [["Soft", "Badges"]]);
});

test("groups come best first and hold at most six", () => {
  const results = search(index, "persimmon");
  assert.equal(results[0].kind, "section", "the scale's own section equals the query");
  assert.equal(groupOf(results, "token").length, 6);
  assert.equal(groupOf(search(index, "persimmon", 3), "token").length, 3);
});

test("a section is found by its page's name and its own together", () => {
  // Thirteen sections are called Rules. The page's name is what tells them apart, so it is what people type.
  assert.deepEqual(groupOf(search(index, "motion rules"), "section").map((record) => [record.n, record.h])[0], ["Rules", "Motion"]);
  assert.deepEqual(groupOf(search(index, "buttons tones"), "section").map((record) => record.u), ["/buttons#tones"]);
  assert.deepEqual(groupOf(search(index, "colors utilities"), "section").map((record) => record.u), ["/colors#utilities"]);
});

test("a group says how many matched, beyond the few it holds", () => {
  const sections = search(index, "rules").find((group) => group.kind === "section");
  assert.equal(sections.results.length, 6);
  assert.ok(sections.total >= 13, `${sections.total} sections match "rules"`);
  const shades = search(index, "persimmon").find((group) => group.kind === "token");
  assert.equal(shades.results.length, 6);
  assert.equal(shades.total, 11);
  const one = search(index, "motion rules").find((group) => group.kind === "section");
  assert.equal(one.total, one.results.length);
});

test("a hex finds its color", () => {
  assert.equal(groupOf(search(index, "#da7825"), "token")[0].n, "persimmon-500");
});

test("an empty or odd query returns nothing and throws nothing", () => {
  for (const query of ["", "   ", "zzzzqq", "[", "\\", "a".repeat(500)]) assert.deepEqual(search(index, query), [], JSON.stringify(query.slice(0, 8)));
});

test("the index is under 30KB compressed", () => {
  const size = gzipSync(JSON.stringify(index)).length;
  assert.ok(size < 30_000, `${size} bytes`);
});

test("the eight named animations, the eleven tones and tone-none are read from the theme, and each has a place on a page", () => {
  const animations = ["fade", "rise", "drop", "pop"].flatMap((name) => [`animate-${name}-in`, `animate-${name}-out`]);
  const tones = ["lychee", "persimmon", "durian", "pandan", "blueberry", "mangosteen", "dragonfruit", "accent", "normal", "warning", "critical", "none"].map((name) => `tone-${name}`);
  assert.deepEqual([...utilities].sort(), [...animations, ...tones].sort());
  assert.deepEqual(Object.keys(UTILITY_PAGES).sort(), [...utilities].sort());
  for (const name of animations) assert.equal(UTILITY_PAGES[name], `/motion#${name}`);
  for (const name of tones) assert.equal(UTILITY_PAGES[name], `/roles#${name}`);
});

test("a tone is found by its fruit and by its meaning, and copies as its class", () => {
  assert.ok(groupOf(search(index, "tone pandan"), "class").some((record) => record.n === "tone-pandan"));
  assert.deepEqual(index.find((record) => record.n === "tone-critical"), { k: "class", n: "tone-critical", h: "Roles", u: "/roles#tone-critical", c: { class: "tone-critical" } });
});

test("a named animation is found by its name, and copies as its class", () => {
  const found = groupOf(search(index, "rise"), "class").map((record) => record.n);
  assert.ok(found.includes("animate-rise-in") && found.includes("animate-rise-out"), found.join(", "));
  assert.deepEqual(index.find((record) => record.n === "animate-pop-in"), { k: "class", n: "animate-pop-in", h: "Motion", u: "/motion#animate-pop-in", c: { class: "animate-pop-in" } });
});

test("badge and link each have a section of a page", () => {
  assert.equal(CLASS_PAGES.badge, "/badges#soft");
  assert.equal(CLASS_PAGES["badge-outline"], "/badges#outline");
  assert.equal(CLASS_PAGES.link, "/navigation#link");
  assert.equal(CLASS_PAGES["link-quiet"], "/navigation#link");
});

test("each form class has a section of the Forms page", () => {
  for (const name of ["field", "field-help", "field-error"]) assert.equal(CLASS_PAGES[name], "/forms#field", name);
  assert.equal(CLASS_PAGES["input-sm"], "/forms#text-input");
  for (const name of ["select", "select-sm"]) assert.equal(CLASS_PAGES[name], "/forms#select", name);
  for (const name of ["checkbox", "choice"]) assert.equal(CLASS_PAGES[name], "/forms#checkbox", name);
  assert.equal(CLASS_PAGES.radio, "/forms#radio");
  assert.equal(CLASS_PAGES.toggle, "/forms#toggle");
});

test("tabs, breadcrumb and disclosure each have a section of the Navigation page, and search finds each", () => {
  for (const name of ["tabs", "tab"]) assert.equal(CLASS_PAGES[name], "/navigation#tabs", name);
  assert.equal(CLASS_PAGES.breadcrumb, "/navigation#breadcrumb");
  assert.equal(CLASS_PAGES["list-row"], "/navigation#list-row");
  for (const name of ["disclosure", "disclosure-group"]) assert.equal(CLASS_PAGES[name], "/navigation#disclosure", name);
  for (const name of ["tabs", "breadcrumb", "disclosure"]) {
    const found = groupOf(search(index, name), "class").map((record) => record.n);
    assert.ok(found.includes(name), `${name}: ${found.join(", ")}`);
  }
});

test("the table's three classes have the Table section of the Tables page, and search finds the page and the class", () => {
  for (const name of ["table", "table-hover", "table-compact"]) assert.equal(CLASS_PAGES[name], "/tables#table", name);
  assert.ok(groupOf(search(index, "table"), "class").map((record) => record.n).includes("table"));
  assert.equal(CLASS_PAGES["row-link"], "/tables#rows-that-open");
  assert.ok(groupOf(search(index, "tables"), "page").some((record) => record.u === "/tables"), "search does not find the Tables page");
  assert.ok(groupOf(search(index, "sorting"), "section").some((record) => record.u === "/tables#sorting"), "search does not find the Sorting section");
});

test("alert, progress, meter and skeleton each have a section of the Feedback page, and search finds each", () => {
  for (const name of ["alert", "alert-title"]) assert.equal(CLASS_PAGES[name], "/feedback#alert", name);
  for (const name of ["progress", "meter"]) assert.equal(CLASS_PAGES[name], "/feedback#progress-and-meter", name);
  assert.equal(CLASS_PAGES.skeleton, "/feedback#skeleton");
  for (const name of ["alert", "progress", "meter", "skeleton"]) assert.ok(groupOf(search(index, name), "class").map((record) => record.n).includes(name), name);
});

test("the sheet has a section of the Overlays page, and search finds it", () => {
  assert.equal(CLASS_PAGES.sheet, "/overlays#sheet");
  assert.ok(groupOf(search(index, "sheet"), "class").map((record) => record.n).includes("sheet"));
});

test("the toast and the palette each have a section of a page, and search finds each", () => {
  for (const name of ["toast", "toaster"]) assert.equal(CLASS_PAGES[name], "/feedback#toast", name);
  for (const name of ["palette", "palette-field", "palette-list", "palette-heading", "palette-status", "palette-keys"]) assert.equal(CLASS_PAGES[name], "/overlays#command-palette", name);
  for (const name of ["toast", "palette"]) assert.ok(groupOf(search(index, name), "class").map((record) => record.n).includes(name), name);
});

test("each scope keeps only its own destinations and applies before ranking", () => {
  const first = (scope, query) => search(index, query, 6, scope)[0]?.results[0];
  assert.equal(first("Icons", "persimmon").k, "icon");
  assert.equal(first("Tokens", "persimmon").k, "token");
  assert.equal(first("Patterns", "retry upload").h, "File uploads");
  assert.equal(first("Components", "form validation").h, "Forms");
  assert.equal(first("Components", "btn").k, "class");
  assert.equal(first("Components", "retry upload"), undefined);
  assert.equal(first("Patterns", "field-error"), undefined);
  for (const scope of ["Components", "Patterns"]) {
    const paths = pages.filter(page => page.group === scope).map(page => page.path);
    const hits = search(index, "a", 500, scope).flatMap(group => group.results);
    assert.ok(hits.length > 10);
    assert.ok(hits.every(hit => paths.includes(hit.u.split(/[?#]/)[0])));
  }
});

test("typos and omitted letters recover results without changing literal matches or numbers", () => {
  for (const [query, name] of Object.entries({
    butons: "Buttons", butotns: "Buttons", navigtion: "Navigation", "retr yyy": undefined,
    tabels: "Tables", settngs: "Settings", buton: "Buttons", searhc: "Search",
    "form validaton": "Form validation", "retry uplod": "Retry upload",
    "persimomn-500": "persimmon-500", "btn-primry": "btn-primary", "magnifyng glass": "magnifying-glass",
    "typgrphy": "Typography", "persimmon-501": undefined, "#da7826": undefined,
  })) assert.equal(search(index, query)[0]?.results[0]?.n, name, query);
  assert.equal(search(index, "persimmon-500")[0].results[0].n, "persimmon-500");
  assert.equal(search(index, "btn-primary")[0].results[0].k, "class");
});
