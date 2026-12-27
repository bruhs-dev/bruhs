/** Each column paints the same grid. Values groups the colors into four tones for a contrast check. */
export const palettes = ["Dusk", "Night", "Values"] as const;
export const paints: Readonly<Record<string, readonly [string, string, string]>> = {
  A: ["mangosteen-800", "blueberry-950", "mangosteen-800"],
  B: ["mangosteen-600", "blueberry-900", "mangosteen-800"],
  C: ["mangosteen-400", "blueberry-800", "mangosteen-400"],
  D: ["dragonfruit-300", "blueberry-700", "mangosteen-400"],
  E: ["lychee-300", "blueberry-500", "mangosteen-400"],
  F: ["persimmon-200", "blueberry-300", "mangosteen-100"],
  H: ["durian-300", "blueberry-100", "mangosteen-100"],
  L: ["durian-100", "durian-100", "mangosteen-100"],
  U: ["mangosteen-600", "blueberry-700", "mangosteen-800"],
  V: ["mangosteen-800", "blueberry-900", "mangosteen-800"],
  W: ["mangosteen-900", "blueberry-950", "mangosteen-950"],
  I: ["mangosteen-950", "bruh-eye", "mangosteen-950"],
  J: ["persimmon-900", "persimmon-900", "mangosteen-800"],
  S: ["mangosteen-950", "bruh-eye", "mangosteen-950"],
  P: ["durian-50", "durian-50", "mangosteen-100"],
  R: ["persimmon-700", "persimmon-700", "mangosteen-800"],
  O: ["persimmon-400", "persimmon-400", "mangosteen-400"],
  T: ["persimmon-200", "persimmon-200", "mangosteen-100"],
  G: ["durian-300", "durian-300", "mangosteen-100"],
};

// The moon and stars keep their colors. The cast shadow (S) disappears into the boards (J).
export const unlit: Readonly<Record<string, string>> = { P: "V", G: "V", T: "V", O: "V", R: "V", J: "W", S: "W" };

// The lit rows are staggered. Walk the six poses around the loop, starting each row a little later.
const ripples = [
  ["....OOO.....", "...OOGOO....", "..OOGGGO....", "...OGGGOO...", "....OGO.O...", ".....OO....."],
  ["....OGGGGO..", "...OGG.GGO..", "..OO..GGO...", "..O..OGO....", "....OGGO....", "....OGGGO..."],
  [".OOOGGGO....", "..OOGGGGO...", "...OGG.GOO..", "...OO..GGOO.", "....O..OGO..", "..OOOGGO...."],
  ["....OO.OO...", "...OOOGGO...", "..OOGGGGOO..", ".OOGGGGGOOO.", ".OO.GGGOO...", "...OGG.O...."],
  ["......OOO...", "....OOOGO...", "...OOGGO....", "..OOGGGO....", "..OO.GG.O...", ".....OO.OO.."],
  ["....OOOOO...", "..OOOOO.....", "..OO.O......", "....OO..O...", "....OO.OOO..", ".....OOOOO.."],
  ["...OO.OOO...", ".....OOO.O..", "......OO....", "....OO......", "...OOO......", "..OO.OOO...."],
  [".....O......", "...OO.......", "...OOO......", "...OOOO.....", "....OO.O....", "......OO...."],
];

export const reflections = ripples[0].map((_, frame) =>
  ripples.flatMap((poses, row) => [poses[(frame + row * 2) % poses.length], "............"])
);
