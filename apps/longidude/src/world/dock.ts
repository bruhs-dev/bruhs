/** The start of every day: a jetty in Pandan Bay with a raft on either side, and the Bruh's jump onto one of them. */
import type { Way } from "../game/lands.ts";
import { clamp, col, type Ctx, dot } from "./ink.ts";
import { B, DECK, flag, float, type Letter, mainsail, mast, sailed, SEAT, tiled } from "./rigging.ts";
import { trim } from "./trim.ts";

/** How long the jump takes, in milliseconds. */
export const LEAP = 500;
/** The part of it spent crouching. */
const CROUCH = 0.3;
/** From the middle of the jetty to either raft. */
const REACH = 17;
/** How high the jump goes over the deck. */
const HIGH = 26;

/** Where a raft is moored on a screen `w` wide: the left edge of its seat, which is next to the jetty, and both its ends. */
export function berth(way: Way, w: number): { seat: number; from: number; to: number } {
	const long = SEAT + 4 * B;
	const near = Math.ceil(w / 2) + REACH;
	return way === "east" ? { seat: near, from: near, to: near + long } : { seat: w - near - SEAT, from: w - near - long, to: w - near };
}

/**
 * Where something `wide` across begins, counted along the other way's voyage: both leave from the same jetty, their backs to
 * each other. `w` is how wide the screen is. For the view itself, which is as wide as that, it's where the view begins.
 */
export const over = (x: number, wide: number, w: number): number => w - 2 * berth("east", w).seat - x - wide;

/** The Bruh `t` of the way through its jump, from 0 to 1. `up` is over the deck. */
export function leap(t: number, from: number, to: number): { x: number; up: number; squash: number } {
	if (t <= CROUCH) return { x: from, up: 0, squash: 0.2 * Math.sin((clamp(t / CROUCH) * Math.PI) / 2) };
	const u = clamp((t - CROUCH) / (1 - CROUCH));
	return { x: from + (to - from) * u, up: 4 * HIGH * u * (1 - u), squash: u < 1 ? -0.12 : 0 };
}

export type Stage = "new" | "begun" | "done";
/** A raft at its mooring. */
export interface Moored {
	stage: Stage;
	/** How full its sails are, from 0 to 1. */
	wind: number;
	/** How far off its resting height it is, and how fast that's changing. */
	y: number;
	v: number;
}

/** How tall each sail of a word stands: highest in the middle, like a tall ship. */
export const standing = (i: number, n: number): number => 28 + 17 * Math.sin((Math.PI * (i + 0.5)) / Math.max(3, n));

/** A raft's own name, as the letters it carries. West is weights and east is sails, as they are under way. */
export const named = (way: Way, { wind }: Moored, clock: number): Letter[] =>
	[...way.toUpperCase()].map((mark, i) => ({
		mark, dyed: true, deep: way === "east", tall: standing(i, 4),
		wood: way === "east" ? "persimmon" : "dragonfruit",
		puff: clamp(0.8 + wind * 5.4 + Math.sin(clock * 2 + i * 0.7) * 0.6, 0, 7),
	}));
/** How full the one big sail going west is. */
export const bellied = (wind: number, clock: number): number => 0.3 + wind * 0.6 + Math.sin(clock * 2.2) * 0.05;

/** Draws a raft at its mooring. `line` is the row its waterline is on. */
export function moor(k: Ctx, way: Way, w: number, line: number, raft: Moored, clock: number, calm: boolean): void {
	const { seat, from } = berth(way, w);
	const east = way === "east";
	const done = raft.stage === "done";
	const ride = (i: number) => Math.round(raft.y + (calm ? 0 : Math.sin(clock * 1.7 + i * 0.7) * 0.8));
	const deck = (i: number) => line - DECK - ride(i);
	const place = (i: number) => (east ? from + SEAT + i * B : from + i * B);
	const off = (i: number) => (east ? i + 1 : 4 - i);
	const letters = named(way, raft, clock);
	for (const i of letters.keys()) k.drawImage(float(B), place(i), deck(off(i)));
	k.save();
	if (east) k.translate(seat, 0);
	else k.transform(-1, 0, 0, 1, seat + SEAT, 0);
	k.drawImage(float(SEAT), 0, deck(0));
	const rig = { sail: done ? 0 : 1, puff: done ? 0 : bellied(raft.wind, clock), cloth: east ? "persimmon" : "dragonfruit", speed: raft.wind * 60 };
	(east ? flag : mainsail)(k, SEAT - (east ? 5 : 6), deck(0), rig, clock, calm);
	k.restore();
	for (const [i, letter] of letters.entries()) {
		const [x, y] = [place(i), deck(off(i))];
		if (east) {
			const tall = Math.round(letter.tall) - (done ? 8 : 0);
			k.drawImage(mast(tall), x, y - tall);
			// Its cloth is rolled up along the yard.
			if (done) { dot(k, x + 1, y - tall - 2, col("longan-950"), 12, 6); dot(k, x + 2, y - tall - 1, col("persimmon-300"), 10, 1); dot(k, x + 2, y - tall, col("persimmon-500"), 10, 3); }
		}
		const { art, h } = east && !done ? sailed(letter, true) : tiled(letter);
		k.drawImage(art, x, y - h);
	}
}

/** The jetty: a walk of boards coming out from the shore, `back` rows behind, to a landing on piles. */
export function jetty(k: Ctx, w: number, line: number, back: number): void {
	const [left, right] = [berth("west", w).to + 2, berth("east", w).from - 2];
	const [wide, top] = [right - left, line - DECK];
	const p = (step: number) => col(`persimmon-${step}`);
	for (let up = back; up > 0; up--) {
		// It narrows as it goes back, and the boards look closer together.
		const far = up / back;
		const tuck = Math.round(3 + far * 7);
		const gap = Math.floor((1 - far) ** 1.6 * 24) % 4 === 0;
		dot(k, left + tuck, top - up, p(950), wide - tuck * 2, 1);
		dot(k, left + tuck + 1, top - up, p(gap ? 800 : 600), wide - tuck * 2 - 2, 1);
	}
	// Piles under it, standing in the water.
	for (const x of [left + 3, right - 8]) {
		dot(k, x, top + 5, p(950), 5, 18);
		dot(k, x + 1, top + 5, p(800), 3, 18);
		dot(k, x + 1, top + 5, p(600), 1, 18);
	}
	dot(k, left, top, p(950), wide, 6);
	dot(k, left + 1, top, p(300), wide - 2, 1);
	dot(k, left + 1, top + 1, p(500), wide - 2, 2);
	dot(k, left + 1, top + 3, p(700), wide - 2, 2);
	for (let x = left + 6; x < right - 2; x += 6) dot(k, x, top + 1, p(800), 1, 4);
	const pole = trim()?.pole;
	if (pole) for (const x of [left + 4, right - 7]) for (let up = 0; up < 18; up++) for (let i = 0; i < 3; i++) dot(k, x + i, top + 5 + up, col(pole(up, i)));
	trim()?.jetty?.(k, left, right, top);
}
