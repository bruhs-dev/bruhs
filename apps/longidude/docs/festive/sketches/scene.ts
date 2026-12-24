/**
 * The real scene on any holiday, to look over. `build.ts` makes a page of it with buttons, and `sheet.sh` pictures.
 * With #sheet it runs on its own clock, so the same places always come out the same.
 */
import type { Occasion } from "../../../src/game/holidays.ts";
import { ORDER, WAYS, type LandName, type Way } from "../../../src/game/lands.ts";
import { dress } from "../../../src/world/ink.ts";
import { hatFor } from "../../../src/world/secrets.ts";
import { celebrate } from "../../../src/world/trim.ts";

declare const PALETTE: Record<string, string>;
const [mode, ...asked] = location.hash.slice(1).split("/");
const frozen = mode === "sheet";
let [now, seed] = [0, 1];
let next: FrameRequestCallback | null = null;
if (frozen) {
	performance.now = () => now;
	Math.random = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
	window.requestAnimationFrame = (draw) => { next = draw; return 1; };
}
const run = (long: number) => { for (const end = now + long; now < end; ) { now += 1000 / 30; next?.(now); } };
dress(PALETTE);
const { launch } = await import("../../../src/world/voyage.ts");
const canvas = document.querySelector<HTMLCanvasElement>("#scene")!;
const quiet = { at() {}, entered() {}, arrived() {} };

/** "bay" is the jetty, "end" the last shore, and "durian 1" the second place in Durian Dunes. */
function visit(scene: ReturnType<typeof launch>, view: string) {
	const [land, n = "1"] = view.split(" ");
	if (land === "bay") return scene.dock({ east: "new", west: "begun" });
	const way: Way = ORDER.east.includes(land as LandName) || land === "end" ? "east" : "west";
	const x = land === "end" ? 6000 : ORDER[way].indexOf(land as LandName) * 900 - 300 + Number(n) * 300 + 85;
	scene.lay(way, x, 6000);
	scene.ask(0);
}
if (frozen) {
	const [holiday, size, views] = asked.map(decodeURIComponent) as [string, string, string];
	const on = holiday === "plain" ? null : (holiday as Occasion);
	const [w, h] = size.split("x").map(Number) as [number, number];
	await celebrate(on);
	const list = views === "all" ? ["bay", ...new Set(WAYS.flatMap((way) => ORDER[way].slice(1)))].flatMap((land) => (land === "bay" ? [land] : [`${land} 0`, `${land} 1`, `${land} 2`])).concat("end") : views.split(",");
	const scene = launch(canvas, quiet);
	scene.fit({ width: w, height: h, head: 20 });
	scene.wear(hatFor(on));
	const across = Math.floor(innerWidth / (w + 6));
	const sheet = document.createElement("canvas");
	[sheet.width, sheet.height] = [across * (w + 6), Math.ceil(list.length / across) * (h + 6)];
	const g = sheet.getContext("2d")!;
	g.imageSmoothingEnabled = false;
	for (const [i, view] of list.entries()) {
		visit(scene, view);
		run(1600);
		const still = document.createElement("canvas");
		scene.copy(still);
		g.drawImage(still, (i % across) * (w + 6), Math.floor(i / across) * (h + 6), w, h);
	}
	document.body.replaceChildren(sheet);
} else {
	const scene = launch(canvas, quiet);
	scene.sound.on = false;
	const picked: Record<string, string> = {};
	const show = async () => {
		const on = picked["on"] === "plain" ? null : (picked["on"] as Occasion);
		await celebrate(on);
		visit(scene, picked["view"]!);
		scene.wear(hatFor(on));
		for (const b of document.querySelectorAll<HTMLElement>("[data-kind]")) b.setAttribute("aria-pressed", String(picked[b.dataset["kind"]!] === b.dataset["is"]));
	};
	for (const b of document.querySelectorAll<HTMLElement>("[data-kind]")) picked[b.dataset["kind"]!] ??= b.dataset["is"]!;
	const box = canvas.parentElement!;
	const fit = () => scene.fit({ width: box.clientWidth, height: box.clientHeight, head: 20 });
	fit();
	void show();
	new ResizeObserver(fit).observe(box);
	document.addEventListener("click", (event) => {
		const b = (event.target as Element).closest<HTMLElement>("[data-kind]");
		if (b) { picked[b.dataset["kind"]!] = b.dataset["is"]!; void show(); }
	});
}
