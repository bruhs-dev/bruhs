import { type ReactNode, useEffect, useId, useRef } from "react";

/** A panel over the game. Escape, a tap outside it and its Close button all shut it. It opens with the focus on itself, so nothing in it looks chosen. */
export default function Sheet({ title, open, onClose, children }: { title: string; open: boolean; onClose: () => void; children: ReactNode }) {
	const dialog = useRef<HTMLDialogElement>(null);
	const id = useId();

	useEffect(() => {
		if (open && !dialog.current?.open) {
			dialog.current?.showModal();
			dialog.current?.focus({ preventScroll: true });
		}
		if (!open && dialog.current?.open) dialog.current.close();
	}, [open]);

	return (
		<dialog ref={dialog} className="plank" tabIndex={-1} aria-labelledby={id} closedby="any" onClose={onClose}>
			<form method="dialog">
				<header>
					<h2 id={id}>{title}</h2>
					<button type="submit" className="key dark">
						Close
					</button>
				</header>
				{children}
			</form>
		</dialog>
	);
}
