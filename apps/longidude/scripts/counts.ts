/**
 * Prints how the game is going: who plays each day, how far they get, and how each question of one day went.
 *
 *   node scripts/counts.ts            # the last 7 days, and today's questions
 *   node scripts/counts.ts 12         # the 7 days up to day 12, and day 12's questions
 *   node scripts/counts.ts --local    # from the API on this computer
 */
import { execFileSync } from "node:child_process";
import path from "node:path";
import { dateOf, dayNumber } from "../src/game/calendar.ts";
import { questionsOn } from "../src/game/lands.ts";

interface Voyages { day: number; way: "east" | "west"; late: boolean; started: number; finished: number; shared: number; players: number; fresh: number; back: number; scores: number[] }
interface Asked { day: number; question: string; at: number; skipped: number; ranOut: number; points: number; scores: number[] }

const local = process.argv.includes("--local");
const day = Number(process.argv.slice(2).find((each) => !each.startsWith("-")) ?? dayNumber(new Date()));
if (!Number.isInteger(day) || day < 1) throw new Error("Give a day's number, such as 12.");
const from = Math.max(1, day - 6);
const said = execFileSync("npx", ["convex", "run", ...(local ? [] : ["--prod"]), "longidude:totals", JSON.stringify({ from: Math.max(1, from - 1), to: day })], {
	cwd: path.join(import.meta.dirname, "../../api"),
	encoding: "utf8",
	env: { ...process.env, ...(local ? {} : { CONVEX_DEPLOYMENT: "prod:earnest-wren-707" }) },
});
const { voyages, questions } = JSON.parse(said) as { voyages: Voyages[]; questions: Asked[] };

const sum = (all: readonly number[]) => all.reduce((a, b) => a + b, 0);
const share = (part: number, whole: number) => (whole ? `${Math.round((part * 100) / whole)}%` : "");
const total = (of: number, key: "started" | "finished" | "shared" | "players" | "fresh" | "back") => sum(voyages.filter((each) => each.day === of && !each.late).map((each) => each[key]));
const named = (of: number) => `${of}, ${dateOf(of).toLocaleDateString("en", { month: "short", day: "numeric", timeZone: "UTC" })}`;

console.log("\nPlayers. \"Came back\" is the share of the day before's players who played again.");
console.table(Object.fromEntries(Array.from({ length: day - from + 1 }, (_, i) => from + i).map((of) => {
	const [players, started, finished] = [total(of, "players"), total(of, "started"), total(of, "finished")];
	return [named(of), { players, new: total(of, "fresh"), "came back": share(total(of, "back"), total(of - 1, "players")), voyages: started, finished: share(finished, started), shared: share(total(of, "shared"), finished) }];
})));

console.log(`\nVoyages of day ${named(day)}, by how much of the way they got.`);
const tens = Array.from({ length: 11 }, (_, i) => (i === 10 ? "100%" : `${i * 10}%`));
console.table(Object.fromEntries(voyages.filter((each) => each.day === day).map((each) => [`${each.way}${each.late ? ", played later" : ""}`, { started: each.started, finished: each.finished, ...Object.fromEntries(tens.map((name, i) => [name, each.scores[i]])) }])));

console.log(`\nQuestions of day ${named(day)}. "Left" is who answered this one and not the next. Past plays are in here too.`);
for (const [way, goal] of [["east", "long"], ["west", "short"]] as const) {
	const asked = questions.filter((each) => each.day === day && each.question.startsWith(goal)).sort((a, b) => a.at - b.at);
	const met = (each: Asked | undefined) => (each ? sum(each.scores) + each.skipped + each.ranOut : 0);
	if (asked.length === 0) continue;
	console.log(way);
	console.table(asked.map((each) => {
		const [seen, answered] = [met(each), sum(each.scores)];
		const next = asked.find(({ at }) => at === each.at + 1);
		return { question: each.question, seen, answered: share(answered, seen), skipped: share(each.skipped, seen), "ran out": share(each.ranOut, seen), points: answered ? Math.round(each.points / answered) : "", "90 up": share(sum(each.scores.slice(9)), answered), "under 50": share(sum(each.scores.slice(0, 5)), answered), left: each.at < questionsOn(day) - 1 ? share(Math.max(0, seen - met(next)), seen) : "" };
	}));
}
