import { useEffect, useRef, useState } from "react";
import type { Far } from "../game/planet.ts";
import type { Planet } from "../world/planet.ts";
import { useFrames } from "./hooks.ts";

type Art = typeof import("../world/words.ts");

interface Props {
	far: Far;
	/** The map is open over it. */
	covered: boolean;
	/** A past day is open. */
	late: boolean;
	past: boolean;
	/** Days in a row, and whether today is one of them yet. Without any there's no lantern. */
	streak: { days: number; lit: boolean } | null;
	/** What's said once there's nothing left to sail today. */
	next: string;
	onToday: () => void;
	onMap: () => void;
	onPast: () => void;
}

/** What stands under the rafts on the start screen: the planet, the streak's lantern and a crate of fruit. */
export default function Start({ far, covered, late, past, streak, next, onToday, onMap, onPast }: Props) {
	const globe = useRef<HTMLCanvasElement>(null);
	const box = useRef<HTMLCanvasElement>(null);
	const lamp = useRef<HTMLCanvasElement>(null);
	const planet = useRef<Planet | null>(null);
	const [art, setArt] = useState<Art | null>(null);
	/** What was last drawn. Nothing moves with reduced motion, so the same again isn't drawn twice. */
	const drawn = useRef("");

	useEffect(() => {
		let gone = false;
		void Promise.all([import("../world/words.ts"), import("../world/planet.ts")])
			.then(([made, { Planet: Made }]) => {
				if (gone || !globe.current) return;
				planet.current = new Made(globe.current);
				planet.current.fit({ width: 64, height: 64, x: 32, y: 32, radius: 19 });
				setArt(made);
			})
			.catch((error: unknown) => {
				// The words are still there.
				console.error(error);
			});
		return () => {
			gone = true;
		};
	}, []);

	useEffect(() => {
		const k = box.current?.getContext("2d");
		if (art && k) art.crate(k);
	}, [art, past]);

	useFrames(art !== null && !covered, (clock) => {
		if (clock === 0) {
			const now = [far.east, far.west, late, streak?.lit].join();
			if (now === drawn.current) return;
			drawn.current = now;
		}
		planet.current?.draw((far.east >= far.west ? far.east : -far.west) + clock * 7, 0, far);
		const k = lamp.current?.getContext("2d");
		if (k && streak) art?.lantern(k, streak.lit, clock);
	});

	return (
		<div className="shelf">
			<button type="button" onClick={onMap}>
				<canvas ref={globe} width={64} height={64} data-globe aria-hidden="true" />
				Map
			</button>
			{late ? (
				<button type="button" className="key dark" onClick={onToday}>
					Today
				</button>
			) : (
				<div className="middle">
					{streak && (
						<p className="streak">
							<canvas ref={lamp} width={18} height={26} aria-hidden="true" />
							<span aria-hidden="true">{streak.days}</span>
							<span className="sr-only">{`${streak.days} day streak`}</span>
						</p>
					)}
					{next && <p>{next}</p>}
				</div>
			)}
			{past && (
				<button type="button" onClick={onPast}>
					<canvas ref={box} width={34} height={34} data-crate aria-hidden="true" />
					Past days
				</button>
			)}
		</div>
	);
}
