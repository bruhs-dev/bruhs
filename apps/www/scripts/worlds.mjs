/**
 * Draws the homepage scenes in src/assets/worlds using the products' own artwork.
 * Create Bruh, bruhs.io and Outside live in this repo. The bruhs.ai scene comes from its GitHub repo.
 * Look at them before committing them. The face's place in each one is written down in src/lib/worlds.ts.
 *
 *   node scripts/worlds.mjs
 *   node scripts/worlds.mjs io outside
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
async function picture(name, html, { width, height, transparent = false }) {
	const [page, shot] = [path.join(temporary, `${name}.html`), path.join(temporary, `${name}.png`)];
	writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>body{margin:0;overflow:hidden}</style>${html}`);
	await run(chrome, [
		"--headless=new", `--user-data-dir=${path.join(temporary, `chrome-${name}`)}`, "--hide-scrollbars",
		...(transparent ? ["--default-background-color=00000000"] : []),
		"--force-prefers-reduced-motion", "--force-device-scale-factor=1", `--window-size=${width},${height}`,
		"--virtual-time-budget=6000", `--screenshot=${shot}`, pathToFileURL(page).href,
	], { timeout: 120_000 });
	return sharp(shot);
}

const script = (code) => `<script type="module">${code.replaceAll("</script", "<\\/script")}</script>`;

const worlds = {
	/** Use the same preset and accessories as the editor. Both faces occupy the middle half of their image. */
	async create() {
		const { avatar, hat, detail } = await import("../../create/src/lib/vector.js");
		const { initial, hatColor } = await import("../../create/src/lib/model.js");
		const { propose, presets } = await import("../../create/src/lib/guide.js");
		const [, look] = presets.find(([name]) => name === "Frog scout");
		const { draft } = propose(initial(), JSON.stringify(look));
		const svg = (width, height, view, art) => `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${view}">${art}</svg>\n`;
		writeFileSync(path.join(out, "create-og.svg"), svg(1200, 1200, "-300 -300 1200 1200", avatar(draft, new Map())));

		// Render at the editor's native 36 pixels per face, preserving the transparent corners.
		const code = await bundle("create", `
			import { art } from ${JSON.stringify(path.join(apps, "create/src/lib/pixel.js"))};
			document.querySelector("svg")!.innerHTML = art(${JSON.stringify(draft)}, new Map());
		`);
		const shot = await picture("create", svg(72, 72, "-300 -300 1200 1200", "") + script(code), { width: 72, height: 72, transparent: true });
		await shot.png({ palette: true }).toFile(path.join(out, "create-pixel.png"));

		// Scatter the wardrobe around the face's origin. Even the short phone crop gets a hat on either side.
		const place = (x, y, angle, size, art, cx = 300, cy = 0) =>
			`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size}) translate(${-cx} ${-cy})">${art}</g>`;
		const wardrobe = [
			place(-520, -346, -16, 0.46, hat(1, hatColor[1])),
			place(475, -380, 16, 0.54, hat(3, hatColor[3])),
			place(-565, 180, 13, 0.5, detail(4, inks["mangosteen-400"]), 300, 250),
			place(545, 132, -13, 0.47, hat(6, hatColor[6])),
			place(-240, -950, 11, 0.48, hat(4, hatColor[4]), 300, 185),
			place(290, -870, -8, 0.57, hat(7, hatColor[7]), 300, -90),
			place(-230, 705, -12, 0.52, hat(5, hatColor[5])),
			place(346, 682, 14, 1.9, detail(7, inks["dragonfruit-400"]), 482, 319),
			place(-1010, -75, -21, 0.48, detail(3, inks["blueberry-300"]), 300, 224),
			place(-902, -892, 12, 2, detail(7, inks["dragonfruit-400"]), 482, 319),
			place(-910, 640, 15, 0.54, hat(7, hatColor[7]), 300, -90),
		];
		const checks = `<pattern id="checks" width="100" height="100" patternUnits="userSpaceOnUse"><rect width="100" height="100" fill="${inks["longan-900"]}"/><path fill="${inks["longan-800"]}" d="M0 0h50v50H0zM50 50h50v50H50z"/></pattern>`;
		writeFileSync(path.join(out, "create.svg"), svg(3000, 2300, "-1920 -1300 3000 2300",
			checks + '<rect x="-1920" y="-1300" width="3000" height="2300" fill="url(#checks)"/>' + wardrobe.join("")));
	},

	/** A strip from each daily game, with the middle hotel window lined up with the stage's face. */
	async io() {
		const code = await bundle("io", `
			import { drawLongidudeCard, drawOrchardCard } from ${JSON.stringify(path.join(apps, "io/src/lib/art.ts"))};
			import { paint } from ${JSON.stringify(path.join(apps, "rollcall/src/world/hotel.ts"))};
			const inks = ${JSON.stringify(inks)};
			const g = document.querySelector("canvas")!.getContext("2d")!;
			const card = document.createElement("canvas");
			drawLongidudeCard(card, inks);
			g.drawImage(card, 0, 14, 120, 39, 0, 0, 120, 39);
			const hotel = document.createElement("canvas");
			hotel.width = 192;
			hotel.height = 136;
			paint(hotel, inks, 1, 0, 0b0110);
			g.drawImage(hotel, 40, 28, 120, 34, 0, 39, 120, 34);
			drawOrchardCard(card, inks);
			g.drawImage(card, 0, 4, 120, 36, 0, 73, 120, 36);
		`);
		const shot = await picture("io", `<canvas width="120" height="109"></canvas>${script(code)}`, { width: 120, height: 109 });
		await shot.png({ palette: true, compressionLevel: 9 }).toFile(path.join(out, "io.png"));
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
