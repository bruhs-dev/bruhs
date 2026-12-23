import { BEST, type Way, degreesOf, questionsOn } from "./lands.ts";
import { size } from "./letters.ts";
import type { Question } from "./question.ts";

export const SECONDS = 30;

export type RatingName = "rocket" | "speedboat" | "sailboat" | "canoe" | "driftwood";
export interface Rating {
	kind: RatingName;
	name: string;
	least: number;
	/** The fruit it is colored with. */
	fruit: string;
	/** Its boat where the game's own can't go, in a message. */
	emoji: string;
}
/** How far a word takes the raft, as something that goes about that far. */
export const RATINGS: readonly Rating[] = [
	{ kind: "rocket", name: "Rocket", least: BEST, fruit: "durian", emoji: "🚀" },
	{ kind: "speedboat", name: "Speedboat", least: 90, fruit: "dragonfruit", emoji: "🚤" },
	{ kind: "sailboat", name: "Sailboat", least: 70, fruit: "blueberry", emoji: "⛵" },
	{ kind: "canoe", name: "Canoe", least: 50, fruit: "pandan", emoji: "🛶" },
	{ kind: "driftwood", name: "Driftwood", least: 0, fruit: "rambutan", emoji: "🪵" },
];
/** What a question with no answer gets. It isn't a rating, and the raft doesn't move. Some fonts have a plain anchor, so this one asks for the emoji. */
export const ANCHOR = { name: "Anchor", emoji: "⚓\u{FE0F}" } as const;
export const rate = (points: number): Rating => RATINGS.find(({ least }) => points >= least) as Rating;
/** How good an answer is as a number, from 0 for driftwood to 4 for a rocket. The scene and the sounds go by it. */
export const gradeOf = (points: number): number => RATINGS.length - 1 - RATINGS.indexOf(rate(points));

export interface Rank {
	name: string;
	letters: number;
	/** How many answers on the list beat it, and how many answers there are. */
	beaten: number;
	of: number;
	points: number;
}
/** Points are the share of the list an answer beats or matches. Only one that nothing beats gets 100. */
export function rank({ long, counts }: Pick<Question, "long" | "counts">, name: string): Rank {
	const letters = size(name);
	let [beaten, of] = [0, 0];
	counts.forEach((many, length) => {
		of += many;
		if (long ? length > letters : length < letters) beaten += many;
	});
	return { name, letters, beaten, of, points: beaten === 0 ? BEST : Math.min(BEST - 1, Math.max(1, Math.round(BEST - (BEST * beaten) / of))) };
}

/** One question as played. No name means there was no answer in time, or it was skipped. */
export interface Round {
	name: string | null;
	points: number;
}
export interface Play {
	day: number;
	way: Way;
	/** The questions answered so far, in order. */
	rounds: Round[];
}
export const isFinished = (rounds: readonly Round[], day: number): boolean => rounds.length >= questionsOn(day);
export const pointsOf = (rounds: readonly Round[]): number => rounds.reduce((sum, { points }) => sum + points, 0);
/** How far a voyage has got, in degrees. */
export const farOf = (rounds: readonly Round[], day: number): number => degreesOf(pointsOf(rounds), day);

/** Answers the next question. The first answer is final, so a finished voyage doesn't change. */
export function answer(play: Play, question: Question, name: string | null): Play {
	if (isFinished(play.rounds, play.day)) return play;
	return { ...play, rounds: [...play.rounds, { name, points: name === null ? 0 : rank(question, name).points }] };
}

export interface Rung extends Rank {
	rating: Rating;
	mine: boolean;
}
/** One answer for each rating, best first, with the player's own where it belongs. The top one is the best there is. */
export function ladder(question: Question, name: string | null): Rung[] {
	const mine = name === null ? null : rank(question, name);
	const known = question.known.map((other) => rank(question, other));
	// The same question always shows the same answers, and different questions don't all show the first.
	const pick = [...question.id].reduce((sum, mark) => (sum * 31 + (mark.codePointAt(0) ?? 0)) % 9973, 7);
	return RATINGS.flatMap((rating): Rung[] => {
		if (mine && rate(mine.points) === rating) return [{ ...mine, rating, mine: true }];
		const fits = known.filter(({ points }) => rate(points) === rating);
		const row = rating.least === BEST ? fits[0] : fits[pick % fits.length];
		return row ? [{ ...row, rating, mine: false }] : [];
	});
}

/** How an answer stands among the others, in words. */
export function standing(question: Question, name: string): string {
	const { letters, beaten, of } = rank(question, name);
	const more = question.long ? "more" : "fewer";
	const others = beaten === 0 ? `Nothing on our list has ${more}.` : `${beaten.toLocaleString("en")} of ${of.toLocaleString("en")} ${beaten === 1 ? "has" : "have"} ${more}.`;
	return `${letters} ${letters === 1 ? "letter" : "letters"}. ${others}`;
}
