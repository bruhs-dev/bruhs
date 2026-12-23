/**
 * How far a typed word is from a name, by what people get wrong when they spell. A wrong vowel is a small slip and a
 * wrong consonant a big one. The costs were fitted to about 5,000 real misspellings of names on our lists, against real
 * names left off them, so change them together or not at all. `docs/design.md` says how they did.
 */
const COST = {
	/** One vowel for another, or a "y". */
	vowel: 0.4,
	/** Consonants that sound or look alike, such as D and T. */
	alike: 0.62,
	/** Any other letter for another. */
	other: 1.2,
	/** One letter where there should be two, or two for one. */
	double: 0.4,
	swap: 0.3,
	/** Another way to spell the same sound. */
	sound: 0.44,
	missingVowel: 0.37,
	missing: 0.6,
	extraVowel: 0.6,
	extra: 0.69,
	silentH: 0.54,
} as const;
/** People rarely get the first letter wrong, so a slip there costs this many times more. */
const FIRST = 1.9;

const VOWELS = "aeiouy";
const ALIKE = "bp ck cq cs dt fv gj gk gq jy kq mn sx sz vw xz";
/** Ways to spell the same sound. The last few are letters people leave out, such as the "gh" in "daughter". */
const SOUNDS = `
	ph f, ck k, ck c, cc c, qu kw, qu k, qu q, que k, que c, ke que, gh f, gh g, tch ch, dge j, dge ge, dg j, ge j, gi j, gu g
	x ks, x cks, x cs, sch sh, ch sh, ch k, ch c, cz ch, sh ti, sh ci, sh si, tion sion, tion shun, sion shun, cian tion
	se ce, si ci, sy cy, ka ca, ko co, ku cu, kl cl, kr cr, zy xy, ze xe
	igh i, igh y, ight ite, eigh ay, eigh a, ght t, sc s, sc c, ss c, ce s, se s, se z, ze s, tz ts, tz z, ts z
	ee ea, ee ie, ee i, ee y, ee e, ea e, ea i, ie y, ie i, ey y, ey i, ei ie, ei i, ei a, ei ai, ai ay, ai a, ay a, ay ey
	oo u, oo ew, oo ou, oo o, ue oo, ew u, ou u, ou ow, ou o, ow o, oa o, oe o, oe e, eu u, eu oo, ui u, ui oo
	au o, au a, aw au, aw o, aw or, eau o, ae e, ae a, wa ua, wa oi, ya ia, yo io, ia ea
	er ar, er or, er ur, er ir, er re, er a, ar a, or ur, or our, ur ir, wr r, rh r
	kn n, pn n, gn n, ng n, nk nc, mb m, mn m, wh w, ps s, pt t
	le el, le al, le il, le ol, el al, el il, ian ion, ian ean, ous us, us is, us as, us os, gh -
`;

/** 1 to 26 for a letter and 0 for anything else. */
const letter = (code: number) => (code >= 97 && code <= 122 ? code - 96 : 0);
const last = (text: string) => (text ? letter(text.charCodeAt(text.length - 1)) : 0);
const LETTERS = 27;
const vowel = new Uint8Array(LETTERS);
for (const mark of VOWELS) vowel[last(mark)] = 1;
const alike = new Uint8Array(LETTERS * LETTERS);
for (const pair of ALIKE.split(" ")) {
	const [a, b] = [letter(pair.charCodeAt(0)), letter(pair.charCodeAt(1))];
	alike[a * LETTERS + b] = alike[b * LETTERS + a] = 1;
}
/** The sounds by the last letter of each spelling, both ways round, so each square of the table looks at only a few. */
const sounds: ([string, string][] | undefined)[] = [];
for (const pair of SOUNDS.trim().split(/,\s*|\n\s*/)) {
	const [a = "", b = ""] = pair.split(" ").map((spelling) => (spelling === "-" ? "" : spelling));
	for (const [x, y] of [[a, b], [b, a]] as const) {
		const at = last(x) * LETTERS + last(y);
		sounds[at] = [...(sounds[at] ?? []), [x, y]];
	}
}

/** Longer than anything that can be typed. */
const MOST = 96;
const table = new Float64Array(MOST * MOST);
const H = last("h");

