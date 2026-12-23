import { useEffect, useRef, useState } from "react";
import { type Way, bearing, questionsOn } from "../game/lands.ts";
import type { Far } from "../game/planet.ts";
import { type Round, farOf, isFinished } from "../game/rules.ts";
import type { Planet } from "../world/planet.ts";
import { useFrames } from "./hooks.ts";

const SIDES: readonly Way[] = ["west", "east"];
type Art = typeof import("../world/words.ts");

interface Props {
	/** The day on the screen, and each way's answers so far. */
	day: number;
	rounds: Record<Way, readonly Round[]>;
	far: Far;
	/** The day has loaded and there are voyages to sail. Without it the rafts give way to whatever went wrong. */
	sails: boolean;
	ready: boolean;
	/** What stands between the map and the past days. */
	note: string;
	/** The map is open over it. */
	covered: boolean;
	/** A past day is open. */
	late: boolean;
	past: boolean;
	/** The way that has just been set out on. Its raft sails off and everything else goes. */
	going: Way | null;
	onSail: (way: Way) => void;
	onToday: () => void;
	onMap: () => void;
	onPast: () => void;
}

/** A raft in words: what pressing it does, and how far it has got. One that hasn't left has nothing under it. */
function saying(way: Way, rounds: readonly Round[], day: number): { does: string; line?: string } {
	if (isFinished(rounds, day)) return { does: `See how sailing ${way} went.`, line: bearing(way, farOf(rounds, day)) };
	if (rounds.length > 0) return { does: `Continue ${way}.`, line: `Question ${rounds.length + 1} of ${questionsOn(day)}` };
	return { does: `Sail ${way}.` };
}

/** The start screen's controls, all of them part of the picture: a raft for each way, the planet and a crate of fruit. */
export default function Start({ day, rounds, far, sails, ready, covered, note, late, past, going, onSail, onToday, onMap, onPast }: Props) {
	const words = useRef<Partial<Record<Way, HTMLCanvasElement | null>>>({});
	const globe = useRef<HTMLCanvasElement>(null);
	const box = useRef<HTMLCanvasElement>(null);
	const planet = useRef<Planet | null>(null);
	const [art, setArt] = useState<Art | null>(null);
	/** The art didn't load, so the ways are written out instead. */
	const [plain, setPlain] = useState(false);
	/** What was last drawn. Nothing moves with reduced motion, so the same again isn't drawn twice. */
	const drawn = useRef("");
	/** What the pointer or the keyboard is on, and how each raft is moving. */
	const near = useRef<Way | null>(null);
	const airs = useRef<Record<Way, { wind: number; sink: number }>>({ east: { wind: 0.25, sink: 0 }, west: { wind: 0.25, sink: 0 } });

	useEffect(() => {
		let gone = false;
		void Promise.all([import("../world/words.ts"), import("../world/planet.ts")]).then(([made, { Planet: Made }]) => {
			if (gone || !globe.current) return;
			planet.current = new Made(globe.current);
			planet.current.fit({ width: 64, height: 64, x: 32, y: 32, radius: 19 });
			setArt(made);
		}).catch(() => {
			if (!gone) setPlain(true);
		});
		return () => {
			gone = true;
		};
	}, []);

	useEffect(() => {
		const k = box.current?.getContext("2d");
		if (art && k) art.crate(k);
	}, [art, past]);

	useFrames(art !== null && !covered, (clock, step) => {
		if (clock === 0) {
			const now = [near.current, far.east, far.west, ...SIDES.map((way) => `${rounds[way].length} ${airs.current[way].sink > 0}`)].join();
			if (now === drawn.current) return;
			drawn.current = now;
		}
		planet.current?.draw((far.east >= far.west ? far.east : -far.west) + clock * 7, 0, far);
		for (const way of SIDES) {
			const k = words.current[way]?.getContext("2d", { willReadFrequently: true });
			if (!k) continue;
			const air = airs.current[way];
			air.wind += (((going ?? near.current) === way ? 1 : 0.25) - air.wind) * Math.min(1, step * 7);
			air.sink *= 1 - Math.min(1, step * 5);
			art?.word(k, way, clock, { ...air, furled: isFinished(rounds[way], day) });
		}
	});

	return (
		<>
			{sails && (
				<div className="rafts">
					{SIDES.map((way) => {
						const { does, line } = saying(way, rounds[way], day);
						const blow = (on: boolean) => () => {
							if (on) near.current = way;
							else if (near.current === way) near.current = null;
						};
						return (
							<button
								key={way}
								type="button"
								data-going={going === way || undefined}
								disabled={!ready}
								onClick={() => onSail(way)}
								onPointerEnter={blow(true)}
								onPointerLeave={blow(false)}
								onFocus={blow(true)}
								onBlur={blow(false)}
								onPointerDown={() => {
									airs.current[way].sink = 1.6;
								}}
							>
								{plain ? (
									<strong aria-hidden="true">{way === "west" ? "West" : "East"}</strong>
								) : (
									<canvas
										ref={(paper) => {
											words.current[way] = paper;
											drawn.current = "";
										}}
										width={66}
										height={78}
										aria-hidden="true"
									/>
								)}
								<span className="sr-only">{does}</span> {line && <b>{line}</b>}
							</button>
						);
					})}
				</div>
			)}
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
					<p>{note}</p>
				)}
				{past && (
					<button type="button" onClick={onPast}>
						<canvas ref={box} width={34} height={34} data-crate aria-hidden="true" />
						Past days
					</button>
				)}
			</div>
		</>
	);
}
