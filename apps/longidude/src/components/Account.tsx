import { useSignInWithGoogle } from "@convex-dev/auth/methods/google/react";
import { useOauth } from "@convex-dev/auth/methods/oauth/react";
import { ConvexAuthProvider, useAuthActions } from "@convex-dev/auth/react";
import { api } from "bruhs-accounts/api";
import { type Days, EDITION, join, unsaved } from "bruhs-accounts/longidude";
import { ConvexReactClient, useConvex, useConvexAuth, useConvexConnectionState, useQuery } from "convex/react";
import { type ReactNode, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { bringBack, daysOf, here, inApp, meet, ownerOf, putAside, send, setOwner, syncs } from "../game/account.ts";
import type { Save } from "../game/save.ts";
import "../styles/account.css";
import google from "./google-g.png";
import Sheet from "./Sheet.tsx";

export interface Props {
	/** Where Bruhs accounts are. */
	address: string;
	open: boolean;
	onClose: () => void;
	save: Save;
	/** The voyages in this browser at this moment. `save` can be a little behind another tab. */
	days: () => Days;
	/** Joins an account's voyages to the ones here. */
	onTake: (days: Days) => void;
	/** Takes every voyage out of this browser. */
	onClear: () => void;
	onSigned: (signedIn: boolean) => void;
}

/** Milliseconds to wait for the account before saying it can't be reached, and before trying again. */
const PATIENCE = 8_000;
const LAST_CALL = 5_000;
const AGAIN = 30_000;

/** Waits until something is so, and says whether it came to be in time. */
async function until(so: () => boolean, ms: number): Promise<boolean> {
	for (const end = performance.now() + ms; !so(); await new Promise((next) => setTimeout(next, 50))) if (performance.now() > end) return false;
	return true;
}

/** The player's Bruhs account: the panel, and keeping their voyages in step with it for as long as the game is open. */
export default function Account({ address, ...rest }: Props) {
	// A voyage that hasn't been sent is still in the browser, so there's nothing to warn about when the page is left.
	const [client] = useState(() => new ConvexReactClient(address, { unsavedChangesWarning: false }));
	return (
		<ConvexAuthProvider client={client} api={api.auth} storageNamespace="bruhs">
			<Panel {...rest} />
		</ConvexAuthProvider>
	);
}

/** What the player is being asked before it's done. */
type Step = "leave" | "lose" | "delete" | null;

function Panel({ open, onClose, save, days, onTake, onClear, onSigned }: Omit<Props, "address">) {
	const convex = useConvex();
	const { isLoading, isAuthenticated } = useConvexAuth();
	const { signOut } = useAuthActions();
	const { signIn } = useSignInWithGoogle(api.auth);
	const { flowError } = useOauth();
	const user = useQuery(api.users.current, isAuthenticated ? {} : "skip");
	const rows = useQuery(api.longidude.days, isAuthenticated ? {} : "skip");
	const online = useConvexConnectionState().isWebSocketConnected;
	const account = useMemo(() => (rows ? daysOf(rows) : null), [rows]);
	const owner = ownerOf(here);
	/** Somebody else whose voyages are in this browser, and whether they still have an account. */
	const other = user && owner !== null && owner !== user.id ? owner : null;
	const there = useQuery(api.users.exists, other === null ? "skip" : { id: other });
	const unsure = other !== null && there === undefined;

	const [asking, setAsking] = useState(false);
	const [step, setStep] = useState<Step>(null);
	const [busy, setBusy] = useState(false);
	const [failed, setFailed] = useState<"sign in" | "delete" | null>(null);
	/** A failure the player has already closed the panel on. */
	const [seen, setSeen] = useState<unknown>(null);
	const [turn, look] = useReducer((count: number) => count + 1, 0);

	/** Whose sign-in has been dealt with. One that has isn't dealt with again when another tab signs out. */
	const met = useRef<string | null>(null);
	const sending = useRef(false);
	/** Days the account won't take, as they were when it said so. */
	const refused = useRef(new Map<string, string>());
	/** What the account has, for whatever is still waiting on it after a render. */
	const latest = useRef(account);
	useEffect(() => {
		latest.current = account;
	});

	const joinIn = (id: string, saved: Days) => {
		setOwner(here, id);
		onTake(join(saved, bringBack(here, id)));
		setAsking(false);
		look();
	};

	const quit = async () => {
		await signOut();
		setAsking(false);
		setStep(null);
	};

	// Somebody has signed in, so it has to be worked out whose voyages these are.
	useEffect(() => {
		if (!isLoading && !isAuthenticated) {
			met.current = null;
			setAsking(false);
			setStep(null);
		}
		if (!user || !account || unsure || met.current === user.id) return;
		met.current = user.id;
		const mine = days();
		const way = meet(owner, user.id, mine, account, there === false);
		if (way === "ask") return setAsking(true);
		if (way === "aside" && owner !== null) {
			// There's no room to keep them, and they aren't this player's to lose.
			if (!putAside(here, owner, mine)) {
				setFailed("sign in");
				return void quit();
			}
			onClear();
		}
		joinIn(user.id, account);
	});

	// Keeps the two in step. Whose voyages these are is read each time, since another tab may have signed out.
	useEffect(() => {
		if (!user || !account || !syncs(ownerOf(here), user.id)) return;
		onTake(account);
		const news = Object.fromEntries(Object.entries(unsaved(account, days())).filter(([day, voyages]) => refused.current.get(day) !== JSON.stringify(voyages)));
		if (!online || sending.current || Object.keys(news).length === 0) return;
		sending.current = true;
		send(news, (some) => convex.mutation(api.longidude.save, { days: some, edition: EDITION }))
			.then(
				(no) => {
					for (const day of no) refused.current.set(day, JSON.stringify(news[day]));
					sending.current = false;
					look();
				},
				() => {
					sending.current = false;
					setTimeout(look, AGAIN);
				},
			);
		// `days` and `onTake` are new with every render of the game, and what they read is in `save`.
	}, [user, account, save, online, turn]);

	const signed = user ? syncs(owner, user.id) : (isAuthenticated || isLoading) && owner !== null;
	useEffect(() => onSigned(signed), [signed, onSigned]);

	const reach = () => until(() => convex.connectionState().isWebSocketConnected, PATIENCE);
	const start = async () => {
		setBusy(true);
		setFailed(null);
		setSeen(flowError);
		// Asked for with no connection it would wait for one, and take the player away in the middle of something else.
		const result = (await reach()) ? await signIn({ redirectTo: `${location.origin}${location.pathname}` }) : null;
		if (result?.status === "redirect") return;
		setFailed("sign in");
		setBusy(false);
	};
	const nothingLeft = () => latest.current !== null && Object.keys(unsaved(latest.current, days())).length === 0;
	const leave = async (anyway: boolean) => {
		setBusy(true);
		if (anyway || (await until(nothingLeft, LAST_CALL))) {
			await quit();
			setOwner(here, null);
			onClear();
		} else setStep("lose");
		setBusy(false);
	};
	const remove = async () => {
		setBusy(true);
		setFailed(null);
		try {
			if (!(await reach())) throw new Error("The account can't be reached.");
			await convex.mutation(api.users.remove);
			setOwner(here, null);
			await quit();
		} catch (error) {
			console.error(error);
			setFailed("delete");
		}
		setBusy(false);
	};
	const close = () => {
		setStep(null);
		setFailed(null);
		setSeen(flowError);
		onClose();
	};

	const waiting = isLoading || (isAuthenticated && (!user || !account || unsure));
	const lapsed = !waiting && !user && owner !== null;
	// Another tab may have had the answer. Shutting the panel isn't one, so it's asked again when it opens.
	const ask = asking && !syncs(owner, user?.id ?? null);
	const view = waiting ? "wait" : user ? (step ?? (ask ? "ask" : "in")) : lapsed ? "lapsed" : "out";
	const trouble = failed ?? (flowError && flowError !== seen && flowError.error !== "ACCESS_DENIED" ? "sign in" : null);

	/** Words that take the place of what was being read, or of a button that was pressed, get the focus and are read out. */
	const words = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const on = document.activeElement;
		if (open && (on === document.body || on === words.current?.closest("dialog"))) words.current?.focus({ preventScroll: true });
	}, [open, view]);

	const more = user && account ? Object.keys(unsaved(account, save.days)).length : 0;
	const choose = (yes: string, onYes: () => void, no: string, onNo: () => void, away = false) => (
		<div className="choices">
			<button type="button" className={`key ${away ? "away" : ""}`} disabled={busy} onClick={onYes}>
				{yes}
			</button>
			<button type="button" className="key dark" disabled={busy} onClick={onNo}>
				{no}
			</button>
		</div>
	);
	const withGoogle = (
		<button type="button" className="google" disabled={busy} onClick={() => void start()}>
			<img src={google.src} width={20} height={20} alt="" />
			Continue with Google
		</button>
	);
	const body = (): ReactNode => {
		switch (view) {
			case "wait":
				return <p>Reaching your account.</p>;
			case "ask":
				return (
					<>
						<p>{`This browser has voyages from ${more === 1 ? "1 day" : `${more} days`} that aren't in your account.`}</p>
						{choose("Add them", () => user && account && joinIn(user.id, account), "Don't sign in", () => void quit())}
					</>
				);
			case "in":
				return (
					<>
						<p>
							Signed in {user?.email ? <>as <strong>{user.email}</strong></> : "with Google"}
							<br />
							{more === 0 ? "Your voyages are saved to your account." : "Some voyages haven't reached your account yet."}
						</p>
						<div className="choices">
							<button type="button" className="key dark" onClick={() => setStep("leave")}>
								Sign out
							</button>
							<button type="button" className="quiet" onClick={() => setStep("delete")}>
								Delete account
							</button>
						</div>
					</>
				);
			case "leave":
				return (
					<>
						<p>This takes your voyages off this browser. They stay in your account.</p>
						{choose("Sign out", () => void leave(false), "Stay signed in", () => setStep(null))}
					</>
				);
			case "lose":
				return (
					<>
						<p>Some voyages haven't reached your account. Signing out now loses them.</p>
						{choose("Sign out anyway", () => void leave(true), "Stay signed in", () => setStep(null), true)}
					</>
				);
			case "delete":
				return (
					<>
						<p>This deletes your account and the voyages saved in it. It can't be undone.</p>
						{choose("Delete account", () => void remove(), "Keep it", () => setStep(null), true)}
					</>
				);
			default:
				return (
					<>
						<p>{view === "lapsed" ? "Sign in again to keep saving." : "Keep your map and streak on every device."}</p>
						{inApp(navigator.userAgent) ? <p>Google won't open inside this app. Open the game in Safari or Chrome to sign in.</p> : withGoogle}
						{view === "out" && !inApp(navigator.userAgent) && (
							<p className="small">
								We keep your email address and your voyages. <a href="https://bruhs.dev/privacy">Privacy</a>
							</p>
						)}
					</>
				);
		}
	};

	return (
		<Sheet title="Account" className="account" open={open} onClose={close}>
			{trouble && (
				<p className="bad" role="alert">
					{trouble === "delete" ? "Couldn't delete your account. Try again." : "Couldn't sign in. Try again."}
				</p>
			)}
			<div ref={words} key={view} className="words" tabIndex={-1} data-view={view}>
				{body()}
			</div>
		</Sheet>
	);
}
