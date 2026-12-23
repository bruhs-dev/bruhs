import { type ReactNode, useEffect, useId, useRef } from "react";
import Shut from "./Shut.tsx";

/** A panel over the game. Escape, a tap outside it and its cross all shut it. It opens with the focus on itself, so nothing in it looks chosen. */
export default function Sheet({ title, className = "", open, onClose, children }: { title: string; className?: string; open: boolean; onClose: () => void; children: ReactNode }) {
	const dialog = useRef<HTMLDialogElement>(null);
	const id = useId();

	useEffect(() => {
		if (open && !dialog.current?.open) {
			dialog.current?.showModal();
			dialog.current?.focus({ preventScroll: true });
		}
		if (!open && dialog.current?.open) dialog.current.close();
	}, [open]);

	// The browser says a panel has shut a moment after it has, and by then it may be open again.
	return (
		<dialog ref={dialog} className={`plank ${className}`} tabIndex={-1} aria-labelledby={id} closedby="any" onClose={() => !dialog.current?.open && onClose()}>
			<form method="dialog">
				<header>
					<h2 id={id}>{title}</h2>
					<Shut type="submit" />
				</header>
				{children}
			</form>
		</dialog>
	);
}
