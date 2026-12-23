/** What each land sounds like while the raft is in it: water and air that never stop, and something heard now and then. */
import type { LandName } from "../game/lands.ts";
import type { Note } from "./notes.ts";

/** Noise with most of it taken away. It swells and dies down once every `sway` seconds, by as much as `depth`. */
export interface Bed { filter: "lowpass" | "bandpass" | "highpass"; pitch: number; narrow?: number; loud: number; sway: number; depth: number }
export interface Ambience { beds: readonly Bed[]; calls: readonly (readonly Note[])[]; /** The least and the most seconds between two calls. */ every: readonly [number, number] }

const sea = (loud: number, sway = 7): Bed => ({ filter: "lowpass", pitch: 420, loud, sway, depth: 0.55 });
const wind = (pitch: number, loud: number, sway = 9): Bed => ({ filter: "bandpass", pitch, narrow: 2.2, loud, sway, depth: 0.7 });
/** The same short note, a few times over. */
const again = (times: number, gap: number, note: Note): Note[] => Array.from({ length: times }, (_, i) => ({ ...note, at: (note.at ?? 0) + i * gap }));
const bell = (pitch: number, at: number, loud = 0.022): Note[] => [{ at, pitch, long: 1.5, loud }, { at, pitch: pitch * 2.76, long: 0.5, loud: loud * 0.35 }];

export const AMBIENCE: Record<LandName, Ambience> = {
	// Small waves, and a bird in the pandans.
	pandan: {
		beds: [sea(0.13)],
		calls: [
			[{ pitch: 2300, to: 3100, long: 0.09, loud: 0.022 }, { at: 0.13, pitch: 2900, to: 2100, long: 0.12, loud: 0.02 }],
			again(3, 0.12, { pitch: 2700, to: 3300, long: 0.07, loud: 0.018 }),
		],
		every: [4, 10],
	},
	// Wind over sand.
	durian: { beds: [sea(0.06), wind(520, 0.11, 8), wind(1500, 0.03, 5)], calls: [[{ wave: "hiss", pitch: 2600, to: 1400, long: 1.4, loud: 0.03, soft: 0.5 }]], every: [5, 11] },
	// Wind chimes on somebody's porch.
	dragonfruit: { beds: [sea(0.11)], calls: [[...bell(1047, 0), ...bell(1319, 0.22), ...bell(1568, 0.5)], [...bell(1568, 0), ...bell(1175, 0.31)], bell(1319, 0)], every: [4, 9] },
	// Thin wind, and ice that ticks and sings.
	blueberry: { beds: [sea(0.06), wind(900, 0.07, 11), wind(2400, 0.02, 7)], calls: [[...bell(2349, 0, 0.012), ...bell(3136, 0.09, 0.01)], [{ pitch: 1300, to: 340, long: 0.5, loud: 0.018 }]], every: [4, 9] },
	// Wind through a canyon, and a pebble that echoes.
	persimmon: { beds: [sea(0.07), wind(300, 0.14, 10)], calls: [[0.05, 0.026, 0.013, 0.006].map((loud, i) => ({ at: i * 0.27, pitch: 760, to: 640, long: 0.07, loud, wave: "triangle" }))], every: [5, 12] },
	// The mountain rumbles, and embers crackle.
	lychee: {
		beds: [sea(0.05), { filter: "lowpass", pitch: 110, loud: 0.42, sway: 6, depth: 0.5 }],
		calls: [[0, 0.07, 0.11, 0.24, 0.29, 0.43].map((at, i) => ({ at, wave: "hiss", pitch: 2200 + ((i * 700) % 1900), long: 0.02, loud: 0.09 })), [{ wave: "hiss", pitch: 120, to: 60, long: 1.8, loud: 0.2, soft: 0.4 }]],
		every: [1.5, 5],
	},
	// Crickets, and a frog.
	mangosteen: {
		beds: [sea(0.08, 9)],
		calls: [again(4, 0.055, { pitch: 4300, long: 0.045, loud: 0.013 }), [...again(3, 0.055, { pitch: 4500, long: 0.045, loud: 0.01 }), ...again(3, 0.055, { at: 0.5, pitch: 4500, long: 0.045, loud: 0.01 })], again(2, 0.2, { pitch: 190, to: 150, long: 0.12, loud: 0.03, wave: "triangle" })],
		every: [0.9, 2.6],
	},
	// Waves breaking on the reef, and gulls.
	rambutan: { beds: [sea(0.14, 6), { filter: "bandpass", pitch: 1300, loud: 0.022, sway: 6, depth: 0.9 }], calls: [again(3, 0.26, { pitch: 1500, to: 950, long: 0.2, loud: 0.014, wave: "triangle" }), [{ pitch: 1250, to: 1650, long: 0.3, loud: 0.013, wave: "triangle" }]], every: [5, 12] },
	// Leaves, a woodpecker and an owl.
	longan: { beds: [sea(0.06), { filter: "highpass", pitch: 3200, loud: 0.01, sway: 5, depth: 0.85 }], calls: [again(7, 0.06, { wave: "hiss", pitch: 1100, long: 0.03, loud: 0.07 }), [{ pitch: 390, to: 370, long: 0.24, loud: 0.028, soft: 0.05 }, { at: 0.36, pitch: 390, to: 340, long: 0.5, loud: 0.028, soft: 0.05 }]], every: [5, 11] },
	// Insects in the trees, and frogs among the lotus.
	jackfruit: { beds: [sea(0.07), { filter: "bandpass", pitch: 5200, narrow: 9, loud: 0.022, sway: 3.4, depth: 0.8 }], calls: [again(3, 0.17, { pitch: 230, to: 170, long: 0.11, loud: 0.032, wave: "triangle" }), again(2, 0.3, { pitch: 1700, to: 2500, long: 0.16, loud: 0.014 })], every: [3, 8] },
	// Rain, wind, and thunder a long way off. The near thunder comes with its lightning.
	coconut: { beds: [sea(0.16, 4), { filter: "highpass", pitch: 2200, loud: 0.022, sway: 5, depth: 0.25 }, wind(420, 0.13, 6)], calls: [[{ wave: "hiss", pitch: 110, to: 45, long: 2.8, loud: 0.9, soft: 0.5 }]], every: [9, 18] },
	// Water falling from a long way up, and the first stars.
	starfruit: { beds: [sea(0.06), { filter: "bandpass", pitch: 1900, narrow: 0.6, loud: 0.014, sway: 8, depth: 0.3 }], calls: [[...bell(1760, 0, 0.013), ...bell(2093, 0.16, 0.012), ...bell(2637, 0.34, 0.01)], bell(2637, 0, 0.012)], every: [4, 9] },
};

/** How much of each land is heard when the voyage stands at `at`, counted in lands: halfway from one to the next is half of both. */
export function shares(order: readonly LandName[], at: number): Map<LandName, number> {
	const heard = new Map<LandName, number>();
	for (const [i, land] of order.entries()) {
		const share = 1 - Math.abs(at - i);
		if (share > 0.001) heard.set(land, share);
	}
	return heard;
}
