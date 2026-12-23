/** Every sound in the game, written out as notes. `sound.ts` plays them. */

/** One tone, or a rush of noise around a pitch. It starts `at` seconds in, slides `to` another pitch if there is one, and takes `soft` seconds to come up. The slide lasts as long as the tone unless it gets there `by` an earlier second. */
export interface Note { at?: number; pitch: number; to?: number; by?: number; long: number; loud: number; wave?: OscillatorType | "hiss"; soft?: number }

export type Noise =
	/** A letter lands, one note higher than the last, so a long word climbs a tune. */
	| { kind: "knock"; step: number }
	| { kind: "splash" | "creak" | "pop" | "hop" | "thunder" }
	/** Something in the scenery answers a finger, or turns up. */
	| { kind: "stone" | "latch" | "chirp" | "spout" | "whale" }
	/** Something that rings: a buoy low down, and crystals higher up. */
	| { kind: "bell"; step: number }
	/** A finger on the water. `across` is how far over the picture it is and `near` how far down the sea, both from 0 to 1. */
	| { kind: "plip"; across: number; near: number }
	/** The raft gets there. `well` is the rating, from 0 for driftwood to 4 for a rocket. */
	| { kind: "land"; well: number }
	/** A second goes by, with this many left. */
	| { kind: "tick"; left: number }
	/** Time ran out. */
	| { kind: "out" }
	/** The voyage is over, this many lands along. */
	| { kind: "end"; leg: number };

const SCALE = [0, 2, 4, 7, 9];
const note = (step: number) => 262 * 2 ** ((12 * Math.floor(step / 5) + (SCALE[step % 5] as number)) / 12);

/** What goes up on landing, one row for each rating. */
const RISES = [[], [5], [5, 7], [5, 7, 9], [5, 7, 8, 10, 12]];
/** The tune at the end. The farther the voyage got, the more of it there is. */
const TUNE = [3, 5, 7, 6, 8, 10, 9, 12];
/** The clock is only heard for this many seconds. */
export const TICKS = 5;

/** The whole second to tick for, when there are `left` seconds and `was` was the last one seen. */
export function second(left: number, was: number): { now: number; tick: boolean } {
	const now = Math.ceil(left);
	return { now, tick: now !== was && now > 0 && now <= TICKS };
}

