import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

/**
 * Writes a generated file, making its folder if there is none, or with `check` leaves it alone and exits 1 when it differs from `content`, naming the
 * command that regenerates it.
 */
export function writeOrCheck(file: string, content: string, check: boolean, regenerate: string): void {
  if (!check) {
    try {
      mkdirSync(path.dirname(file), { recursive: true });
      writeFileSync(file, content);
    } catch (error) {
      console.error(`${file} can't be written: ${(error as Error).message}`);
      process.exit(1);
    }
    return;
  }
  let current: string | null = null;
  try {
    current = readFileSync(file, "utf8");
  } catch {}
  if (current !== content) {
    console.error(`${file} is out of date with the bruhs tokens. Run \`${regenerate}\` and commit it.`);
    process.exit(1);
  }
}
