/** What a place does when part of it is touched. */
import { bruh } from "./bruh.ts";
import { bayer, clamp, col, type Ctx, dot, hash, sheet } from "./ink.ts";
import type { Mark } from "./marks.ts";
import type { Stage } from "./place.ts";

/** Seconds each goes on for. A fruit falls by itself. */
export const LASTS: Record<Mark["kind"], number> = { fruit: 0, door: 2.6, head: 2.4, lamp: 3, crater: 1.6, glow: 1.5 };
const NEIGHBORS = ["lychee", "dragonfruit", "pandan", "blueberry", "persimmon", "mangosteen"];
/** Someone who lives here: a Bruh in another color. */
const tinted = (wood: string) => (name: string) => col(name === "bruh-base" ? `${wood}-300` : name.startsWith("durian-") ? `${wood}-500` : name);
const visitors = new Map<string, HTMLCanvasElement>();
function neighbor(wood: string) {
	let art = visitors.get(wood);
	if (!art) {
		const [c, g]: [HTMLCanvasElement, Ctx] = sheet(24, 24);
		bruh(g, tinted(wood), 12, 22, { face: "joy" });
		visitors.set(wood, (art = c));
	}
	return art;
}

/** Draws `mark` as it is `age` seconds after it was touched. `s.x` and `s.y` are where its sheet begins. */
export function react(s: Stage, mark: Mark, age: number): void {
	const { k, light, spray } = s;
	const [x, y] = [s.x + mark.x, s.y + mark.y];
	const left = LASTS[mark.kind] - age;
	const swell = clamp(age / 0.22) * clamp(left / 0.3);
	if (mark.kind === "door") {
		const foot = s.y + mark.foot;
		// Never in the door's own color, or they'd be lost against it.
		const living = NEIGHBORS.filter((wood) => !mark.ink.startsWith(wood));
		const who = neighbor(living[Math.floor(hash(mark.x, mark.y) * living.length)]!);
		// They look round the edge of the doorway and go back in.
		const out = Math.round((1 - clamp((age - 0.35) / 0.3) * clamp((left - 0.3) / 0.3)) * 18);
		for (let up = 0; up < mark.tall; up++) {
			const half = Math.round(mark.half(up));
			if (half < 1) continue;
			const wide = Math.round(half * 2 * swell);
			const from = Math.round(x - half);
			dot(k, from, foot - 1 - up, col("longan-950"), wide, 1);
			if (up < 2) dot(k, from, foot - 1 - up, col("durian-600"), wide, 1);
			// Only what the doorway shows of them, a row at a time.
			const row = 21 - up;
			const start = Math.max(from, Math.round(x - 12 + out));
			const width = Math.min(from + wide, Math.round(x + 12 + out)) - start;
			if (row >= 0 && width > 0) k.drawImage(who, start - Math.round(x - 12 + out), row, width, 1, start, foot - 1 - up, width, 1);
			// The door itself, swung back against the wall.
			if (swell > 0.5) { dot(k, from - 3, foot - 1 - up, col(mark.ink), 3, 1); dot(k, from - 3, foot - 1 - up, col("longan-950")); }
		}
		light(x, foot - mark.tall / 2, 22, 0.32 * swell, col("durian-400"));
	} else if (mark.kind === "head") {
		// It opens its eyes, blinks once, and has a look at who's there.
		const open = age < 0.2 ? age / 0.2 : age > 1 && age < 1.16 ? 0 : clamp(left / 0.25);
		const look = age < 0.6 ? 0 : age < 1.6 ? -1 : 1;
		for (const eye of mark.eyes) {
			const high = Math.round(mark.thick * (1 + open * 1.8));
			const [ex, ey] = [s.x + eye.x, s.y + eye.y - Math.round((high - mark.thick) / 2)];
			dot(k, ex, ey, col("longan-950"), eye.w, high);
			if (open < 0.6) continue;
			const pupil = Math.max(2, Math.round(eye.w * 0.36));
			dot(k, ex + (eye.w - pupil) / 2 + look * (eye.w - pupil) * 0.36, ey + 1, col("durian-300"), pupil, high - 2);
			light(ex + eye.w / 2, ey + high / 2, 16, 0.4, col("durian-400"));
		}
		if (age < 0.5) spray(x + (hash(Math.floor(age * 60)) - 0.5) * mark.r * 2, y, "dust", 40);
	} else if (mark.kind === "lamp") {
		// The beam swings round once, out to one side and back along the other.
		const turn = Math.cos((age / LASTS.lamp) * Math.PI * 2);
		const long = Math.round(Math.abs(turn) * 120);
		for (let i = 8; i < long; i++) for (let j = -Math.round(i * 0.16) - 2; j <= i * 0.16 + 2; j++) {
			const px = Math.round(x + i * Math.sign(turn));
			if (bayer(px, y + j) < 0.7 * swell * (1 - i / 130)) dot(k, px, y + j, col("durian-300"));
		}
		light(x, y, 60, 0.9 * swell, col("durian-300"));
	} else if (mark.kind === "crater") {
		for (let i = 0; i < 5; i++) spray(x + (i - 2) * 4, y, "ember", 34 * swell);
		spray(x, y - 4, "smoke", 14);
		light(x, y, 90, 1.1 * swell, col("persimmon-500"));
	} else if (mark.kind === "glow") {
		if (age < 0.4) for (let i = 0; i < 3; i++) spray(x + (hash(i, Math.floor(age * 60)) - 0.5) * mark.r * 2, y, mark.hard ? "glint" : "spore", 26);
		light(x, y, mark.r * 2.4, 0.5 * swell, col(mark.ink));
	}
}
