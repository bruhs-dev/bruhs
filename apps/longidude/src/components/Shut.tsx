import type { ComponentProps } from "react";

/** A cross in the scene's own pixels, eight each way. */
const CROSS = ["##....##", ".##..##.", "..####..", "...##...", "...##...", "..####..", ".##..##.", "##....##"]
	.flatMap((row, y) => [...row.matchAll(/#+/g)].map((run) => `M${run.index} ${y}h${run[0].length}v1h-${run[0].length}z`))
	.join("");

/** The button that shuts whatever it's at the top of. */
export default function Shut({ type = "button", ...rest }: Pick<ComponentProps<"button">, "type" | "onClick">) {
	return (
		<button type={type} className="key dark shut" aria-label="Close" {...rest}>
			<svg viewBox="0 0 8 8" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
				<path d={CROSS} />
			</svg>
		</button>
	);
}
