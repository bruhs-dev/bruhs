/** Small things nobody is told about: words the sea answers to, and what the Bruh wears on some days of the year. */
import { col, type Ctx, dot } from "./ink.ts";
import type { Jumper } from "./jumpers.ts";

export type Guest = Jumper | "whale" | "birds";
const CALLED: Record<Guest, string> = {
	clown: "fish|clownfish|goldfish|nemo", puffer: "pufferfish|puffer fish|blowfish|fugu", koi: "koi", penguin: "penguin|emperor penguin", salmon: "salmon|trout", ember: "firefish|lionfish|dragon",
	lantern: "anglerfish|angler fish|lanternfish", flyer: "flying fish", carp: "carp", frog: "frog|toad|tree frog|bullfrog", marlin: "marlin|swordfish|sailfish", manta: "ray|manta ray|stingray|manta",
	turtle: "turtle|sea turtle|tortoise", jelly: "jellyfish|jelly fish", whale: "whale|blue whale|humpback whale|orca", birds: "bird|gull|seagull|albatross|pelican",
};
const GUESTS = new Map((Object.entries(CALLED) as [Guest, string][]).flatMap(([guest, names]) => names.split("|").map((name) => [name, guest] as const)));
/** Who comes when a word is typed, if anyone does. It says nothing about whether the word is an answer. */
export const guestOf = (text: string): Guest | null => GUESTS.get(text.trim().toLowerCase().replace(/[\s-]+/g, " ")) ?? null;

/** One voyage in this many has a whale in it. */
export const WHALES = 50;

export type Hat = "santa" | "party" | "witch";
export function hatOn(date: Date): Hat | null {
	const [month, day] = [date.getMonth() + 1, date.getDate()];
	if (month === 12 && day >= 20 && day <= 26) return "santa";
	if ((month === 12 && day === 31) || (month === 1 && day === 1)) return "party";
	if (month === 10 && day >= 29) return "witch";
	return null;
}
/** Puts a hat on the Bruh. `top` is the row its head begins on. */
export function wear(k: Ctx, hat: Hat, x: number, top: number, sway: number): void {
	const row = (dx: number, dy: number, w: number, ink: string) => dot(k, x + dx, top + dy, col(ink), w, 1);
	if (hat === "santa") {
		for (let i = 0; i < 8; i++) { const w = 11 - i; const lean = Math.round((i / 7) ** 2 * (4 + sway)); row(-6 + i * 0.5 - lean, 1 - i, w, "lychee-600"); row(-6 + i * 0.5 - lean, 1 - i, 2, "lychee-400"); row(-6 + i * 0.5 - lean + w - 1, 1 - i, 1, "lychee-800"); }
		const tip = -5 - Math.round(4 + sway);
		dot(k, x + tip, top - 7, col("rambutan-200"), 4, 4); dot(k, x + tip, top - 7, col("rambutan-50"), 3, 3);
		dot(k, x - 8, top + 1, col("rambutan-200"), 15, 4); dot(k, x - 7, top + 1, col("rambutan-50"), 14, 3);
	} else if (hat === "party") {
		for (let i = 0; i < 12; i++) { const half = Math.round((12 - i) * 0.42); row(-half, 2 - i, half * 2 + 1, Math.floor((i + 1) / 3) % 2 ? "dragonfruit-400" : "blueberry-400"); row(half, 2 - i, 1, "mangosteen-700"); }
		dot(k, x - 1, top - 12, col("durian-300"), 3, 3); dot(k, x - 2, top - 11, col("durian-200"), 5, 1);
	} else {
		for (let i = 0; i < 11; i++) { const half = Math.round((12 - i) * 0.45); const lean = i > 7 ? i - 7 : 0; row(-half + lean, -i, half * 2 + 1, i === 1 || i === 2 ? "persimmon-500" : "mangosteen-900"); if (i > 2) row(-half + lean, -i, 1, "mangosteen-700"); }
		dot(k, x - 11, top + 1, col("mangosteen-950"), 23, 2); dot(k, x - 10, top + 1, col("mangosteen-800"), 20, 1);
	}
}
