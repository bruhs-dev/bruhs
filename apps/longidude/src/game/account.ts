import { type Days, type Voyages, join, unsaved } from "bruhs-accounts/longidude";
import { emptySave, readSave } from "./save.ts";

export type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;

/** The account the voyages in this browser belong to. Voyages played without one have none. */
export const OWNER = "bruhs:longidude:account";
/** Where the sign-in library keeps a session, with `storageNamespace="bruhs"`. */
export const SESSION = "__convexAuthRefreshToken_bruhs";
/** This browser's storage. Only looking for it can throw where it's blocked, so it's looked for each time. */
export const here: Store = { getItem: (key) => localStorage.getItem(key), setItem: (key, value) => localStorage.setItem(key, value), removeItem: (key) => localStorage.removeItem(key) };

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

const signedIn = (store: Store): boolean => attempt(() => store.getItem(SESSION), null) !== null;
/** Whether the voyages here are being kept in an account. Somebody can be signed in without having said they may be. */
export const saving = (store: Store): boolean => signedIn(store) && ownerOf(store) !== null;
/** Whether this browser lets the game keep anything. Nobody can sign in without that. */
export const stores = (store: Store): boolean =>
	attempt(() => {
		store.getItem(SESSION);
		return true;
	}, false);

/** Whether the player is on their way back from Google, signed in or not. */
export function returned(search: string): boolean {
	const back = new URLSearchParams(search);
	return back.has("convexAuthCode") || back.has("convexAuthError");
}
/** Whether the account's code is worth loading: somebody has signed in here, or is on their way back from Google. */
export const wanted = (store: Store, search: string): boolean => returned(search) || ownerOf(store) !== null || signedIn(store);

/**
 * What signing in does with the voyages in this browser. Another account's are put aside for it. Ones that nobody has
 * claimed might be somebody else's, so they only join an account that has voyages of its own once the player says so.
 * If the owner's account is `gone`, nobody could come back for them, so the player is always asked.
 */
export function meet(owner: string | null, account: string, browser: Days, saved: Days, gone = false): "join" | "ask" | "aside" {
	if (owner === account || Object.keys(browser).length === 0) return "join";
	if (owner !== null && !gone) return "aside";
	return (gone || Object.keys(saved).length > 0) && Object.keys(unsaved(saved, browser)).length > 0 ? "ask" : "join";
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

/** A day as the account keeps it. */
export type Row = Voyages & { day: number };
export const rowsOf = (days: Days): Row[] => Object.entries(days).map(([day, voyages]) => ({ ...voyages, day: Number(day) }));
export const daysOf = (rows: readonly Row[]): Days => Object.fromEntries(rows.map(({ day, ...voyages }) => [day, voyages]));

/** The most days the account takes in one call. */
const MOST = 400;
const isRefused = (error: unknown): boolean => (error as { data?: { code?: unknown } } | null)?.data?.code === "INVALID";

/**
 * Sends days to the account, one call at a time, and gives back the ones it won't take. It takes all of a call or none
 * of it, so a call that's refused is halved until the bad day is alone, such as one played with the clock set ahead.
 */
export async function send(days: Days, save: (rows: Row[]) => Promise<unknown>): Promise<string[]> {
	const refused: string[] = [];
	const rows = rowsOf(days);
	const calls = Array.from({ length: Math.ceil(rows.length / MOST) }, (_, at) => rows.slice(at * MOST, (at + 1) * MOST));
	for (let call = calls.shift(); call; call = calls.shift()) {
		try {
			await save(call);
		} catch (error) {
			if (!isRefused(error)) throw error;
			const half = Math.ceil(call.length / 2);
			if (call.length === 1) refused.push(...call.map(({ day }) => String(day)));
			else calls.unshift(call.slice(0, half), call.slice(half));
		}
	}
	return refused;
}
