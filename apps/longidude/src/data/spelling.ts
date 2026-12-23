import { fold } from "../game/match.ts";

/** A twist about how a name is spelled. These need no marks on a list, so every list has them. */
export interface Spelling {
	/** What sort it is. A day never has the same sort twice, apart from first letters. */
	kind: "start" | "end" | "has" | "no" | "double" | "same";
	/** Reads after "Name an animal". */
	ask: string;
	/** Reads after a name that misses. */
	miss: string;
	fits: (name: string) => boolean;
	/** Whether it hangs on counting a leading "the", or on "&" being read as "and". */
	unsure: (name: string) => boolean;
}

const bare = (name: string) => name.replace(/^the\s+(?=\S)/i, "");

/** "an F", but "a U". */
const a = (letter: string) => `${/[AEFHILMNORSX]/.test(letter) ? "an" : "a"} ${letter}`;

/** Reads "P" (starts with it), "end-N", "has-Q", "no-E", "double" or "same". Anything else isn't about spelling. */
export function spelling(twist: string): Spelling | null {
	const [, sort, letter = ""] = /^(?:(end|has|no)-)?([A-Z])$/.exec(twist) ?? [];
	const small = letter.toLowerCase();
	const made = (kind: Spelling["kind"], ask: string, miss: string, holds: (folded: string) => boolean): Spelling => {
		const fits = (name: string) => holds(fold(bare(name).replaceAll("&", " ")));
		return {
			kind,
			ask,
			miss,
			fits,
			unsure: (name) => {
				const written = holds(fold(name));
				// Lists file "The Bahamas" under B, and so do most people. Only a T that's turned down would be unfair.
				return kind === "start" ? written && !fits(name) : written !== fits(name);
			},
		};
	};
	if (twist === "double") return made("double", "with a double letter in its name", "has no double letter", (name) => /([a-z])\1/.test(name));
	if (twist === "same") return made("same", "with the same first and last letter", "doesn't start and end with the same letter", (name) => /^([a-z]).*\1$/.test(name));
	if (!letter) return null;
	if (sort === "end") return made("end", `ending in ${letter}`, `doesn't end in ${letter}`, (name) => name.endsWith(small));
	if (sort === "has") return made("has", `with ${a(letter)} in its name`, `has no ${letter} in it`, (name) => name.includes(small));
	if (sort === "no") return made("no", `with no ${letter} in its name`, `has ${a(letter)} in it`, (name) => !name.includes(small));
	return made("start", `starting with ${letter}`, `doesn't start with ${letter}`, (name) => name.startsWith(small));
}

const LETTERS = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
/** Every spelling twist there is. Leaving out a rare letter is no twist, so only the vowels are left out. */
export const SPELLINGS: readonly string[] = [
	...LETTERS,
	...["end", "has"].flatMap((sort) => LETTERS.map((letter) => `${sort}-${letter}`)),
	...["A", "E", "I", "O"].map((letter) => `no-${letter}`),
	"double",
	"same",
];
