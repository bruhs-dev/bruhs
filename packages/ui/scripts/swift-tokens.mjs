#!/usr/bin/env node
/**
 * bruhs-theme-swift — writes the bruhs tokens as a Swift file for native Mac apps: every colour
 * in Display P3, the semantic roles (src/lib/semantic.ts) as appearance-aware colours, and
 * the radius and motion tokens.
 *
 *   bruhs-theme-swift <output.swift>          write the file
 *   bruhs-theme-swift <output.swift> --check  fail if the file differs from the tokens
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readArguments } from "./lib/arguments.mjs";
import { load } from "./load.mjs";

const { words, flags, refuse } = readArguments({
  command: "bruhs-theme-swift",
  usage: `<output.swift> [--check]
  <output.swift>  the file to write
  --check         write nothing, and fail when the file differs from the tokens`,
  flags: { check: "flag" },
  most: 1,
});
const [output] = words;
const { check = false } = flags;
if (!output) refuse("it needs a file to write");

const { semanticColors } = await load("src/lib/semantic");
const { emitSwift } = await load("scripts/lib/emit-swift");
const { assertRolesExist } = await load("scripts/lib/roles");
const { readTheme } = await load("scripts/lib/theme");
const { writeOrCheck } = await load("scripts/lib/write");

const theme = readTheme();
assertRolesExist(theme);
// The hint runs from the folder this command was run in, so it names this script and the file from there.
const quoted = (text) => (/\s/.test(text) ? JSON.stringify(text) : text);
writeOrCheck(output, emitSwift(theme), check, `node ${quoted(path.relative(process.cwd(), fileURLToPath(import.meta.url)))} ${quoted(output)}`);
console.log(
  check
    ? `bruhs-theme-swift: ${output} matches the tokens`
    : `bruhs-theme-swift: wrote ${theme.colors.size} colours and ${Object.keys(semanticColors).length} roles to ${output}`,
);
