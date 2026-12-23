// Writes a page for the start screen and map, with everything it needs inside it.
// Usage: node build-start.ts [8-start-and-map|9-planet]
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import tokens from "@bruhs/theme/tokens.json" with { type: "json" };

const here = import.meta.dirname;
const name = process.argv[2] ?? "8-start-and-map";
const repo = path.join(here, "../../../..");
const tmp = mkdtempSync(path.join(tmpdir(), "pixel-"));
const face = (family: string, file: string, weight: string) => `@font-face{font-family:${family};src:url(data:font/woff2;base64,${readFileSync(file).toString("base64")});font-weight:${weight}}`;
const small = path.join(tmp, "neon.woff2");
execFileSync("pyftsubset", [path.join(repo, "packages/ui/fonts/MonaspaceNeonVariable.woff2"), "--unicodes=U+20-7E,U+B0,U+2019", "--flavor=woff2", `--output-file=${small}`]);
const colors = Object.fromEntries(Object.entries(tokens.colors as Record<string, { hex: string }>).map(([key, { hex }]) => [key, hex]));
const game = execFileSync(path.join(repo, "node_modules/.pnpm/esbuild@0.27.0/node_modules/esbuild/bin/esbuild"), [path.join(here, `${name}.ts`), "--bundle", "--minify", "--format=esm"], { encoding: "utf8" });
const one = `<div class="foot">
	<div class="words">
		<button type="button" data-word="west" aria-label="Sail west"><canvas aria-hidden="true"></canvas><b data-line="west"></b></button>
		<button type="button" data-word="east" aria-label="Sail east"><canvas aria-hidden="true"></canvas><b data-line="east"></b></button>
	</div>
	<div class="shelf">
		<button type="button"><canvas class="globe" data-globe aria-hidden="true"></canvas>Map</button>
		<p data-day></p>
		<button type="button" data-past><canvas class="crate" data-crate aria-hidden="true"></canvas>Past days</button>
	</div>
	<p class="by">by <u style="margin:0">bruhs</u><u>Credits</u></p>
</div>`;
const page = readFileSync(path.join(here, `${name}.template.html`), "utf8")
	.replace("/*FONTS*/", () => face("Neon", small, "200 800") + face("Pixel", path.join(here, "../../src/fonts/pixelify-sans-bold.woff2"), "400 700"))
	.replace("/*VARS*/", () => `${Object.entries(colors).map(([key, hex]) => `--${key}:${hex}`).join(";")};`)
	.replaceAll("<!--ONE-->", () => one)
	.replace("/*PALETTE*/{}", () => JSON.stringify(colors))
	.replace("/*GAME*/", () => game.replaceAll("</script", "<\\/script"));
writeFileSync(path.join(here, `${name}.html`), page);
console.log(`${name}.html ${Math.round(page.length / 1024)} KB`);
