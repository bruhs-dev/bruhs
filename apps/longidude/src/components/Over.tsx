import { type Ref, useState } from "react";
import { NAMES, bearing, courseOn, landOf } from "../game/lands.ts";
import { ANCHOR, type Play, farOf, pointsOf, rate } from "../game/rules.ts";
import { type Save, bestStreak, farthest, streak } from "../game/save.ts";
import { shareText } from "../game/share.ts";
import Boat from "./Boat.tsx";
import Share from "./Share.tsx";

interface Props {
	play: Play;
	save: Save;
	/** It was played as a past day. */
	late: boolean;
	address: string;
	/** The picture or the text has gone somewhere. */
	onShared: () => void;
	onMap: () => void;
	onPast: () => void;
	ref: Ref<HTMLElement>;
}

const days = (count: number) => `${count} ${count === 1 ? "day" : "days"}`;

function summary({ day, way, rounds }: Play, save: Save): string {
	const far = farOf(rounds, day);
	if (far === 0) return "You never left the bay.";
	const before = farthest(save.days, way, day);
	const more = Math.round(far) - Math.round(before);
	const reached = `You sailed ${bearing(way, far)}, to ${NAMES[landOf(way, far)]}.`;
	if (before === 0) return reached;
	return `${reached} ${more > 0 ? "That's your farthest yet." : more === 0 ? "That matches your farthest." : `Your farthest is ${bearing(way, before)}.`}`;
}

/** How a voyage went, and what to do with it. */
export default function Over({ play, save, late, address, onShared, onMap, onPast, ref }: Props) {
	const [sharing, setSharing] = useState(false);
	const { day, way, rounds } = play;
	const words = shareText(day, save.days[day] ?? { east: [], west: [], [way]: rounds }, address);
	const [run, record] = [streak(save.days, day), bestStreak(save.days)];

	return (
		<>
			<section ref={ref} className="card" data-kind="over" tabIndex={-1} aria-label="How it went">
				<header>
					<span>{`${pointsOf(rounds)} of ${courseOn(day)}`}</span>
				</header>
				<p>{summary(play, save)}</p>
				<ol role="list" data-extra>
					{rounds.map(({ name, points }, index) => (
						<li key={index} data-kind={name === null ? "none" : rate(points).kind}>
							<Boat name={name === null ? "anchor" : rate(points).kind} />
							<span>{(name === null ? ANCHOR : rate(points)).name}</span>
							<span>{name ?? "No answer"}</span>
							<span>{`+${points}`}</span>
						</li>
					))}
				</ol>
				<p>{late ? "A past day, so your streak stays as it is." : `Streak ${days(run)}.${record > run ? ` Best ${days(record)}.` : ""}`}</p>
			</section>
			<div className="row">
				<button type="button" className="key dark" onClick={() => setSharing(true)}>
					Share
				</button>
				<button type="button" className="key dark" onClick={late ? onPast : onMap}>
					{late ? "Past days" : "Map"}
				</button>
			</div>
			<Share open={sharing} onClose={() => setSharing(false)} play={play} text={words} address={address} onShared={onShared} />
		</>
	);
}
