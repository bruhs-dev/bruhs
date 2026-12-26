/**
 * Draws src/assets/worlds: the pictures the home page puts behind the Bruh. They're the products' own scenes, so
 * this takes them from the products: Longidude's and Outside's from this repo, and bruhs.ai's from its own on GitHub.
 * Look at them before committing them. The face's place in each one is written down in src/lib/worlds.ts.
 *
 *   node scripts/worlds.mjs
 *   node scripts/worlds.mjs longidude outside
 *   CHROME=/path/to/chrome node scripts/worlds.mjs
 */
import { execFile } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import tokens from "@bruhs/theme/tokens.json" with { type: "json" };
import sharp from "sharp";

const run = promisify(execFile);
const apps = path.join(import.meta.dirname, "../..");
const out = path.join(import.meta.dirname, "../src/assets/worlds");
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const inks = Object.fromEntries(Object.entries(tokens.colors).map(([name, { hex }]) => [name, hex]));
const temporary = mkdtempSync(path.join(tmpdir(), "bruhs-worlds-"));

/** One script file out of an entry and everything it imports. Vite comes with Astro. */
async function bundle(name, code) {
	const { build } = await import(pathToFileURL(createRequire(createRequire(import.meta.url).resolve("astro/package.json")).resolve("vite")).href);
	const entry = path.join(temporary, `${name}.ts`);
	writeFileSync(entry, code);
	const [made] = await build({ configFile: false, root: apps, logLevel: "error", build: { write: false, target: "esnext", lib: { entry, formats: ["es"], fileName: name }, rolldownOptions: { output: { codeSplitting: false } } } });
	return made.output[0].code;
}

