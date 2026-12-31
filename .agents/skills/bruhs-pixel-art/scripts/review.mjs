import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { checkPixels } from "../../../../packages/ui/src/lib/pixel-art.ts";

const { values, positionals } = parseArgs({
  options: { "no-ink": { type: "boolean" } },
  allowPositionals: true,
});
if (positionals.length !== 1) {
  console.error("Usage: node review.mjs [--no-ink] grid.txt");
  process.exit(1);
}
const rows = readFileSync(positionals[0], "utf8").replace(/\r?\n$/, "").split(/\r?\n/);
const findings = checkPixels(rows, values["no-ink"] ? { ink: null } : {});
console.log(JSON.stringify({ width: rows[0].length, height: rows.length, findings }, null, 2));
