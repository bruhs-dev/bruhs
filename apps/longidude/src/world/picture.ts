import { COURSE, NAMES, headed, landOf } from "../game/lands.ts";
import { type Play, farOf, pointsOf, rate } from "../game/rules.ts";
import { SIDE, boat } from "./boats.ts";
import { R, bruh } from "./bruh.ts";
import { col, dot, sheet } from "./ink.ts";
import { hatFor } from "./secrets.ts";
import { celebrated } from "./trim.ts";
import { launch } from "./voyage.ts";

/** Tall, to fill a phone's chat. Each of the scene's pixels is five of the picture's. */
export const [WIDTH, HEIGHT] = [1080, 1350];
const BIG = 5;
/** Where the strip under the scene begins, and how far everything keeps from the edges. */
const [STRIP, EDGE] = [986, 80];
const quiet = { at() {}, entered() {}, arrived() {} };

/** The raft where a voyage ended, with a blank sail and a boat for each answer. It gives no words away. */
export async function pictureOf({ way, rounds }: Omit<Play, "day">, font: string, words: { title: string; address: string }): Promise<Blob> {
	await document.fonts.load(`700 60px ${font}`);
	const scene = document.createElement("canvas");
	const voyage = launch(scene, quiet, true);
	voyage.wear(hatFor(celebrated()));
	const [points, far] = [pointsOf(rounds), farOf(rounds)];
	// The scene draws at two CSS pixels to one of its own on anything this wide.
	voyage.fit({ width: (WIDTH / BIG) * 2, height: (HEIGHT / BIG) * 2, head: 150 });
	voyage.lay(way, points, COURSE);
	voyage.pose(rounds.map((round) => (round.name === null ? "longan" : rate(round.points).fruit)));
	const [picture, g] = sheet(WIDTH, HEIGHT);
	g.imageSmoothingEnabled = false;
	// Straight after it's drawn, while the graphics chip still has it.
	g.drawImage(scene, 0, 0, scene.width * BIG, scene.height * BIG);
	voyage.destroy();
	scene.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();

	const write = (text: string, x: number, y: number, size: number, ink: string, align: CanvasTextAlign = "left") => {
		const room = WIDTH - 2 * EDGE;
		g.font = `700 ${size}px ${font}`;
		const wide = g.measureText(text).width;
		if (wide > room) g.font = `700 ${Math.floor((size * room) / wide)}px ${font}`;
		g.textAlign = align;
		g.fillStyle = col("longan-950");
		for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [0, 2], [-1, 1], [1, 1]] as const) g.fillText(text, x + dx * 6, y + dy * 6);
		g.fillStyle = col(ink);
		g.fillText(text, x, y);
	};
	write(NAMES[landOf(way, far)], WIDTH / 2, 150, 104, "rambutan-50", "center");
	write(`${headed(way, far)}, ${points} of ${COURSE}`, WIDTH / 2, 226, 54, "durian-200", "center");

	dot(g, 0, STRIP, col("longan-950"), WIDTH, HEIGHT - STRIP);
	const [size, gap] = [SIDE * 7, 22];
	const left = (WIDTH - rounds.length * (size + gap) + gap) / 2;
	rounds.forEach((round, i) => g.drawImage(boat(round.name === null ? "anchor" : rate(round.points).kind), left + i * (size + gap), STRIP + 48, size, size));
	write(words.title, EDGE, 1246, 60, "rambutan-50");
	write(words.address, EDGE, 1302, 42, "durian-200");
	const [face, f] = sheet(R * 2 + 2, R * 2 + 2);
	bruh(f, col, R + 1, R * 2 + 1, { face: "calm", edge: "none" });
	g.drawImage(face, WIDTH - EDGE - face.width * 6, 1182, face.width * 6, face.height * 6);
	return new Promise((resolve, reject) => picture.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("No picture"))), "image/png"));
}
