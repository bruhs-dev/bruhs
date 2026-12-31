/**
 * The package as someone who installs it has it: packed by pnpm, installed into an app of its own, and used. Every
 * other test reads the checkout, where Node runs TypeScript and the sources sit beside everything. That is how a
 * release went out whose modules Node would not load.
 *
 * It builds and packs a copy in a temporary folder, so it needs no earlier build and never touches the package's own
 * dist, which other tests read while this one runs. Nothing is fetched: what the app needs beside the theme is linked
 * from the workspace.
 */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";
import { fileURLToPath } from "node:url";

const pkg = fileURLToPath(new URL("..", import.meta.url));
const checkout = JSON.parse(readFileSync(path.join(pkg, "package.json"), "utf8"));

let root: string;
let app: string;
let installed: string;
let manifest: typeof checkout;

/** Runs a command and stops the test with everything it said if it fails. */
function run(command: string, args: readonly string[], cwd: string): string {
  // Through a shell, which also starts a pnpm that is a script with no first line of its own.
  const out = spawnSync("sh", ["-c", '"$0" "$@"', command, ...args], { cwd, encoding: "utf8", env: { ...process.env, NO_COLOR: "1" } });
  assert.equal(out.status, 0, `${command} ${args.join(" ")}\n${out.stdout}${out.stderr}`);
  return out.stdout;
}

/** Puts one of the workspace's own packages in a folder, as an install there would. */
function link(name: string, folder: string): void {
  const target = path.join(folder, "node_modules", name);
  mkdirSync(path.dirname(target), { recursive: true });
  symlinkSync(realpathSync(path.join(pkg, "node_modules", name)), target);
}

/** Every file under a folder, from that folder. */
const filesUnder = (folder: string): string[] => readdirSync(folder, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile()).map((entry) => path.relative(folder, path.join(entry.parentPath, entry.name)));

before(() => {
  root = mkdtempSync(path.join(realpathSync(tmpdir()), "bruhs-theme-package-"));
  const source = path.join(root, "source");
  mkdirSync(source);
  for (const entry of readdirSync(pkg)) if (!["node_modules", "dist", ".turbo", "docs", "tests"].includes(entry)) cpSync(path.join(pkg, entry), path.join(source, entry), { recursive: true });
  // A folder of the copy's own, with a link to each package in it. A link to the whole folder would hand it to anything
  // that installs here, and `pnpm run` does that by itself: it once replaced the package's own node_modules. So the
  // build runs without pnpm too, by its own line, with the tools where pnpm would put them.
  for (const name of Object.keys(checkout.devDependencies)) link(name, source);
  assert.doesNotMatch(checkout.scripts.build, /\bpnpm\b/, "the build calls pnpm, which installs into the folder it runs in");
  run("sh", ["-c", `PATH="${path.join(pkg, "node_modules", ".bin")}:$PATH"; ${checkout.scripts.build}`], source);
  // What a test compiling beside this one leaves in dist for a moment.
  mkdirSync(path.join(source, "dist", ".compile-left"));
  writeFileSync(path.join(source, "dist", ".compile-left", "out.css"), "");
  run("pnpm", ["--config.verify-deps-before-run=false", "pack", "--pack-destination", root], source);

  app = path.join(root, "app");
  installed = path.join(app, "node_modules", "@bruhs", "theme");
  mkdirSync(installed, { recursive: true });
  const tarball = readdirSync(root).find((name) => name.endsWith(".tgz"));
  assert.ok(tarball, "pnpm packed nothing");
  run("tar", ["-xzf", path.join(root, tarball), "-C", installed, "--strip-components", "1"], root);
  manifest = JSON.parse(readFileSync(path.join(installed, "package.json"), "utf8"));
  writeFileSync(path.join(app, "package.json"), JSON.stringify({ name: "app", private: true, type: "module" }));
  // The commands, where an install puts them.
  mkdirSync(path.join(app, "node_modules", ".bin"));
  for (const [name, file] of Object.entries<string>(manifest.bin)) symlinkSync(path.join(installed, file), path.join(app, "node_modules", ".bin", name));
});

after(() => rmSync(root, { recursive: true, force: true }));

