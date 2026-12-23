/** The letters and digits of a name, in capitals. These are what a word is worth. */
export const letters = (name: string): string[] =>
	[...name.normalize("NFC").replace(/^the\s+(?=\S)/i, "")].filter((mark) => /[\p{L}\p{N}]/u.test(mark)).map((mark) => mark.toUpperCase());

export const size = (name: string): number => letters(name).length;
