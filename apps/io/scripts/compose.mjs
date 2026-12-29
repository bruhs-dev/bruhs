// Copies each built bruhs.io game into apps/io/dist/<slug> so one static origin serves the hub and every game.
import { cpSync, existsSync, rmSync } from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "../../..");
const out = path.join(import.meta.dirname, "../dist");

const GAMES = [
  { name: "longidude", from: path.join(root, "apps/longidude/dist/longidude") },
  { name: "orchard", from: path.join(root, "apps/orchard/dist/orchard") },
  { name: "rollcall", from: path.join(root, "apps/rollcall/dist/rollcall") },
];

for (const { name, from } of GAMES) {
  if (!existsSync(from)) {
    throw new Error(`Missing built game output at ${from}. Run pnpm --filter ${name} build first.`);
  }
  const dest = path.join(out, name);
  rmSync(dest, { recursive: true, force: true });
  cpSync(from, dest, { recursive: true });
  console.log(`Composed /${name} into ${dest}`);
}
