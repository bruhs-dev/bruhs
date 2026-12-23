// Writes a round's page with the fonts, palette and scenes inlined. Usage: node build.mjs 1-worlds
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
const root = new URL("../../../../packages/ui/", import.meta.url).pathname;
const tmp = mkdtempSync(path.join(tmpdir(), "worlds-"));
const font = (name) => {
	const out = path.join(tmp, `${name}.woff2`);
	execFileSync("pyftsubset", [`${root}fonts/Monaspace${name}Variable.woff2`, "--unicodes=U+20-7E,U+2019", "--flavor=woff2", `--output-file=${out}`]);
	return `@font-face{font-family:${name};src:url(data:font/woff2;base64,${readFileSync(out).toString("base64")});font-weight:200 800}`;
};
const css = readFileSync(`${root}src/styles/base.css`, "utf8");
const palette = Object.fromEntries([...css.matchAll(/--color-([a-z]+-(?:\d+|base|mouth|eye)):\s*(oklch\([^)]*\))/g)].map((m) => [m[1], m[2]]));
const round = process.argv[2];
const read = (name) => readFileSync(new URL(name, import.meta.url), "utf8");
writeFileSync(new URL(`${round}.html`, import.meta.url), read(`${round}.template.html`)
	.replace("/*FONTS*/", font("Krypton") + font("Neon"))
	.replace("/*PALETTE*/{}", JSON.stringify(palette))
	.replace("/*SCENES*/", () => read("dots.js") + read(`${round}.js`))
	.replace("/*MATCH*/", () => /^[34]/.test(round) ? execFileSync(new URL("../../../../node_modules/.pnpm/esbuild@0.27.0/node_modules/esbuild/bin/esbuild", import.meta.url).pathname, [new URL("../../src/game/match.ts", import.meta.url).pathname, "--bundle", "--minify", "--format=iife", "--global-name=Match"], { encoding: "utf8" }) : "")
	.replace(/\/\*ALSO (\S+)\*\//g, (_, name) => read(name)));
