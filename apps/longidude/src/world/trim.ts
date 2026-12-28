/** What a holiday or a season puts on things. The things ask as they draw themselves. */
import type { Occasion } from "../game/holidays.ts";
import type { LandName } from "../game/lands.ts";
import type { Ctx } from "./ink.ts";
import type { Air, Look, Stage } from "./place.ts";

type Ball = readonly [x: number, y: number, r: number];
/** A place on the way: its land and which of the land's places it is, or one of the two at the ends. */
export type PlaceId = `${LandName} ${0 | 1 | 2}` | "home" | "finish";

/** Everything here is drawn over the thing itself, unless it says otherwise. `base` is the row under a thing's foot. */
export interface Trim {
	/** Over the leaves of a tree and under its fruit. The balls are what its crown is made of. */
	tree?(g: Ctx, crown: readonly Ball[], seed: number, scale: number): void;
	/** The water and grass in Pandan Bay, including the shore by the jetty. */
	bay?: Pick<Look, "sea" | "water"> & { turf: string[] };
	/** The inks of a sea almond's leaves, from dark to light. It's the tree only Pandan Bay has. */
	almond?(seed: number): string[];
	/** A palm. `at` gives the middle of its trunk at each height. */
	palm?(g: Ctx, at: (up: number) => number, base: number, tall: number, seed: number): void;
	/** A tree with bare branches, or with leaves only at the ends of them. `tips` is where they end, from left to right. */
	branches?(g: Ctx, tips: readonly (readonly [number, number])[], seed: number): void;
	pine?(g: Ctx, x: number, base: number, tall: number): void;
	hut?(g: Ctx, hut: { x: number; base: number; half: number; wall: number; sill: { x: number; y: number; w: number } }): void;
	/** A round door, by its middle. */
	door?(g: Ctx, x: number, y: number, r: number): void;
	fence?(g: Ctx, x: number, base: number, long: number): void;
	/** `peak` is the row its roof ends on. */
	house?(g: Ctx, x: number, base: number, half: number, peak: number): void;
	cactus?(g: Ctx, x: number, base: number, tall: number): void;
	pyramid?(g: Ctx, x: number, half: number, tall: number): void;
	igloo?(g: Ctx, x: number, base: number, r: number): void;
	/** A stone Bruh. `cy` is the middle of its face, and `turn` the way it looks. */
	idol?(g: Ctx, x: number, base: number, half: number, tall: number, cy: number, turn: "left" | "original" | "right"): void;
	/** The rope walk from one tree to another. */
	walk?(g: Ctx, at: (t: number) => readonly [number, number], long: number): void;
	/** The ship on the rocks. `mast` gives the middle of its mast at each height. */
	wreck?(g: Ctx, mast: (up: number) => number, base: number): void;
	/** Whether the lighthouse is painted at this spot. */
	stripe?(up: number, x: number): boolean;
	/** What color a giant mushroom is. */
	cap?: string;
	/** What hangs in place of a paper lantern. It's drawn as the scene is, and `y` is the end of its string. */
	lantern?(k: Ctx, x: number, y: number, n: number): void;
	/** The ink of a raft's pole or a pile of the jetty, three pixels wide. */
	pole?(up: number, i: number): string;
	jetty?(k: Ctx, left: number, right: number, top: number): void;
	/** In the sky, over the clouds and behind the lands. `head` is how much of it the words are on, `fruit` the land that's nearest, and `still` when nothing should move. */
	sky?(g: Ctx, sky: { w: number; head: number; horizon: number; clock: number; still: boolean; fruit: LandName; dark: number }): void;
	/** What's in a land's air, in place of its own. */
	air?: Partial<Record<LandName, Air[]>>;
	/** Some of what drifts past. */
	afloat?(k: Ctx, x: number, y: number, n: number, clock: number): void;
	/** What only one place has. `at` is as for the place's own things. */
	places?: Partial<Record<PlaceId, (g: Ctx, at: (x: number) => number) => void>>;
	/** The same for what moves, or stands in front of what does. */
	live?: Partial<Record<PlaceId, (stage: Stage) => void>>;
}

const ART: Record<Occasion, () => Promise<{ default: Trim }>> = {
	christmas: () => import("./holidays/christmas.ts"),
	newyear: () => import("./holidays/newyear.ts"),
	lunar: () => import("./holidays/lunar.ts"),
	valentine: () => import("./holidays/valentine.ts"),
	halloween: () => import("./holidays/halloween.ts"),
	spring: () => import("./holidays/spring.ts"),
	summer: () => import("./holidays/summer.ts"),
	autumn: () => import("./holidays/autumn.ts"),
	winter: () => import("./holidays/winter.ts"),
};
let now: { occasion: Occasion | null; trim: Trim | null } = { occasion: null, trim: null };
let asked = 0;
export const trim = (): Trim | null => now.trim;
export const celebrated = (): Occasion | null => now.occasion;
/** Puts an occasion's decorations up, or takes them down. They show once the scene is next laid out. Without them the game is only plainer, so it never fails. */
export async function celebrate(occasion: Occasion | null, load = occasion && ART[occasion]): Promise<void> {
	const mine = ++asked;
	let art: Trim | null = null;
	try {
		if (load) art = (await load()).default;
	} catch (error) {
		console.error(error);
	}
	if (mine === asked) now = { occasion, trim: art };
}

/** A light on a place's own sheet. The scene lights it, so that it can twinkle. `n` is its turn. */
export interface Bulb { x: number; y: number; n: number; ink: string; /** Only its glow, for something that's drawn already. */ bare: boolean }
let hanging: { g: Ctx; bulbs: Bulb[] } | null = null;
/** Draws a place and gives back the lights on it. */
export function strung(g: Ctx, paint: () => void): Bulb[] {
	const before = hanging;
	const mine = { g, bulbs: [] as Bulb[] };
	hanging = mine;
	try { paint(); } finally { hanging = before; }
	return mine.bulbs;
}
export function bulb(g: Ctx, x: number, y: number, n: number, ink: string, bare = false): void {
	// A crown can be wider than the sheet it's on, which cuts it off, and its lights go with it.
	if (hanging?.g === g && x >= 1 && x < g.canvas.width - 2) hanging.bulbs.push({ x: Math.round(x), y: Math.round(y), n, ink, bare });
}
