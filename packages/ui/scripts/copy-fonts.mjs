#!/usr/bin/env node
// Copy the Monaspace fonts that @bruhs/theme's @font-face rules load from /fonts/* into
// an app's public directory. Usage: bruhs-theme-fonts [folder] (default public/fonts).
// Folders are copied too: fonts/extended holds the files a page fetches only for a character
// the main ones lack. A file that is already there, byte for byte, is left alone, so it is
// cheap to run before every dev server and build.

import { copyFileSync, mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fail, readArguments } from "./lib/arguments.mjs";
import { fontsFolder } from "./lib/fonts-folder.mjs";

const command = "bruhs-theme-fonts";
const { words } = readArguments({ command, usage: "[folder]\n  [folder]    where the fonts go (default: public/fonts)", most: 1 });
const named = words[0] ?? "public/fonts";
const source = fontsFolder();
const target = path.resolve(named);

/** The package's own record of where each file came from. An app has no use for it. */
const NOT_COPIED = new Set(["SOURCES.json"]);

/** Whether the file is already there. A file of the same size can still be another release's, or a copy cut short. */
function isSame(file, size, destination) {
  if (statSync(destination, { throwIfNoEntry: false })?.size !== size) return false;
  return readFileSync(file).equals(readFileSync(destination));
}

let copied = 0;
function copy(from, to) {
  mkdirSync(to, { recursive: true });
  for (const name of readdirSync(from)) {
    if (NOT_COPIED.has(name)) continue;
    const file = path.join(from, name);
    const destination = path.join(to, name);
    const found = statSync(file);
    if (found.isDirectory()) {
      copy(file, destination);
      continue;
    }
    if (isSame(file, found.size, destination)) continue;
    copyFileSync(file, destination);
    copied += 1;
  }
}

try {
  copy(source, target);
} catch (error) {
  fail(command, `${named} can't be written: ${error.message}`);
}
if (copied > 0) {
  console.log(`bruhs-theme-fonts: copied ${copied} file(s) to ${path.relative(process.cwd(), target) || "."}`);
}
