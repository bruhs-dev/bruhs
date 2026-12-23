import { useEffect, useRef } from "react";
import { type LandName, NAMES, ORDER, STARTS, type Way, bearing, degreesOf, legOf } from "../game/lands.ts";
import { type Save, farthest, sailed } from "../game/save.ts";

const COLUMNS: Way[] = ["west", "east"];
const round = (points: number): string => {
	const degrees = degreesOf(points);
	const times = Math.floor(degrees / 360);
	return `You've sailed ${degrees.toLocaleString("en")}° in all.${times === 0 ? "" : times === 1 ? " That's once round the world." : ` That's ${times} times round the world.`}`;
};

/** The two ways round from Pandan Bay, with every land the player has reached. */
export default function Chart({ open, onClose, save }: { open: boolean; onClose: () => void; save: Save }) {
	const dialog = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		if (!open || !dialog.current) return;
		if (!dialog.current.open) dialog.current.showModal();
	}, [open]);

	return (
		<dialog ref={dialog} className="chart" aria-labelledby="chart-title" closedby="any" onClose={onClose}>
			<form method="dialog">
				<h2 id="chart-title">Map</h2>
				<p>{round(sailed(save.days))}</p>
				<div className="ways">
					{COLUMNS.map((way) => {
						const far = farthest(save.days, way);
						return (
							<section key={way} aria-label={way === "east" ? "East" : "West"}>
								<h3>{far > 0 ? bearing(way, far) : way === "east" ? "East" : "West"}</h3>
								{/* The far side of the world is at the top, where the two ways meet. */}
								<ol role="list" reversed>
									{ORDER[way].map((land, leg) => ({ land, leg })).reverse().map(({ land, leg }) => (
										<li key={land}>
											{open && (leg === 0 || legOf(far) >= leg) ? <Seen land={land} /> : <span>{`Not seen yet. Reach ${degreesOf(STARTS[leg] ?? 0)}°.`}</span>}
										</li>
									))}
								</ol>
							</section>
						);
					})}
				</div>
				<button type="submit" className="key dark">
					Close
				</button>
			</form>
		</dialog>
	);
}

function Seen({ land }: { land: LandName }) {
	const canvas = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		let gone = false;
		void import("../world/view.ts").then(({ view }) => {
			const paper = canvas.current;
			if (!gone && paper) view(paper, land, Math.max(60, Math.round(paper.clientWidth)), Math.max(40, Math.round(paper.clientHeight)));
		});
		return () => {
			gone = true;
		};
	}, [land]);
	return (
		<>
			<canvas ref={canvas} aria-hidden="true" />
			<strong>{NAMES[land]}</strong>
		</>
	);
}
