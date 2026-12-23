import { size } from "./letters.ts";
import { type Checked, check, exactly, whole } from "./match.ts";
import type { Question } from "./question.ts";

export type Reading =
	| { kind: "lay"; name: string; typo: boolean }
	/** `sinks` drops the word in the sea. `missing` means it may be a fair answer the list lacks. */
	| { kind: "say"; text: string; sinks: boolean; missing: boolean }
	| { kind: "empty" };

const say = (text: string, { sinks = false, missing = false } = {}): Reading => ({ kind: "say", text, sinks, missing });

/** What a plural might be the plural of. */
function singulars(typed: string): string[] {
	const text = typed.trim();
	return [
		...(/ies$/i.test(text) ? [text.replace(/ies$/i, "y")] : []),
		...(/ves$/i.test(text) ? [text.replace(/ves$/i, "f")] : []),
		...(/[^s]s$/i.test(text) ? [text.replace(/s$/i, "")] : []),
		...(/es$/i.test(text) ? [text.replace(/es$/i, "")] : []),
	];
}

const checked = new WeakMap<Question, { answers: Checked; misses: Checked }>();

/** The answers and the misses as the checker wants them, made once so it can remember them. */
function checksFor(question: Question): { answers: Checked; misses: Checked } {
	const before = checked.get(question);
	if (before) return before;
	const { answers, misses, wrong, filler, apart, known } = question;
	const others = [...apart, ...misses.flatMap((answer) => [answer.name, ...(answer.also ?? [])])];
	const made = { answers: { answers, wrong, filler, others, known }, misses: { answers: misses, filler, others: apart } };
	checked.set(question, made);
	return made;
}

/** Reads what a player typed as an answer to a question. */
export function read(question: Question, typed: string): Reading {
	// Nothing on a list is near this long, and the checker's work grows with the length.
	const text = typed.slice(0, 80);
	const { answers, misses } = checksFor(question);
	const lay = (name: string, typo: boolean): Reading =>
		!question.long && question.short.includes(name) ? say("Write it out.", { sinks: true }) : { kind: "lay", name, typo };
	const why = (name: string) => (question.lacks && (!question.miss || question.near.includes(name)) ? `${name} ${question.lacks}.` : (question.miss ?? "Not on our list."));

	const first = check(answers, text);
	if (first.kind === "empty") return { kind: "empty" };
	// "Orkney Islands" is on the list by that name, so it isn't read as "Orkney" to make it fit.
	const missed = exactly(misses, text);
	const explained = first.kind === "wrong" && first.why;
	if (!explained && missed && whole(missed) === whole(text)) return say(why(missed), { sinks: true });
	if (first.kind === "right" && !first.typo) return lay(first.name, false);
	const plurals = singulars(text);
	for (const what of plurals) {
		const name = exactly(answers, what);
		if (name) return lay(name, false);
	}
	if (first.kind === "wrong" && first.why) return say(first.why, { sinks: true });
	for (const what of [text, ...plurals]) {
		const name = exactly(misses, what);
		if (name) return say(why(name), { sinks: true });
	}

	if (first.kind === "right") return lay(first.name, true);
	// "Donkies" is a slip for "donkeys". "Danvers" is a real place, and not a lot of Denvers.
	if (first.kind === "close" || (first.kind === "wrong" && !first.real)) {
		for (const what of plurals) {
			const one = check(answers, what);
			if (one.kind === "right") return lay(one.name, true);
		}
	}
	if (first.kind === "unclear") return say(first.ask);
	if (first.kind === "part") return say("Say the whole name.", { missing: true });
	if (first.kind === "close") return say("So close. Check the spelling.", { missing: true });
	// It may be a slip for something real that misses the twist. It may also be right, and missing from the list.
	const near = check(misses, text);
	if (near.kind === "right") return say(`Not on our list. If you mean ${near.name}, that doesn't fit.`, { sinks: true, missing: true });
	return say("Not on our list.", { sinks: true, missing: size(text) > 0 });
}
