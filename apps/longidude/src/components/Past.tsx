import { type CSSProperties, useEffect, useMemo, useRef } from "react";
import { dateOf, months } from "../game/calendar.ts";
import { type LandName, NAMES, type Way, courseOn, landOf } from "../game/lands.ts";
import { type Round, farOf, isFinished, pointsOf } from "../game/rules.ts";
import { type Save, playOf } from "../game/save.ts";
import Sheet from "./Sheet.tsx";

const COLUMNS: Way[] = ["west", "east"];
const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const written = (day: number) => dateOf(day).toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
const progress = (rounds: readonly Round[], day: number) => (rounds.length === 0 ? "not sailed" : isFinished(rounds, day) ? `${pointsOf(rounds)} of ${courseOn(day)}` : "part way");

/** The land the day's best voyage came to, once one is finished. */
function reached(save: Save, day: number): LandName | null {
	const [best] = COLUMNS.map((way) => playOf(save, day, way)).filter(({ rounds }) => isFinished(rounds, day)).sort((a, b) => pointsOf(b.rounds) - pointsOf(a.rounds));
	return best ? landOf(best.way, farOf(best.rounds, day)) : null;
}

interface Props {
	open: boolean;
	onClose: () => void;
	onPick: (day: number) => void;
	save: Save;
	today: number;
	/** How many days there are games for. */
	total: number;
}

/** A calendar of every day so far. A finished day has the fruit of the land it reached. */
export default function Past({ open, onClose, onPick, save, today, total }: Props) {
	const pages = useMemo(() => (open ? months(today) : []), [open, today]);
	return (
		<Sheet title="Past days" open={open} onClose={onClose}>
			<p>Finish a voyage to bring back fruit from the land it reached. Past days move your map but not your streak.</p>
			{pages.map(({ name, lead, dates }) => (
				<section key={name} className="month" aria-label={name}>
					<h3>{name}</h3>
					<div className="week" aria-hidden="true">
						{WEEK.map((each) => (
							<span key={each}>{each}</span>
						))}
					</div>
					<ol role="list">
						{dates.map(({ date, day }, at) => {
							const land = reached(save, day);
							const here = at === 0 ? { gridColumnStart: lead + 1 } : undefined;
							if (day < 1 || day > today || day > total)
								return (
									<li key={day} style={here} aria-hidden="true">
										<span>{date}</span>
									</li>
								);
							const ways = COLUMNS.map((way) => ({ way, rounds: playOf(save, day, way).rounds }));
							return (
								<li key={day} style={here}>
									<button
										type="button"
										aria-current={day === today ? "date" : undefined}
										aria-label={`${written(day)}, day ${day}. ${ways.map(({ way, rounds }) => `${way === "west" ? "West" : "East"} ${progress(rounds, day)}.`).join(" ")}${land ? ` Reached ${NAMES[land]}.` : ""}`}
										onClick={() => onPick(day)}
									>
										<span>{date}</span>
										{land && <Fruit land={land} />}
										{ways.map(({ way, rounds }) => (
											<i key={way} data-way={way} data-begun={rounds.length > 0 || undefined} style={{ "--far": pointsOf(rounds) / courseOn(day) } as CSSProperties} />
										))}
									</button>
								</li>
							);
						})}
					</ol>
				</section>
			))}
		</Sheet>
	);
}

function Fruit({ land }: { land: LandName }) {
	const canvas = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		let gone = false;
		void import("../world/fruit.ts").then(({ fruit }) => {
			const paper = canvas.current;
			if (gone || !paper) return;
			const art = fruit(land);
			[paper.width, paper.height] = [art.width, art.height];
			paper.style.setProperty("--wide", String(art.width));
			paper.getContext("2d")?.drawImage(art, 0, 0);
		});
		return () => {
			gone = true;
		};
	}, [land]);
	return <canvas ref={canvas} aria-hidden="true" />;
}
