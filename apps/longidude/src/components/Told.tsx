import type { Ref } from "react";
import type { Question } from "../game/question.ts";
import { type Round, ladder, rate, standing } from "../game/rules.ts";
import Boat from "./Boat.tsx";

/** What an answer was worth, and one answer for each rating to compare it with. */
export default function Told({ question, round, late, ref }: { question: Question; round: Round; late: boolean; ref?: Ref<HTMLElement> }) {
	const { name, points } = round;
	const rating = name === null ? null : rate(points);
	return (
		<section ref={ref} className="card" role="status" data-kind={rating?.kind ?? "none"}>
			<header>
				<Boat name={rating?.kind ?? "anchor"} />
				<span>{rating?.name ?? (late ? "Time's up" : "Skipped")}</span>
				<span>{`+${points}`}</span>
			</header>
			<p>{name === null ? "Here are some answers and their letters." : standing(question, name)}</p>
			<ol role="list" data-extra>
				{ladder(question, name).map((rung) => (
					<li key={rung.rating.kind} data-kind={rung.rating.kind} data-mine={rung.mine || undefined}>
						<Boat name={rung.rating.kind} />
						<span>{rung.rating.name}</span>
						<span>{rung.name}</span>
						<span>{rung.letters}</span>
					</li>
				))}
			</ol>
		</section>
	);
}
