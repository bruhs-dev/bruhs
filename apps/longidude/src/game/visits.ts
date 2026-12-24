/** Whether visits to this host are counted. A build being tried out anywhere but the real address isn't. */
export const counted = (host: string): boolean => host === "bruhs.io";

/** A page's address without what follows it. Somebody back from Google has their sign-in code there. */
export function placeOf(url: string): string {
	const { origin, pathname } = new URL(url);
	return origin + pathname;
}
