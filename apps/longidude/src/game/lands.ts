/** A voyage's course: how far each land is, and which come in which order. Distances are in points. */
export type Way = "east" | "west";
export const WAYS: readonly Way[] = ["east", "west"];
/** What wins each way. It counts letters out loud, so nobody takes it for the size of the thing. */
export const GOALS: Record<Way, string> = { east: "Most letters", west: "Fewest letters" };
export type LandName = "pandan" | "durian" | "dragonfruit" | "blueberry" | "persimmon" | "lychee" | "mangosteen";

/** A perfect voyage, which goes half way round the world. */
export const COURSE = 600;
/** Where each land begins. They get no farther apart, so a better voyage always shows more of them. */
export const STARTS: readonly number[] = [0, 60, 150, 240, 330, 420, 510];
export const ORDER: Record<Way, readonly LandName[]> = {
	east: ["pandan", "durian", "dragonfruit", "blueberry", "persimmon", "lychee", "mangosteen"],
	west: ["pandan", "persimmon", "blueberry", "dragonfruit", "durian", "lychee", "mangosteen"],
};
export const NAMES: Record<LandName, string> = {
	pandan: "Pandan Bay",
	durian: "Durian Dunes",
	dragonfruit: "Dragonfruit Town",
	blueberry: "Blueberry Ice",
	persimmon: "Persimmon Canyon",
	lychee: "Lychee Volcano",
	mangosteen: "Mangosteen Night",
};

/** Which land a voyage has reached, counted from 0. */
export const legOf = (points: number): number => Math.max(0, STARTS.findLastIndex((start) => points >= start));
export const landOf = (way: Way, points: number): LandName => ORDER[way][legOf(points)] as LandName;
export const degreesOf = (points: number): number => Math.round((points * 180) / COURSE);
/** "101° east". The start is on the line, and is neither. */
export const bearing = (way: Way, points: number): string => (degreesOf(points) ? `${degreesOf(points)}° ${way}` : "0°");
