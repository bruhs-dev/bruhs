import { type Ref, useState } from "react";
import { NAMES, bearing, courseOn, landOf } from "../game/lands.ts";
import { type Play, farOf, pointsOf, rate } from "../game/rules.ts";
import { type Save, bestStreak, farthest, streak } from "../game/save.ts";
import { shareText } from "../game/share.ts";

interface Props {
	play: Play;
	save: Save;
	/** It was played as a past day. */
	late: boolean;
	address: string;
	onMap: () => void;
	onPast: () => void;
	ref: Ref<HTMLElement>;
}

const touch = () => matchMedia("(pointer: coarse)").matches;
const stopped = (error: unknown) => error instanceof DOMException && error.name === "AbortError";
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
export default function Over({ play, save, late, address, onMap, onPast, ref }: Props) {
	const [shared, setShared] = useState<"no" | "copied" | "failed">("no");
	const [picture, setPicture] = useState<"idle" | "making" | "failed">("idle");
	const { day, way, rounds } = play;
	const words = shareText(day, save.days[day] ?? { east: [], west: [], [way]: rounds }, address);
	const [run, record] = [streak(save.days, day), bestStreak(save.days)];

	const share = async () => {
		if (touch() && navigator.share) {
			try {
				await navigator.share({ text: words });
				return;
			} catch (error) {
				if (stopped(error)) return;
			}
		}
		try {
			await navigator.clipboard.writeText(words);
			setShared("copied");
		} catch {
			setShared("failed");
		}
	};

	const makePicture = async () => {
		setPicture("making");
		try {
			const { pictureOf } = await import("../world/picture.ts");
			const font = getComputedStyle(document.documentElement).getPropertyValue("--font-pixel");
			const blob = await pictureOf({ day, way, rounds }, font, { title: `Longidude ${day}`, address });
			const file = new File([blob], `longidude-${day}-${way}.png`, { type: "image/png" });
			setPicture("idle");
			if (touch() && navigator.canShare?.({ files: [file] })) {
				try {
					await navigator.share({ files: [file] });
					return;
				} catch (error) {
					if (stopped(error)) return;
				}
			}
			const link = document.createElement("a");
			link.href = URL.createObjectURL(file);
			link.download = file.name;
			link.click();
			setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
		} catch {
			setPicture("failed");
		}
	};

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
							<span>{name === null ? "None" : rate(points).name}</span>
							<span>{name ?? "No answer"}</span>
							<span>{`+${points}`}</span>
						</li>
					))}
				</ol>
				<p>{late ? "A past day, so your streak stays as it is." : `Streak ${days(run)}.${record > run ? ` Best ${days(record)}.` : ""}`}</p>
			</section>
			<div className="row">
				<button type="button" className="key dark" onClick={share}>
					{shared === "copied" ? "Copied" : "Share"}
				</button>
				<button type="button" className="key dark" onClick={makePicture} disabled={picture === "making"}>
					Picture
				</button>
				<button type="button" className="key dark" onClick={late ? onPast : onMap}>
					{late ? "Past days" : "Map"}
				</button>
			</div>
			<p role="status" className="sr-only">
				{shared === "copied" ? "Copied" : ""}
			</p>
			{shared === "failed" && (
				<label className="copy">
					Copy this to share it
					<textarea name="share" rows={6} readOnly value={words} onFocus={(event) => event.target.select()} />
				</label>
			)}
			{picture === "failed" && (
				<p role="alert" className="note">
					The picture couldn't be made. Share the text instead.
				</p>
			)}
		</>
	);
}
