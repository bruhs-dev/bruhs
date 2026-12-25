/**
 * Where the package's font files are. A checkout keeps them in fonts/, and the build copies them to dist/fonts, beside
 * the compiled stylesheet that loads them from there. A published copy has that second folder alone: the files are
 * most of what the package weighs, and one copy serves both.
 */
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

/** @returns {string} */
export function fontsFolder() {
  const [own, built] = ["../../fonts", "../../dist/fonts"].map((folder) => fileURLToPath(new URL(folder, import.meta.url)));
  return existsSync(own) ? own : built;
}