describe("the packed manifest", () => {
  test("exports what the checkout does, name for name, and compiled where the checkout has TypeScript", () => {
    // Two lists in one file: an entry added to one alone would work in this repository and be missing from a release.
    assert.deepEqual(Object.keys(checkout.publishConfig.exports), Object.keys(checkout.exports));
    assert.deepEqual(manifest.exports, checkout.publishConfig.exports, "pnpm didn't put the published exports in place");
    for (const [name, target] of Object.entries<string>(checkout.exports)) {
      const published = checkout.publishConfig.exports[name];
      if (target.endsWith(".ts")) {
        const compiled = target.replace("./src/", "./dist/tokens/src/").replace(/\.ts$/, "");
        assert.deepEqual(published, { types: `${compiled}.d.ts`, default: `${compiled}.js` }, name);
      } else if (name !== "./fonts/*") assert.equal(published, target, name);
    }
  });

  test("names only files that are in the package", () => {
    for (const [name, entry] of Object.entries<string | Record<string, string>>(manifest.exports)) {
      for (const target of typeof entry === "string" ? [entry] : Object.values(entry)) assert.ok(existsSync(path.join(installed, target.replace(/\/\*$/, ""))), `${name} points at ${target}, which isn't packed`);
    }
  });

  test("ships the fonts once, with their license, and none of the build's own files", () => {
    const files = filesUnder(installed);
    assert.equal(files.filter((file) => file.endsWith("MonaspaceNeonVariable.woff")).length, 1);
    assert.ok(files.includes("dist/fonts/OFL.txt"), "the fonts are packed without their license");
    assert.deepEqual(files.filter((file) => file.startsWith("fonts/")), []);
    // The commands and what they import. The drawings and the writers go out compiled, in dist/tokens.
    assert.deepEqual(files.filter((file) => file.startsWith("scripts/") && !/\.m[jt]s$/.test(file)), []);
    for (const name of ["build-script", "finish-bundle", "only-pnpm", "script-file", "verify-bundle", "verify-tokens"]) assert.ok(!files.includes(`scripts/${name}.mjs`), `${name}.mjs is packed, and only a build runs it`);
    assert.deepEqual(files.filter((file) => /(?:^|\/)\.|^(?:tests|docs)\//.test(file)), [], "something hidden or internal is packed");
  });
});

describe("the installed package", () => {
  before(() => {
    for (const name of ["@resvg/resvg-js", "satori", "tailwindcss", "@tailwindcss/cli", "typescript"]) link(name, app);
  });

  /** What an app imports that is code, by the name it imports it under. */
  const modules = ["logo", "brand", "brand/card", "dither", "pixel-art", "feedback", "oklch", "semantic", "icons", "script", "lint-native", "icons/table.mjs", "icons/load.mjs", "icons/plugin.mjs"].map((name) => `@bruhs/theme/${name}`);

  test("loads in plain Node, every export of it", () => {
    const listed = Object.entries<string | Record<string, string>>(manifest.exports).filter(([name, entry]) => !name.includes("*") && name !== "./dist/bruhs.js" && /\.m?js$/.test(typeof entry === "string" ? entry : entry.default)).map(([name]) => name.replace(/^\./, "@bruhs/theme"));
    assert.deepEqual(listed.filter((name) => !modules.includes(name)), [], "a module is exported that this test doesn't load");
    writeFileSync(
      path.join(app, "load.mjs"),
      `for (const name of ${JSON.stringify([...modules, "@bruhs/theme/dist/bruhs.js"])}) {
        const found = Object.keys(await import(name));
        if (!found.length) throw new Error(name + " exports nothing");
      }
      const { existsSync } = await import("node:fs");
      const { fileURLToPath } = await import("node:url");
      for (const name of ["package.json", "tokens.json", "AGENTS.md", "CHANGELOG.md", "styles/index.css", "styles/base.css", "icons/bruhs.json", "icons/core.json", "dist/bruhs.css", "fonts/MonaspaceNeonVariable.woff2", "fonts/extended/MonaspaceNeonVariable.woff2", "dist/fonts/MonaspaceNeonVariable.woff2"]) {
        const file = fileURLToPath(import.meta.resolve("@bruhs/theme/" + name));
        if (!existsSync(file)) throw new Error(name + " is not at " + file);
      }
      const { bruhGeometry } = await import("@bruhs/theme/logo");
      const { bruhSvg } = await import("@bruhs/theme/brand");
      if (!bruhSvg().startsWith("<svg") || !bruhGeometry) throw new Error("the Bruh isn't drawn");`,
    );
    run(process.execPath, ["load.mjs"], app);
  });

  test("type-checks in an app with the strictest of the usual settings, however it finds modules", () => {
    // The declarations are checked too: skipLibCheck is off unless an app turns it on.
    writeFileSync(
      path.join(app, "app.ts"),
      `import { bruhGeometry } from "@bruhs/theme/logo";
import { bruhSvg, brandColors } from "@bruhs/theme/brand";
import * as dither from "@bruhs/theme/dither";
import { checkPixels, checkContacts } from "@bruhs/theme/pixel-art";
import { vibrationPattern } from "@bruhs/theme/feedback";
import { toRgb } from "@bruhs/theme/oklch";
import { semanticColors } from "@bruhs/theme/semantic";
import { icon, lock } from "@bruhs/theme/icons";
import { THEME_RULES } from "@bruhs/theme/lint-native";
import { toast } from "@bruhs/theme/script";
import { svgOf } from "@bruhs/theme/icons/table.mjs";

export const face: string = bruhSvg() + brandColors.base;
export const paths: readonly string[] = icon(lock, { fill: true }).paths;
// @ts-expect-error A type that had fallen back to any would take this.
export const wrong: number = bruhSvg();
export const all = [bruhGeometry, dither, checkPixels(["k"]), checkContacts([{ toe: [1, 2] }, {}]), vibrationPattern("select"), toRgb, semanticColors, THEME_RULES, toast, svgOf];
`,
    );
    // The card's fonts are Node's buffers, so an app that draws one has Node's types.
    writeFileSync(path.join(app, "card.ts"), 'import { cardSvg } from "@bruhs/theme/brand/card";\nexport const draw: Promise<string> | undefined = undefined as ReturnType<typeof cardSvg> | undefined;\n');
    const tsc = (file: string, ...args: string[]) => run(path.join(app, "node_modules/typescript/bin/tsc"), ["--noEmit", "--strict", "--noUncheckedIndexedAccess", "--target", "es2022", "--lib", "es2022,dom,dom.iterable", ...args, file], app);
    for (const how of [["--module", "nodenext"], ["--module", "esnext", "--moduleResolution", "bundler"]]) tsc("app.ts", "--types", "", ...how);
    link("@types/node", app);
    tsc("card.ts", "--types", "node", "--module", "nodenext");
  });

  test("runs each of its commands", () => {
    const names = Object.keys(manifest.bin);
    assert.equal(names.length, 6);
    // bruhs-theme-lint reads its own arguments, and its own tests hold what it says.
    for (const name of names.filter((command) => command !== "bruhs-theme-lint")) assert.match(run(path.join("node_modules/.bin", name), ["--help"], app), new RegExp(`^Usage: ${name} `), name);
    const bin = (name: string, ...args: string[]) => run(path.join("node_modules/.bin", name), args, app);
    writeFileSync(path.join(app, "page.html"), '<p class="text-body icon-copy">Saved</p>');
    bin("bruhs-theme-lint", "page.html");
    bin("bruhs-theme-fonts");
    assert.ok(existsSync(path.join(app, "public/fonts/extended/MonaspaceNeonVariable.woff2")));
    bin("bruhs-theme-tokens", "palette-ts", "src/theme/palette.ts");
    // The font files are read here, and there is only the one folder of them.
    bin("bruhs-theme-tokens", "fonts-css", "--check");
    bin("bruhs-theme-swift", "Sources/Tokens.swift");
    bin("bruhs-theme-lint-native", "Sources");
    const brand = ["public", "--name", "Domains", "--card", "Names worth keeping."];
    bin("bruhs-theme-brand", ...brand);
    bin("bruhs-theme-brand", ...brand, "--check");
  });

  test("compiles with Tailwind, icons and all", () => {
    writeFileSync(path.join(app, "app.css"), '@import "tailwindcss" source(none);\n@import "@bruhs/theme/styles/index.css";\n@source inline("text-h1 bg-canvas icon-copy icon-bruh/24");\n');
    run(path.join(app, "node_modules/@tailwindcss/cli/dist/index.mjs"), ["-i", "app.css", "-o", "out.css"], app);
    const css = readFileSync(path.join(app, "out.css"), "utf8");
    for (const rule of [".btn", ".text-h1", ".bg-canvas", ".icon-copy", ".icon-bruh\\/24"]) assert.ok(css.includes(`${rule} {`), `no rule for ${rule}`);
  });
});
