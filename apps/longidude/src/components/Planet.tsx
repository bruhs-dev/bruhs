import { type KeyboardEvent, type PointerEvent, useEffect, useLayoutEffect, useRef, useState } from "react";
import { type Far, type Stop, beside, standing, told, wrap } from "../game/planet.ts";
import { type Save, farthest, sailed } from "../game/save.ts";
import type { Planet as Globe } from "../world/planet.ts";
import { grown, pixel } from "../world/size.ts";
import { useFrames } from "./hooks.ts";
import Shut from "./Shut.tsx";

/** How far each way has ever got, in degrees. */
export const reach = ({ days }: Save): Far => ({ east: farthest(days, "east"), west: farthest(days, "west") });
const laps = (degrees: number): string => {
	const times = Math.floor(degrees / 360);
	return times === 0 ? "sailed in all" : times === 1 ? "sailed, once round the world" : `sailed, ${times} times round the world`;
};

/** The map: a planet to turn, with every land where it stands on it. The way into the player's account is here too, if there is one. */
export default function Planet({ open, onClose, save, account }: { open: boolean; onClose: () => void; save: Save; account?: { signedIn: boolean; onOpen: () => void } | undefined }) {
	const dialog = useRef<HTMLDialogElement>(null);
	const canvas = useRef<HTMLCanvasElement>(null);
	const stage = useRef<HTMLDivElement>(null);
	const globe = useRef<Globe | null>(null);
	/** What's at the top, what's on its way there, and where a finger has hold of it. */
	const spin = useRef({ turn: 0, goal: 0, held: null as null | { by: number; from: number; moved: number } });
	/** What was last drawn, so a planet that isn't moving with reduced motion isn't drawn again. */
	const drawn = useRef(Number.NaN);
	const [top, setTop] = useState<Stop>(() => standing(0));
	const [ready, setReady] = useState(false);
	const far = reach(save);
	const all = Math.round(sailed(save.days));
	const { name, line } = told(top, far);

	useLayoutEffect(() => {
		if (!open) {
			if (dialog.current?.open) dialog.current.close();
			return;
		}
		// It opens on the raft, wherever that has got to.
		const at = far.east >= far.west ? far.east : -far.west;
		Object.assign(spin.current, { turn: at, goal: at, held: null });
		setTop(standing(at));
		if (!dialog.current?.open) dialog.current?.showModal();
	}, [open]);

	useEffect(() => {
		if (!open) return;
		let gone = false;
		let watch: ResizeObserver | null = null;
		void import("../world/planet.ts").then(({ ACROSS, Planet: Made }) => {
			const [paper, room, box] = [canvas.current, stage.current, dialog.current];
			if (gone || !paper || !room || !box) return;
			const made = (globe.current ??= new Made(paper));
			const fit = () => {
				const [width, height, ratio] = [box.clientWidth, box.clientHeight, devicePixelRatio || 1];
				if (width < 1 || height < 1) return;
				box.style.setProperty("--big", `${grown(pixel(width, height, ratio))}`);
				const { offsetLeft: x, offsetTop: y, clientWidth: w, clientHeight: h } = room;
				// With little height the bottom of the world goes under the words. The land at the top is what counts.
				// Only the thin air at the sides may go past the edges.
				const across = Math.min(w * 1.1, h < 320 ? h * 1.25 : h);
				const px = Math.max(ratio, Math.floor((across * ratio) / ACROSS)) / ratio;
				const middle = y + Math.max(h / 2, (ACROSS * px) / 2);
				room.style.setProperty("--middle", `${middle - y}px`);
				made.fit({ width: Math.ceil(width / px), height: Math.ceil(height / px), x: Math.round((x + w / 2) / px), y: Math.round(middle / px), stars: true, raft: true });
				paper.style.width = `${Math.ceil(width / px) * px}px`;
				drawn.current = Number.NaN;
			};
			watch = new ResizeObserver(fit);
			watch.observe(room);
			watch.observe(box);
			fit();
			setReady(true);
		});
		return () => {
			gone = true;
			watch?.disconnect();
		};
	}, [open]);

	useFrames(open && ready, (clock, step) => {
		const now = spin.current;
		if (!now.held) now.turn += (now.goal - now.turn) * Math.min(1, step * 7);
		if (clock === 0 && drawn.current === now.turn) return;
		drawn.current = now.turn;
		globe.current?.draw(now.turn, clock, far);
	});

	const go = (to: Stop) => {
		const now = spin.current;
		now.goal = now.turn + wrap(to.at - now.turn);
		setTop(to);
	};
	const keys = (event: KeyboardEvent) => {
		const by = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
		if (!by) return;
		event.preventDefault();
		go(beside(top, by));
	};
	/** How far round from the top a finger is. */
	const angle = (event: PointerEvent) => {
		const box = stage.current!.getBoundingClientRect();
		const middle = Number.parseFloat(stage.current!.style.getPropertyValue("--middle")) || box.height / 2;
		return (Math.atan2(event.clientX - box.x - box.width / 2, box.y + middle - event.clientY) * 180) / Math.PI;
	};
	const hold = (event: PointerEvent<HTMLCanvasElement>) => {
		// One finger, or the main button. A second would pull it two ways at once.
		if (spin.current.held || event.button !== 0) return;
		event.currentTarget.setPointerCapture(event.pointerId);
		spin.current.held = { by: event.pointerId, from: angle(event), moved: 0 };
	};
	const drag = (event: PointerEvent) => {
		const now = spin.current;
		if (now.held?.by !== event.pointerId) return;
		const by = wrap(angle(event) - now.held.from);
		now.held = { ...now.held, from: angle(event), moved: now.held.moved + Math.abs(by) };
		now.turn -= by;
		setTop(standing(now.turn));
	};
	const drop = (event: PointerEvent) => {
		const now = spin.current;
		if (now.held?.by !== event.pointerId) return;
		const tapped = now.held.moved < 2;
		now.held = null;
		// A tap brings that land to the top. Let go of after turning, it settles on the land it has got to.
		go(standing(tapped ? now.turn + angle(event) : now.turn));
	};

	return (
		<dialog ref={dialog} className="globe" aria-labelledby="map" onClose={onClose} onKeyDown={keys}>
			<canvas ref={canvas} aria-hidden="true" onPointerDown={hold} onPointerMove={drag} onPointerUp={drop} onPointerCancel={drop} onLostPointerCapture={drop} />
			<header>
				<h2 id="map">Map</h2>
				<div>
					{account && (
						<button type="button" className="key dark" onClick={account.onOpen}>
							{account.signedIn ? "Account" : "Sign in"}
						</button>
					)}
					<Shut onClick={() => dialog.current?.close()} />
				</div>
			</header>
			<div ref={stage} className="stage">
				<p>
					<strong>{`${all.toLocaleString("en")}°`}</strong> {laps(all)}
					<span className="sr-only">{`. Farthest ${Math.round(far.east)}° east and ${Math.round(far.west)}° west.`}</span>
				</p>
			</div>
			<footer>
				<button type="button" className="key west" onClick={() => go(beside(top, -1))}>
					West
				</button>
				<div role="status">
					<strong>{name}</strong>
					<p>{line}</p>
				</div>
				<button type="button" className="key" onClick={() => go(beside(top, 1))}>
					East
				</button>
			</footer>
		</dialog>
	);
}
