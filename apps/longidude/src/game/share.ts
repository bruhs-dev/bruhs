import { type Way, WAYS, bearing } from "./lands.ts";
import { type RatingName, type Round, isFinished, pointsOf, rate } from "./rules.ts";

const SQUARES: Record<RatingName, string> = { perfect: "🟨", excellent: "🟪", great: "🟦", ok: "🟩", weak: "🟫" };
const NONE = "⬛";

/** The day to paste into a chat: how far each finished voyage got and how good each word was, and never which. */
export function shareText(day: number, voyages: Record<Way, readonly Round[]>, url: string): string {
	const rows = WAYS.filter((way) => isFinished(voyages[way])).flatMap((way) => {
		const rounds = voyages[way];
		const points = pointsOf(rounds);
		return [`${bearing(way, points)}${points === 0 ? ` ${way}` : ""}`, rounds.map(({ name, points: each }) => (name === null ? NONE : SQUARES[rate(each).kind])).join("")];
	});
	return [`Longidude ${day}`, ...rows, url].join("\n");
}