export function notes(noise: Noise): Note[] {
	switch (noise.kind) {
		case "knock":
			return [{ pitch: note(Math.min(noise.step, 19)), long: 0.13, loud: 0.16, wave: "triangle" }, { pitch: 1800, long: 0.02, loud: 0.08, wave: "hiss" }];
		case "splash":
			return [{ pitch: 900, to: 300, long: 0.45, loud: 0.16, wave: "hiss" }];
		case "creak":
			return [{ pitch: 150, to: 105, long: 0.22, loud: 0.05, wave: "sawtooth" }, { at: 0.1, pitch: 500, to: 220, long: 0.6, loud: 0.07, wave: "hiss" }];
		case "pop":
			return [{ pitch: 420, to: 140, long: 0.09, loud: 0.12 }, { at: 0.03, pitch: 3200, long: 0.3, loud: 0.05, wave: "hiss" }];
		case "hop":
			return [{ pitch: 280, to: 560, long: 0.13, loud: 0.1 }];
		case "stone":
			return [{ pitch: 95, to: 60, long: 0.7, loud: 0.5, wave: "hiss", soft: 0.05 }, { pitch: 70, to: 52, long: 0.5, loud: 0.1, wave: "triangle" }];
		case "latch":
			return [{ pitch: 1400, long: 0.03, loud: 0.07, wave: "hiss" }, { at: 0.05, pitch: 260, to: 390, long: 0.24, loud: 0.035, wave: "sawtooth" }, { at: 0.42, pitch: 520, to: 780, long: 0.1, loud: 0.07 }, { at: 0.55, pitch: 780, to: 660, long: 0.12, loud: 0.06 }];
		case "chirp":
			return [0, 0.09, 0.2].map((at, i) => ({ at, pitch: 2300 + i * 260, to: 3000 + i * 200, long: 0.07, loud: 0.04 }));
		case "spout":
			return [{ pitch: 1700, to: 700, long: 1.3, loud: 0.14, wave: "hiss", soft: 0.05 }];
		case "whale":
			return [{ pitch: 150, to: 230, long: 1.3, loud: 0.12, soft: 0.3 }, { at: 1.2, pitch: 235, to: 120, long: 1.6, loud: 0.12, soft: 0.2 }, { pitch: 300, to: 460, long: 1.3, loud: 0.025, soft: 0.3 }];
		case "bell":
			return [{ pitch: note(noise.step), long: 1.4, loud: 0.07 }, { pitch: note(noise.step) * 2.76, long: 0.5, loud: 0.025 }];
		case "thunder":
			// A moment after the flash.
			return [{ at: 0.4, pitch: 900, to: 160, long: 0.6, loud: 0.45, wave: "hiss" }, { at: 0.45, pitch: 130, to: 45, long: 2.6, loud: 2.4, wave: "hiss", soft: 0.06 }, { at: 1.1, pitch: 85, to: 40, long: 2.2, loud: 1.6, wave: "hiss", soft: 0.3 }];
		case "plip": {
			// A slap, a bubble that shuts and shoots up in pitch, and a drop or two falling back in. Near water makes a bigger, deeper bubble.
			const { near } = noise;
			const pitch = 640 - near * 240;
			return [
				{ pitch: 2600 - near * 900, long: 0.035, loud: 0.06 + near * 0.05, wave: "hiss", soft: 0.002 },
				{ at: 0.01, pitch: 900, to: 500, long: 0.14 + near * 0.1, loud: 0.03 + near * 0.05, wave: "hiss", soft: 0.01 },
				{ at: 0.015, pitch, to: pitch * 2.1, by: 0.05 + near * 0.015, long: 0.13 + near * 0.05, loud: 0.13 + near * 0.05, soft: 0.012 },
				{ at: 0.085 + near * 0.03, pitch: pitch * 1.6, to: pitch * 2.7, by: 0.04, long: 0.08, loud: 0.05 + near * 0.02 },
				{ at: 0.17 + near * 0.05, pitch: pitch * 2.1, to: pitch * 3.1, by: 0.035, long: 0.06, loud: 0.012 + near * 0.02 },
			];
		}
		case "land": {
			const rise = RISES[noise.well] ?? [];
			if (!rise.length) return [{ pitch: 210, to: 98, long: 0.18, loud: 0.16 }, { at: 0.02, pitch: 500, to: 200, long: 0.3, loud: 0.08, wave: "hiss" }];
			const up = rise.map((step, i): Note => ({ at: 0.04 + i * 0.075, pitch: note(step), long: i === rise.length - 1 ? 0.45 : 0.16, loud: 0.12, wave: "triangle" }));
			// The gold comes down for a second or so, and rings where it lands.
			const gold = noise.well === 4 ? Array.from({ length: 22 }, (_, i): Note => ({ at: 0.42 + i * 0.055, pitch: note(15 + ((i * 7) % 10)), long: 0.22, loud: 0.034 * (1 - i / 30) })) : [];
			return [...notes({ kind: "pop" }), ...up, ...gold];
		}
		case "tick":
			return [{ pitch: noise.left % 2 ? 1175 : 880, long: 0.06, loud: 0.05 + (TICKS - noise.left) * 0.012, wave: "triangle" }, { pitch: 2600, long: 0.015, loud: 0.05, wave: "hiss" }];
		case "out":
			return [{ pitch: 196, to: 131, long: 0.7, loud: 0.12, wave: "triangle" }, { at: 0.02, pitch: 98, to: 65, long: 0.8, loud: 0.1 }];
		case "end": {
			const tune = TUNE.slice(0, noise.leg + 2).map((step, i): Note => ({ at: i * 0.12, pitch: note(step), long: 0.2, loud: 0.12, wave: "triangle" }));
			const last = tune.length * 0.12;
			const home = noise.leg >= 5 ? 10 : 5;
			return [...tune, ...[home, home + 2, home + 3].map((step, i): Note => ({ at: last + i * 0.02, pitch: note(step), long: 0.7 + noise.leg * 0.12, loud: 0.09, wave: "triangle" }))];
		}
	}
}
