// Round 11: an icon and a name of our own for each rating, and what a shared voyage looks like. Throwaway.
import { bruh, type Face } from "../../src/world/bruh.ts";
import { col, dress, sheet, type Ctx } from "../../src/world/ink.ts";


dress((globalThis as unknown as { PALETTE: Record<string, string> }).PALETTE);
const { launch } = await import("../../src/world/voyage.ts");

const INK: Record<string, string> = { k: "longan-950", a: "persimmon-800", b: "persimmon-600", c: "persimmon-400", w: "rambutan-50", v: "rambutan-200", g: "rambutan-400", G: "rambutan-600", r: "lychee-500", R: "lychee-700", y: "durian-300", Y: "durian-500", o: "persimmon-500", O: "persimmon-400", l: "blueberry-300", L: "blueberry-500", p: "dragonfruit-400", P: "dragonfruit-600", n: "pandan-400", N: "pandan-600", m: "mangosteen-300", M: "mangosteen-500" };
const DRAWN: Record<string, string[]> = {
	rocket: [".......kk.......", "......krRk......", ".....krrRRk.....", ".....kwyyYk.....", "....kwyyyyYk....", "....kwykkyYk....", "....kwklLkYk....", "....kwklLkYk....", "....kwykkyYk....", "...kkwyyyyYkk...", "..krkwyyyyYkRk..", ".krrkwyyyyYkRRk.", ".krrkkyyyYkkRRk.", ".kkk..kOok..kkk.", "......kyOk......", ".......yy......."],
	speedboat: ["................", "................", ".......kkkk.....", "......kllLLk....", ".....kllLLLk....", "....kkkkkkkkk...", "kkkkkkkkkkkkkkkk", "kpppppppppppppk.", "kpwwwwwwwwwwPk..", ".kPPPPPPPPPPk...", "..kkkkkkkkkk....", "wwlwwl.wwlw.wwl.", ".llw.lwwl.wlll.."],
	sailboat: [".......kk.......", ".......kLk......", "......kkLLk.....", ".....klkLLk.....", "....kllkLLLk....", "...klllkLLLk....", "...klllkLLLLk...", "..kllllkLLLLk...", ".klllllkLLLLLk..", ".kkkkkkkkkkkkk..", ".......kk.......", "kkkkkkkkkkkkkkkk", ".kccccccccccbbk.", "..kbbbbbbbbbak..", "...kkkkkkkkkk...", "wwl.lwwl.wwl.lw."],
	canoe: ["............kk..", "...........kcck.", "..........kcbck.", "..........kbbk..", ".........kckk...", "........kck.....", ".kk....kck...kk.", "knkk..kck...kknk", "knnnkkkkkkkknnnk", "kNnnnnnnnnnnnnNk", ".kNwNNwNNwNNwNk.", "..kNNNNNNNNNNk..", "...kkkkkkkkkk...", "wl.wwl.lwwl.wwl."],
	driftwood: ["................", "................", "......kk........", ".....kvgk..kk...", ".....kvgk.kvgk..", "..kkkkvgkkkvgkk.", ".kvvkvvvvvvvvvvk", "kvGGvkggggggGggk", "kvGkGkgGGggggggk", "kvGGvkggggGGGgGk", ".kvvkGGGGGGGGGk.", "..kkkkkkkkkkkk..", "wwl.lwl.wwwl.lw."],
	anchor: ["......kkkk......", ".....kmmMMk.....", ".....kmkkMk.....", ".....kmmMMk.....", "...kkkkmMkkkk...", "..kmmmmmMMMMMk..", "...kkkkmMkkkk...", "......kmMk......", ".kk...kmMk...kk.", "kmmk..kmMk..kMMk", "kmmmk.kmMk.kMMMk", ".kmmk.kmMk.kMMk.", ".kmmmkkmMkkMMMk.", "..kmmmmmMMMMMk..", "...kkmmmMMMkk...", ".....kkkkkk....."],
};
function icon(name: string): HTMLCanvasElement {
	const rows = DRAWN[name]!;
	const [c, g] = sheet(16, 16);
	const down = Math.floor((16 - rows.length) / 2);
	rows.forEach((row, y) => {
		if (row.length !== 16) throw new Error(`${name} row ${y} is ${row.length} wide`);
		[...row].forEach((mark, x) => { if (mark !== ".") { g.fillStyle = col(INK[mark]!); g.fillRect(x, y + down, 1, 1); } });
	});
	return c;
}
/** The other set: the Bruh's own reactions. */
function reaction(name: string): HTMLCanvasElement {
	const [c, g] = sheet(26, 26);
	const face: Record<string, Face> = { dude: "joy", whoa: "fear", nice: "joy", meh: "calm", bruh: "wet", zzz: "shut" };
	bruh(g, col, 13, 25, { face: face[name]!, wet: name === "bruh", edge: "black" });
	const put = (x: number, y: number, w: number, h: number, ink: string) => { g.fillStyle = col(ink); g.fillRect(x, y, w, h); };
	if (name === "dude") { put(3, 11, 20, 1, "longan-950"); for (const x of [5, 14]) { put(x, 11, 7, 4, "longan-950"); put(x + 1, 12, 2, 1, "blueberry-300"); } }
	if (name === "zzz") { put(20, 1, 5, 1, "mangosteen-200"); put(23, 2, 1, 1, "mangosteen-200"); put(22, 3, 1, 1, "mangosteen-200"); put(21, 4, 1, 1, "mangosteen-200"); put(20, 5, 5, 1, "mangosteen-200"); }
	return c;
}
for (const at of document.querySelectorAll<HTMLElement>("[data-icon], [data-face]")) {
	const made = at.dataset["icon"] ? icon(at.dataset["icon"]) : reaction(at.dataset["face"]!);
	made.setAttribute("aria-hidden", "true");
	at.append(made);
}

