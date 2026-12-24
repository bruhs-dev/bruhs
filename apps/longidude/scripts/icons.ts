/**
 * Draws the tab icon, the home screen icons, the manifest and the raft on the loading screen, all from the game's own Bruh
 * and raft.
 *
 *   node scripts/icons.ts           writes them
 *   node scripts/icons.ts --check   fails if they aren't what this draws
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { crc32, deflateSync, inflateSync } from "node:zlib";
import { brandColors, icoOf } from "@bruhs/theme/brand";
import tokens from "@bruhs/theme/tokens.json" with { type: "json" };
import { col, dress } from "../src/world/ink.ts";

const folder = path.join(import.meta.dirname, "../public");

/** As much of a canvas as the art needs: flat rectangles, and one picture on another. A pixel is a color, or nothing. */
class Grid {
	fillStyle = "";
	#w = 0;
	#h = 0;
	at: (string | undefined)[] = [];
	get width() { return this.#w; }
	set width(w: number) { this.#w = w; this.at = Array(w * this.#h); }
	get height() { return this.#h; }
	set height(h: number) { this.#h = h; this.at = Array(this.#w * h); }
	getContext() { return this; }
	fillRect(left: number, top: number, w: number, h: number) {
		for (let y = Math.max(0, top); y < Math.min(this.#h, top + h); y++) for (let x = Math.max(0, left); x < Math.min(this.#w, left + w); x++) this.at[y * this.#w + x] = this.fillStyle;
	}
	drawImage(other: Grid, left: number, top: number) {
		other.at.forEach((ink, i) => { if (ink) { this.fillStyle = ink; this.fillRect(left + (i % other.width), top + Math.floor(i / other.width), 1, 1); } });
	}
}
Object.assign(globalThis, { document: { createElement: () => new Grid() } });
dress(Object.fromEntries(Object.entries(tokens.colors).map(([name, { hex }]) => [name, hex])));
const { bruh } = await import("../src/world/bruh.ts");
const { B, flag, float, mast, sailed, SEAT } = await import("../src/world/rigging.ts");
const { standing } = await import("../src/world/dock.ts");
const { WAITING } = await import("../src/world/waiting.ts");

const blank = (side: number) => Object.assign(new Grid(), { width: side, height: side });
const pen = (g: Grid) => (x: number, y: number, ink: string, w = 1, h = 1) => { g.fillStyle = col(ink); g.fillRect(x, y, w, h); };

/** The Bruh on its raft at sea. A wider `side` puts more sky and sea around it. */
function scene(side: number): Grid {
	const g = blank(side);
	const dot = pen(g);
	const [left, top] = [(side - 28) / 2, Math.round((side - 32) / 2)];
	const line = top + 25;
	const sky = ["blueberry-500", "blueberry-400", "blueberry-300", "blueberry-200"];
	for (let y = 0; y < line; y++) for (let x = 0; x < side; x++) dot(x, y, sky[Math.max(0, Math.min(3, Math.floor((y / line) * 3.2 + ((x + y) % 2 ? 0.18 : -0.18))))] as string);
	dot(0, line, "blueberry-600", side, side - line);
	g.drawImage(float(28) as unknown as Grid, left, top + 19);
	bruh(g as unknown as CanvasRenderingContext2D, col, side / 2, top + 20, { face: "calm", edge: "black" });
	// The water hides the bottom of the floats, and breaks white against them.
	dot(0, line + 4, "blueberry-600", side, side - line - 4);
	dot(0, line + 3, "rambutan-50", left + 1);
	dot(left + 27, line + 3, "rambutan-50", left + 1);
	for (const [x, y, w] of [[-2, 6, 5], [23, 5, 6], [6, 7, 8]] as const) dot(left + x, line + y, "blueberry-400", w);
	return g;
}

/** For a tab, 16 pixels across, so each one counts. */
function tab(): Grid {
	const g = blank(16);
	const dot = pen(g);
	for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) if (Math.hypot(x - 6, y - 6) < 6.6) dot(x + 1, y, Math.hypot(x - 5, y - 5) > 7.1 ? "durian-500" : "bruh-base");
	dot(3, 4, "bruh-eye", 3);
	dot(9, 4, "bruh-eye", 3);
	dot(5, 8, "bruh-mouth", 5);
	dot(0, 11, "persimmon-300", 16);
	dot(0, 12, "persimmon-500", 16);
	dot(0, 13, "persimmon-800", 16);
	for (const x of [1, 9]) { dot(x, 13, "persimmon-500", 6, 3); dot(x + 2, 14, "persimmon-800", 2); }
	return g;
}

/** The raft on the loading screen with bare masts, and under it the sails, which go up one at a time. */
function waiting(): Grid {
	const { word, wide, tall, sail, deck } = WAITING;
	const g = Object.assign(new Grid(), { width: wide, height: tall + sail.tall });
	const pen = g as unknown as CanvasRenderingContext2D;
	const letters = [...word].map((mark, i) => ({ mark, dyed: true, deep: true, wood: "persimmon", puff: 4, tall: Math.round(standing(i, word.length)) }));
	g.drawImage(float(SEAT) as unknown as Grid, 0, deck);
	for (const i of letters.keys()) g.drawImage(float(B) as unknown as Grid, SEAT + i * B, deck);
	flag(pen, SEAT - 5, deck, { sail: 1, puff: 1, cloth: "persimmon", speed: 0 }, 0, true);
	bruh(pen, col, 11, deck + 1, { face: "calm", turn: 1, edge: "black" });
	letters.forEach((letter, i) => {
		g.drawImage(mast(letter.tall) as unknown as Grid, SEAT + i * B, deck - letter.tall);
		// They all stand on the same line, so one rule in the stylesheet does for every sail.
		g.drawImage(sailed(letter, true).art as unknown as Grid, i * sail.wide, tall + sail.tall - letter.tall);
	});
	return g;
}

/** The picture at a size, as rows of RGBA with a filter byte in front of each. Where a pixel doesn't fit evenly its edge is shared. */
function rows(g: Grid, size: number): Buffer {
	const by = g.width / size;
	const tall = Math.round(g.height / by);
	const out = Buffer.alloc(tall * (size * 4 + 1));
	for (let y = 0; y < tall; y++) for (let x = 0; x < size; x++) {
		const sum = [0, 0, 0, 0];
		for (let v = Math.floor(y * by); v < (y + 1) * by - 1e-9; v++) for (let u = Math.floor(x * by); u < (x + 1) * by - 1e-9; u++) {
			const ink = g.at[v * g.width + u];
			if (!ink) continue;
			const share = ((Math.min(u + 1, (x + 1) * by) - Math.max(u, x * by)) * (Math.min(v + 1, (y + 1) * by) - Math.max(v, y * by))) / by ** 2;
			[1, 3, 5].forEach((at, i) => { sum[i]! += Number.parseInt(ink.slice(at, at + 2), 16) * share; });
			sum[3]! += share;
		}
		const [r, green, b, a] = sum as [number, number, number, number];
		if (a) out.set([r / a, green / a, b / a, a * 255].map(Math.round), y * (size * 4 + 1) + 1 + x * 4);
	}
	return out;
}
function png(g: Grid, size: number): Buffer {
	const part = (name: string, data: Buffer) => {
		const body = Buffer.concat([Buffer.from(name), data]);
		const [long, sum] = [Buffer.alloc(4), Buffer.alloc(4)];
		long.writeUInt32BE(data.length);
		sum.writeUInt32BE(crc32(body));
		return Buffer.concat([long, body, sum]);
	};
	const head = Buffer.alloc(13);
	head.writeUInt32BE(size, 0);
	head.writeUInt32BE(Math.round((g.height * size) / g.width), 4);
	head.set([8, 6], 8);
	return Buffer.concat([Buffer.from("89504e470d0a1a0a", "hex"), part("IHDR", head), part("IDAT", deflateSync(rows(g, size), { level: 9 })), part("IEND", Buffer.alloc(0))]);
}
/** What a PNG shows, whichever zlib packed it. */
const shown = (file: Buffer): Buffer => inflateSync(file.subarray(file.indexOf("IDAT") + 4, file.indexOf("IEND") - 8));

function svg(g: Grid): string {
	const runs: string[] = [];
	for (let y = 0; y < g.height; y++) for (let x = 0; x < g.width; ) {
		const ink = g.at[y * g.width + x];
		let end = x + 1;
		while (end < g.width && g.at[y * g.width + end] === ink) end++;
		if (ink) runs.push(`<path fill="${ink}" d="M${x} ${y}h${end - x}v1h${x - end}z"/>`);
		x = end;
	}
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${g.width} ${g.height}" shape-rendering="crispEdges">${runs.join("")}</svg>\n`;
}

const icon = (src: string, size: number, purpose: string) => ({ src, sizes: `${size}x${size}`, type: "image/png", purpose });
const text: Record<string, string> = {
	"favicon.svg": svg(tab()),
	// Its addresses are read from where the manifest is, which is under the game's own path.
	"manifest.webmanifest": `${JSON.stringify({ name: "Longidude", short_name: "Longidude", start_url: "/longidude", scope: "/longidude", icons: [icon("icon-192.png", 192, "any"), icon("icon-512.png", 512, "any"), icon("icon-mask-512.png", 512, "maskable")], theme_color: brandColors.ground, background_color: brandColors.ground }, null, 2)}\n`,
};
// A mask can cut an icon down to a circle four fifths as wide, so that one has more sea around it.
const pictures: Record<string, [Grid, number]> = { "favicon.ico": [tab(), 32], "apple-touch-icon.png": [scene(36), 180], "icon-192.png": [scene(36), 192], "icon-512.png": [scene(36), 512], "icon-mask-512.png": [scene(48), 512], "../src/world/waiting.png": [waiting(), WAITING.wide] };

const file = (name: string) => path.join(folder, name);
if (process.argv.includes("--check")) {
	const same = (name: string, test: (now: Buffer) => boolean) => { try { return existsSync(file(name)) && test(readFileSync(file(name))); } catch { return false; } };
	const stale = [...Object.entries(text).filter(([name, words]) => !same(name, (now) => now.toString() === words)), ...Object.entries(pictures).filter(([name, [g, size]]) => !same(name, (now) => shown(now).equals(rows(g, size))))].map(([name]) => name);
	if (stale.length) {
		console.error(`These aren't what the game draws: ${stale.join(", ")}. Run \`pnpm run brand\` and commit the result.`);
		process.exit(1);
	}
	console.log("The icons and the loading screen match the game");
} else {
	for (const [name, words] of Object.entries(text)) writeFileSync(file(name), words);
	for (const [name, [g, size]] of Object.entries(pictures)) writeFileSync(file(name), name.endsWith(".ico") ? icoOf([{ size, data: png(g, size) }]) : png(g, size));
	console.log("Wrote the icons into public, and src/world/waiting.png");
}
