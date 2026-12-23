/** A voyage's course: how far each land is, and which come in which order. Distances are in degrees. */
export type Way = "east" | "west";
export const WAYS: readonly Way[] = ["east", "west"];
/** What wins each way. It counts letters out loud, so nobody takes it for the size of the thing. */
export const GOALS: Record<Way, string> = { east: "Most letters", west: "Fewest letters" };
/** The same as a sentence, which is said once as a voyage is set out on. */
export const CALLS: Record<Way, string> = { east: "The most letters win", west: "The fewest letters win" };
export type LandName = "pandan" | "durian" | "dragonfruit" | "blueberry" | "persimmon" | "lychee" | "rambutan" | "longan" | "jackfruit" | "coconut" | "starfruit" | "mangosteen";

/** The game went out with six questions a voyage, and the days up to this one keep them. Every day since has seven. */
export const SIXES = 7;
export const questionsOn = (day: number): number => (day <= SIXES ? 6 : 7);
/** The most points an answer is worth, and a whole voyage. A perfect voyage goes half way round the world. */
export const BEST = 100;
export const courseOn = (day: number): number => questionsOn(day) * BEST;
/** Where each land begins. They get no farther apart, so a better voyage always shows more of them. */
export const STARTS: readonly number[] = [0, 18, 45, 72, 99, 126, 153];
/** The two ways share the bay they start from and the far side, where they meet. */
export const ORDER: Record<Way, readonly LandName[]> = {
	east: ["pandan", "durian", "dragonfruit", "blueberry", "persimmon", "lychee", "mangosteen"],
	west: ["pandan", "rambutan", "longan", "jackfruit", "coconut", "starfruit", "mangosteen"],
};
export const NAMES: Record<LandName, string> = {
	pandan: "Pandan Bay",
	durian: "Durian Dunes",
	dragonfruit: "Dragonfruit Town",
	blueberry: "Blueberry Ice",
	persimmon: "Persimmon Canyon",
	lychee: "Lychee Volcano",
	rambutan: "Rambutan Reef",
	longan: "Longan Woods",
	jackfruit: "Jackfruit Ruins",
	coconut: "Coconut Storm",
	starfruit: "Starfruit Sky",
	mangosteen: "Mangosteen Night",
};

/** Which land a voyage has reached, counted from 0. */
export const legOf = (degrees: number): number => Math.max(0, STARTS.findLastIndex((start) => degrees >= start));
export const landOf = (way: Way, degrees: number): LandName => ORDER[way][legOf(degrees)] as LandName;
/** How far a day's points go. It's exact, so that days can be added up and compared. */
export const degreesOf = (points: number, day: number): number => (points * 180) / courseOn(day);
/** "101° east". The start is on the line, and is neither. */
export const bearing = (way: Way, degrees: number): string => (Math.round(degrees) ? `${Math.round(degrees)}° ${way}` : "0°");
/** The same for a voyage that's over, which had a way to go even if it never left. */
export const headed = (way: Way, degrees: number): string => `${Math.round(degrees)}° ${way}`;
