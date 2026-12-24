/** The voyage's own lettering. */
import { type Ctx, dot } from "./ink.ts";

/* ---------------------------------------------------------------- letters, five by seven, thickened by a pixel */
export const FONT: Record<string, string> = {
	"°": "0C12120C000000",
	"%":  "18190204081303", "+": "0004041F040400", "#": "0A0A1F0A1F0A0A", " ": "00000000000000",
	A: "0E11111F111111", B: "1E11111E11111E", C: "0E11101010110E", D: "1E11111111111E", E: "1F10101E10101F", F: "1F10101E101010", G: "0E11101711110F",
	H: "1111111F111111", I: "0E04040404040E", J: "0702020202120C", K: "11121418141211", L: "1010101010101F", M: "111B1515111111", N: "11191513111111",
	O: "0E11111111110E", P: "1E11111E101010", Q: "0E11111115120D", R: "1E11111E141211", S: "0F10100E01011E", T: "1F040404040404", U: "1111111111110E",
	V: "11111111110A04", W: "11111115151B11", X: "11110A040A1111", Y: "11110A04040404", Z: "1F01020408101F",
	0: "0E11131519110E", 1: "040C040404040E", 2: "0E11010204081F", 3: "1F02040201110E", 4: "02060A121F0202", 5: "1F101E0101110E", 6: "0608101E11110E", 7: "1F010204080808", 8: "0E11110E11110E", 9: "0E11110F01020C",
};
/** Letters that aren't another one with an accent, and the one each is drawn as. The zero has a stroke through it, like Ø. */
const LIKE: Record<string, string> = { Ł: "L", Đ: "D", Æ: "A", Ŋ: "N", Ø: "0" };
/** The picture of a letter, without its accent, or null if there's none. */
export const shapeOf = (mark: string): string | null => FONT[mark] ?? FONT[LIKE[mark] ?? mark.normalize("NFD")[0] ?? ""] ?? null;
export function glyph(g: Ctx, mark: string, x: number, y: number, c: string) {
	const rows = shapeOf(mark) ?? FONT["0"]!;
	for (let r = 0; r < 7; r++) {
		const bits = Number.parseInt(rows.slice(r * 2, r * 2 + 2), 16);
		for (let b = 0; b < 5; b++) if (bits & (16 >> b)) dot(g, x + b, y + r, c, 2, 1);
	}
}
