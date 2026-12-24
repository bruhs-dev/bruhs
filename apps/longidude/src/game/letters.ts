/** Marks inside a word, such as an apostrophe. What's either side of one closes up. The last two look like apostrophes, and count as letters in Unicode. */
export const INSIDE = /['’‘`.ʻʼ]/g;

export interface Spread {
	mark: string;
	/** Its place in the row, where the gaps between words take one each. */
	at: number;
}
/** The letters and digits of a name, in capitals, with one empty place wherever anything else comes between them. */
export function spread(name: string): Spread[] {
	const row: Spread[] = [];
	let [at, gap] = [0, false];
	for (const mark of name.normalize("NFC").replace(/^the\s+(?=\S)/i, "").replace(INSIDE, "")) {
		if (/[\p{L}\p{N}]/u.test(mark)) {
			if (gap && row.length > 0) at++;
			row.push({ mark: mark.toUpperCase(), at: at++ });
			gap = false;
		} else if (!/\p{M}/u.test(mark)) gap = true;
	}
	return row;
}

/** What a word is worth. The gaps aren't letters, so they're worth nothing. */
export const letters = (name: string): string[] => spread(name).map(({ mark }) => mark);

export const size = (name: string): number => letters(name).length;
