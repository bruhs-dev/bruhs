/** Where things are in `waiting.png`, the raft on the loading screen. `scripts/icons.ts` draws it, so the page has it before any of the scene's code. */
const word = "LOADING";
/** The word's sails are cut from under the raft, each in a cell this big. */
const sail = { wide: 22, tall: 45 };

export const WAITING = {
	word,
	sail,
	/** Both the raft and the row of sails under it fit in this. */
	wide: word.length * sail.wide,
	/** How tall the raft is, down to the bottom of its floats. */
	tall: 66,
	/** The row the deck is on. */
	deck: 50,
	/** The row the water comes up to. */
	line: 61,
	/** Where the first sail's cell begins, and how far on the next one is. */
	first: 27,
	apart: 14,
} as const;