const quiet = { at() {}, entered() {}, arrived() {} };
const pixel = "Pixel";
await document.fonts.load(`700 60px ${pixel}`);
function scene(width: number, height: number, head: number, big: number, points: number, fruits: string[], draw: (g: Ctx, write: (text: string, x: number, y: number, size: number, ink: string, align?: CanvasTextAlign) => void) => void) {
	const small = document.createElement("canvas");
	const voyage = launch(small, quiet, true);
	voyage.fit({ width: (width / big) * 2, height: (height / big) * 2, head });
	voyage.lay("east", points, 700);
	voyage.pose(fruits);
	const [c, g] = sheet(width, height);
	g.imageSmoothingEnabled = false;
	g.drawImage(small, 0, 0, small.width * big, small.height * big);
	voyage.destroy();
	small.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
	draw(g, (text, x, y, size, ink, align = "left") => {
		g.font = `700 ${size}px ${pixel}`;
		g.textAlign = align;
		g.fillStyle = col("longan-950");
		for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [0, 2], [1, 1], [-1, 1]] as const) g.fillText(text, x + dx * 6, y + dy * 6);
		g.fillStyle = col(ink);
		g.fillText(text, x, y);
	});
	c.style.width = "100%";
	c.style.display = "block";
	return c;
}
const day = ["dragonfruit", "durian", "longan", "blueberry", "pandan", "rambutan", "blueberry"];
const got = ["speedboat", "rocket", "anchor", "sailboat", "canoe", "driftwood", "sailboat"];
document.querySelector("[data-now]")!.append(scene(1200, 630, 90, 3, 398, day, (_, write) => {
	write("102° east", 48, 104, 88, "rambutan-50");
	write("398 of 700", 50, 158, 44, "durian-200");
	write("Longidude 12", 1152, 84, 44, "rambutan-50", "right");
	write("bruhs.io/longidude", 1152, 128, 32, "durian-200", "right");
}));
document.querySelector("[data-new]")!.append(scene(1080, 1350, 150, 5, 398, day, (g, write) => {
	write("Persimmon Canyon", 540, 150, 104, "rambutan-50", "center");
	write("102° east, 398 of 700", 540, 224, 54, "durian-200", "center");
	const [size, gap, x0, y0] = [112, 22, 82, 1030];
	g.fillStyle = col("longan-950");
	g.fillRect(0, y0 - 44, 1080, 1350 - y0 + 44);
	got.forEach((name, i) => g.drawImage(icon(name), x0 + i * (size + gap), y0, size, size));
	write("Longidude 12", 82, 1246, 60, "rambutan-50");
	write("bruhs.io/longidude", 82, 1302, 42, "durian-200");
	const [face, f] = sheet(22, 22);
	bruh(f, col, 11, 21, { face: "calm", edge: "none" });
	g.drawImage(face, 1080 - 82 - 132, 1186, 132, 132);
}));
document.documentElement.dataset["ready"] = "";
