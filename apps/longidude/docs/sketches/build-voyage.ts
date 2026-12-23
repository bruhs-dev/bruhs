// Writes a voyage sketch's page, with everything it needs inside it. Usage: node build-voyage.ts [6|7]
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
const name = `${process.argv[2] ?? 7}-voyage`;
const repo = path.join(here, "../../../..");
const tmp = mkdtempSync(path.join(tmpdir(), "pixel-"));
const font = (name: string, file: string, weight: string) => {
	const out = path.join(tmp, `${name}.woff2`);
	execFileSync("pyftsubset", [path.join(repo, file), "--unicodes=U+20-7E,U+B0,U+2019", "--flavor=woff2", `--output-file=${out}`]);
	return `@font-face{font-family:${name};src:url(data:font/woff2;base64,${readFileSync(out).toString("base64")});font-weight:${weight}}`;
};
/** Two games of six. The first two days hold six of each kind. */
const round = (id: string) => {
	const { long, list, twist } = parse(id);
	const better = (a: string, b: string) => (long ? size(b) - size(a) : size(a) - size(b));
	const usable = fitting(lists[list]!, twist).map(({ names }) => names.filter((name) => long || !name.short)).filter((names) => names.length);
	const sizes = usable.map((names) => names.map(({ name }) => size(name)).reduce((a, b) => (long ? Math.max(a, b) : Math.min(a, b))));
	// What the card can show: the best of all, and the best of every well known answer's well known names.
	const top = usable.flat().sort((a, b) => better(a.name, b.name) || Number(b.known ?? 0) - Number(a.known ?? 0))[0]!.name;
	const known = usable.flatMap((names) => names.filter((name) => name.known).sort((a, b) => better(a.name, b.name))[0]?.name ?? []);
	return { question: question(id, lists), sizes, ranked: [...new Set([top, ...known])] };
};
const ids = days.slice(0, 2).flat();
const games = { long: ids.filter((id) => id.startsWith("long")).map(round), short: ids.filter((id) => id.startsWith("short")).map(round) };
const colors = Object.fromEntries(Object.entries(tokens.colors as Record<string, { hex: string }>).map(([name, { hex }]) => [name, hex]));
const game = execFileSync(path.join(repo, "node_modules/.pnpm/esbuild@0.27.0/node_modules/esbuild/bin/esbuild"), [path.join(here, `${name}.ts`), "--bundle", "--minify", "--format=esm"], { encoding: "utf8" });
const page = readFileSync(path.join(here, "6-voyage.template.html"), "utf8")
	.replace("/*FONTS*/", () => font("Neon", "packages/ui/fonts/MonaspaceNeonVariable.woff2", "200 800") + font("Pixel", "apps/outside/assets/fonts/PixelifySans-Bold.ttf", "400 700"))
	.replace("/*VARS*/", () => Object.entries(colors).map(([name, hex]) => `--${name}:${hex}`).join(";") + ";")
	.replace("/*PALETTE*/{}", () => JSON.stringify(colors))
	.replace("/*GAMES*/{}", () => JSON.stringify(games).replaceAll("<", "\\u003c"))
	.replace("/*GAME*/", () => game.replaceAll("</script", "<\\/script"));
writeFileSync(path.join(here, `${name}.html`), page);
console.log(`${name}.html ${Math.round(page.length / 1024)} KB`);
