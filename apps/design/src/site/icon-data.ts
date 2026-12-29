/**
 * The theme's icon tables, read once at build time. Only the Icons page and its drawings endpoint import this.
 */
import bruhs from "@bruhs/theme/icons/bruhs.json";
import core from "@bruhs/theme/icons/core.json";

/** Bruhs' own drawings at 16, 20 and 24px (plus matched fill cuts). */
export const own = bruhs as Readonly<Record<string, Readonly<Record<string, readonly string[]>>>>;
/** The core icons, each with its SF Symbol. */
export const symbols: Readonly<Record<string, string>> = core;