/** What it costs to get from what was typed to the name, or Infinity once it's past `most`. Both are folded, with no spaces. */
export function slip(typed: string, name: string, most: number): number {
	if (typed === name) return 0;
	if (typed.length >= MOST || name.length >= MOST) return Infinity;
	// The best of the last three rows. A sound is at most four letters, so nothing reaches further back.
	let one = 0;
	let two = 0;
	let three = 0;
	for (let i = 0; i <= typed.length; i++) {
		const x = i ? typed.charCodeAt(i - 1) : 0;
		const a = letter(x);
		const isDoubled = i > 0 && (x === typed.charCodeAt(i - 2) || x === typed.charCodeAt(i));
		const extra = isDoubled ? COST.double : a === H ? COST.silentH : vowel[a] ? COST.extraVowel : COST.extra;
		let lowest = Infinity;
		for (let j = 0; j <= name.length; j++) {
			const y = j ? name.charCodeAt(j - 1) : 0;
			const b = letter(y);
			let best = i + j === 0 ? 0 : Infinity;
			const isFirst = i <= 1 || j <= 1;
			if (i && j) {
				const change = x === y ? 0 : (isFirst ? FIRST : 1) * (vowel[a] && vowel[b] ? COST.vowel : alike[a * LETTERS + b] ? COST.alike : COST.other);
				best = table[(i - 1) * MOST + j - 1]! + change;
				if (i > 1 && j > 1 && x !== y && x === name.charCodeAt(j - 2) && y === typed.charCodeAt(i - 2)) {
					best = Math.min(best, table[(i - 2) * MOST + j - 2]! + (i === 2 || j === 2 ? FIRST : 1) * COST.swap);
				}
			}
			if (i) best = Math.min(best, table[(i - 1) * MOST + j]! + (i === 1 || j === 0 ? FIRST : 1) * extra);
			if (j) {
				const isDouble = y === name.charCodeAt(j - 2) || y === name.charCodeAt(j);
				const missing = isDouble ? COST.double : b === H ? COST.silentH : vowel[b] ? COST.missingVowel : COST.missing;
				best = Math.min(best, table[i * MOST + j - 1]! + (j === 1 || i === 0 ? FIRST : 1) * missing);
			}
			// Both spellings end here, or only one does and the other is nothing.
			for (let way = 0; way < 3; way++) {
				if ((way < 2 && !a) || (way !== 1 && !b)) continue;
				const pairs = sounds[way === 0 ? a * LETTERS + b : way === 1 ? a * LETTERS : b];
				if (!pairs) continue;
				for (let at = 0; at < pairs.length; at++) {
					const from = pairs[at]![0];
					const to = pairs[at]![1];
					const k = i - from.length;
					const l = j - to.length;
					if (k < 0 || l < 0 || (way > 0 && (k === 0 || l === 0))) continue;
					const cost = table[k * MOST + l]! + COST.sound;
					if (cost < best && typed.startsWith(from, k) && name.startsWith(to, l)) best = cost;
				}
			}
			table[i * MOST + j] = best;
			if (best < lowest) lowest = best;
		}
		if (i > 3 && Math.min(lowest, one, two, three) > most) return Infinity;
		three = two;
		two = one;
		one = lowest;
	}
	const cost = table[typed.length * MOST + name.length]!;
	return cost > most ? Infinity : cost;
}

/** What is forgiven in a word of each length, with a straight line between. Short words are too easy to turn into each other. */
const FORGIVEN = [[3, 0], [4, 0.62], [5, 0.68], [6, 1.15], [7, 1.38], [8.5, 1.5], [11, 2.2]] as const;
function forgiven(typed: string, name: string): number {
	const [short, long] = typed.length < name.length ? [typed.length, name.length] : [name.length, typed.length];
	const length = short <= 3 ? short : short + 0.27 * (long - short);
	const next = FORGIVEN.findIndex(([at]) => length <= at);
	if (next === 0) return 0;
	const [to, more] = FORGIVEN[next] ?? FORGIVEN[FORGIVEN.length - 1]!;
	const [from, less] = FORGIVEN[next - 1] ?? [0, more];
	return next < 0 ? more : less + ((more - less) * (length - from)) / (to - from);
}
/** With other words to go by, one word may be a little further off, and even a short one may have a slip in it. */
const forgivenIn = (typed: string, name: string) => (Math.min(typed.length, name.length) <= 3 ? 0.75 : forgiven(typed, name) + 0.25);

/** How much further off than what is forgiven still counts as close. */
export const CLOSE = 0.73;
/** A word more or less than the name has makes every slip count this many times over: "electric guitar" isn't "electric bass guitar". */
const RESPACED = 2;

export interface Spelled {
	/** Folded and run together. */
	key: string;
	words: string[];
}
export interface Off {
	cost: number;
	/** How far past what is forgiven. Nothing over 0 is read as the name. */
	past: number;
}

/** How far off a name is, or null when it isn't even close. Every word has to be near, so "red squirrel" isn't "grey squirrel". */
export function off(typed: Spelled, name: Spelled): Off | null {
	if (Math.abs(typed.key.length - name.key.length) > 5 || typed.key.replace(/\D/g, "") !== name.key.replace(/\D/g, "")) return null;
	const limit = forgiven(typed.key, name.key);
	const most = limit + CLOSE;
	const all = slip(typed.key, name.key, most);
	if (all > most) return null;
	let [cost, past] = [all, all - limit];
	if (typed.words.length !== name.words.length) {
		cost = all * RESPACED;
		past = cost - limit;
	} else if (name.words.length > 1) {
		cost = 0;
		past = -Infinity;
		for (const [at, word] of name.words.entries()) {
			const said = typed.words[at]!;
			const one = slip(said, word, most);
			cost += one;
			if (one > 0) past = Math.max(past, one - forgivenIn(said, word));
		}
		past = Math.max(past, cost - limit);
	}
	return past > CLOSE ? null : { cost, past };
}
