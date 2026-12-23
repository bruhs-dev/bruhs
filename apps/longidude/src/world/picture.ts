import { bearing, courseOn } from "../game/lands.ts";
import { type Play, farOf, pointsOf, rate } from "../game/rules.ts";
import { col } from "./ink.ts";
import { launch } from "./voyage.ts";

/** Each of the scene's pixels is three of the picture's. */
const BIG = 3;
const [WIDTH, HEIGHT] = [1200, 630];
const quiet = { at() {}, entered() {}, arrived() {} };

/** The raft where a voyage ended, with a blank letter for each answer in its rating's color. It gives no words away. */
export async function pictureOf({ day, way, rounds }: Play, font: string, words: { title: string; address: string }): Promise<Blob> {
	await document.fonts.load(`700 60px ${font}`);
	const scene = document.createElement("canvas");
	const voyage = launch(scene, quiet, true);
	const points = pointsOf(rounds);
	// The scene draws at two CSS pixels to one of its own on anything this wide.
	voyage.fit({ width: (WIDTH / BIG) * 2, height: (HEIGHT / BIG) * 2, head: 90 });
	voyage.lay(way, points, courseOn(day));
	voyage.pose(rounds.map((round) => (round.name === null ? "longan" : rate(round.points).fruit)));
	const picture = document.createElement("canvas");
	[picture.width, picture.height] = [WIDTH, HEIGHT];
	const g = picture.getContext("2d");
	if (!g) throw new Error("This browser can't draw");
	g.imageSmoothingEnabled = false;
	// Straight after it's drawn, while the graphics chip still has it.
	g.drawImage(scene, 0, 0, scene.width * BIG, scene.height * BIG);
	voyage.destroy();
	scene.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
	const write = (text: string, x: number, y: number, size: number, ink: string, align: CanvasTextAlign = "left") => {
		g.font = `700 ${size}px ${font}`;
		g.textAlign = align;
		g.fillStyle = col("longan-950");
		for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [0, 2]] as const) g.fillText(text, x + dx * 5, y + dy * 5);
		g.fillStyle = col(ink);
		g.fillText(text, x, y);
	};
	write(bearing(way, farOf(rounds, day)), 48, 104, 88, "rambutan-50");
	write(`${points} of ${courseOn(day)}`, 50, 158, 44, "durian-200");
	write(words.title, WIDTH - 48, 84, 44, "rambutan-50", "right");
	write(words.address, WIDTH - 48, 128, 32, "durian-200", "right");
	return new Promise((resolve, reject) => picture.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("No picture"))), "image/png"));
}
