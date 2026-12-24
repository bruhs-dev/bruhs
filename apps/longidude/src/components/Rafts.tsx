import { QUESTIONS, type Way, bearing } from "../game/lands.ts";
import { type Round, farOf, isFinished } from "../game/rules.ts";

const SIDES: readonly Way[] = ["west", "east"];

interface Props {
	/** Each way's answers so far. */
	rounds: Record<Way, readonly Round[]>;
	ready: boolean;
	/** There's no scene to show them in, so the ways are written out. */
	plain: boolean;
	/** A way has been picked and the Bruh is off. */
	leaving: boolean;
	onSail: (way: Way) => void;
	/** The pointer or the keyboard has come to a raft, or gone from it. */
	onBlow: (way: Way | null) => void;
	onDip: (way: Way) => void;
}

/** A raft in words: what pressing it does, and how far it has got. One that hasn't left has nothing under it. */
function saying(way: Way, rounds: readonly Round[]): { does: string; line?: string } {
	if (isFinished(rounds)) return { does: `See how sailing ${way} went.`, line: bearing(way, farOf(rounds)) };
	if (rounds.length > 0) return { does: `Continue ${way}.`, line: `Question ${rounds.length + 1} of ${QUESTIONS}` };
	return { does: `Sail ${way}.` };
}

/** The buttons for the two ways. The rafts are in the scene, and these lie over them with nothing of their own but a line underneath. */
export default function Rafts({ rounds, ready, plain, leaving, onSail, onBlow, onDip }: Props) {
	return (
		<div className="rafts" data-leaving={leaving || undefined} inert={leaving}>
			{SIDES.map((way) => {
				const { does, line } = saying(way, rounds[way]);
				return (
					<button
						key={way}
						type="button"
						disabled={!ready}
						onClick={() => onSail(way)}
						onPointerEnter={() => onBlow(way)}
						onPointerLeave={() => onBlow(null)}
						onFocus={() => onBlow(way)}
						onBlur={() => onBlow(null)}
						onPointerDown={() => onDip(way)}
					>
						{plain && <strong aria-hidden="true">{way === "west" ? "West" : "East"}</strong>}
						<span className="sr-only">{does}</span> {line && <b>{line}</b>}
					</button>
				);
			})}
		</div>
	);
}
