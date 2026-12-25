import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const script = (name: string) => fileURLToPath(new URL(`../scripts/${name}`, import.meta.url));

/** Runs commands in an empty folder of their own, then removes it. */
function inFolder<T>(body: (run: (name: string, args: readonly string[]) => { status: number | null; stdout: string; stderr: string }, folder: string) => T): T {
  const folder = mkdtempSync(path.join(tmpdir(), "bruhs-theme-cli-"));
  try {
    return body((name, args) => {
      const { status, stdout, stderr } = spawnSync(process.execPath, [script(name), ...args], { cwd: folder, encoding: "utf8" });
      return { status, stdout, stderr };
    }, folder);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

/** Each command, its script, and arguments it accepts. bruhs-theme-lint reads its own and has its own tests. */
const COMMANDS = [
  ["bruhs-theme-brand", "brand.mjs", ["public", "--name", "Domains"]],
  ["bruhs-theme-fonts", "copy-fonts.mjs", ["public/fonts"]],
  ["bruhs-theme-lint-native", "lint-native.mjs", ["Sources"]],
  ["bruhs-theme-swift", "swift-tokens.mjs", ["Tokens.swift"]],
  ["bruhs-theme-tokens", "tokens.mjs", ["palette-ts", "palette.ts"]],
] as const;

test("every command says how it is used when asked, and does nothing else", () => {
  for (const [command, name, args] of COMMANDS) {
    for (const asked of [["--help"], ["-h"], [...args, "--help"]]) {
      inFolder((run, folder) => {
        const out = run(name, asked);
        const said = `${command} ${asked.join(" ")}`;
        assert.equal(out.status, 0, `${said}: ${out.stderr}`);
        assert.match(out.stdout, new RegExp(`^Usage: ${command} `), said);
        assert.match(out.stdout, /--help/, said);
        assert.equal(out.stderr, "", said);
        assert.deepEqual(readdirSync(folder), [], `${said} wrote something`);
      });
    }
  }
});

test("every command refuses a flag it doesn't have, names it and writes nothing", () => {
  // A mistyped --check used to write the files and pass, so a check in CI checked nothing.
  for (const [command, name, args] of COMMANDS) {
    for (const flags of [["--chekc"], ["--check", "--force"], ["-x"]]) {
      inFolder((run, folder) => {
        const out = run(name, [...args, ...flags]);
        const said = `${command} ${[...args, ...flags].join(" ")}`;
        // Only the commands that have a --check get past it to the next one.
        const named = flags.at(-1) === "--force" && (command === "bruhs-theme-fonts" || command === "bruhs-theme-lint-native") ? "--check" : flags.at(-1);
        assert.equal(out.status, 2, said);
        assert.match(out.stderr, new RegExp(`^${command}: .*${named}(?![\\w-])`), said);
        assert.match(out.stderr, new RegExp(`^Usage: ${command} `, "m"), said);
        assert.doesNotMatch(out.stderr, /^\s+at /m, `${said} shows a stack`);
        assert.deepEqual(readdirSync(folder), [], `${said} wrote something`);
      });
    }
  }
});

test("a command given more than it takes says so and writes nothing", () => {
  for (const [name, args, extra] of [["copy-fonts.mjs", ["one", "two"], "two"], ["swift-tokens.mjs", ["A.swift", "B.swift"], "B\\.swift"], ["tokens.mjs", ["json", "a.json", "b.json"], "b\\.json"], ["brand.mjs", ["public", "more", "--name", "Domains"], "more"]] as const) {
    inFolder((run, folder) => {
      const out = run(name, args);
      assert.equal(out.status, 2, `${name} ${args.join(" ")}`);
      assert.match(out.stderr, new RegExp(extra));
      assert.deepEqual(readdirSync(folder), []);
    });
  }
});

test("bruhs-theme-tokens names a target it doesn't have, and a file it needs", () => {
  inFolder((run) => {
    assert.match(run("tokens.mjs", ["palete-ts", "palette.ts"]).stderr, /^bruhs-theme-tokens: there is no target called palete-ts/);
    assert.match(run("tokens.mjs", ["palette-ts"]).stderr, /^bruhs-theme-tokens: palette-ts needs a file to write/);
  });
});

test("a folder that isn't there is one plain sentence", () => {
  inFolder((run, folder) => {
    const missing = run("lint-native.mjs", ["Sources"]);
    assert.equal(missing.status, 2);
    assert.equal(missing.stderr, "bruhs-theme-lint-native: there is no folder at Sources.\n");
    writeFileSync(path.join(folder, "Sources"), "");
    const file = run("lint-native.mjs", ["Sources"]);
    assert.equal(file.status, 2);
    assert.equal(file.stderr, "bruhs-theme-lint-native: Sources is a file, and a folder is needed.\n");
  });
});

test("an output's folder is made when it isn't there", () => {
  for (const [name, args] of [["tokens.mjs", ["palette-ts", "src/theme/palette.ts"]], ["swift-tokens.mjs", ["Sources/Theme/Tokens.swift"]]] as const) {
    inFolder((run, folder) => {
      const out = run(name, args);
      assert.equal(out.status, 0, out.stderr);
      assert.ok(readFileSync(path.join(folder, args[args.length - 1]), "utf8").length > 1000);
    });
  }
});

test("a place that can't be written is one plain sentence", () => {
  for (const [name, args] of [["tokens.mjs", ["palette-ts", "taken/palette.ts"]], ["swift-tokens.mjs", ["taken/Tokens.swift"]], ["copy-fonts.mjs", ["taken"]], ["brand.mjs", ["taken", "--name", "Domains"]]] as const) {
    inFolder((run, folder) => {
      writeFileSync(path.join(folder, "taken"), "");
      const out = run(name, args);
      assert.equal(out.status, 1, `${name}: ${out.stderr}`);
      assert.match(out.stderr, /taken\S* can't be written: /, name);
      assert.doesNotMatch(out.stderr, /^\s+at /m, `${name} shows a stack`);
    });
  }
});

test("bruhs-theme-tokens refuses a flag it doesn't know and writes nothing", () => {
  // A mistyped --check must not become the name of the file to write: the check would pass without checking.
  for (const args of [["json", "--chekc"], ["palette-ts", "palette.ts", "--chekc"], ["palette-ts", "--chekc", "--check"], ["swift", "--check"]]) {
    inFolder((run, folder) => {
      const out = run("tokens.mjs", args);
      assert.equal(out.status, 2, args.join(" "));
      assert.match(out.stderr, /^Usage: bruhs-theme-tokens/m, args.join(" "));
      assert.deepEqual(readdirSync(folder), [], args.join(" "));
    });
  }
});

test("bruhs-theme-tokens writes a named file, then checks it without changing it", () => {
  inFolder((run, folder) => {
    assert.equal(run("tokens.mjs", ["palette-ts", "palette.ts"]).status, 0);
    assert.deepEqual(readdirSync(folder), ["palette.ts"]);
    assert.equal(run("tokens.mjs", ["palette-ts", "palette.ts", "--check"]).status, 0);
    writeFileSync(path.join(folder, "palette.ts"), "stale\n");
    const drifted = run("tokens.mjs", ["palette-ts", "palette.ts", "--check"]);
    assert.equal(drifted.status, 1);
    assert.equal(readFileSync(path.join(folder, "palette.ts"), "utf8"), "stale\n");
  });
});

test("bruhs-theme-swift refuses a flag where the file belongs and writes nothing", () => {
  for (const args of [["--check"], ["--chekc"], ["Tokens.swift", "--chekc"]]) {
    inFolder((run, folder) => {
      const out = run("swift-tokens.mjs", args);
      assert.equal(out.status, 2, args.join(" "));
      assert.match(out.stderr, /^Usage: bruhs-theme-swift/m, args.join(" "));
      assert.deepEqual(readdirSync(folder), [], args.join(" "));
    });
  }
});

test("a drifted file's message names a command that puts it right, from the same folder", () => {
  for (const [name, args] of [["tokens.mjs", ["palette-ts", "palette.ts"]], ["swift-tokens.mjs", ["Tokens.swift"]]] as const) {
    inFolder((run, folder) => {
      const file = path.join(folder, args[args.length - 1]);
      writeFileSync(file, "stale\n");
      const drifted = run(name, [...args, "--check"]);
      assert.equal(drifted.status, 1, name);
      const hint = drifted.stderr.match(/Run `([^`]+)`/)?.[1];
      assert.ok(hint, `${name} names no command: ${drifted.stderr}`);
      assert.equal(spawnSync(hint, { cwd: folder, shell: true, encoding: "utf8" }).status, 0, `${name}: ${hint}`);
      assert.equal(run(name, [...args, "--check"]).status, 0, name);
    });
  }
});

/** A copy of the package in `folder`, with the token writers compiled into it and marked so a run of them shows. */
function copyOfPackage(folder: string): void {
  const pkg = fileURLToPath(new URL("..", import.meta.url));
  mkdirSync(folder, { recursive: true });
  for (const entry of ["package.json", "scripts", "src"]) cpSync(path.join(pkg, entry), path.join(folder, entry), { recursive: true });
  const compiled = spawnSync(path.join(pkg, "node_modules", ".bin", "tsc"), ["-p", "tsconfig.build.json", "--outDir", path.join(folder, "dist", "tokens")], { cwd: pkg, encoding: "utf8" });
  assert.equal(compiled.status, 0, `the token writers didn't compile: ${compiled.stdout}${compiled.stderr}`);
  const writer = path.join(folder, "dist", "tokens", "scripts", "lib", "write.js");
  writeFileSync(writer, `${readFileSync(writer, "utf8")}\nconsole.error("ran the compiled writers");\n`);
}

test("the commands run from an installed copy, where Node refuses the package's TypeScript", () => {
  // Under node_modules Node won't strip types, so an installed copy runs the writers compiled into dist/tokens.
  const pkg = fileURLToPath(new URL("..", import.meta.url));
  const manifest = JSON.parse(readFileSync(path.join(pkg, "package.json"), "utf8"));
  // Cleared first, so a writer whose source was removed isn't packed.
  assert.match(manifest.scripts.build, /rm -rf \.\/dist\/tokens && tsc -p tsconfig\.build\.json/, "the build doesn't compile the token writers afresh");
  assert.ok(manifest.files.includes("dist/"), "the compiled writers aren't packed");
  const root = mkdtempSync(path.join(tmpdir(), "bruhs-theme-installed-"));
  try {
    const installed = path.join(root, "node_modules", "@bruhs", "theme");
    copyOfPackage(installed);
    const run = (from: string, name: string, args: readonly string[]) => spawnSync(process.execPath, [path.join(from, "scripts", name), ...args], { cwd: root, encoding: "utf8" });
    for (const [name, args] of [["tokens.mjs", ["palette-ts", "palette.ts"]], ["tokens.mjs", ["json", "tokens.json"]], ["swift-tokens.mjs", ["Tokens.swift"]]] as const) {
      const file = path.join(root, args[args.length - 1]);
      const fromInstalled = run(installed, name, args);
      assert.equal(fromInstalled.status, 0, `${name} ${args.join(" ")} from an installed copy: ${fromInstalled.stderr}`);
      assert.match(fromInstalled.stderr, /ran the compiled writers/, `${name} didn't run the compiled writers from an installed copy`);
      // The checkout's own writers agree with what the installed copy wrote.
      const fromCheckout = run(pkg, name, [...args, "--check"]);
      assert.equal(fromCheckout.status, 0, `${name} ${args.join(" ")} wrote something else from an installed copy`);
      assert.doesNotMatch(fromCheckout.stderr, /ran the compiled writers/);
      assert.ok(readFileSync(file, "utf8").length > 1000, `${name} wrote almost nothing`);
    }
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("bruhs-theme-brand checks an app from an installed copy, with the compiled generator and no renderer", () => {
  const pkg = fileURLToPath(new URL("..", import.meta.url));
  const root = mkdtempSync(path.join(tmpdir(), "bruhs-theme-installed-brand-"));
  try {
    const installed = path.join(root, "node_modules", "@bruhs", "theme");
    copyOfPackage(installed);
    const generator = path.join(installed, "dist", "tokens", "scripts", "lib", "brand-files.js");
    writeFileSync(generator, `${readFileSync(generator, "utf8")}\nconsole.error("ran the compiled generator");\n`);
    const args = [path.join(root, "public"), "--name", "Domains", "--logos"];
    // The checkout writes, with its renderer. The installed copy has none beside it, and checks.
    const wrote = spawnSync(process.execPath, [path.join(pkg, "scripts", "brand.mjs"), ...args], { cwd: root, encoding: "utf8" });
    assert.equal(wrote.status, 0, wrote.stderr);
    const checked = spawnSync(process.execPath, [path.join(installed, "scripts", "brand.mjs"), ...args, "--check"], { cwd: root, encoding: "utf8" });
    assert.equal(checked.status, 0, checked.stderr);
    assert.match(checked.stderr, /ran the compiled generator/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("a checkout never runs a compiled copy, which may be older than its sources", () => {
  // A Node that can't run TypeScript must stop here, not write from whatever an earlier build left in dist/tokens.
  const root = mkdtempSync(path.join(tmpdir(), "bruhs-theme-checkout-"));
  try {
    const checkout = path.join(root, "theme");
    copyOfPackage(checkout);
    for (const [name, args] of [["tokens.mjs", ["palette-ts", "palette.ts"]], ["swift-tokens.mjs", ["Tokens.swift"]]] as const) {
      const out = spawnSync(process.execPath, ["--no-strip-types", path.join(checkout, "scripts", name), ...args], { cwd: root, encoding: "utf8" });
      assert.notEqual(out.status, 0, `${name} ran without its sources`);
      assert.doesNotMatch(out.stderr, /ran the compiled writers/, `${name} ran a compiled copy in a checkout`);
      assert.deepEqual(readdirSync(root), ["theme"], `${name} wrote a file`);
    }
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("publishing is refused to anything but pnpm, in a sentence", () => {
  // The manifest a package ships takes its exports from publishConfig.exports. pnpm puts them in place and npm does
  // not: npm would publish a package whose modules are TypeScript, which Node won't load once it is installed.
  const { scripts } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.match(scripts.prepublishOnly, /^node scripts\/only-pnpm\.mjs && /, "publishing builds before it asks what is publishing");
  const as = (agent: string | undefined) => {
    const env = { ...process.env };
    delete env.npm_config_user_agent;
    if (agent) env.npm_config_user_agent = agent;
    return spawnSync(process.execPath, [script("only-pnpm.mjs")], { env, encoding: "utf8" });
  };
  assert.equal(as("pnpm/12.30.1 npm/? node/v26.13.0 darwin arm64").status, 0);
  for (const agent of ["npm/11.20.0 node/v26.13.0 darwin arm64 workspaces/false", "yarn/4.9.0 npm/? node/v26.13.0", undefined]) {
    const refused = as(agent);
    assert.equal(refused.status, 1, agent);
    assert.match(refused.stderr, /^Publish @bruhs\/theme with `pnpm publish`\./, agent);
  }
});
