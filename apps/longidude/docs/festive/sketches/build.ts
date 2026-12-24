// Writes one page with the real scene inside it, and buttons for the holidays and the lands.
// Usage: node build.ts <out.html> christmas=Christmas plain="Any other day" [-- "durian 1=Durian Dunes" ...]
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
import tokens from "@bruhs/theme/tokens.json" with { type: "json" };

const here = import.meta.dirname;
const [out, ...rest] = process.argv.slice(2);
const cut = rest.indexOf("--");
const LANDS = ["bay=Pandan Bay", "durian 1=Durian Dunes", "dragonfruit 0=Dragonfruit Town", "blueberry 1=Blueberry Ice", "persimmon 0=Persimmon Canyon", "lychee 0=Lychee Volcano", "rambutan 1=Rambutan Reef", "longan 1=Longan Woods", "jackfruit 1=Jackfruit Ruins", "coconut 1=Coconut Storm", "starfruit 1=Starfruit Sky", "mangosteen 0=Mangosteen Night"];
const buttons = (kind: string, all: string[]) => all.map((each) => { const [is, name] = each.split("="); return `<button type="button" data-kind="${kind}" data-is="${is}">${name ?? is}</button>`; }).join("");
const { build } = (await import(pathToFileURL(createRequire(createRequire(import.meta.url).resolve("astro/package.json")).resolve("vite")).href)) as { build: (options: object) => Promise<{ output: { code: string }[] }[]> };
const [made] = await build({ configFile: false, root: here, logLevel: "error", build: { write: false, target: "esnext", lib: { entry: path.join(here, "scene.ts"), formats: ["es"], fileName: "scene" }, rolldownOptions: { output: { codeSplitting: false } } } });
const colors = Object.fromEntries(Object.entries(tokens.colors as Record<string, { hex: string }>).map(([key, { hex }]) => [key, hex]));
writeFileSync(out!, readFileSync(path.join(here, "scene.template.html"), "utf8")
	.replace("<!--HOLIDAYS-->", () => buttons("on", cut < 0 ? rest : rest.slice(0, cut)))
	.replace("<!--LANDS-->", () => buttons("view", cut < 0 ? LANDS : rest.slice(cut + 1)))
	.replace("/*PALETTE*/{}", () => JSON.stringify(colors))
	.replace("/*GAME*/", () => (made?.output[0]?.code ?? "").replaceAll("</script", "<\\/script")));
