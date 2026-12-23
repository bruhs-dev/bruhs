/** The date of day 1, on the player's own calendar. Set it to the launch date before the game goes live. */
export const FIRST_DAY = "2026-12-22";

const DAY_MS = 86_400_000;

/** The day's number: 1 on `FIRST_DAY`, going up at the player's own midnight. Clock changes don't move it. */
export function dayNumber(now: Date, first = FIRST_DAY): number {
	const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
	return Math.round((today - Date.parse(`${first}T00:00:00Z`)) / DAY_MS) + 1;
}

/** Milliseconds until the player's next midnight. */
export function untilTomorrow(now: Date): number {
	return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime();
}

/** "2:05", or "1:02:05" from an hour up. */
export function clock(ms: number): string {
	const all = Math.max(0, Math.floor(ms / 1000));
	const [hours, minutes, seconds] = [Math.floor(all / 3600), Math.floor(all / 60) % 60, all % 60];
	const two = (n: number) => String(n).padStart(2, "0");
	return hours > 0 ? `${hours}:${two(minutes)}:${two(seconds)}` : `${minutes}:${two(seconds)}`;
}
