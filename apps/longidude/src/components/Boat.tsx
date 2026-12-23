import { useEffect, useRef } from "react";
import type { BoatName } from "../world/boats.ts";

/** A rating's boat, or the anchor. Its name always stands beside it, so it says nothing to a screen reader. */
export default function Boat({ name }: { name: BoatName }) {
	const canvas = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		let gone = false;
		void import("../world/boats.ts").then(({ boat, SIDE }) => {
			const paper = canvas.current;
			if (gone || !paper) return;
			[paper.width, paper.height] = [SIDE, SIDE];
			paper.getContext("2d")?.drawImage(boat(name), 0, 0);
		});
		return () => {
			gone = true;
		};
	}, [name]);
	return <canvas ref={canvas} className="boat" width={16} height={16} aria-hidden="true" />;
}
