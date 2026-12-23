/**
 * Draws public/card.png, the picture beside a shared link: the raft in Pandan Bay with the game's name on its sails.
 * It's the real scene, which needs WebGL, so this takes a picture of it in Chrome. Look at it before committing it.
 *
 *   node scripts/card.ts
 *   CHROME=/path/to/chrome node scripts/card.ts
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import tokens from "@bruhs/theme/tokens.json" with { type: "json" };

const [WIDTH, HEIGHT] = [1200, 630];
/** Each of the scene's pixels is five of the card's, so the sails can be read in a small preview. */
const BIG = 5;
/** Milliseconds after the raft sets sail: every sail is full, and still white. */
const SHOT = 480;

const app = path.join(import.meta.dirname, "..");
const chrome = process.env["CHROME"] ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const inks = Object.fromEntries(Object.entries(tokens.colors).map(([name, { hex }]) => [name, hex]));
const temporary = mkdtempSync(path.join(tmpdir(), "longidude-card-"));

try {
	// The scene is drawn at two CSS pixels to one of its own. What's below the card's edge is only more sea.
	const entry = path.join(temporary, "card.ts");
	// It runs on a clock and a roll of the dice of its own, so the same scene always gives the same card.
	writeFileSync(entry, `
		let [now, seed] = [0, 1];
		let next: FrameRequestCallback | null = null;
		performance.now = () => now;
		Math.random = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
		window.requestAnimationFrame = (draw) => { next = draw; return 1; };
		const run = (long: number) => { for (const end = now + long; now < end; ) { now += 1000 / 60; next?.(now); } };
		import { dress } from ${JSON.stringify(path.join(app, "src/world/ink.ts"))};
		dress(${JSON.stringify(inks)});
		const { launch } = await import(${JSON.stringify(path.join(app, "src/world/voyage.ts"))});
		const canvas = document.querySelector("canvas")!;
		const scene = launch(canvas, { at() {}, entered() {}, arrived() {} });
		scene.fit({ width: ${(WIDTH / BIG) * 2}, height: 366, head: 8 });
		canvas.style.cssText = "display:block;transform-origin:0 0;image-rendering:pixelated";
		canvas.style.scale = String(${WIDTH} / canvas.getBoundingClientRect().width);
		// From the start of any course.
		scene.lay("east", 0, 700);
		scene.ask(0);
		scene.type("Longidude");
		run(1500);
		scene.sail("Longidude", 45);
		run(${SHOT});
	`);
	// Vite comes with Astro.
	const { build } = (await import(pathToFileURL(createRequire(createRequire(import.meta.url).resolve("astro/package.json")).resolve("vite")).href)) as { build: (options: object) => Promise<{ output: { code: string }[] }[]> };
	const [made] = await build({ configFile: false, root: app, logLevel: "error", build: { write: false, target: "esnext", lib: { entry, formats: ["es"], fileName: "card" }, rolldownOptions: { output: { codeSplitting: false } } } });
	const code = made?.output[0]?.code ?? "";
	const page = path.join(temporary, "card.html");
	writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>body{margin:0;overflow:hidden}</style><canvas></canvas><script type="module">${code.replaceAll("</script", "<\\/script")}</script>`);
	const card = path.join(app, "public/card.png");
	execFileSync(chrome, ["--headless=new", `--user-data-dir=${path.join(temporary, "chrome")}`, "--hide-scrollbars", "--force-device-scale-factor=1", `--window-size=${WIDTH},${HEIGHT}`, "--virtual-time-budget=4000", `--screenshot=${card}`, pathToFileURL(page).href], { stdio: "ignore", timeout: 40_000 });
	console.log("Drew public/card.png. Look at it before you commit it.");
} finally {
	rmSync(temporary, { recursive: true, force: true });
}
