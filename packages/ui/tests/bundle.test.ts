/**
 * What dist/bruhs.css holds. A page on it has no Tailwind to write a class when it is used, so a class that isn't in
 * the file does nothing and says nothing. The bundle is built here from its source, so these hold what the next build
 * will write and not what the last one did.
 */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import { compileBundle } from "./compile.ts";

const read = (name: string): string => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
const bundle = read("src/styles/bundle.css");
const guide = ["AGENTS.md", ...readdirSync(new URL("../guide/", import.meta.url)).map((name) => `guide/${name}`)].map(read).join("\n");
const css = compileBundle();

/** Every class the stylesheet has a rule for, as a page writes it: `md\:p-8` in the file is `md:p-8`. */
const held = new Set([...css.matchAll(/\.((?:[\w-]|\\3\d |\\[^\n])+)/g)].map((match) => match[1].replace(/\\3(\d) /g, "$1").replace(/\\(.)/g, "$1")));

/** The classes a pattern of Tailwind's stands for: `p{x,y}-{1..3}` is six. */
function expand(pattern: string): string[] {
  const open = pattern.indexOf("{");
  if (open < 0) return [pattern];
  const parts: string[] = [];
  let depth = 0;
  let from = open + 1;
  let at = open;
  for (; at < pattern.length; at++) {
    if (pattern[at] === "{") depth += 1;
    else if (pattern[at] === "}" && --depth === 0) break;
    else if (pattern[at] === "," && depth === 1) {
      parts.push(pattern.slice(from, at));
      from = at + 1;
    }
  }
  parts.push(pattern.slice(from, at));
  const range = parts.length === 1 ? parts[0].match(/^(\d+)\.\.(\d+)(?:\.\.(\d+))?$/) : null;
  const choices = range ? Array.from({ length: Math.floor((Number(range[2]) - Number(range[1])) / Number(range[3] ?? 1)) + 1 }, (_, i) => String(Number(range[1]) + i * Number(range[3] ?? 1))) : parts.flatMap(expand);
  const rest = expand(pattern.slice(at + 1));
  return choices.flatMap((choice) => rest.map((tail) => pattern.slice(0, open) + choice + tail));
}

/** The guide's code blocks, whole. Their lines may sit inside a list, so the fence can be set in. */
const examples = [...guide.matchAll(/^( *)```\w*\n([\s\S]*?)^\1```/gm)].map((match) => match[2]);

describe("the compiled bundle's source", () => {
  test("ships what it lists, and nothing a scan of the package's files met", () => {
    // Tailwind reads every file it can find for class names unless it is told not to. The guide's own words put
    // rounded-full and animate-bounce in the bundle, by naming them as classes to avoid.
    assert.match(bundle, /^@import "tailwindcss" source\(none\);$/m, "bundle.css doesn't turn the scan off");
    assert.doesNotMatch(bundle.replace(/\/\*[\s\S]*?\*\//g, ""), /@source (?!inline)/, "bundle.css scans something");
  });

  test("lists no class that compiles to nothing", () => {
    // Tailwind drops a name it doesn't know in silence.
    const listed = [...bundle.matchAll(/@source inline\("(.*)"\);/g)].flatMap((match) => match[1].split(/\s+/)).flatMap(expand).filter(Boolean);
    assert.ok(listed.length > 5000, `only ${listed.length} classes were read from bundle.css`);
    assert.deepEqual(listed.filter((name) => !held.has(name)), []);
  });

  test("lists every utility the theme writes itself", () => {
    const written = ["base.css", "roles.css"].flatMap((name) => [...read(`src/styles/${name}`).matchAll(/^@utility ([\w-]+) \{/gm)].map((match) => match[1]));
    assert.ok(written.length > 50, `only ${written.length} utilities were found`);
    assert.deepEqual(written.filter((name) => !held.has(name)), []);
  });
});

describe("the compiled bundle", () => {
  test("makes every example in the guide work", () => {
    const shown = new Set<string>();
    for (const example of examples) {
      for (const match of example.matchAll(/\bclass(?:Name)?=(?:"([^"]*)"|\{?(["'`])(.*?)\2)/g)) for (const name of (match[1] ?? match[3]).split(/\s+/)) if (name) shown.add(name);
      for (const match of example.matchAll(/@apply ([^;]+);/g)) for (const name of match[1].split(/\s+/)) if (name) shown.add(name);
    }
    assert.ok(shown.size > 150, `only ${shown.size} classes were found in the guide's examples`);
    // `group` marks a parent for another class to read. It has no rule of its own anywhere.
    shown.delete("group");
    assert.deepEqual([...shown].filter((name) => !held.has(name)), [], "the guide's examples use classes the bundle does not hold");
  });

  test("sets every variable the guide's examples read", () => {
    // Tailwind writes the theme's variables only where a class it wrote uses them.
    const used = new Set(examples.flatMap((example) => [...example.matchAll(/var\((--[\w-]+)\)/g)].map((match) => match[1])));
    const set = (name: string): boolean => new RegExp(`${name}:`).test(css) || examples.some((example) => example.includes(`${name}:`));
    assert.ok(used.size > 5);
    assert.deepEqual([...used].filter((name) => !set(name)), []);
  });

  test("lays out a page", () => {
    for (const name of ["justify-between", "mx-auto", "p-8", "border-t", "grid-cols-2", "col-span-2", "gap-12", "max-w-prose", "max-w-[65ch]", "sticky", "inset-0", "overflow-auto", "sr-only", "truncate", "line-clamp-2", "object-cover", "aspect-video", "w-full", "min-h-dvh"]) assert.ok(held.has(name), name);
  });

  test("lays it out again at each breakpoint", () => {
    for (const width of ["sm", "md", "lg", "xl"]) {
      for (const name of ["hidden", "block", "flex", "flex-row", "grid", "grid-cols-3", "gap-16", "p-8", "px-8", "w-1/2", "order-2", "text-left", "mx-auto"]) assert.ok(held.has(`${width}:${name}`), `${width}:${name}`);
    }
  });

  test("holds nothing the linter refuses", () => {
    for (const name of ["rounded", "rounded-sm", "rounded-lg", "rounded-full", "animate-bounce", "animate-spin", "animate-pulse", "animate-ping", "shadow", "shadow-xs", "shadow-md", "shadow-2xl", "text-xs", "text-sm", "text-base", "text-lg", "font-bold", "bg-black", "bg-black/50", "ease-in", "ease-out", "transition-all", "z-10"]) assert.ok(!held.has(name), `${name} is in the bundle`);
    // And whatever else it refuses: every class in the file, each on an element of its own, through the linter itself.
    const folder = mkdtempSync(path.join(tmpdir(), "bruhs-theme-bundle-"));
    try {
      const page = path.join(folder, "page.html");
      writeFileSync(page, [...held].filter((name) => !name.includes('"')).map((name) => `<i class="${name}"></i>`).join("\n"));
      const out = spawnSync(process.execPath, [fileURLToPath(new URL("../scripts/lint.mjs", import.meta.url)), page], { encoding: "utf8" });
      assert.equal(out.status, 0, out.stderr);
    } finally {
      rmSync(folder, { recursive: true, force: true });
    }
  });
});
