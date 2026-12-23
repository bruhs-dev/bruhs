import { type Days, join, unsaved } from "bruhs-accounts/longidude";
import { emptySave, readSave } from "./save.ts";

export type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;

/** The account the voyages in this browser belong to. Voyages played without one have none. */
export const OWNER = "bruhs:longidude:account";
/** Where the sign-in library keeps a session, with `storageNamespace="bruhs"`. */
export const SESSION = "__convexAuthRefreshToken_bruhs";
const asideOf = (account: string): string => `bruhs:longidude:aside:${account}`;

/** What a store does, or `otherwise` where it's blocked or full. */
function attempt<T>(use: () => T, otherwise: T): T {
	try {
		return use();
	} catch {
		return otherwise;
	}
}

export const ownerOf = (store: Store): string | null => attempt(() => store.getItem(OWNER), null);
export const setOwner = (store: Store, account: string | null): void => attempt(() => (account === null ? store.removeItem(OWNER) : store.setItem(OWNER, account)), undefined);

/** Whether the account's code is worth loading: somebody has signed in here, or is on their way back from Google. */
export function wanted(store: Store, search: string): boolean {
	const back = new URLSearchParams(search);
	return back.has("convexAuthCode") || back.has("convexAuthError") || ownerOf(store) !== null || attempt(() => store.getItem(SESSION), null) !== null;
}

/**
 * What signing in does with the voyages in this browser. Another account's are put aside for it. Ones that nobody has
 * claimed might be somebody else's, so they only join an account that has voyages of its own once the player says so.
 */
export function meet(owner: string | null, account: string, browser: Days, saved: Days): "join" | "ask" | "aside" {
	if (owner === account || Object.keys(browser).length === 0) return "join";
	if (owner !== null) return "aside";
	return Object.keys(saved).length > 0 && Object.keys(unsaved(saved, browser)).length > 0 ? "ask" : "join";
}

/** Only voyages that have joined this account are ever synced, whatever another tab has done since. */
export const syncs = (owner: string | null, account: string | null): boolean => account !== null && owner === account;

const readAside = (store: Store, account: string): Days => attempt(() => readSave(store.getItem(asideOf(account))).days, {});

/** Keeps an account's voyages in this browser until it signs in again. False if they couldn't be kept. */
export function putAside(store: Store, owner: string, days: Days): boolean {
	const all = join(readAside(store, owner), days);
	return attempt(() => {
		store.setItem(asideOf(owner), JSON.stringify({ ...emptySave(), days: all }));
		return true;
	}, false);
}

/** The voyages that were put aside for an account. It gives them once. */
export function bringBack(store: Store, account: string): Days {
	const days = readAside(store, account);
	attempt(() => store.removeItem(asideOf(account)), undefined);
	return days;
}

/** Whether this is a browser inside another app. Google refuses to sign anybody in from one. */
export const inApp = (agent: string): boolean => /Instagram|FBAN|FBAV|FB_IAB|musical_ly|Bytedance|TikTok|Snapchat|\bLine\/|; wv\)/i.test(agent);