/** What Chrome shows of a page, as a picture. */
async function picture(name, html, { width, height }) {
	const [page, shot] = [path.join(temporary, `${name}.html`), path.join(temporary, `${name}.png`)];
	writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>body{margin:0;overflow:hidden}</style>${html}`);
	await run(chrome, ["--headless=new", `--user-data-dir=${path.join(temporary, `chrome-${name}`)}`, "--hide-scrollbars", "--force-prefers-reduced-motion", "--force-device-scale-factor=1", `--window-size=${width},${height}`, "--virtual-time-budget=6000", `--screenshot=${shot}`, pathToFileURL(page).href], { timeout: 120_000 });
	return sharp(shot);
}

const script = (code) => `<script type="module">${code.replaceAll("</script", "<\\/script")}</script>`;

const worlds = {
	/** The Bruh on his raft in Pandan Bay, before a word is typed. One pixel here is one of the scene's. */
	async longidude() {
		const src = path.join(apps, "longidude/src/world");
		// It runs on a clock and a roll of the dice of its own, so the same scene always gives the same picture.
		const code = await bundle("longidude", `
			let [now, seed] = [0, 1];
			let next: FrameRequestCallback | null = null;
			performance.now = () => now;
			Math.random = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
			window.requestAnimationFrame = (draw) => { next = draw; return 1; };
			const run = (long: number) => { for (const end = now + long; now < end; ) { now += 1000 / 60; next?.(now); } };
			import { dress } from ${JSON.stringify(path.join(src, "ink.ts"))};
			dress(${JSON.stringify(inks)});
			const { launch } = await import(${JSON.stringify(path.join(src, "voyage.ts"))});
			const canvas = document.querySelector("canvas")!;
			const scene = launch(canvas, { at() {}, entered() {}, arrived() {} });
			scene.fit({ width: 480, height: 366, head: 8 });
			canvas.style.cssText = "display:block;transform-origin:0 0;image-rendering:pixelated";
			canvas.style.scale = String(480 / canvas.getBoundingClientRect().width);
			scene.lay("east", 0, 700);
			scene.ask(0);
			run(2600);
		`);
		const shot = await picture("longidude", `<canvas></canvas>${script(code)}`, { width: 480, height: 366 });
		const whole = await shot.resize(240, 183, { kernel: "nearest" }).png().toBuffer();
		await sharp(whole).png({ palette: true, compressionLevel: 9 }).toFile(path.join(out, "longidude.png"));
	},

	/** Outside's town at night, with more of its grass below. One pixel here is one of the scene's. */
	async outside() {
		const code = await bundle("outside", `export { sceneShapes } from ${JSON.stringify(path.join(apps, "outside/src/pixel/scene.ts"))};`);
		const file = path.join(temporary, "outside.mjs");
		writeFileSync(file, code);
		const { sceneShapes } = await import(pathToFileURL(file).href);
		const shapes = sceneShapes({ biome: "town", skin: "original", night: true, frame: 0, working: false, walking: false });
		const paths = shapes.map(({ fill, d, transform = "" }) => `<path fill="${fill}" d="${d}" transform="${transform}"/>`).join("");
		const scene = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="60" shape-rendering="crispEdges"><rect width="96" height="60" fill="${inks["pandan-500"]}"/>${paths}</svg>`))
			.png().toBuffer();
		// The scene stops soon after the Bruh's shadow, so its last rows of flowers come again below, the other way round.
		const flowers = await sharp(scene).extract({ left: 0, top: 41, width: 96, height: 7 }).flop().toBuffer();
		await sharp(scene).composite([{ input: flowers, left: 0, top: 49 }]).png({ palette: true, compressionLevel: 9 }).toFile(path.join(out, "outside.png"));
	},

	/** bruhs.ai's house, cut open, by day and by night, with more sky and lawn round it than the site has. One pixel here is one of the scene's. */
	async ai() {
		// Its site goes out from main, so what's there is what's live.
		const repo = path.join(temporary, "bruhs-ai");
		await run("git", ["clone", "--quiet", "--depth=1", "--filter=blob:none", "--sparse", "https://github.com/bruhs-dev/bruhs-ai.git", repo]);
		await run("git", ["-C", repo, "sparse-checkout", "set", "site/src/pixel"]);
		const from = (name) => JSON.stringify(path.join(repo, "site/src/pixel", `${name}.ts`));
		const [width, height] = [1780, 1340];
		const code = await bundle("ai", `
			import { House } from ${from("house")};
			import { col, inks } from ${from("ink")};
			import { outdoors } from ${from("outdoors")};
			import { bands, dimmer } from ${from("stage")};
			// The clock in the attic tells the time. Here it's always ten past ten, so the same scene always gives the same picture.
			globalThis.Date = class extends Date { constructor() { super(2026, 6, 15, 10, 10); } } as DateConstructor;
			const day = { holiday: null, season: "summer", moon: 0.5, year: 2027 } as const;
			// The clouds drift as the scene's own clock runs. At 370 they're clear of the dots at the stage's edge in most windows.
			const [w, h, cx, cy, clock] = [${width}, ${height}, 1160, 756, 370];
			const canvas = document.querySelector("canvas")!;
			const late = Number(canvas.dataset.late) as 0 | 1;
			[canvas.width, canvas.height] = [w, h];
			const g = canvas.getContext("2d")!;
			const around = outdoors({ w, h, ground: cy + 152, cx, half: 108, wide: true, light: [cx - 330, cy - 330] }, day);
			const house = new House(day);
			house.open = 1;
			// The lawn dips a pixel below the hills in places. This is the grass that shows there.
			g.fillStyle = late ? dimmer(col("pandan-300")) : col("pandan-300");
			g.fillRect(0, 0, w, h);
			around.back(g, late, clock);
			house.paint(g, cx, cy, late, clock);
			around.front(g, late, clock);
			// The site shows far less lawn than this, and its last green is flat. By day it goes on darkening here.
			if (!late) g.drawImage(bands(w, h - cy - 200, inks("pandan-800", "pandan-800+pandan-900", "pandan-900", "pandan-900+pandan-950")), 0, cy + 200);
		`);
		for (const [late, name] of ["ai-day", "ai-night"].entries()) {
			const shot = await picture(name, `<canvas data-late="${late}"></canvas>${script(code)}`, { width, height });
			// The night has a few more colors than a PNG's palette can hold.
			await shot.webp({ lossless: true, effort: 6 }).toFile(path.join(out, `${name}.webp`));
		}
	},
};

try {
	const asked = process.argv.slice(2);
	// All of them finish before the folder goes, since Chrome writes there.
	const drawn = await Promise.allSettled(Object.entries(worlds).filter(([name]) => !asked.length || asked.includes(name)).map(async ([name, draw]) => {
		await draw();
		console.log(`Drew ${name}. Look at it before you commit it.`);
	}));
	for (const { reason } of drawn) {
		if (!reason) continue;
		console.error(reason);
		process.exitCode = 1;
	}
} finally {
	rmSync(temporary, { recursive: true, force: true });
}
