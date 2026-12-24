import type { CSSProperties, Ref } from "react";
import { WAITING } from "../world/waiting.ts";
import art from "../world/waiting.png?inline";

const { word, wide, tall, sail, deck, line, first, apart } = WAITING;
const place = { "--art": `url(${art})`, "--wide": wide, "--tall": tall, "--deck": deck, "--line": line, "--sail": sail.wide, "--high": sail.tall, "--first": first, "--apart": apart } as CSSProperties;

/**
 * What's on the screen until there's a sea: the Bruh on its raft in the dark, putting up a sail for each letter. All of it is
 * in the page as it arrives, and the stylesheet moves it, because the browser is too busy drawing the bay to run anything else.
 */
export default function Waiting({ ref }: { ref: Ref<HTMLDivElement> }) {
	return (
		<div ref={ref} className="waiting" role="img" aria-label="Loading" style={place}>
			<div>
				<div className="raft">
					{[...word].map((letter, i) => (
						<i key={letter} style={{ "--i": i } as CSSProperties}>
							<b />
						</i>
					))}
				</div>
			</div>
			<hr />
			<hr />
			<hr />
		</div>
	);
}

let picture: HTMLImageElement | undefined;
/** Gets the picture ready to be drawn from, which it has to be by the time the scene is. */
export function prepare(): void {
	picture = new Image();
	picture.src = art;
}

/**
 * Covers `veil`, which lies over the scene and is as big, with the dark and the raft as they are now. The veil can then come
 * apart like any other picture.
 */
export function cover(veil: HTMLCanvasElement, waiting: HTMLElement): void {
	const g = veil.getContext("2d");
	const raft = waiting.querySelector<HTMLElement>(".raft");
	if (!g || !raft) return;
	g.fillStyle = getComputedStyle(waiting).getPropertyValue("--ink");
	g.fillRect(0, 0, veil.width, veil.height);
	const all = veil.getBoundingClientRect();
	const px = all.width / veil.width;
	/** Where something on the page is in the picture, in whole pixels. */
	const at = (part: Element): [number, number] => {
		const { left, top } = part.getBoundingClientRect();
		return [Math.round((left - all.left) / px), Math.round((top - all.top) / px)];
	};
	for (const water of waiting.querySelectorAll("hr")) {
		const [style, [from, row]] = [getComputedStyle(water), at(water)];
		const long = Number(style.getPropertyValue("--long"));
		const gone = Math.round(-Number.parseFloat(getComputedStyle(water, "::before").translate) / px) || 0;
		g.fillStyle = style.color;
		for (let i = 0; i < Math.round(water.clientWidth / px); i++) if ((i + gone) % long < long / 2) g.fillRect(from + i, row, 1, 1);
	}
	if (!picture?.complete) return;
	const [x, y] = at(raft);
	g.drawImage(picture, 0, 0, wide, line, x, y, wide, line);
	raft.querySelectorAll("b").forEach((cloth, i) => {
		const [, top] = at(cloth);
		const foot = y + deck;
		// The part of a sail that isn't up yet is out of sight under the deck.
		const seen = Math.max(0, Math.min(sail.tall, foot - top));
		if (seen) g.drawImage(picture as HTMLImageElement, i * sail.wide, tall, sail.wide, seen, x + first + i * apart, top, sail.wide, seen);
	});
}
