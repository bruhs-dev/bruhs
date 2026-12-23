import { type ComponentType, useEffect, useState } from "react";
import { OWNER, SESSION, here, returned, signedIn, wanted } from "../game/account.ts";
import type { Props } from "./Account.tsx";

/** Where Bruhs accounts are. A page built without it has no way to sign in. */
const ADDRESS: string | undefined = import.meta.env["PUBLIC_ACCOUNTS_URL"];

/**
 * The way into the account. Its code is only fetched once the scene is `ready`, and only for somebody who has signed in
 * here, is coming back from Google or has opened the panel. `onReturn` is called for the one coming back.
 */
export function useAccount(ready: boolean, onReturn: () => void) {
	const [open, setOpen] = useState(false);
	const [signed, setSigned] = useState(false);
	const [wants, setWants] = useState(false);
	const [back, setBack] = useState(false);
	const [part, setPart] = useState<{ Account: ComponentType<Props> } | "failed" | null>(null);

	useEffect(() => {
		if (!ADDRESS) return;
		const look = () => {
			setSigned(signedIn(here));
			if (wanted(here, location.search)) setWants(true);
		};
		look();
		setBack(returned(location.search));
		// Another tab has signed in or out.
		const follow = ({ key }: StorageEvent) => { if (key === OWNER || key === SESSION) look(); };
		window.addEventListener("storage", follow);
		return () => window.removeEventListener("storage", follow);
	}, []);

	useEffect(() => {
		if (!ready || !wants || part) return;
		import("./Account.tsx").then(
			({ default: Account }) => setPart({ Account }),
			(error: unknown) => {
				console.error(error);
				setPart("failed");
			},
		);
	}, [ready, wants, part]);

	useEffect(() => {
		if (!ready || !back) return;
		setBack(false);
		setOpen(true);
		onReturn();
	}, [ready, back, onReturn]);

	const onOpen = () => {
		setWants(true);
		setOpen(true);
		if (part === "failed") setPart(null);
	};
	return { address: ADDRESS, open, onClose: () => setOpen(false), onSigned: setSigned, Account: part && part !== "failed" ? part.Account : null, failed: part === "failed", door: ADDRESS ? { signedIn: signed, onOpen } : undefined };
}
