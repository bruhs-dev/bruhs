/** The 8 Bruhs fruit patches: 7 for weekday 7×7 boards, plus Longan for weekend 8×8 boards. */

export type BiomeKey =
  | "pandan"
  | "durian"
  | "dragonfruit"
  | "blueberry"
  | "persimmon"
  | "lychee"
  | "mangosteen"
  | "longan";

export type DetailKind = "grass" | "pebble" | "seeds" | "frost" | "leaf" | "petal" | "spore" | "wood";

export interface Biome {
  readonly key: BiomeKey;
  readonly name: string;
  readonly emoji: string;
  readonly base: string;
  readonly mid: string;
  readonly hi: string;
  readonly lo: string;
  readonly deep: string;
  readonly spark: string;
  readonly detail: DetailKind;
}

export const BIOMES: readonly Biome[] = [
  {
    key: "pandan",
    name: "Pandan",
    emoji: "🟩",
    base: "pandan-700",
    mid: "pandan-600",
    hi: "pandan-400",
    lo: "pandan-800",
    deep: "pandan-900",
    spark: "pandan-300",
    detail: "grass",
  },
  {
    key: "durian",
    name: "Durian",
    emoji: "🟨",
    // Deeper warm golden-olive husk tones so the bright yellow Bruh stands out cleanly.
    base: "durian-800+pandan-800",
    mid: "durian-700",
    hi: "durian-500",
    lo: "durian-900",
    deep: "durian-950",
    spark: "durian-300",
    detail: "pebble",
  },
  {
    key: "dragonfruit",
    name: "Dragonfruit",
    emoji: "🩷",
    base: "dragonfruit-700",
    mid: "dragonfruit-600",
    hi: "dragonfruit-400",
    lo: "dragonfruit-800",
    deep: "dragonfruit-900",
    spark: "dragonfruit-300",
    detail: "seeds",
  },
  {
    key: "blueberry",
    name: "Blueberry",
    emoji: "🟦",
    base: "blueberry-800",
    mid: "blueberry-700",
    hi: "blueberry-400",
    lo: "blueberry-900",
    deep: "blueberry-950",
    spark: "blueberry-300",
    detail: "frost",
  },
  {
    key: "persimmon",
    name: "Persimmon",
    emoji: "🟧",
    base: "persimmon-700",
    mid: "persimmon-600",
    hi: "persimmon-400",
    lo: "persimmon-800",
    deep: "persimmon-900",
    spark: "persimmon-300",
    detail: "leaf",
  },
  {
    key: "lychee",
    name: "Lychee",
    emoji: "🟥",
    base: "lychee-700",
    mid: "lychee-600",
    hi: "lychee-400",
    lo: "lychee-800",
    deep: "lychee-900",
    spark: "lychee-300",
    detail: "petal",
  },
  {
    key: "mangosteen",
    name: "Mangosteen",
    emoji: "🟪",
    base: "mangosteen-800",
    mid: "mangosteen-700",
    hi: "mangosteen-400",
    lo: "mangosteen-900",
    deep: "mangosteen-950",
    spark: "mangosteen-300",
    detail: "spore",
  },
  {
    key: "longan",
    name: "Longan",
    emoji: "🟫",
    base: "longan-700",
    mid: "longan-600",
    hi: "rambutan-400",
    lo: "longan-800",
    deep: "longan-900",
    spark: "durian-200",
    detail: "wood",
  },
];
