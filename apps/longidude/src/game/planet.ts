/** The map: every land where it stands round the planet, in degrees. East is above 0 and west is below. */
import { type LandName, NAMES, ORDER, STARTS, WAYS, type Way } from "./lands.ts";

export interface Stop {
	land: LandName;
	/** How many lands come before it on the way there. */
	leg: number;
	/** None for the two that both ways share. */
	way: Way | null;
	/** The middle of it. */
	at: number;
}
/** How far each way has got, in degrees. Exact, or a land would be found a point early. */
export type Far = Record<Way, number>;

const LAST = STARTS.length - 1;
const borderOf = (leg: number): number => STARTS[leg] as number;

/** All of them, from the one after the far side going west to the far side itself. */
export const RING: readonly Stop[] = [
	...WAYS.flatMap((way) =>
		ORDER[way].slice(1, LAST).map((land, at): Stop => ({ land, leg: at + 1, way, at: ((borderOf(at + 1) + borderOf(at + 2)) / 2) * (way === "east" ? 1 : -1) })),
	),
	{ land: ORDER.east[0] as LandName, leg: 0, way: null, at: 0 },
	{ land: ORDER.east[LAST] as LandName, leg: LAST, way: null, at: 180 },
].sort((a, b) => a.at - b.at);

/** The same place, from -180 up to 180. */
export const wrap = (degrees: number): number => ((((degrees + 180) % 360) + 360) % 360) - 180;
/** The land a place is in, from its border up to the next, as a voyage counts them. */
export function standing(degrees: number): Stop {
	const at = wrap(degrees);
	const way: Way = at < 0 ? "west" : "east";
	const leg = STARTS.findLastIndex((_, each) => Math.abs(at) >= borderOf(each));
	return RING.find((stop) => stop.leg === leg && (stop.way ?? way) === way) as Stop;
}
/** The next one round, east with 1 and west with -1. */
export const beside = (stop: Stop, by: 1 | -1): Stop => RING[(RING.indexOf(stop) + by + RING.length) % RING.length] as Stop;

export function found({ leg, way }: Stop, far: Far): boolean {
	return (way ? far[way] : Math.max(far.east, far.west)) >= borderOf(leg);
}

/** A land in words. One that isn't found keeps its name to itself. */
export function told(stop: Stop, far: Far): { name: string; line: string } {
	const { land, leg, way } = stop;
	if (!found(stop, far)) return { name: "Unknown land", line: `Reach ${borderOf(leg)}° ${way ?? "either way"} to see it` };
	const line = way ? `${borderOf(leg)}° to ${borderOf(leg + 1)}° ${way}` : leg === 0 ? "Where every voyage starts" : "The far side, where both ways meet";
	return { name: NAMES[land], line };
}
