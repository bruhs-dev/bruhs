/** A boat for each rating, and an anchor for no answer. They're as wide apart in shape as in color, to be told apart small. */
import type { RatingName } from "../game/rules.ts";
import { col, dot, sheet } from "./ink.ts";

export type BoatName = RatingName | "anchor";
export const SIDE = 16;
/** `k` is the outline. The rest go from light to dark in pairs or threes: wood, sails, hulls, water. */
export const INKS: Record<string, string> = {
	k: "longan-950", w: "rambutan-50", v: "rambutan-200", g: "rambutan-300", G: "rambutan-500",
	c: "persimmon-400", b: "persimmon-600", a: "persimmon-800", o: "persimmon-500",
	r: "lychee-500", R: "lychee-700", y: "durian-300", Y: "durian-500",
	l: "blueberry-300", L: "blueberry-500", p: "dragonfruit-400", P: "dragonfruit-600",
	n: "pandan-400", N: "pandan-600", m: "mangosteen-300", M: "mangosteen-500",
};
export const BOATS: Record<BoatName, readonly string[]> = {
	rocket: [
		".......kk.......",
		"......krRk......",
		".....krrRRk.....",
		".....kwyyYk.....",
		"....kwyyyyYk....",
		"....kwykkyYk....",
		"....kwklLkYk....",
		"....kwklLkYk....",
		"....kwykkyYk....",
		"...kkwyyyyYkk...",
		"..krkwyyyyYkRk..",
		".krrkwyyyyYkRRk.",
		".krrkkyyyYkkRRk.",
		".kkk..kock..kkk.",
		"......kyok......",
		".......yy.......",
	],
	speedboat: [
		"................",
		"................",
		"........kkkk....",
		".......kllLLk...",
		"......kllLLLk...",
		".....kkkkkkkkk..",
		"kkkkkkkkkkkkkkkk",
		"kwwwwwwwwwwwwwvk",
		"kpppppppppppppk.",
		".kpwwwwwwwwPPk..",
		".kPPPPPPPPPPk...",
		"..kkkkkkkkkk....",
		"wwlwwl.wwlw.wwl.",
		".llw.lwwl.wlll..",
		"................",
		"................",
	],
	sailboat: [
		".......kk.......",
		".......kLk......",
		"......kkLLk.....",
		".....klkLLk.....",
		"....kllkLLLk....",
		"...klllkLLLk....",
		"...klllkLLLLk...",
		"..kllllkLLLLk...",
		".klllllkLLLLLk..",
		".kkkkkkkkkkkkk..",
		".......kk.......",
		"kkkkkkkkkkkkkkkk",
		".kccccccccccbbk.",
		"..kbbbbbbbbbak..",
		"...kkkkkkkkkk...",
		"wwl.lwwl.wwl.lw.",
	],
	canoe: [
		"................",
		"............kk..",
		"...........kcck.",
		"..........kcbck.",
		"..........kbbk..",
		".........kckk...",
		"........kck.....",
		".kk....kck...kk.",
		"knkk..kck...kknk",
		"knnnkkkkkkkknnnk",
		"kNnnnnnnnnnnnnNk",
		".kNwNNwNNwNNwNk.",
		"..kNNNNNNNNNNk..",
		"...kkkkkkkkkk...",
		"wl.wwl.lwwl.wwl.",
		"................",
	],
	driftwood: [
		"................",
		"................",
		"..........kkk...",
		".........kvgk...",
		"........kvgk....",
		"..kkkkkkkvGkkkk.",
		".kccckvvvvvvvvvk",
		"kcbbbckgggkkgggk",
		"kcbkbckgkggggggk",
		"kcbbbckGGGGkkGGk",
		".kccckGGGGGGGGk.",
		"..kkkkkkkkkkkk..",
		"wwl.lwwl.wwwl.lw",
		".lww..lwl..lwwl.",
		"................",
		"................",
	],
	anchor: [
		"......kkkk......",
		".....kmmMMk.....",
		".....kmkkMk.....",
		".....kmmMMk.....",
		"...kkkkmMkkkk...",
		"..kmmmmmMMMMMk..",
		"...kkkkmMkkkk...",
		"......kmMk......",
		".kk...kmMk...kk.",
		"kmmk..kmMk..kMMk",
		"kmmmk.kmMk.kMMMk",
		".kmmk.kmMk.kMMk.",
		".kmmmkkmMkkMMMk.",
		"..kmmmmmMMMMMk..",
		"...kkmmmMMMkk...",
		".....kkkkkk.....",
	],
};

const kept = new Map<BoatName, HTMLCanvasElement>();
export function boat(name: BoatName): HTMLCanvasElement {
	const before = kept.get(name);
	if (before) return before;
	const [art, g] = sheet(SIDE, SIDE);
	BOATS[name].forEach((row, y) => [...row].forEach((mark, x) => { const ink = INKS[mark]; if (ink) dot(g, x, y, col(ink)); }));
	kept.set(name, art);
	return art;
}
