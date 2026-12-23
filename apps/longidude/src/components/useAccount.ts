import { type ComponentType, useEffect, useReducer, useRef, useState } from "react";
import { OWNER, SESSION, here, returned, saving, stores, wanted } from "../game/account.ts";
import type { Props } from "./Account.tsx";

/** Where Bruhs accounts are. A page built without it has no way to sign in. */
const ADDRESS: string | undefined = import.meta.env["PUBLIC_ACCOUNTS_URL"];

/** What the panel says while there's no account to show in it. */
const WORDS = {
	coming: "One moment.",
	failed: "This didn't load. Close it and try again.",
	blocked: "This browser is blocking storage, so it can't keep you signed in.",
};

/**
 * The way into the account. Its code is only fetched once the scene is `ready`, and only for somebody who has signed in
 * here, is coming back from Google or has opened the panel. `onReturn` is called for the one coming back.
 */
export function useAccount(ready: boolean, onReturn: () => void) {
	const [open, setOpen] = useState(false);
	const [signed, setSigned] = useState(false);
	const [wants, setWants] = useState(false);
	const [back, setBack] = useState(false);
	const [part, setPart] = useState<{ Account: ComponentType<Props> } | "failed" | "blocked" | null>(null);
	const [, again] = useReducer((count: number) => count + 1, 0);
	const Account = part !== null && typeof part === "object" ? part.Account : null;

	/** The account says who's signed in once it's here. It knows more than the browser's storage does. */
	const told = useRef(false);
	useEffect(() => {
		told.current = Account !== null;
	}, [Account]);

	useEffect(() => {
		if (!ADDRESS) return;
		const look = () => {
			if (!told.current) setSigned(saving(here));
			if (wanted(here, location.search)) setWants(true);
			again();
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
		if (!stores(here)) return setPart("blocked");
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
		if (!Account) setPart(null);
	};
	return {
		address: ADDRESS,
		open,
		onClose: () => setOpen(false),
		onSigned: setSigned,
		onBreak: () => setPart("failed"),
		Account,
		words: WORDS[typeof part === "string" ? part : "coming"],
		door: ADDRESS ? { signedIn: signed, onOpen } : undefined,
	};
}
