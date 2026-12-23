/**
 * Draws src/assets/worlds: the pictures the home page puts behind the Bruh. They're the products' own scenes, so
 * this takes them from the products: Longidude's and Outside's from this repo, and bruhs.ai's from its live site.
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
async function picture(name, html, { width, height, scale = 1 }) {
	const [page, shot] = [path.join(temporary, `${name}.html`), path.join(temporary, `${name}.png`)];
	writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>body{margin:0;overflow:hidden}</style>${html}`);
	await run(chrome, ["--headless=new", `--user-data-dir=${path.join(temporary, `chrome-${name}`)}`, "--hide-scrollbars", "--force-prefers-reduced-motion", `--force-device-scale-factor=${scale}`, `--window-size=${width},${height}`, "--virtual-time-budget=6000", `--screenshot=${shot}`, pathToFileURL(page).href], { timeout: 50_000 });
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

	/** bruhs.ai's sunset lake, without its words, and with more sky above it and more pines to its right. */
	async ai() {
		const site = await (await fetch("https://bruhs.ai/")).text();
		const sky = 330;
		const html = site
			.replace("<head>", '<head><base href="https://bruhs.ai/">')
			.replace("</body>", `<script>
				addEventListener("load", () => {
					const land = document.querySelector(".landscape");
					document.body.append(land);
					land.style.cssText = "position:fixed;inset:${sky}px auto auto 0;width:1280px;height:756px;z-index:9";
					const stars = document.createElement("canvas");
					[stars.width, stars.height] = [2560, ${sky * 2}];
					stars.style.cssText = "position:fixed;inset:0 auto auto 0;width:1280px;height:${sky}px;z-index:10";
					const ctx = stars.getContext("2d");
					let seed = 7;
					const roll = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
					ctx.fillStyle = "#ffd69a";
					for (let i = 0; i < 170; i++) { ctx.globalAlpha = 0.2 + 0.7 * roll(); ctx.beginPath(); ctx.arc(roll() * 2560, roll() * ${sky * 2}, 1 + roll() ** 2 * 2, 0, 7); ctx.fill(); }
					document.body.append(stars);
					for (const other of document.body.children) if (other !== land && other !== stars) other.style.display = "none";
				});
			</script></body>`);
		const shot = await picture("ai", html, { width: 1280, height: 756 + sky, scale: 2 });
		// The pines at its right edge are all but black, so the wood goes on as its own reflection, with some of the
		// same pines again over the join so it doesn't look like one.
		const lake = await shot.png().toBuffer();
		const { width, height } = await sharp(lake).metadata();
		const more = 300;
		const pines = await sharp(lake).extract({ left: width - more, top: 0, width: more, height }).flop().toBuffer();
		// Only the trees: it fades in below the sky, and out at its sides.
		const soft = `<svg xmlns="http://www.w3.org/2000/svg" width="${more + 50}" height="${height - 40}"><defs><linearGradient id="a" x2="0" y2="1"><stop offset=".59"/><stop offset=".67" stop-color="#fff"/></linearGradient><linearGradient id="b"><stop/><stop offset=".15" stop-color="#fff"/><stop offset=".85" stop-color="#fff"/><stop offset="1"/></linearGradient><mask id="m"><rect width="100%" height="100%" fill="url(#a)"/></mask><mask id="n"><rect width="100%" height="100%" fill="url(#b)"/></mask></defs><g mask="url(#m)"><rect width="100%" height="100%" mask="url(#n)"/></g></svg>`;
		const cover = await sharp(lake).extract({ left: width - more - 50, top: 0, width: more + 50, height: height - 40 })
			.ensureAlpha().composite([{ input: Buffer.from(soft), blend: "dest-in" }]).png().toBuffer();
		const wide = await sharp(lake).extend({ right: more }).composite([{ input: pines, left: width, top: 0 }, { input: cover, left: width - 50, top: 40, blend: "darken" }]).png().toBuffer();
		await sharp(wide).webp({ quality: 62, effort: 6 }).toFile(path.join(out, "ai.webp"));
	},
};

try {
	const asked = process.argv.slice(2);
	await Promise.all(Object.entries(worlds).filter(([name]) => !asked.length || asked.includes(name)).map(async ([name, draw]) => {
		await draw();
		console.log(`Drew ${name}. Look at it before you commit it.`);
	}));
} finally {
	rmSync(temporary, { recursive: true, force: true });
}
