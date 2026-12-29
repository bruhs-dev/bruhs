import { BREAK, type score } from "./match.ts";

/** Edit distance with adjacent transpositions. Only compare short words, never numbers or hex values. */
function distance(a: string, b: string, limit: number): number {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  let before = previous;
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let least = i;
    for (let j = 1; j <= b.length; j++) {
      let cost = Math.min(row[j - 1] + 1, previous[j] + 1, previous[j - 1] + Number(a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cost = Math.min(cost, before[j - 2] + 1);
      row.push(cost);
      least = Math.min(least, cost);
    }
    if (least > limit) return limit + 1;
    before = previous;
    previous = row;
  }
  return previous[b.length];
}

/** Reuse distances within one search. Most names, especially shades and their aliases, repeat the same words. */
export function fuzzyMatcher(): typeof score {
  const cache = new Map<string, Map<string, number>>();
  function compare(term: string, part: string): number {
    if (term === part) return 3;
    if (!/^[a-z]{4,32}$/.test(term) || !/^[a-z]+$/.test(part)) return 0;
    const limit = term.length >= 7 ? 2 : 1;
    if (Math.abs(term.length - part.length) > limit + 1) return 0;
    let scores = cache.get(term);
    if (!scores) cache.set(term, scores = new Map());
    const known = scores.get(part);
    if (known !== undefined) return known;
    let edits = distance(term, part, limit);
    if (edits > limit && part.endsWith("s") && term.length >= 5) edits = distance(term, part.slice(0, -1), limit);
    const value = edits <= limit ? 3 - edits : 0;
    scores.set(part, value);
    return value;
  }

  return (query, name, also = []) => {
    if (!/^[a-z0-9 _.-]{4,80}$/i.test(query)) return 0;
    const terms = query.toLowerCase().split(BREAK).filter(Boolean);
    if (!terms.some(term => /^[a-z]{4,32}$/.test(term))) return 0;
    const words = [name, ...also].map(text => text.toLowerCase().split(BREAK));
    let total = 0;
    for (const term of terms) {
      let best = 0;
      for (const [i, parts] of words.entries()) {
        for (const part of parts) best = Math.max(best, compare(term, part) - (i ? 0.5 : 0));
      }
      if (!best) return 0;
      total += best;
    }
    // A whole name like "Tables" should beat an incidental match on "Field labels".
    return total + (words[0].length === terms.length ? 0.25 : 0);
  };
}
