import { type Way, WAYS, courseOn } from "./lands.ts";
import { type Play, isFinished, pointsOf } from "./rules.ts";
import type { Save } from "./save.ts";

interface Voyage {
	day: number;
	way: Way;
	/** Played as a past day. */
	late: boolean;
}
/** Whether a browser has never played before, also played the day before, or has been away. */
export type Player = "new" | "back" | "again";
/** One thing that happened. `apps/api/convex/longidude.ts` adds it to the day's totals. */
export type Count =
	| ({ kind: "start" | "share" } & Voyage)
	| ({ kind: "answer"; question: string; at: number; points: number | null; ranOut: boolean; player: Player | null } & Voyage)
	| ({ kind: "finish"; percent: number } & Voyage);

/** As many as the API takes at once. */
export const MOST = 40;

/** Who is giving their first answer of `day`, going by the save from before it. Null if they already gave one, or it's a past day. */
export function playerOf(days: Save["days"], day: number, late: boolean): Player | null {
	const played = (each: number) => WAYS.some((way) => (days[each]?.[way].length ?? 0) > 0);
	if (late || played(day)) return null;
	if (Object.keys(days).length === 0) return "new";
	return played(day - 1) ? "back" : "again";
}

/** What an answer adds: how it went, and how the voyage did if that was the last one. `play` already has the answer in it. */
export function countsOf(play: Play, question: string, { late, ranOut, player }: { late: boolean; ranOut: boolean; player: Player | null }): Count[] {
	const { day, way, rounds } = play;
	const last = rounds.at(-1);
	if (!last) return [];
	const voyage = { day, way, late };
	const none = last.name === null;
	const counts: Count[] = [{ kind: "answer", ...voyage, question, at: rounds.length - 1, points: none ? null : last.points, ranOut: none && ranOut, player }];
	if (isFinished(rounds, day)) counts.push({ kind: "finish", ...voyage, percent: Math.floor((pointsOf(rounds) * 100) / courseOn(day)) });
	return counts;
}

/**
 * Holds on to what happens and sends it a few at a time, since a voyage would otherwise be a dozen requests. Nothing
 * waits for it and nothing depends on it. Without an address it does nothing.
 */
export class Tally {
	#held: Count[] = [];
	#once = new Set<string>();
	readonly #address: string | null;
	readonly #send: typeof fetch;
	constructor(address: string | null, send: typeof fetch = (...all) => fetch(...all)) {
		this.#address = address;
		this.#send = send;
	}
	add(...counts: Count[]): void {
		if (!this.#address) return;
		for (const count of counts) {
			// A voyage is set out on and shared once, however many times the button is pressed.
			const key = `${count.kind} ${count.day} ${count.way}`;
			if (count.kind === "start" || count.kind === "share") {
				if (this.#once.has(key)) continue;
				this.#once.add(key);
			}
			if (this.#held.length < MOST) this.#held.push(count);
		}
	}
	async flush(): Promise<void> {
		if (!this.#address || this.#held.length === 0) return;
		const counts = this.#held;
		this.#held = [];
		try {
			await this.#send(this.#address, { method: "POST", body: new URLSearchParams({ counts: JSON.stringify(counts) }), credentials: "omit", keepalive: true });
		} catch {
			// The browser was offline, so they go with the next ones.
			this.#held = [...counts, ...this.#held].slice(0, MOST);
		}
	}
}
