import { NAMES, type Way, WAYS, headed, landOf } from "./lands.ts";
import { ANCHOR, type Round, farOf, isFinished, rate } from "./rules.ts";

/** The day to paste into a chat: where each finished voyage got to and how good each word was, and never which. */
export function shareText(day: number, voyages: Record<Way, readonly Round[]>, url: string): string {
	const rows = WAYS.filter((way) => isFinished(voyages[way], day)).flatMap((way) => {
		const rounds = voyages[way];
		const far = farOf(rounds, day);
		return [`${headed(way, far)}, ${NAMES[landOf(way, far)]}`, rounds.map(({ name, points }) => (name === null ? ANCHOR : rate(points)).emoji).join("")];
	});
	return [`Longidude ${day}`, ...rows, url].join("\n");
}
