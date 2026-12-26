/** The colors that say something, for the rules of `bruhs-theme-lint` that tell one from a neutral. */

/** The seven fruits a fill can be written in. */
export const FRUITS = "lychee|persimmon|durian|pandan|blueberry|mangosteen|dragonfruit";

/** What follows a color utility: a fruit, the accent, danger, a status or a tone. A neutral is none of these. */
export const SIGNAL_NAME = new RegExp(`^(?:(?:${FRUITS})-\\d{2,3}|(?:accent|danger|status)(?:-[a-z]+)*)(?:/[\\w.%[\\]]+)?$`);
/** The same colors as variables. */
export const SIGNAL_VARIABLE = new RegExp(`--(?:tone-|(?:role|color)-(?:accent|danger|status)|color-(?:${FRUITS})-)`);
