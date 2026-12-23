import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { clock, untilTomorrow } from "../game/calendar.ts";

/** The part of the window a phone's keyboard leaves. */
export function useRoom(): { top: number; height: number } | null {
	const [room, setRoom] = useState<{ top: number; height: number } | null>(null);
	useLayoutEffect(() => {
		const view = window.visualViewport;
		if (!view) return;
		const measure = () => {
			// Zoomed in, this is the part being looked at and not the room there is.
			if (view.scale > 1.01) return;
			setRoom({ top: Math.max(0, view.offsetTop), height: view.height });
		};
		measure();
		view.addEventListener("resize", measure);
		view.addEventListener("scroll", measure);
		return () => {
			view.removeEventListener("resize", measure);
			view.removeEventListener("scroll", measure);
		};
	}, []);
	return room;
}

/**
 * Counts down `seconds` while `question` isn't null, starting over for each one. It keeps real time and waits while the
 * page is hidden. `show` gets what's left, and `out` is called when that's nothing.
 */
export function useCountdown(question: string | null, seconds: number, show: (left: number) => void, out: () => void): void {
	const calls = useRef({ show, out });
	useLayoutEffect(() => {
		calls.current = { show, out };
	});
	useEffect(() => {
		if (question === null) return;
		let left = seconds;
		let last = performance.now();
		calls.current.show(left);
		const timer = setInterval(() => {
			const now = performance.now();
			// A page that was asleep wakes to one long gap, which isn't time the player had.
			if (!document.hidden) left -= Math.min(1, (now - last) / 1000);
			last = now;
			calls.current.show(Math.max(0, left));
			if (left > 0) return;
			clearInterval(timer);
			calls.current.out();
		}, 100);
		return () => clearInterval(timer);
	}, [question, seconds]);
}

/** The time until the player's next midnight, as "5:12:33", and nothing until the page has loaded. */
export function useTomorrow(): string {
	const [left, setLeft] = useState("");
	useEffect(() => {
		const tick = () => setLeft(clock(untilTomorrow(new Date())));
		tick();
		const timer = setInterval(tick, 1000);
		return () => clearInterval(timer);
	}, []);
	return left;
}

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/**
 * Draws about thirty times a second while `on`. With reduced motion the clock stands still, and each step is long enough
 * for whatever is moving to get there at once.
 */
export function useFrames(on: boolean, draw: (clock: number, step: number) => void): void {
	const latest = useRef(draw);
	useLayoutEffect(() => {
		latest.current = draw;
	});
	useEffect(() => {
		if (!on) return;
		let [clock, last] = [0, 0];
		let frame = requestAnimationFrame(function tick(time) {
			frame = requestAnimationFrame(tick);
			if (time - last < 30) return;
			const calm = still();
			const step = Math.min(0.1, (time - last) / 1000);
			last = time;
			if (!calm) clock += step;
			latest.current(clock, calm ? 1 : step);
		});
		return () => cancelAnimationFrame(frame);
	}, [on]);
}
