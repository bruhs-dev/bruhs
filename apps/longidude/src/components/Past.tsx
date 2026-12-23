import { useEffect, useMemo, useRef } from "react";
import { dateOf, months } from "../game/calendar.ts";
import { NAMES, type Way, landOf, questionsOn } from "../game/lands.ts";
import { farOf, isFinished } from "../game/rules.ts";
import { type Save, playOf } from "../game/save.ts";
import type { Load } from "../world/crates.ts";
import Sheet from "./Sheet.tsx";

/** The boxes of a crate from left to right, as the rafts are on the start screen. */
const BOXES: readonly Way[] = ["west", "east"];
const written = (day: number, style: Intl.DateTimeFormatOptions) => dateOf(day).toLocaleDateString("en", { ...style, timeZone: "UTC" });

interface Props {
	open: boolean;
	onClose: () => void;
	onPick: (day: number) => void;
	save: Save;
	today: number;
	/** How many days there are games for. */
	total: number;
}

/** Every day so far as a crate on a shelf, newest first. A voyage that's finished has left its land's fruit in it. */
export default function Past({ open, onClose, onPick, save, today, total }: Props) {
	const shelves = useMemo(() => (open ? months(Math.min(today, total)) : []), [open, today, total]);
	return (
		<Sheet title="Past days" open={open} onClose={onClose}>
			<p>Every voyage you finish brings back a fruit. Past days move your map, but not your streak.</p>
			{shelves.map(({ name, days }) => (
				<section key={name} className="month" aria-label={name}>
					<h3>{name}</h3>
					<ol role="list">
						{days.map((day) => (
							<li key={day}>
								<Day day={day} today={day === today} save={save} onPick={onPick} />
							</li>
						))}
					</ol>
				</section>
			))}
		</Sheet>
	);
}

function Day({ day, today, save, onPick }: { day: number; today: boolean; save: Save; onPick: (day: number) => void }) {
	const boxes = BOXES.map((way) => {
		const { rounds } = playOf(save, day, way);
		const far = farOf(rounds, day);
		const [name, begun] = [way === "west" ? "West" : "East", rounds.length > 0];
		if (isFinished(rounds, day)) {
			const land = landOf(way, far);
			return { way, begun, land, mark: `${Math.round(far)}°`, says: `${name} ${Math.round(far)}°, ${NAMES[land]}.` };
		}
		const mark = begun ? `${rounds.length}/${questionsOn(day)}` : name;
		return { way, begun, land: null, mark, says: begun ? `${name}, ${rounds.length} of ${questionsOn(day)} questions done.` : `${name} not sailed.` };
	});
	return (
		<button
			type="button"
			aria-current={today ? "date" : undefined}
			aria-label={`${today ? "Today, " : ""}${written(day, { weekday: "long", month: "long", day: "numeric" })}. ${boxes.map(({ says }) => says).join(" ")}`}
			onClick={() => onPick(day)}
		>
			<Crate boxes={boxes} />
			{boxes.map(({ way, begun, mark }) => (
				<i key={way} data-way={way} data-begun={begun || undefined}>
					{mark}
				</i>
			))}
			<span>{today ? "Today" : `${written(day, { weekday: "short" })} ${dateOf(day).getUTCDate()}`}</span>
		</button>
	);
}

function Crate({ boxes }: { boxes: readonly Load[] }) {
	const canvas = useRef<HTMLCanvasElement>(null);
	/** What the picture depends on, since the boxes are made anew with every render. */
	const looks = boxes.map(({ begun, land }) => `${begun} ${land}`).join();
	useEffect(() => {
		let gone = false;
		void import("../world/crates.ts").then(({ dayCrate }) => {
			const paper = canvas.current?.getContext("2d");
			if (!gone && paper) dayCrate(paper, boxes);
		});
		return () => {
			gone = true;
		};
	}, [looks]);
	return <canvas ref={canvas} width={40} height={34} aria-hidden="true" />;
}
