// Writes 5-pixel-gap.html, with everything it needs inside it. Usage: node build-pixel.ts
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import tokens from "@bruhs/theme/tokens.json" with { type: "json" };
import { days } from "../../src/data/days.ts";
import { fitting } from "../../src/data/list.ts";
import { lists } from "../../src/data/lists/index.ts";
import { parse, question } from "../../src/data/question.ts";
import { size } from "../../src/game/letters.ts";

const here = import.meta.dirname;
const repo = path.join(here, "../../../..");
const tmp = mkdtempSync(path.join(tmpdir(), "pixel-"));
const font = (name: string, file: string, weight: string) => {
	const out = path.join(tmp, `${name}.woff2`);
	execFileSync("pyftsubset", [path.join(repo, file), "--unicodes=U+20-7E,U+2019", "--flavor=woff2", `--output-file=${out}`]);
	return `@font-face{font-family:${name};src:url(data:font/woff2;base64,${readFileSync(out).toString("base64")});font-weight:${weight}}`;
};
/** The example given to someone who skips scores at least this much. */
const PASS = 60;
/** Picked by hand where the plainest name isn't the first to mind. */
const TIPS: Record<string, string> = { "long animals": "Rhinoceros", "long clothes feet": "Wellington boot" };
const rounds = days[0]!.map((id) => {
	const { long, list, twist } = parse(id);
	const pick = long ? Math.max : Math.min;
	const entries = fitting(lists[list]!, twist);
	const sizes = entries.flatMap(({ names }) => { const of = names.filter((name) => long || !name.short).map(({ name }) => size(name)); return of.length ? [pick(...of)] : []; });
	const points = (letters: number) => 100 - (100 * sizes.filter((s) => (long ? s > letters : s < letters)).length) / sizes.length;
	const lengths = [...new Set(sizes)].sort((a, b) => (long ? a - b : b - a));
	const need = lengths.find((letters) => points(letters) >= PASS)!;
	const known = entries.filter(({ names }) => names.some((name) => name.known && (long || !name.short) && (long ? size(name.name) >= need : size(name.name) <= need)));
	console.log(`${id}: ${need} letters scores 60, reached by ${known.length} well known names, such as ${known.slice(0, 5).map(({ names }) => names[0].name).join(", ")}`);
	// The well known name that gets there by the least, and the plainest of those.
	const over = (name: string) => Math.abs(size(name) - need);
	const names = known.flatMap((entry) => entry.names.filter((name) => name.known && (long ? size(name.name) >= need : size(name.name) <= need)).map(({ name }) => name));
	const tip = names.sort((a, b) => over(a) - over(b) || a.split(" ").length - b.split(" ").length).find((name) => !TIPS[id] || name === TIPS[id])!;
	console.log(`   tip: ${tip}`);
	// What the ranking list can show: the three best of all, and every well known name.
	const best = entries.flatMap(({ names }) => { const of = names.filter((name) => long || !name.short).sort((a, b) => (long ? size(b.name) - size(a.name) : size(a.name) - size(b.name))); return of[0] ? [{ name: of[0].name, known: of[0].known }] : []; }).sort((a, b) => (long ? size(b.name) - size(a.name) : size(a.name) - size(b.name)) || Number(b.known ?? 0) - Number(a.known ?? 0));
	return { tip, question: question(id, lists), sizes, ranked: best.filter(({ known }, place) => known || place < 3).map(({ name }) => name) };
});
const colors = Object.fromEntries(Object.entries(tokens.colors as Record<string, { hex: string }>).map(([name, { hex }]) => [name, hex]));
const game = execFileSync(path.join(repo, "node_modules/.pnpm/esbuild@0.27.0/node_modules/esbuild/bin/esbuild"), [path.join(here, "5-pixel-gap.ts"), "--bundle", "--minify", "--format=esm"], { encoding: "utf8" });
const page = readFileSync(path.join(here, "5-pixel-gap.template.html"), "utf8")
	.replace("/*FONTS*/", () => font("Neon", "packages/ui/fonts/MonaspaceNeonVariable.woff2", "200 800") + font("Pixel", "apps/outside/assets/fonts/PixelifySans-Bold.ttf", "400 700"))
	.replace("/*VARS*/", () => Object.entries(colors).map(([name, hex]) => `--${name}:${hex}`).join(";") + ";")
	.replace("/*PALETTE*/{}", () => JSON.stringify(colors))
	.replace("/*ROUNDS*/[]", () => JSON.stringify(rounds).replaceAll("<", "\\u003c"))
	.replace("/*GAME*/", () => game.replaceAll("</script", "<\\/script"));
writeFileSync(path.join(here, "5-pixel-gap.html"), page);
console.log(`5-pixel-gap.html ${Math.round(page.length / 1024)} KB`);
