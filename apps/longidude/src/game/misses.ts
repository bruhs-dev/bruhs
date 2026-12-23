/** A word the game refused that the player says is a fair answer. */
export interface Miss {
	/** The question's id, such as "long animals fly". */
	question: string;
	/** As it was typed. */
	word: string;
	day: number;
}

/**
 * Sends a word for us to look at, and says whether it was saved. `apps/api/convex/longidude.ts` counts it. Nothing about
 * the player goes with it, and a plain form is what a browser will send to another address without asking first.
 */
export async function sendMiss(address: string, { question, word, day }: Miss, send: typeof fetch = fetch): Promise<boolean> {
	try {
		const response = await send(address, {
			method: "POST",
			body: new URLSearchParams({ question, word, day: String(day) }),
			credentials: "omit",
			keepalive: true,
			signal: AbortSignal.timeout(8000),
		});
		return response.ok;
	} catch {
		return false;
	}
}
