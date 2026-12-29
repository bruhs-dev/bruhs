/**
 * Scoring for search and for a page's filter. Plain string work with no pattern built from what was typed, so a
 * bracket or a backslash is a letter like any other.
 */

export const BREAK = /[-/.\s_:(),#]+/;

/** How well one typed word fits one string: 4 equal, 3 at its start, 2.5 a whole part, 2 the start of a part, 1 inside. */
function fit(term: string, text: string): number {
  if (text === term) return 4;
  if (text.startsWith(term)) return 3;
  const parts = text.split(BREAK);
  if (parts.includes(term)) return 2.5;
  if (parts.some((part) => part.startsWith(term))) return 2;
  if (text.includes(term)) return 1;
  // A prefix can cross a separator ("scrollb" matches "Scroll bars").
  const compact = term.replace(/[-_.]/g, "");
  if (compact.length >= 4 && text.replace(/[-_. ]/g, "").includes(compact)) return 0.9;
  // Keep literal matches ahead of word forms. Avoid stemming short names and numeric tokens.
  if (/^[a-z]{4,}(ing|ed|s)$/.test(term)) {
    const stem = term.replace(/(ing|ed|s)$/, "");
    if (parts.some((part) => part.startsWith(stem))) return 0.8;
  }
  return 0;
}

/**
 * How well a query fits a name, 0 for no match. Every word typed must fit the name or one of the other strings, and a
 * fit on the name counts for more, so `canvas` finds the role before a color that only mentions it.
 */
export function score(query: string, name: string, also: readonly string[] = []): number {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return 0;
  const lowered = name.toLowerCase();
  const others = also.map((text) => text.toLowerCase());
  let total = 0;
  for (const term of terms) {
    const best = Math.max(fit(term, lowered), ...others.map((text) => fit(term, text) - 0.5));
    if (best <= 0) return 0;
    total += best;
  }
  return total + (lowered === terms.join(" ") ? 1 : 0);
}

/** A page's filter: every word typed appears somewhere in the item's text. Nothing typed shows everything. */
export function matches(query: string, haystack: string): boolean {
  const text = haystack.toLowerCase();
  return query.toLowerCase().split(/\s+/).filter(Boolean).every((term) => text.includes(term));
}
