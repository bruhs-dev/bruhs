import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const linter = fileURLToPath(new URL("../scripts/lint.mjs", import.meta.url));

/** Lints a folder holding the given files, then removes it. */
function lint(files: Record<string, string>, flags: readonly string[] = []): { status: number | null; stderr: string; stdout: string } {
  const folder = mkdtempSync(path.join(tmpdir(), "bruhs-theme-lint-"));
  try {
    for (const [name, text] of Object.entries(files)) writeFileSync(path.join(folder, name), text);
    const { status, stderr, stdout } = spawnSync(process.execPath, [linter, ".", ...flags], { cwd: folder, encoding: "utf8" });
    return { status, stderr, stdout };
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

const RAW = { "page.html": `<p class="text-rambutan-400 bg-longan-900 inset-ring-white/10">Checked a minute ago</p>\n` };
const findings = (stderr: string) => stderr.split("\n").filter((line) => /\s{2}neutral\s{2}/.test(line));

test("without --light, raw neutrals pass", () => {
  const out = lint(RAW);
  assert.equal(out.status, 0, out.stderr);
  assert.doesNotMatch(out.stdout, /neutral/, "a rule that did not run is not listed as clean");
});

test("with --light, raw neutral utilities fail and the fix names a role", () => {
  const out = lint(RAW, ["--light"]);
  assert.equal(out.status, 1);
  assert.equal(findings(out.stderr).length, 3, out.stderr);
  for (const line of findings(out.stderr)) assert.match(line, /bg-canvas|text-fg-secondary|border-hairline/);
});

test("with --light, raw neutral variables and the white keyword fail in CSS", () => {
  const out = lint({ "a.css": `.x { color: var(--color-rambutan-100); border-color: color-mix(in oklab, white 10%, transparent); }\n` }, ["--light"]);
  assert.equal(out.status, 1);
  assert.equal(findings(out.stderr).length, 2, out.stderr);
});

test("with --light, a raw neutral in @apply fails in CSS", () => {
  const out = lint({ "a.css": `.x {\n  @apply bg-longan-900 text-rambutan-100 border-white/10;\n}\n` }, ["--light"]);
  assert.equal(out.status, 1);
  assert.equal(findings(out.stderr).length, 3, out.stderr);
});

test("with --light, a raw neutral named by its variable in a class fails", () => {
  const out = lint({ "page.html": `<p class="bg-(--color-longan-900) text-(--color-rambutan-100)">Live</p>\n` }, ["--light"]);
  assert.equal(out.status, 1);
  assert.equal(findings(out.stderr).length, 2, out.stderr);
});

test("with --light, a comment in CSS is not read as a value", () => {
  const out = lint({ "a.css": `/* A white card on paper, and var(--color-longan-900) behind it. */\n.x {\n  color: var(--role-text); /* not white */\n}\n` }, ["--light"]);
  assert.equal(out.status, 0, out.stderr);
});

test("a comment in CSS still silences the line under it", () => {
  const out = lint({ "a.css": `/* bruhs-theme-ignore: the palette is the subject here */\n.x { color: var(--color-longan-900); }\n` }, ["--light"]);
  assert.equal(out.status, 0, out.stderr);
});

test("with --light, fruit accents and roles pass", () => {
  const out = lint({ "page.html": `<p class="bg-persimmon-500 text-fg-secondary border-hairline bg-pandan-500/15 text-on-accent-fill">Live</p>\n` }, ["--light"]);
  assert.equal(out.status, 0, out.stderr);
  assert.match(out.stdout, /neutral/, "the rule is listed among the clean ones");
});

test("with --light, a word that only contains white passes", () => {
  const out = lint({ "a.css": `.x { white-space: nowrap; }\n`, "page.html": `<p class="whitespace-nowrap">Live</p>\n` }, ["--light"]);
  assert.equal(out.status, 0, out.stderr);
});

test("with --light, an ignore comment still silences a line", () => {
  const out = lint({ "page.html": `<!-- bruhs-theme-ignore: the palette is the subject here -->\n<span class="bg-longan-900"></span>\n` }, ["--light"]);
  assert.equal(out.status, 0, out.stderr);
});

test("--skip neutral is accepted with or without --light", () => {
  assert.equal(lint(RAW, ["--light", "--skip", "neutral"]).status, 0);
  assert.equal(lint(RAW, ["--skip", "neutral"]).status, 0);
});

const of = (rule: string, stderr: string) => stderr.split("\n").filter((line) => new RegExp(`\\s{2}${rule}\\s{2}`).test(line));

test("icon-unknown: a class that names no icon fails, with the nearest name", () => {
  const out = lint({ "page.html": `<span class="icon-magnifying-glas"></span>\n<span class="icon-star-filled hover:icon-zzqqxx"></span>\n` });
  assert.equal(out.status, 1);
  const lines = of("icon-unknown", out.stderr);
  assert.equal(lines.length, 3, out.stderr);
  // Tailwind writes nothing for a name it doesn't know, and says nothing either.
  assert.match(lines[0], /page\.html:1:\d+ {2}icon-unknown {2}"icon-magnifying-glas": no such icon\. Did you mean icon-magnifying-glass\?/);
  assert.match(lines[1], /"icon-star-filled": no such icon\. Did you mean icon-star-fill\?/);
  // Nothing is near this one, so it is pointed at the list.
  assert.match(lines[2], /"icon-zzqqxx": no such icon\. icon- is the theme's prefix for icons: find one at design\.bruhs\.dev\/icons/);
});

test("icon-unknown: the fill cut of an icon that has none fails, and says how it is drawn", () => {
  // The faces and the fruits are Bruhs' alone, with no fill cut of Phosphor's behind them. Tailwind writes nothing for it.
  const out = lint({ "page.html": `<span class="icon-bruh-fill"></span>\n<span class="icon-lychee-fill/24 icon-bruh icon-durian/20 icon-lock-fill"></span>\n` });
  assert.equal(out.status, 1);
  const lines = of("icon-unknown", out.stderr);
  assert.equal(lines.length, 2, out.stderr);
  assert.match(lines[0], /page\.html:1:\d+ {2}icon-unknown {2}"icon-bruh-fill": bruh has no fill cut\. It is drawn as icon-bruh/);
  assert.match(lines[1], /"icon-lychee-fill\/24": lychee has no fill cut\. It is drawn as icon-lychee\/24/);
});

test("icon-unknown: a size the set has no cut for fails, and says which sizes there are", () => {
  const out = lint({ "app.tsx": `export const A = () => <span className="icon-copy/18" />;\nexport const B = () => <span className="icon-copy/16" />;\n` });
  assert.equal(out.status, 1);
  const lines = of("icon-unknown", out.stderr);
  assert.equal(lines.length, 2, out.stderr);
  assert.match(lines[0], /"icon-copy\/18": an icon is 16px as icon-copy, or icon-copy\/20 or icon-copy\/24/);
  assert.match(lines[1], /"icon-copy\/16": an icon is 16px as icon-copy/);
});

test("only palette fruits have display drawings", () => {
  const out = lint({ "page.html": `<span class="icon-lychee/40 icon-copy/40 icon-longan/32"></span>` });
  const lines = of("icon-unknown", out.stderr);
  assert.equal(lines.length, 2);
  assert.ok(lines[0].includes("icon-copy/40"));
  assert.ok(lines[1].includes("icon-longan/40"));
});

test("icon-unknown: real icons pass, in every size and cut, under a variant, and in a list of classes", () => {
  const out = lint({
    "page.html": `<span class="icon-copy icon-copy/20 icon-star-fill/24 hover:icon-x md:icon-magnifying-glass/24"></span>\n`,
    "app.tsx": `export const names = cn("icon-lock", open && "icon-lock-open", \`icon-trash\`);\n`,
  });
  assert.equal(out.status, 0, out.stderr);
  assert.match(out.stdout, /icon-unknown/, "the rule is listed among the clean ones");
});

test("icon-unknown: what only looks like an icon class passes", () => {
  const out = lint({
    "page.html": [
      `<button class="btn btn-icon" data-icon-name="x"><img src="/icon-512.png" alt=""></button>`,
      `<span class="icon-[url(x.svg)]" style="--icon-size: 1rem"></span>`,
      `<p>An icon-only button needs a name. An icon-sized gap, the icon-set rule, an icon-like mark.</p>`,
      "",
    ].join("\n"),
    "a.css": `.icon-browser { width: var(--icon-size); }\n.x { background: url(/img/icon-512.png); }\n`,
  });
  assert.equal(out.status, 0, out.stderr);
});

test("icon-unknown: a word after icon- that is no class passes, wherever a class can't be", () => {
  // Each of these failed a check before, some with a hint that named an icon nobody meant.
  const out = lint({
    "notes.ts": [
      `// An icon-specific tweak for icon-heavy pages, and the icon-driven ones.`,
      `/* An icon-heavy`,
      ` * block of icon-driven words. */`,
      `export const label = t("icon-label");`,
      `export const field = document.getElementById("icon-heading");`,
      "",
    ].join("\n"),
    "page.tsx": [
      `export const Page = () => (`,
      `  <section id="icon-heading" aria-labelledby="icon-title" data-testid="icon-save">`,
      `    {/* icon-heavy, and icon-driven */}`,
      `    <label htmlFor="icon-field">Name</label>`,
      `    <p>An icon-heavy page reads slower than an icon-light one.</p>`,
      `    <a href="#icon-wrapper">Jump</a>`,
      `  </section>`,
      `);`,
      "",
    ].join("\n"),
    "page.html": `<!-- an icon-heavy page -->\n<p id="icon-gap">An icon-gap is the room beside one.</p>\n`,
    "motion.css": `@keyframes icon-spin { to { rotate: 1turn; } }\n.mark { animation: icon-spin 1s linear infinite; view-transition-name: icon-hero; }\n#icon-heading { margin: 0; }\n`,
  });
  assert.equal(out.status, 0, out.stderr);
});

test("icon-unknown: a class of the app's own that starts with icon- passes when a stylesheet defines it", () => {
  const files = { "page.html": `<div class="icon-wrapper"><span class="icon-copy"></span></div>\n` };
  assert.equal(lint({ ...files, "app.css": `.icon-wrapper { display: grid; }\n` }).status, 0);
  // With no stylesheet that defines it, it is a class that draws nothing. The hint names the prefix, not a far-off icon.
  const out = lint(files);
  assert.equal(out.status, 1);
  const [line, ...more] = of("icon-unknown", out.stderr);
  assert.deepEqual(more, []);
  assert.match(line, /"icon-wrapper": no such icon\. icon- is the theme's prefix for icons: find one at design\.bruhs\.dev\/icons, or give a class of your own another name/);
  assert.doesNotMatch(line, /Did you mean/);
});

test("icon-unknown: an unknown name fails wherever classes are written, and gets a hint only when one is near", () => {
  const out = lint({
    "app.tsx": [
      `export const A = () => <span className="icon-heavy" />;`,
      `export const B = () => <span className={cn("icon-save", open && "icon-serch")} />;`,
      `export const C = () => <span class:list={["icon-copt"]} />;`,
      "",
    ].join("\n"),
    "app.css": `.mark { @apply icon-gap; }\n`,
  });
  assert.equal(out.status, 1);
  const lines = of("icon-unknown", out.stderr);
  assert.equal(lines.length, 5, out.stderr);
  // Two edits from "heart" is not near enough to offer for a five-letter word, and "axe" is no hint for "save".
  for (const name of ["heavy", "save", "serch", "gap"]) assert.ok(lines.some((line) => line.includes(`"icon-${name}": no such icon. icon- is the theme's prefix`)), `icon-${name}: ${out.stderr}`);
  assert.ok(lines.some((line) => line.includes(`"icon-copt": no such icon. Did you mean icon-copy?`)), out.stderr);
});

test("icon-unknown: a slip in a real icon's name fails anywhere, since nothing else it could be", () => {
  // A class kept in a variable or a table is in no class attribute. A name one letter from an icon's is still a slip.
  const out = lint({
    "marks.ts": [
      `export const mark = "icon-magnifying-glas";`,
      `export const rows = [{ written: "icon-arrow-elbow-left-upp" }, { written: "icon-Copy" }, { written: "icon-lock/20-fill" }, { written: "icon-copy/18" }];`,
      "",
    ].join("\n"),
  });
  assert.equal(out.status, 1);
  const lines = of("icon-unknown", out.stderr);
  assert.equal(lines.length, 5, out.stderr);
  assert.ok(lines.some((line) => line.includes(`"icon-magnifying-glas": no such icon. Did you mean icon-magnifying-glass?`)));
  assert.ok(lines.some((line) => line.includes(`"icon-arrow-elbow-left-upp": no such icon. Did you mean icon-arrow-elbow-left-up?`)));
  assert.ok(lines.some((line) => line.includes(`"icon-Copy": an icon's name is lowercase: icon-copy`)), out.stderr);
  assert.ok(lines.some((line) => line.includes(`"icon-lock/20-fill": the cut comes before the size: icon-lock-fill/20`)), out.stderr);
  assert.ok(lines.some((line) => line.includes(`"icon-copy/18": an icon is 16px as icon-copy`)));
});

test("icon-set: every way to bring Lucide or Heroicons in fails", () => {
  const out = lint({
    "a.tsx": [
      `import dynamicIconImports from "lucide-react/dynamic";`,
      `import { Camera } from "lucide-vue-next";`,
      `import Copy from "@lucide/astro/icons/copy";`,
      `import { createIcons } from "lucide";`,
      `const solid = await import("lucide-solid");`,
      `import { TrashIcon } from "@heroicons/vue/24/outline";`,
      `export const A = () => <Icon icon="lucide:copy" />;`,
      `export const B = () => <iconify-icon icon="heroicons:trash"></iconify-icon>;`,
      "",
    ].join("\n"),
  });
  assert.equal(out.status, 1);
  const lines = of("icon-set", out.stderr);
  assert.equal(lines.length, 8, out.stderr);
});

test("icon-set: a word that only holds lucide passes", () => {
  const out = lint({ "a.ts": `export const note = "a lucide explanation";\nexport const word = "elucidate";\nexport const set = "lucide";\n` });
  assert.equal(out.status, 0, out.stderr);
});

test("icon-unknown: an ignore comment silences a line, as for any rule", () => {
  const out = lint({ "page.html": `<!-- bruhs-theme-ignore: a class another stylesheet defines -->\n<span class="icon-sparkly-thing"></span>\n` });
  assert.equal(out.status, 0, out.stderr);
});

test("icon-set: another icon set fails, by import and by class", () => {
  const out = lint({
    "a.tsx": `import { Search } from "lucide-react";\nimport { TrashIcon } from "@heroicons/react/16/solid";\n`,
    "b.html": `<span class="iconify lucide--copy"></span>\n<span class="heroicons--trash i-lucide-copy"></span>\n`,
    "package.json.ts": `export const deps = ["@iconify-json/lucide"];\n`,
  });
  assert.equal(out.status, 1);
  const lines = of("icon-set", out.stderr);
  assert.equal(lines.length, 6, out.stderr);
  for (const line of lines) assert.match(line, /Bruhs draws its own icons: write a class such as icon-copy/);
  // A package is named as it is written, without its quotes doubled.
  assert.ok(lines.some((line) => line.includes('  icon-set  "lucide-react": ')), out.stderr);
  assert.ok(lines.some((line) => line.includes('  icon-set  "lucide--copy": ')), out.stderr);
});

test("icon-set: Iconify stays for the pictures Bruhs has none of", () => {
  const out = lint({ "data.ts": `export const js = "iconify vscode-icons--file-type-js";\n`, "root.css": `@plugin "@iconify/tailwind4";\n` });
  assert.equal(out.status, 0, out.stderr);
  assert.match(out.stdout, /icon-set/);
});

test("the icon rules can be skipped by name", () => {
  const files = { "page.html": `<span class="icon-nope lucide--copy"></span>\n` };
  assert.equal(lint(files).status, 1);
  assert.equal(lint(files, ["--skip", "icon-unknown,icon-set"]).status, 0);
});

const animationFindings = (stderr: string) => stderr.split("\n").filter((line) => /\s{2}animation\s{2}/.test(line));

test("animation: Tailwind's stock animations and a bracketed one fail, and each fix names what to use", () => {
  const out = lint({ "page.html": `<p class="animate-pulse">a</p>\n<p class="animate-[wiggle_1s]">b</p>\n<p class="animate-spin">c</p>\n<p class="animate-bounce animate-ping">d</p>\n` });
  assert.equal(out.status, 1);
  const found = animationFindings(out.stderr);
  assert.equal(found.length, 5, out.stderr);
  assert.match(found[0], /"animate-pulse".*\bskeleton\b/);
  assert.match(found[1], /"animate-\[".*animate-fade-in/);
  assert.match(found[2], /"animate-spin".*\bspinner\b/);
  assert.match(found[3], /animate-fade-in/);
});

test("animation: a named animation, a variant of one and a stylesheet's own keyframes pass", () => {
  const out = lint({
    "page.html": `<p class="animate-fade-in duration-bloom data-leaving:animate-rise-out motion-safe:animate-pop-in">a</p>\n`,
    "a.css": `@keyframes hop { to { opacity: 0; } }\n.hop { animation: hop 0.76s infinite; }\n`,
  });
  assert.equal(out.status, 0, out.stderr);
  assert.match(out.stdout, /animation/, "the rule ran");
});

test("animation: a pattern in a script that only looks like a bracketed animation passes", () => {
  // `animate-[a-z]+` is a character class in a regular expression, not a class with a value in brackets.
  const out = lint({ "a.ts": "export const names = (css: string) => [...css.matchAll(/@utility (animate-[a-z]+-(?:in|out)) \\{/g)];\n" });
  assert.equal(out.status, 0, out.stderr);
});

const recipeFindings = (stderr: string) => stderr.split("\n").filter((line) => /\s{2}recipe\s{2}/.test(line));

test("recipe: the old soft badge and the old outline badge are reported, and each fix names the class with its tone", () => {
  const out = lint({
    "page.html": [
      `<span class="inline-flex items-center rounded-grape bg-pandan-500/15 text-pandan-200 px-2 py-1 text-label-sm inset-ring inset-ring-pandan-400/20">Live</span>`,
      `<span class="inline-flex items-center rounded-grape px-2 py-1 text-label-sm text-persimmon-300 inset-ring inset-ring-persimmon-400/30">Draft</span>`,
      "",
    ].join("\n"),
  });
  assert.equal(out.status, 1);
  const found = recipeFindings(out.stderr);
  assert.equal(found.length, 2, out.stderr);
  assert.match(found[0], /page\.html:1:.*badge tone-pandan/);
  assert.match(found[1], /page\.html:2:.*badge badge-outline tone-persimmon/);
});

test("recipe: the class, a soft fill alone, and a fill with another fruit's ring pass", () => {
  const out = lint({
    "page.html": [
      `<span class="badge tone-pandan">Live</span>`,
      `<div class="bg-pandan-500/15 p-4">A tinted panel</div>`,
      `<div class="bg-pandan-500/15 inset-ring inset-ring-lychee-400/20">Two fruits</div>`,
      `<p class="text-persimmon-300">Colored words</p>`,
      "",
    ].join("\n"),
  });
  assert.equal(out.status, 0, out.stderr);
  assert.match(out.stdout, /recipe/, "the rule ran");
});

test("recipe: the old checkbox, toggle and select recipes are reported, and each fix names the class", () => {
  const out = lint({
    "page.html": [
      `<input type="checkbox" class="col-start-1 row-start-1 appearance-none rounded-seed border border-white/10 bg-white/5 checked:border-persimmon-500 checked:bg-persimmon-500" />`,
      `<div class="group relative inline-flex w-11 sm:w-9 shrink-0 rounded-orb bg-white/5 p-0.5 inset-ring inset-ring-white/10 has-checked:bg-persimmon-500 transition-colors">`,
      `<select class="col-span-full row-start-1 appearance-none bg-transparent px-3 py-2 pr-8 text-body text-rambutan-100 focus:outline-hidden">`,
      "",
    ].join("\n"),
  });
  assert.equal(out.status, 1);
  const found = recipeFindings(out.stderr);
  assert.equal(found.length, 3, out.stderr);
  assert.match(found[0], /page\.html:1:.*\bcheckbox\b.*\bradio\b/);
  assert.match(found[1], /page\.html:2:.*\btoggle\b/);
  assert.match(found[2], /page\.html:3:.*\bselect\b/);
});

test("recipe: the form classes, and appearance-none on a control of your own, pass", () => {
  const out = lint({
    "page.html": [
      `<input type="checkbox" class="checkbox" /><input type="checkbox" role="switch" class="toggle" />`,
      `<span class="select"><select name="fruit"><option>Lychee</option></select></span>`,
      `<input type="range" class="appearance-none bg-fill" />`,
      "",
    ].join("\n"),
  });
  assert.equal(out.status, 0, out.stderr);
});

test("recipe: a tinted panel and a chip, each written as the guide's opacity pattern allows, pass", () => {
  // Section 15 offers a soft fill with its ring for a shape of an app's own. Only a badge's own type makes it a badge,
  // and only a fixed width makes a pill that fills when checked a toggle's track.
  const out = lint({
    "page.html": [
      `<section class="rounded-lychee bg-pandan-500/15 p-4 text-pandan-200 inset-ring inset-ring-pandan-400/20">Synced an hour ago</section>`,
      `<div class="rounded-grape p-3 text-persimmon-300 inset-ring inset-ring-persimmon-400/30">A note</div>`,
      `<label class="inline-flex items-center rounded-orb px-3 py-1 text-label has-checked:bg-accent-fill has-checked:text-on-accent-fill"><input type="checkbox" class="sr-only" />Photos</label>`,
      "",
    ].join("\n"),
  });
  assert.equal(out.status, 0, out.stderr);
});

test("recipe and animation: a comment that names a recipe or a stock animation is words, not code", () => {
  const out = lint({
    "notes.ts": [
      "// The old row used animate-pulse while it loaded.",
      "/* It was bg-pandan-500/15 text-label-sm inset-ring-pandan-400/20 before the badge class. */",
      "export const loading = true;",
      "",
    ].join("\n"),
  });
  assert.equal(out.status, 0, out.stderr);
});

test("a class a message tells an app to write is one the theme has", () => {
  // The message for `animate-pulse` named `skeleton` a plan before the class existed.
  const css = readFileSync(new URL("../src/styles/components.css", import.meta.url), "utf8");
  const out = lint({ "page.html": `<p class="animate-pulse">a</p>\n<p class="animate-spin">b</p>\n` });
  const named = [...out.stderr.matchAll(/use the (\w[\w-]*) class/g)].map((match) => match[1]);
  assert.ok(named.includes("skeleton") && named.includes("spinner"), `the messages name ${named.join(", ") || "no class"}`);
  for (const name of named) assert.match(css, new RegExp(`\\n  \\.${name} \\{`), `the linter names ${name}, which the theme does not have`);
});

const edgeFindings = (stderr: string) => stderr.split("\n").filter((line) => /\s{2}edge\s{2}/.test(line));

test("edge: a colored bar down one side fails, however it is written", () => {
  const bars = [
    `<li class="surface-card border-l-4 border-lychee-500 p-4">Late</li>`,
    `<li class="border-l-4 border-l-pandan-500">Done</li>`,
    `<li class="border-s-2 border-accent">Chosen</li>`,
    `<li class="border-r-[3px] border-status-warning">Soon</li>`,
    `<li class="tone-critical border-l-2 border-(--tone-ink)">Late</li>`,
    `<li class="aria-selected:border-l-2 border-danger-fill/50">Late</li>`,
    `<li style="border-left: 3px solid var(--color-durian-400)">Late</li>`,
  ];
  for (const bar of bars) {
    const out = lint({ "page.html": `${bar}\n` });
    assert.equal(out.status, 1, bar);
    assert.equal(edgeFindings(out.stderr).length, 1, `${bar}\n${out.stderr}`);
    assert.match(edgeFindings(out.stderr)[0], /badge/);
  }
  const jsx = lint({ "row.tsx": `export const Row = () => <li style={{ borderLeft: "3px solid var(--color-durian-400)" }}>Late</li>;\n` });
  assert.equal(edgeFindings(jsx.stderr).length, 1, jsx.stderr);
  const css = lint({ "a.css": `.a { border-left: 2px solid var(--role-accent-fill); }\n.b { border-inline-start-color: var(--tone-ink); }\n.c { box-shadow: inset 3px 0 0 var(--color-lychee-500); }\n.d { @apply border-l-2 border-lychee-500; }\n` });
  assert.equal(edgeFindings(css.stderr).length, 4, css.stderr);
});

test("edge: a neutral divider, a whole border, a corner and another element's color pass", () => {
  const out = lint({
    "page.html": [
      `<li class="p-6 border-l border-hairline">24</li>`,
      `<li class="[&:not(:nth-child(3n+1))]:border-l [&:not(:nth-child(3n+1))]:border-hairline">24</li>`,
      `<span class="size-8 rounded-tl-seed border-t-2 border-l-2 border-accent"></span>`,
      `<div class="border border-lychee-400"><p class="border-l border-hairline">24</p></div>`,
      `<div class="border-l border-hairline"><p class="border-b border-accent">24</p></div>`,
      `<!-- Not a border-l-4 border-lychee-500 -->`,
    ].join("\n"),
    "a.css": `.a { border-left: 1px solid var(--role-hairline); }\n.b { box-shadow: inset 0 0 0 1px var(--color-lychee-500); }\n/* border-left: 2px solid var(--color-lychee-500); */\n`,
  });
  assert.equal(out.status, 0, out.stderr);
  assert.match(out.stdout, /edge/);
});

const edges = (files: Record<string, string>) => edgeFindings(lint(files).stderr).length;

test("edge: a bar on a card that has a border of its own, or one that waits for a variant, fails", () => {
  for (const classes of [
    "border border-hairline border-l-4 border-l-lychee-500",
    "border border-lychee-500 border-l-4",
    "border-0 border-l-4 border-lychee-500",
    "border-b border-hairline border-l-4 border-l-lychee-500",
    "border-l-4 border-l-lychee-500 last:border-b-0",
    "border-l-4 border-lychee-500 md:border-t-4 md:border-l-0",
    "[&>li]:border-l-4 [&>li]:border-lychee-500",
    "border-l-4 border-[var(--color-lychee-500)]",
    "border-l-[var(--tone-ink)]",
    "border-l-(color:--tone-ink)",
    "shadow-[inset_3px_0_0_var(--color-lychee-500)]",
    "inset-shadow-[3px_0_0_var(--color-status-critical)]",
  ]) assert.equal(edges({ "a.html": `<li class="${classes}">x</li>\n` }), 1, classes);
});

test("edge: a bar in parts, joined by a call, a template or lines, fails", () => {
  assert.equal(edges({ "a.tsx": `export const A = () => <li className={cn("border-l-4", late && "border-lychee-500")} />;\n` }), 1);
  assert.equal(edges({ "a.tsx": "export const A = () => <li className={`border-l-4 ${late ? \"border-lychee-500\" : \"border-hairline\"}`} />;\n" }), 1);
  assert.equal(edges({ "a.html": `<li\n  class="\n    border-l-4\n    border-lychee-500\n  "\n>x</li>\n` }), 1);
});

test("edge: a corner, a zero width and a neighbor's color pass, in classes and in CSS", () => {
  for (const html of [
    `<i class="border-t-2 border-l-[length:2px] border-accent"></i>`,
    `<i class="border-l-0 border-accent"></i>`,
    `<i class="border-t-accent border-l-accent border-t-2 border-l-2"></i>`,
    `<i\n  class="\n    border-t-2\n    border-l-2\n    border-accent\n  "\n></i>`,
    `<div style="border-left:1px solid var(--role-hairline)"><p style="color:var(--tone-ink)">x</p></div>`,
    `<td style="border-left:0"><b style="color:var(--role-accent)">x</b></td>`,
    `<i class="shadow-[inset_0_0_0_1px_var(--color-lychee-500)]"></i>`,
  ]) assert.equal(edges({ "a.html": `${html}\n` }), 0, html);
  assert.equal(edges({ "a.css": `.corner {\n  border-top: 2px solid var(--role-accent);\n  border-left: 2px solid var(--role-accent);\n}\n.b { border-left: 0 solid var(--role-accent); }\n.c { border-left: 1px solid var(--role-hairline); color: var(--role-accent); }\n` }), 0);
});

test("edge: CSS that names the theme's own color variables, or sets the parts apart, fails", () => {
  assert.equal(edges({ "a.css": `.a { border-left: 3px solid var(--color-accent); }\n.b { border-left-width: 4px; border-color: var(--color-lychee-500); }\n.c { box-shadow: 3px 0 0 var(--color-danger-fill) inset; }\n.d { box-shadow: inset var(--tone-ink) 3px 0; }\n` }), 4);
});

/** The lines of one file that fail, as `line rule`, in order. Many cases go in one file, since each run is a process. */
function failing(name: string, lines: readonly string[], flags: readonly string[] = []): string[] {
  const { stderr } = lint({ [name]: `${lines.join("\n")}\n` }, flags);
  return stderr.split("\n").flatMap((line) => line.match(/^\S+?:(\d+):\d+ {2}([\w-]+) {2}/)?.slice(1).join(" ") ?? []);
}
/** Checks that each of these lines fails that rule once, and that nothing else does. */
function eachFails(rule: string, name: string, lines: readonly string[]): void {
  assert.deepEqual(failing(name, lines), lines.map((_, index) => `${index + 1} ${rule}`), lines.join("\n"));
}
const allPass = (name: string, lines: readonly string[]): void => assert.deepEqual(failing(name, lines), [], lines.join("\n"));

test("color: a raw color fails on a line that also links or names something", () => {
  eachFails("color", "page.html", [
    `<a href="/x" class="bg-[#123456]">a</a>`,
    `<button id="save" class="bg-[#123456]">b</button>`,
    `<div data-id="3" style="color:#123456">c</div>`,
    `<a href="#add" style="border: 1px solid #0a0a0a">d</a>`,
  ]);
});

test("color: a hash that names an element is no color", () => {
  allPass("page.tsx", [
    `document.querySelector("#add"); document.querySelectorAll<HTMLElement>(".x, #feed"); row.closest("#bed"); row.matches('#face');`,
    `const A = <a href="#add">a</a>;`,
    `const B = <Link to={open ? "#add" : "#feed"}>b</Link>;`,
    `const C = <svg fill="url(#add)"><use xlinkHref="#fade" xlink:href="#fade" href='#fade' /></svg>;`,
    `const items = [{ href: "#add", label: "Add" }];`,
    `if (location.hash === "#add") open();`,
    `const issue = "#123"; const later = ["#4821", "#123"];`,
    `const D = <p>Fixed by Ann (#123456), and #add.</p>;`,
    "const css = `.a, #feed{}\\nmain #face{}`;",
  ]);
  allPass("a.css", [`.a, #feed{}`, `main #face{}`, `:is(#add, #feed) { margin: 0; }`, `.b { fill: url(#add); }`, `a:hover, #bed {`, `}`]);
});

test("color: a raw color still fails wherever one is written", () => {
  eachFails("color", "a.ts", [
    `export const ink = "#abc";`,
    `export const line = { color: "#123" };`,
    `export const black = "#000";`,
    `export const all = ["#facade", ""];`,
    `export const fade = "linear-gradient(#abc, transparent)";`,
    "export const box = `<rect fill=\"#123\"/>`;",
    "export const mix = `rgb(${red} 0 0)`;",
    `export const wide = "color(display-p3 1 0 0)";`,
    `export const lab = "lab(50% 0 0)";`,
  ]);
  eachFails("color", "a.css", [
    `.a { color: #123; }`,
    `#add { border: 1px solid #0a0a0a; }`,
    `.b { color: hwb(0 0% 0%); }`,
    `.c { color: lab(50% 0 0); }`,
    `.d { color: lch(50% 0 0); }`,
    `.e { color: color(display-p3 1 0 0); }`,
    `.f { @apply bg-[#123456]; }`,
  ]);
  eachFails("color", "b.tsx", [
    `export const A = () => <i style={{ color: "#abc" }} />;`,
    `export const B = () => <i style={{ border: "1px solid #abc" }} />;`,
    `export const C = () => <Ridge from="#abcdef" />;`,
    `export const D = () => <i className={\`p-4 \${open ? "bg-[#abc]" : ""}\`} />;`,
  ]);
});

test("color: a mix of tokens and a function that is only called color pass", () => {
  allPass("a.css", [`.a { color: color-mix(in oklab, var(--role-text) 50%, transparent); }`]);
  allPass("a.ts", [`const ink = color(name);`, `const other = lab(name) + lch(name);`]);
});

test("a slash and a star inside a string open no comment", () => {
  eachFails("recipe", "page.html", [`<input accept="image/*"><i class="bg-pandan-500/15 inset-ring-pandan-400/20 text-label-sm"></i> <i title="*/"></i>`]);
  assert.deepEqual(
    failing("a.ts", [`const posts = glob("./posts/*.md");`, `const late = "animate-pulse";`, `const all = "https://x/*";`, `const spin = 'animate-spin';`, `const deep = "./**/*.ts"; /* over */`]),
    ["2 animation", "4 animation"],
  );
  assert.deepEqual(failing("a.css", [`@import "./all/*.css";`, `.a { background: url(https://x.dev/*); color: #123456; }`, `/* .b { color: #123456; } */`]), ["2 color"]);
});

test("an apostrophe in text, or a quote in a regular expression, swallows nothing", () => {
  assert.deepEqual(
    failing("page.tsx", [
      `export const A = () => <p>don't</p>; // animate-pulse isn't here`,
      `export const B = () => <p>It's <b className="animate-pulse">late</b>, isn't it?</p>;`,
      `const quote = /["'\`]/g; const half = total / 2; const ratio = (a + b) / c; // animate-spin`,
      `const spin = "animate-spin";`,
      `const inside = /[/"]/.test(line) ? "animate-bounce" : \`it's \${late ? "animate-ping" : "" /* animate-spin */}\`;`,
      `/* don't: animate-pulse */ const last = "it's";`,
    ]),
    ["2 animation", "4 animation", "5 animation", "5 animation"],
  );
  assert.deepEqual(
    failing("page.astro", [`---`, `// don't`, `const a = "x";`, `---`, `<p>It's a comma, isn't it? <!-- animate-pulse --></p>`, `{/* animate-pulse */}`, `{open && <p>don't <i class="animate-pulse" /></p>}`, `<p title="it's">x</p>`]),
    ["7 animation"],
  );
  assert.deepEqual(
    failing("card.svelte", [`<p class="p-4 {open ? "animate-pulse" : ""}">it's {#if open}<b>x</b>{/if} late</p>`, `<i class="p-4 {late ? "rounded" : ""}"></i>`, `<style>`, `  .a { color: #123456; &:hover #add { margin: 0; } }`, `</style>`]),
    ["1 animation", "2 radius", "4 color"],
  );
});

test("palette: Tailwind's colors fail on one side's border and in a shadow", () => {
  eachFails("palette", "page.html", [
    `<i class="border-t-red-500"></i>`,
    `<i class="border-x-gray-200"></i>`,
    `<i class="hover:border-s-black"></i>`,
    `<i class="shadow-red-500"></i>`,
    `<i class="drop-shadow-black/50"></i>`,
    `<i class="bg-taupe-500"></i>`,
  ]);
});

test("shadow: a drop shadow fails however it is written, and one drawn inside passes", () => {
  eachFails("shadow", "page.html", [
    `<i class="shadow"></i>`,
    `<i class="hover:shadow p-4"></i>`,
    `<i class="drop-shadow"></i>`,
    `<i class="drop-shadow-md"></i>`,
    `<i class="shadow-[0_4px_12px_black]"></i>`,
    `<i class="shadow-[inset_0_1px_0_white,0_4px_12px_var(--role-scrim)]"></i>`,
    `<i class="drop-shadow-[0_1px_2px_black]"></i>`,
  ]);
  allPass("page.html", [
    `<i class="shadow-[inset_0_1px_0_white]"></i>`,
    `<i class="shadow-[var(--edge)] shadow-(--edge) shadow-none"></i>`,
    `<i class="inset-shadow-[0_1px_2px_black]"></i>`,
    `<i class="shadow-[0_0_0_1px_var(--role-hairline)]"></i>`,
  ]);
});

test("glow: a gradient that blends a color fails, however it is written", () => {
  eachFails("glow", "page.html", [
    `<i class="bg-linear-to-r from-blueberry-500 to-dragonfruit-500"></i>`,
    `<i class="bg-gradient-to-br from-mangosteen-500 to-transparent"></i>`,
    `<i class="hover:bg-linear-to-r from-accent-fill/50"></i>`,
    `<i class="bg-radial-[at_50%_0%] from-canvas to-persimmon-900"></i>`,
    `<i class="bg-conic/oklch from-longan-900 via-longan-800 to-longan-900"></i>`,
    `<h1 class="bg-linear-45 from-lychee-400 to-durian-400 bg-clip-text text-transparent">Plans</h1>`,
    `<i class="bg-[linear-gradient(90deg,var(--color-lychee-500),var(--color-durian-500))]"></i>`,
    `<body class="[background-image:radial-gradient(70rem_50rem_at_78%_-15%,var(--color-blueberry-950),transparent_70%)]">`,
    `<i style="background: linear-gradient(to right, var(--role-accent), transparent)"></i>`,
    `<i class="bg-linear-[25deg,var(--color-lychee-500)_5%,var(--color-durian-500)_60%]"></i>`,
    `<i class="bg-radial-[at_top,var(--role-accent),transparent]"></i>`,
    `<i class="-bg-linear-45 from-lychee-500 to-durian-500"></i>`,
  ]);
  eachFails("glow", "a.css", [
    `.a { background: linear-gradient(var(--color-longan-900), var(--color-longan-800)); }`,
    `.b { background-image: radial-gradient(circle at top, var(--tone-soft) 0%, transparent 60%); }`,
    `.c { background: conic-gradient(from 90deg, var(--color-lychee-500), var(--color-pandan-500)); }`,
  ]);
  assert.deepEqual(failing("b.css", [`.a {`, `  background:`, `    linear-gradient(`, `      to bottom,`, `      var(--color-lychee-500),`, `      var(--color-longan-900)`, `    );`, `}`]), ["3 glow"]);
  assert.deepEqual(failing("a.tsx", [`const a = <i style={{ backgroundImage: "linear-gradient(var(--color-lychee-500), transparent)" }} />;`]), ["1 glow"]);
});

test("glow: a neutral that fades out, hard edges, a pattern and a mask pass", () => {
  allPass("page.html", [
    `<i class="bg-linear-to-t from-canvas to-transparent"></i>`,
    `<i class="bg-linear-to-t from-scrim"></i>`,
    `<i class="mask-linear-to-r mask-[linear-gradient(black,transparent)]"></i>`,
    `<i class="bg-[linear-gradient(var(--role-canvas),transparent)]"></i>`,
    `<i class="from-lychee-500 to-durian-500"></i>`,
    `<i class="bg-linear-[to_top,var(--role-canvas),transparent] bg-radial-[at_50%_0%] from-canvas"></i>`,
  ]);
  allPass("a.css", [
    `.a { background: linear-gradient(var(--color-longan-950), transparent); }`,
    `.b { background: linear-gradient(to bottom, var(--color-blueberry-500) 0 28%, var(--color-blueberry-400) 28% 56%, var(--color-blueberry-300) 56% 100%); }`,
    `.c { background: radial-gradient(circle, var(--color-persimmon-500) 1px, transparent 1.5px) 0 50% / 7px 7px repeat-x; }`,
    `.d { background: repeating-linear-gradient(90deg, var(--color-lychee-500) 0 4px, transparent 4px 8px); }`,
    `.e { mask: linear-gradient(black, transparent), radial-gradient(circle, black var(--dot), transparent calc(var(--dot) + 0.5px)); }`,
    `.f { -webkit-mask-image: linear-gradient(var(--color-lychee-500), transparent); }`,
    `.g { background: linear-gradient(currentColor, currentColor) center / 50% 2px no-repeat; }`,
    `.h { background: linear-gradient(90deg, transparent, currentColor 6px, currentColor calc(100% - 6px), transparent); }`,
    `.i { background: radial-gradient(circle, var(--color-lychee-500) var(--r), transparent calc(var(--r) + 0.5px)); }`,
    `.linear-gradient { margin: 0; }`,
  ]);
});

test("glow: a shadow with blur and no offset fails, and a ring or a hard offset passes", () => {
  eachFails("glow", "a.css", [
    `.a { box-shadow: 0 0 24px var(--color-persimmon-500); }`,
    `.b { box-shadow: inset 0 1px 0 var(--ring-10), 0 0 24px -4px var(--role-accent); }`,
    `.c { text-shadow: 0 0 12px var(--role-accent); }`,
    `.d { filter: drop-shadow(0 0 8px var(--role-accent)); }`,
    `.e { box-shadow: var(--shadow-bloom); }`,
    `:root { --shadow-lit: 0 0 24px var(--role-accent); }`,
    `:root { --drop-shadow-lit: 0 0 8px var(--role-accent); }`,
  ]);
  eachFails("glow", "a.tsx", [
    `const a = { boxShadow: on ? "0 0 24px var(--role-accent)" : "none" };`,
    `const b = { boxShadow: ["0 0 0 var(--role-accent)", "0 0 24px var(--role-accent)"] };`,
  ]);
  allPass("a.tsx", [
    `const a = { boxShadow: on ? "0 0 0 2px var(--role-accent)" : "none", padding: "0 0 8px" };`,
    `const b = { boxShadow: ["0 0 0 1px var(--ring-10)", "none"], padding: "0 0 8px" };`,
  ]);
  eachFails("glow", "page.html", [
    `<i class="[box-shadow:0_0_24px_var(--role-accent)]"></i>`,
    `<i class="[box-shadow:var(--shadow-bloom)]"></i>`,
    `<i class="shadow-bloom"></i>`,
    `<i class="bg-persimmon-500 blur-3xl"></i>`,
    `<i class="bg-persimmon-500 blur-lg"></i>`,
    `<i class="absolute rounded-orb bg-accent-fill/30 blur-[80px]"></i>`,
  ]);
  allPass("a.css", [
    `.a { box-shadow: 0 0 0 1px var(--ring-10); }`,
    `.b { box-shadow: inset 0 0 0 1px var(--ring-10); }`,
    `.c { text-shadow: 2px 2px 0 var(--color-ink), -2px 0 0 var(--color-ink); }`,
    `.d { text-shadow: none; filter: drop-shadow(0 2px 0 var(--ink)); }`,
    `.e { transition: box-shadow var(--duration-fast); animation-duration: var(--duration-bloom); }`,
    `:root { --shadow-edge: inset 0 0 0 1px var(--ring-10); --shadow-color: red; }`,
  ]);
  allPass("page.html", [`<i class="bg-scrim backdrop-blur-xl"></i>`, `<img class="blur-xl" src="/a.jpg" alt="">`, `<i class="duration-bloom ease-bloom animate-fade-in"></i>`]);
});

test("emoji: one drawn where an icon goes fails, and the message names the icon", () => {
  eachFails("emoji", "page.html", [`<span>🚀 Start</span>`, `<a href="/" title="🔒 Locked">x</a>`, `<p>⚠️ Careful</p>`, `<p>👩🏽‍💻</p>`, `<p>🇫🇷 Français</p>`, `<p>🗑 Delete</p>`, `<p>🛡 Safe</p>`]);
  eachFails("emoji", "a.tsx", [`const ROWS = [{ icon: "💰", name: "Budget" }];`, `const A = () => <p>{open ? "🔥" : ""}</p>;`]);
  assert.deepEqual(failing("b.tsx", [`const row = { emoji: "🚀", icon: "🔥" };`, `const emoji = "🚀", icon = "🔥";`]), ["1 emoji", "2 emoji"]);
  assert.match(lint({ "a.html": `<p>✨</p>\n` }).stderr, /emoji {2}"✨": .*icon-sparkle/);
  assert.match(lint({ "a.html": `<p>🥐</p>\n` }).stderr, /design\.bruhs\.dev\/icons/);
});

test("emoji: signs that are type, comments, patterns and text named as emoji pass", () => {
  allPass("page.html", [`<kbd class="kbd">⌘</kbd><kbd>⇧</kbd><p>4 × 3 is 12, © 2026, ™</p>`, `<!-- 🚀 -->`]);
  allPass("a.ts", [
    `// 🚀`,
    `const boats = [{ name: "Rocket", emoji: "🚀" }];`,
    `const said = /🚀|⚓️/u;`,
    `const EMOJI = ["🚀", "🔥", "⭐"];`,
    `const emojis = {`,
    `  boat: "⛵",`,
    `  fire: "🔥",`,
    `};`,
    `const byName: Record<string, string> = {};`,
    `const emojiOf: Record<string, string> = { boat: "⛵", fire: "🔥" };`,
    `const emoji = open ? "🔥" : "⛵";`,
  ]);
});

test("emoji and character: every icon the linter offers is in the set", () => {
  const source = readFileSync(new URL("../scripts/lib/lint-plain.mjs", import.meta.url), "utf8");
  const names = ["EMOJI_ICONS", "GLYPH_ICONS"].flatMap((table) => {
    const from = source.indexOf(`const ${table} = {`);
    assert.ok(from > 0, table);
    return [...source.slice(from, source.indexOf("};", from)).matchAll(/": "([a-z-]+)"/g)].map((match) => match[1]);
  });
  assert.ok(names.length > 60, `${names.length} names`);
  allPass("page.html", names.map((name) => `<i class="icon-${name}"></i>`));
});

test("repeated-copy: only a literal paragraph repeating its heading fails", () => {
  eachFails("repeated-copy", "page.html", [
    `<h2>Order history</h2> <p>Order history.</p>`,
    `<h3 class="text-h3">Saved drafts</h3><p>Saved   Drafts</p>`,
  ]);
  eachFails("repeated-copy", "page.tsx", [`const title = <><h1>Invoices</h1><p>Invoices</p></>;`]);
  allPass("page.tsx", [
    `<h2>Order history</h2><p>Order history goes back 90 days.</p>`,
    `<h2>{name}</h2><p>{name}</p>`,
    `<h2>Saved</h2><p aria-live="polite">Saved</p>`,
    `<h2 className="sr-only">Account</h2><p>Account</p>`,
    `<h2>Orders</h2><p><a href="/orders">Orders</a></p>`,
  ]);
});

test("eyebrow: a small label above a heading fails, however it is drawn", () => {
  eachFails("eyebrow", "page.html", [
    `<p class="text-eyebrow text-fg-tertiary">404</p>`,
    `<p class="text-label-sm uppercase tracking-widest">Pottery</p>`,
    `<p class="tracking-[0.2em] uppercase">Pottery</p>`,
    `<p class="text-label-sm text-fg-tertiary">New</p><h1 class="text-h1">Learn to throw a pot</h1>`,
    `<span class="badge tone-accent"><span class="icon-sparkle"></span>New</span> <h2>Classes</h2>`,
    `<div class="badge"><span>New</span></div><h1>Classes</h1>`,
    `<a class="badge tone-accent" href="/new">New: teams</a><h1>Classes</h1>`,
  ]);
  eachFails("eyebrow", "a.css", [`.a { text-transform: uppercase; letter-spacing: 0.1em; }`]);
  eachFails("eyebrow", "a.tsx", [
    `export const A = () => <div>{step && <p className="text-label-sm">Step 2</p>}<h1>Pay</h1></div>;`,
    "export const html = `<p class=\"badge\">New</p><h1>Classes</h1>`;",
  ]);
  assert.deepEqual(failing("b.html", [`<p class="text-label-sm">New</p>`, `<h1>Classes</h1>`]), ["1 eyebrow"]);
});

test("eyebrow: a line under a heading, a breadcrumb and a capital in a name pass", () => {
  allPass("page.html", [
    `<h1>Classes</h1><p class="text-label-sm text-fg-secondary">Tuesdays at 7 PM</p>`,
    `<nav aria-label="Breadcrumb"><ol role="list" class="breadcrumb"><li><a href="/">Home</a></li></ol></nav><h1>Classes</h1>`,
    `<p class="text-body">Bring an apron.</p><h2>Tools</h2>`,
    `<span class="uppercase">pdf</span><i class="tracking-wide"></i>`,
    `<p class="text-label-sm">Updated today</p><p>One line between.</p><h2>Tools</h2>`,
    `<span class="badge">New</span></div><div><h2>Tools</h2>`,
    `<nav class="text-label-sm" aria-label="Breadcrumb"><a href="/">Home</a></nav><h1>Classes</h1>`,
    `<a class="text-label-sm" href="/classes">All classes</a><h1>Learn to throw a pot</h1>`,
    `<span class="badge absolute top-2 right-2">New</span><h3>Pottery</h3>`,
    `<div class="grid grid-cols-[auto_1fr]"><span class="badge">2</span><h3>Pottery</h3></div>`,
    `<span class="uppercase tracking-[-0.02em]">PDF</span><i class="uppercase tracking-[0]"></i>`,
  ]);
  allPass("a.css", [`.a { text-transform: uppercase; }`, `.b { text-transform: uppercase; letter-spacing: 0; }`, `.c { letter-spacing: 0.02em; }`]);
});

test("button: one that doesn't name its action fails", () => {
  eachFails("button", "page.html", [
    `<button type="submit" class="btn btn-primary">Submit</button>`,
    `<button type="button">OK</button>`,
    `<button type="button" class="btn"><span class="icon-check"></span> Confirm </button>`,
    `<a href="/a" class="btn btn-soft">Click here</a>`,
    `<input type="submit" value="Submit">`,
    `<button type="button">Yes!</button>`,
  ]);
  eachFails("button", "a.tsx", [`export const A = () => <Button variant="soft">Okay</Button>;`, `export const B = () => <button type="button">{"Submit"}</button>;`, "export const html = `<button type=\"button\">Proceed</button>`;"]);
  assert.match(lint({ "a.html": `<button type="submit">Submit</button>\n` }).stderr, /Send invite/);
});

test("button: one that names its action, or whose words come from elsewhere, passes", () => {
  allPass("page.html", [
    `<button type="submit" class="btn">Send invite</button>`,
    `<button type="button">Continue</button><button type="button">Cancel</button>`,
    `<p>Submit</p><a href="/ok">OK</a>`,
    `<button type="button" aria-label="Confirm the date"><span class="icon-check"></span></button>`,
    `<input type="text" value="Submit">`,
    `<div class="segmented"><button type="button" aria-pressed="true">Yes</button><button type="button" aria-pressed="false">No</button></div>`,
    `<button type="button" role="radio" aria-checked="true">Yes</button>`,
  ]);
  allPass("a.tsx", [`export const A = () => <button type="button">{label}</button>;`, `export const B = () => <button type="button">Confirm {name}</button>;`]);
});

test("character: marks that stand in for layout, an icon or a comma fail in words a person reads", () => {
  eachFails("character", "page.html", [
    `<p>On your card in 3 days — often sooner</p>`,
    `<p>9–5</p>`,
    `<p>38 GB • Apps</p>`,
    `<p>38 GB · Apps</p>`,
    `<h2>§ 1 Returns</h2>`,
    `<p>Loading…</p>`,
    `<a href="/a">Read on →</a>`,
    `<p>✓ Saved</p>`,
    `<input placeholder="Search…">`,
    `<p title="Apps — 38 GB">x</p>`,
    `<p>38 GB &mdash; Apps</p>`,
    `<p>38 GB &#8226; Apps</p>`,
    `<a href="/a">Read on &rarr;</a>`,
    `<p>Loading&#x2026;</p>`,
    `<p>♥ Saved</p>`,
  ]);
  eachFails("character", "a.tsx", [
    `const A = () => <p>{busy ? "Scanning your disk…" : "Scan"}</p>;`,
    `const said = "Couldn't save — try again";`,
    "const size = `${used} · ${total}`;",
    "const done = `Saved — ${name}`;",
    `const B = () => <td>{price ?? "—"}</td>;`,
    `const C = () => <p>38 GB{" · "}Apps</p>;`,
  ]);
  assert.match(lint({ "a.html": `<p>✓ Saved</p>\n` }).stderr, /icon-check/);
});

test("character: keys, code, comments, class lists and a mark alone in code pass", () => {
  allPass("page.html", [
    `<kbd class="kbd">→</kbd><kbd>↑</kbd>`,
    `<code>a → b</code><pre><code>src/ … lib/</code></pre>`,
    `<!-- one — two -->`,
    `<p>It's "done", 4 − 3 × 2, 21 to 40, well-known, café</p>`,
    `<kbd>&uarr;</kbd><p>&copy; 2026 &#8984; &amp; &nbsp;</p>`,
  ]);
  allPass("b.tsx", [`const A = () => <kbd className="kbd">{isMac ? "↑" : "↓"}</kbd>;`, `const B = () => <Rows cells={["—"]} between={"·"} />;`]);
  allPass("a.mdx", ["Write `a → b` here.", "", "```html", `<p class="text-label-sm uppercase tracking-widest">src/ • lib/ 🚀 …</p>`, "```"]);
  allPass("a.ts", [`const ELLIPSIS = "…";`, `const dash = /[–—]/;`, `// one — two`, `const line = parts.join(" · ");`]);
  allPass("a.css", [`.a::before { content: "•"; } /* one — two */`]);
});

test("a number written out in brackets fails, as its class would", () => {
  eachFails("radius", "page.html", [`<i class="rounded-[6px]"></i>`, `<i class="rounded-tl-[.5rem]"></i>`, `<i class="rounded-[6px_2px]"></i>`, `<i class="rounded-[calc(6px*2)]"></i>`]);
  eachFails("z-index", "page.html", [`<i class="z-[999]"></i>`, `<i class="md:-z-[1]"></i>`, `<i class="z-[-1]"></i>`]);
  eachFails("motion", "page.html", [`<i class="duration-[250ms]"></i>`, `<i class="duration-[.25s]"></i>`, `<i class="ease-[cubic-bezier(0.4,0,0.2,1)]"></i>`]);
  eachFails("type", "page.html", [`<i class="text-[length:13px]"></i>`, `<i class="text-[.8rem]"></i>`, `<i class="text-[13px]/5"></i>`, `<i class="text-[calc(1rem+2px)]"></i>`]);
  eachFails("weight", "page.html", [`<i class="font-[700]"></i>`]);
});

test("a value in brackets that follows something else passes", () => {
  allPass("page.html", [
    `<i class="rounded-[calc(var(--radius)-var(--padding))] rounded-[inherit] rounded-[50%] rounded-[0.5em] rounded-(--radius-lychee) rounded-[0]"></i>`,
    `<i class="z-[var(--z-modal)] z-[calc(var(--z-modal)+1)] z-(--z-toast) z-[auto] z-0"></i>`,
    `<i class="duration-[var(--duration-fast)] duration-(--duration-fast) ease-[var(--ease-exit)]"></i>`,
    `<i class="text-[color:var(--tone-ink)] text-[length:var(--size)] text-[clamp(1rem,4vw,2rem)] text-(--tone-ink)"></i>`,
  ]);
  allPass("a.ts", [`const words = /rounded-[0-9]+ z-[0-9]+ duration-[1-9]/;`]);
});

test("a style block is read as CSS, on its own lines", () => {
  const block = [
    `<p class="text-fg">white, and #123456</p>`,
    `<style>`,
    `  /* a white card, border: 1px solid #123456 */`,
    `  .a, #feed { color: var(--role-text); }`,
    `  .b { border: 1px solid #123456; }`,
    `  .c { @apply rounded; }`,
    `</style>`,
    `<p class="rounded">x</p>`,
  ];
  for (const name of ["page.astro", "page.svelte", "page.vue", "page.html"]) assert.deepEqual(failing(name, block), ["5 color", "6 radius", "8 radius"], name);
  assert.deepEqual(failing("page.astro", [`<style>`, `  .white { color: white; }`, `</style>`], ["--light"]), ["2 neutral"]);
});

test("a short word that is also English or a name fails only as a class", () => {
  allPass("card.tsx", [
    `export function Card({ rounded = true, shadow }: Props) {`,
    `  const area = Math.round(rounded ? 1 : 2); // rounded, with a shadow`,
    `  const kind = "rounded"; const said = "The corners are rounded, with no shadow.";`,
    `  return <Card rounded shadow={shadow} className={cn(rounded && "rounded-seed", button({ rounded: true }))}>The corners are rounded, ease-in and all.</Card>;`,
    `}`,
    `const card = cva("p-4", { variants: { rounded: { true: "rounded-seed" } } });`,
  ]);
  allPass("a.css", [`.a::before { content: "rounded"; }`, `.rounded { margin: 0; }`, `.ease-in { opacity: 0; }`]);
});

test("a short word fails wherever a class is evidently written", () => {
  eachFails("radius", "card.tsx", [
    `export const shape = "px-3 rounded border";`,
    `export const A = () => <i className="rounded" />;`,
    `export const B = () => <i className={cn("p-4", open && "rounded")} />;`,
    `export const C = () => <i className={open ? "rounded" : ""} />;`,
    `export const D = () => <i className={clsx({ rounded: open })} />;`,
    `export const cardClass = "rounded";`,
    `node.classList.add("rounded");`,
    `export const row = "The best class is rounded-lg";`,
    "export const html = `<p class=\"rounded\">${open}</p>`;",
  ]);
  eachFails("motion", "a.ts", [`const move = { easing: "ease-in" };`, `const css = "transition ease-in-out p-4";`]);
  eachFails("motion", "a.css", [`.a { transition: opacity var(--duration-fast) ease-in; }`]);
});

test("list: a list with its markers gone and no role fails, and the message says what to add and why", () => {
  const out = lint({ "page.html": `<ul class="flex">\n<li>a</li>\n</ul>\n<ol\n  class="grid"\n  id="x"\n>\n<li>b</li>\n</ol>\n` });
  assert.equal(out.status, 1);
  const found = of("list", out.stderr);
  assert.equal(found.length, 2, out.stderr);
  assert.match(found[0], /page\.html:1:1 {2}list {2}"<ul>": .*Safari.*role="list"/);
  assert.match(found[1], /page\.html:4:1 {2}list {2}"<ol>": /);
  eachFails("list", "app.tsx", [
    `export const A = () => <ul className="flex">{rows.map((row) => <li key={row}>{row}</li>)}</ul>;`,
    `export const B = () => open && <ul><li>b</li></ul>;`,
    "export const html = `<ul class=\"flex\">${rows}</ul>`;",
  ]);
});

test("list: a list with a role, with markers, in a nav or in long text passes", () => {
  allPass("page.astro", [
    `<ul role="list"><li>a</li></ul>`,
    `<ul`,
    `  class="flex"`,
    `  role="list"`,
    `><li>a</li></ul>`,
    `<ul role="tree"></ul><ul {...rest}></ul>`,
    `<ul class="ml-4 list-disc"><li>a</li></ul><ol class="list-decimal"><li>b</li></ol>`,
    `<nav aria-label="Pages"><div><br><ul class="flex"><li>a</li></ul></div></nav>`,
    `<article class="prose prose-sm"><ul><li>a</li></ul></article>`,
    `<!-- <ul class="flex"> --> {/* <ul class="flex"> */}`,
    `<p>{"Write a <ul> for a list."}</p>`,
  ]);
  allPass("post.mdx", [`# A post`, `<ul>`, `<li>a</li>`, `</ul>`]);
  // The nav has closed by here.
  assert.deepEqual(failing("page.html", [`<nav><a href="/">Home</a></nav>`, `<ul class="flex"><li>a</li></ul>`]), ["2 list"]);
});

test("an ignore comment at the end of a line of code silences that line alone", () => {
  assert.deepEqual(
    failing("a.css", [`.a { color: #123456; } /* bruhs-theme-ignore: a brand's own */`, `.b { color: #123456; }`, `/* bruhs-theme-ignore: a brand's own */`, `.c { color: #123456; }`, `.d { color: #123456; }`]),
    ["2 color", "5 color"],
  );
  assert.deepEqual(
    failing("a.tsx", [
      `const a = "#123456"; // bruhs-theme-ignore: a brand's own`,
      `const b = "#123456";`,
      `// bruhs-theme-ignore: a brand's own,`,
      `// which its rules ask for`,
      `const c = "#123456";`,
      `const D = () => (`,
      `  <p>`,
      `    {/* bruhs-theme-ignore: a brand's own,`,
      `        which its rules ask for */}`,
      `    <i className="bg-[#123456]" />`,
      `    <i className="bg-[#123456]" />`,
      `  </p>`,
      `);`,
    ]),
    ["2 color", "11 color"],
  );
});

test("--help says how to use it, and a flag it doesn't know is an error", () => {
  for (const flag of ["--help", "-h"]) {
    const out = lint({}, [flag]);
    assert.equal(out.status, 0, out.stderr);
    for (const word of ["--light", "--skip", "--ignore", "bruhs-theme-ignore"]) assert.ok(out.stdout.includes(word), `${flag} leaves out ${word}`);
  }
  for (const flag of ["--lihgt", "-l", "--light=yes"]) {
    const out = lint(RAW, [flag]);
    assert.equal(out.status, 2, flag);
    assert.ok(out.stderr.includes(`"${flag}"`), out.stderr);
  }
  for (const flag of ["--skip", "--ignore"]) assert.equal(lint(RAW, [flag]).status, 2, `${flag} with nothing after it`);
});

test("--skip and --ignore take their value after an equals sign too", () => {
  const files = { "dark.html": `<i class="z-10 rounded-lg"></i>\n` };
  assert.equal(lint(files).status, 1);
  assert.equal(lint(files, ["--skip=z-index,radius"]).status, 0);
  assert.equal(lint(files, ["--ignore=dark"]).status, 0);
  assert.equal(lint(files, ["--skip=nothing"]).status, 2);
});

test("a link to a file that is gone is left out, and a path that is gone is an error", () => {
  const folder = mkdtempSync(path.join(tmpdir(), "bruhs-theme-lint-"));
  try {
    writeFileSync(path.join(folder, "a.css"), ".a { margin: 0; }\n");
    symlinkSync(path.join(folder, "gone.css"), path.join(folder, "link.css"));
    const run = (where: string) => spawnSync(process.execPath, [linter, where], { cwd: folder, encoding: "utf8" });
    assert.equal(run(".").status, 0, run(".").stderr);
    assert.equal(run("gone").status, 2);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});
