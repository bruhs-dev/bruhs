import { type ReactNode, useEffect, useId, useRef } from "react";

/** A panel over the game. Escape, a tap outside it and its Close button all shut it. */
export default function Sheet({ title, open, onClose, children }: { title: string; open: boolean; onClose: () => void; children: ReactNode }) {
	const dialog = useRef<HTMLDialogElement>(null);
	const id = useId();

	useEffect(() => {
		if (open && !dialog.current?.open) dialog.current?.showModal();
		if (!open && dialog.current?.open) dialog.current.close();
	}, [open]);

	return (
		<dialog ref={dialog} className="plank" aria-labelledby={id} closedby="any" onClose={onClose}>
			<form method="dialog">
				<h2 id={id}>{title}</h2>
				{children}
				<footer>
					<button type="submit" className="key dark">
						Close
					</button>
				</footer>
			</form>
		</dialog>
	);
}
