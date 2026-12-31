import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { describe, test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { emitIconsModule } from "../scripts/lib/emit-icons-module.mjs";
import { loadTables } from "../src/lib/icons/load.mjs";
import iconsPlugin, { iconPlugin } from "../src/lib/icons/plugin.mjs";
import { dataUrl, drawingOf, fillNamesOf, namesOf, svgOf } from "../src/lib/icons/table.mjs";
import { compile } from "./compile.ts";

const file = (name: string) => fileURLToPath(new URL(`../src/lib/icons/${name}`, import.meta.url));
const tables = loadTables();
const { bruhs, core } = tables;

test("it holds all 161 Bruhs icons, each in three sizes, with 46 matched fill cuts", () => {
  assert.equal(Object.keys(bruhs).length, 161);
  for (const [name, cuts] of Object.entries(bruhs)) {
    for (const size of ["16", "20", "24"]) {
      const cut = cuts[size];
      assert.ok(cut && cut.length >= 1 && cut.every((d) => /^[MLAZ0-9 .e-]+$/.test(d)), `${name} at ${size} is not path data`);
    }
  }
  assert.deepEqual(Object.keys(bruhs), Object.keys(bruhs).toSorted());
  assert.equal(fillNamesOf(tables).length, 46);
});

test("no name ends in -fill, so the fill class can't be mistaken for a name", () => {
  assert.deepEqual(Object.keys(bruhs).filter((name) => name.endsWith("-fill") || /\/|\s/.test(name)), []);
});

test("the core list is the design's 145, each in the table, each with a symbol", () => {
  const design: [string, string, string][] = JSON.parse(readFileSync(new URL("../docs/fonts-and-icons/sketches/core-icons.json", import.meta.url), "utf8"));
  assert.deepEqual(core, Object.fromEntries(design.map(([name, symbol]) => [name, symbol]).toSorted(([a], [b]) => a.localeCompare(b))));
  assert.equal(Object.keys(core).length, 145);
  for (const name of Object.keys(core)) assert.ok(name in bruhs, `${name} is not in bruhs.json`);
});

test("drawingOf returns each Bruhs icon at its own grid size, and undefined when missing", () => {
  assert.deepEqual(drawingOf(tables, "copy"), { box: 16, paths: bruhs.copy["16"] });
  assert.deepEqual(drawingOf(tables, "copy", 20), { box: 20, paths: bruhs.copy["20"] });
  assert.deepEqual(drawingOf(tables, "copy", 24), { box: 24, paths: bruhs.copy["24"] });
  assert.deepEqual(drawingOf(tables, "copy", 16, true), { box: 16, paths: bruhs.copy["fill-16"] });
  assert.equal(drawingOf(tables, "no-such-icon"), undefined);
  assert.equal(drawingOf(tables, "check", 16, true), undefined);
  assert.equal(drawingOf(tables, "bruh", 16, true), undefined);
  const custom = { bruhs: { copy: { "16": ["M1 1h14v14H1z"], "fill-20": ["M2 2h16v16H2z"] }, bruh: { "16": ["M0 0h16v16H0z"] } } };
  assert.deepEqual(drawingOf(custom, "copy"), { box: 16, paths: ["M1 1h14v14H1z"] });
  assert.equal(drawingOf(custom, "copy", 20), undefined);
  assert.deepEqual(drawingOf(custom, "copy", 20, true), { box: 20, paths: ["M2 2h16v16H2z"] });
  assert.ok(namesOf(custom).includes("bruh") && namesOf(custom).includes("copy"));
});

test("an SVG of a drawing holds every path", () => {
  assert.equal(svgOf({ box: 16, paths: ["M1 1h2", "M3 3h2"] }), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M1 1h2"/><path d="M3 3h2"/></svg>');
});

test("the functions a page takes come from a file that can't read a disk", () => {
  const pure = readFileSync(file("table.mjs"), "utf8");
  assert.doesNotMatch(pure, /^import |process\.|import\.meta|node:/m);
  assert.match(readFileSync(file("load.mjs"), "utf8"), /^import \{ readFileSync \} from "node:fs";$/m);
  assert.deepEqual(Object.keys(tables), ["bruhs", "core"]);
});

describe("a class for an icon", () => {
  const compiled = compile("icon-copy icon-copy/20 icon-copy/24 icon-heart icon-heart/20 icon-heart/24 icon-star-fill icon-star-fill/24 hover:icon-x before:icon-copy icon-no-such-thing icon-copy/18 icon-copy/[18px] size-3.5");
  const escaped = (text: string) => text.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
  /** A class's rule as Tailwind wrote it, from its opening brace to the one that closes it, rules nested in it included. */
  function ruleOf(name: string): string {
    const open = compiled.search(new RegExp(`\\.${escaped(name.replace("/", "\\/").replace(":", "\\:"))}(?::hover|::before)? \\{`));
    assert.ok(open >= 0, `${name} compiled to nothing`);
    const from = compiled.indexOf("{", open);
    let depth = 0;
    for (let at = from; at < compiled.length; at++) {
      if (compiled[at] === "{") depth += 1;
      else if (compiled[at] === "}" && --depth === 0) return compiled.slice(from + 1, at);
    }
    throw new Error(`${name}'s rule never closes`);
  }
  const own = (name: string) => ruleOf(name).replace(/@layer icon-defaults \{[^}]*\}/, "").replace(/@media \(forced-colors: active\) \{[^}]*\}/, "");
  const yielding = (name: string) => ruleOf(name).match(/@layer icon-defaults \{([^}]*)\}/)?.[1] ?? "";
  const forced = (name: string) => ruleOf(name).match(/@media \(forced-colors: active\) \{([^}]*)\}/)?.[1] ?? "";
  const maskOf = (name: string, size: 16 | 20 | 24 = 16, fill = false) => {
    const drawing = drawingOf(tables, name, size, fill);
    assert.ok(drawing, `${name} has no drawing`);
    return dataUrl(svgOf(drawing));
  };

  test("an icon is a mask of its drawing, filled with the text's color", () => {
    const rule = own("icon-copy");
    assert.match(rule, /background-color: currentColor;/i);
    assert.ok(rule.includes(`mask: ${maskOf("copy")} center / 100% 100% no-repeat;`), "the mask is not the 16px drawing");
  });

  test("what an author may want to change sits in a layer under the utilities, so hidden, block or a size on the same element wins", () => {
    const defaults = yielding("icon-copy");
    for (const declaration of ["display: inline-block;", "flex-shrink: 0;", "vertical-align: middle;", "width: 1rem;", "height: 1rem;"]) assert.ok(defaults.includes(declaration), `${declaration} is not among the icon's defaults`);
    assert.doesNotMatch(own("icon-copy"), /(?:^|[\s;])(?:display|flex-shrink|vertical-align|width|height):/, "a default is set where a utility can't outrank it");
    assert.ok(compiled.indexOf("@layer utilities {") < compiled.indexOf("@layer icon-defaults {"), "the defaults are not inside the utilities' layer");
    assert.doesNotMatch(compiled, /^@layer icon-defaults/m, "the defaults have a layer at the top, which would outrank the utilities");
  });

  test("an icon on a pseudo-element has its box too", () => {
    const rule = ruleOf("before:icon-copy");
    assert.ok(rule.includes(`mask: ${maskOf("copy")} center / 100% 100% no-repeat;`));
    for (const declaration of ["display: inline-block;", "width: 1rem;", "height: 1rem;"]) assert.ok(yielding("before:icon-copy").includes(declaration), `${declaration} doesn't reach an icon in a ::before`);
    assert.doesNotMatch(compiled, /:where\(&\)|:where\(\)/, "an icon still writes a default under :where()");
  });

  test("it survives forced colors and print", () => {
    assert.match(own("icon-copy"), /forced-color-adjust: preserve-parent-color;/);
    assert.match(own("icon-copy"), /print-color-adjust: exact;/);
  });

  test("an icon with a color class of its own takes the forced color too", () => {
    for (const name of ["icon-copy", "icon-star-fill/24", "before:icon-copy"]) assert.match(forced(name), /^\s*color: inherit !important;\s*$/, `${name} keeps a color of its own in forced colors`);
    assert.match(compiled, /@media \(forced-colors: active\) \{\s*\.hover\\:icon-x:hover \{\s*color: inherit !important;\s*\}/);
    assert.match(compiled, /@layer icon-defaults \{\s*\.hover\\:icon-x:hover \{\s*display: inline-block;/);
  });

  test("each size draws its own pixel-grid cut at 16, 20 and 24", () => {
    for (const icon of ["heart", "copy"]) {
      for (const [suffix, rem, size] of [["", "1rem", 16], ["/20", "1.25rem", 20], ["/24", "1.5rem", 24]] as const) {
        const name = `icon-${icon}${suffix}`;
        assert.ok(own(name).includes(maskOf(icon, size)), `${name} is not the right cut`);
        assert.match(yielding(name), new RegExp(`width: ${escaped(rem)};\\s*height: ${escaped(rem)};\\s*$`), name);
      }
    }
    assert.notEqual(maskOf("heart", 16), maskOf("heart", 20));
    assert.notEqual(maskOf("heart", 20), maskOf("heart", 24));
  });

  test("its own size gives way, so a size utility on the same element wins", () => {
    for (const name of ["icon-copy", "icon-copy/24", "icon-star-fill"]) assert.doesNotMatch(own(name), /(?:^|[\s;])(?:width|height):/, `${name} sets a size a utility can't outrank`);
    assert.match(compiled, /\.size-3\\\.5 \{\s*width: calc\(var\(--spacing\) \* 3\.5\);/);
  });

  test("fill is the matched fill cut, at any size", () => {
    assert.ok(own("icon-star-fill").includes(maskOf("star", 16, true)));
    assert.ok(own("icon-star-fill/24").includes(maskOf("star", 24, true)));
    assert.match(yielding("icon-star-fill/24"), /width: 1\.5rem;/);
  });

  test("a variant works as on any utility", () => {
    assert.ok(ruleOf("hover:icon-x").includes(maskOf("x")));
  });

  test("a name every JavaScript object already has is no icon, and stops no build", () => {
    for (const name of ["constructor", "toString", "valueOf", "hasOwnProperty", "__proto__"]) {
      assert.equal(drawingOf(tables, name), undefined, name);
      assert.equal(drawingOf(tables, name, 24, true), undefined, name);
    }
    const css = compile("icon-constructor icon-[constructor] icon-[toString] icon-[valueOf]/24 icon-[__proto__] icon-toString-fill");
    assert.doesNotMatch(css, /\.icon-/);
  });

  test("a name that is no icon, and a size that is no size, compile to nothing", () => {
    assert.ok(!compiled.includes("icon-no-such-thing"));
    assert.ok(!compiled.includes("icon-copy\\/18"), "a size the set has no cut for made a class");
    assert.ok(!compiled.includes("18px"), "a size in brackets made a class");
  });

  test("a stylesheet holds the icons it was asked for and no others", () => {
    assert.deepEqual([...new Set(compiled.match(/\.(?:(?:hover|before)\\:)?icon-[a-z0-9-]+(?:\\\/\d+)?/g))].sort(), [".before\\:icon-copy", ".hover\\:icon-x", ".icon-copy", ".icon-copy\\/20", ".icon-copy\\/24", ".icon-heart", ".icon-heart\\/20", ".icon-heart\\/24", ".icon-star-fill", ".icon-star-fill\\/24"]);
    const bare = compile("size-3.5");
    assert.ok(compiled.length - bare.length < 14_000, `ten icons added ${compiled.length - bare.length} bytes`);
  });

  test("a Bruhs drawing is the mask where it exists, on its own grid, and a size it lacks makes no class", () => {
    const custom = { bruhs: { copy: { "16": ["M1 1h14v14H1z"] }, bruh: { "16": ["M0 0h16v16H0z"], "20": ["M0 0h20v20H0z"] }, "bruh-two": { "16": ["M0 0h16v16H0z"], "fill-16": ["M2 2h12v12H2z"] } } };
    const calls: { utilities: Record<string, (value: string, extra: { modifier: string | null }) => Record<string, unknown>>; options: { values: Record<string, string>; modifiers: Record<string, string> } }[] = [];
    iconPlugin(custom)({ matchUtilities: (utilities: never, options: never) => calls.push({ utilities, options }) });
    assert.equal(calls.length, 1);
    const [{ utilities, options }] = calls;
    assert.deepEqual(options.modifiers, { 20: "20", 24: "24", 40: "40" });
    assert.ok("bruh" in options.values && "copy" in options.values && !("copy-fill" in options.values));
    assert.ok(!("bruh-fill" in options.values) && "bruh-two-fill" in options.values);
    assert.ok(String(utilities.icon("bruh-two-fill", { modifier: null }).mask).includes("M2 2h12v12H2z"));
    assert.equal(utilities.icon("copy", { modifier: null }).mask, `${dataUrl(svgOf({ box: 16, paths: ["M1 1h14v14H1z"] }))} center / 100% 100% no-repeat`);
    assert.deepEqual(utilities.icon("copy", { modifier: "40" }), {});
    assert.deepEqual(utilities.icon("copy", { modifier: "20" }), {});
    assert.ok(String(utilities.icon("bruh", { modifier: "20" }).mask).includes("M0 0h20v20H0z"));
    assert.deepEqual(utilities.icon("bruh", { modifier: "24" }), {});
    assert.deepEqual(utilities.icon("bruh-fill", { modifier: null }), {});
    assert.deepEqual(utilities.icon("copy", { modifier: "18" }), {});
  });

  test("the plugin the theme loads is that function on the package's own tables", () => {
    const calls: { values: Record<string, string> }[] = [];
    iconsPlugin({ matchUtilities: (_: never, options: never) => calls.push(options) });
    // All 161 Bruhs icons plus the 46 matched fill cuts.
    assert.equal(Object.keys(calls[0].values).length, 161 + 46);
    assert.ok("lock-fill" in calls[0].values && "bruh" in calls[0].values && !("bruh-fill" in calls[0].values) && !("check-fill" in calls[0].values));
  });

  test("the theme loads the plugin itself, so an app adds no line for icons", () => {
    assert.match(readFileSync(new URL("../src/styles/base.css", import.meta.url), "utf8"), /^@plugin "\.\.\/lib\/icons\/plugin\.mjs";$/m);
  });
});

describe("the core icons, for a canvas", () => {
  const camel = (name: string) => name.replace(/-([a-z0-9])/g, (_, letter: string) => letter.toUpperCase());
  const source = () => readFileSync(file("index.ts"), "utf8");

  test("the module has one export for each core icon, and nothing else from the table", async () => {
    const module: Record<string, unknown> = await import("../src/lib/icons/index.ts");
    assert.deepEqual(Object.keys(module).filter((key) => key !== "icon" && key !== "CORE_ICONS").toSorted(), Object.keys(core).map(camel).toSorted());
    assert.deepEqual(module.CORE_ICONS, Object.keys(core));
  });

  test("icon() gives a drawing for a size and a cut", async () => {
    const { icon, lock, x } = await import("../src/lib/icons/index.ts");
    assert.deepEqual(icon(lock), drawingOf(tables, "lock"));
    assert.deepEqual(icon(lock, { size: 20 }), drawingOf(tables, "lock", 20));
    assert.deepEqual(icon(lock, { size: 24 }), drawingOf(tables, "lock", 24));
    assert.deepEqual(icon(lock, { fill: true }), drawingOf(tables, "lock", 16, true));
    assert.deepEqual(icon(lock, { size: 24, fill: true }), drawingOf(tables, "lock", 24, true));
    assert.deepEqual(icon(x), drawingOf(tables, "x"));
    // Asking for fill on an outline-only icon falls back cleanly to its outline drawing.
    assert.deepEqual(icon(x, { fill: true }), drawingOf(tables, "x"));
  });

  test("the module on disk is what the tables give", () => {
    assert.equal(source(), emitIconsModule(tables));
  });

  test("each icon is a constant of its own, so a bundler can drop the ones an app doesn't import", () => {
    assert.equal(source().match(/^export const [a-zA-Z0-9]+: Icon = /gm)?.length, Object.keys(core).length);
    assert.doesNotMatch(source(), /Record<string, Icon>|\[name\]/);
    assert.ok(source().length < 220_000, `the module is ${source().length} bytes`);
  });

  test("a drawing with several paths comes out of icon() whole", async () => {
    const two = ["M3 7h10v7H3z", "M5 7V5a3 3 0 0 1 6 0v2"];
    const three = ["M1 1h2", "M3 3h2", "M5 5h2"];
    mkdirSync(fileURLToPath(new URL("../dist", import.meta.url)), { recursive: true });
    const folder = mkdtempSync(fileURLToPath(new URL("../dist/.module-", import.meta.url)));
    try {
      writeFileSync(
        `${folder}/index.ts`,
        emitIconsModule({
          core: { lock: "lock" },
          bruhs: { lock: { "16": two, "20": two, "24": two, "fill-16": three, "fill-20": three, "fill-24": three } },
        }),
      );
      const module = await import(pathToFileURL(`${folder}/index.ts`).href);
      assert.deepEqual(module.icon(module.lock), { box: 16, paths: two });
      assert.deepEqual(module.icon(module.lock, { fill: true }), { box: 16, paths: three });
    } finally {
      rmSync(folder, { recursive: true, force: true });
    }
  });
});
