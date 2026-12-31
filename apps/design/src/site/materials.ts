// The contour stays fixed. Each column uses the same five steps from deep shadow to glint.
export const materials = [
  {
    name: "Wood",
    shades: ["persimmon-900", "persimmon-800", "persimmon-600", "persimmon-400", "durian-300"],
    rows: [
      ".....kkkkkk.....",
      "...kkbcccbbkk...",
      "..kbcdddccbbak..",
      ".kbddccbbcccbak.",
      ".kcdbbccdcbcbak.",
      "kbdbcdccbdbbcbbk",
      "kcdcdcbbcbbcabak",
      "kcdcbcabcbbcbbak",
      "kcdcbbbcbbbcbaak",
      "kbcdcccbbbcbbabk",
      "kbbccbbbccbbabak",
      ".kbbbbccbbabbbk.",
      ".kabbcbbbabbbak.",
      "..kaaaaabbbaak..",
      "...kkaaaaabkk...",
      ".....kkkkkk.....",
    ],
  },
  {
    name: "Iron",
    shades: ["blueberry-950", "blueberry-800", "blueberry-500", "blueberry-200", "blueberry-50"],
    rows: [
      ".....kkkkkk.....",
      "...kkccddcckk...",
      "..kcdddccccbbk..",
      ".kcdeedcccbbbbk.",
      ".kdeedcccbbbbak.",
      "kcddccccbbbbaaak",
      "kccccbbbbbaaaaak",
      "kbbbbaaaaaaaabbk",
      "kaaaaaaaaabbbcck",
      "kaaaaabbbbbcccdk",
      "kbbbbbccccccddck",
      ".kccccccdddcbbk.",
      ".kbbcccccbbbbak.",
      "..kbbbbbaaaack..",
      "...kkaaaabckk...",
      ".....kkkkkk.....",
    ],
  },
  {
    name: "Gold",
    shades: ["persimmon-900", "persimmon-700", "durian-500", "durian-300", "durian-50"],
    rows: [
      ".....kkkkkk.....",
      "...kkcddddckk...",
      "..kcddeddddcbk..",
      ".kcdddedddcccbk.",
      ".kddeeeeeccbbbk.",
      "kcddcdedccbbbaak",
      "kcdccceccbbbaaak",
      "kccccccbbbaaabbk",
      "kcccbbbbaaabbcck",
      "kbbbbaaabbccddck",
      "kbaaaabbccddccbk",
      ".kaabbccddccbbk.",
      ".kbbccddccbbbak.",
      "..kccccbbbbaak..",
      "...kkbbaaabkk...",
      ".....kkkkkk.....",
    ],
  },
  {
    name: "Glass",
    shades: ["blueberry-900", "blueberry-600", "blueberry-300", "blueberry-100", "rambutan-50"],
    rows: [
      ".....kkkkkk.....",
      "...kkcddddckk...",
      "..kcdbbbbbcdck..",
      ".kcdbeedddcbcck.",
      ".kdbeddddddcbck.",
      "kcbeddddddddcbbk",
      "kdbeddddddddcbak",
      "kdbcddddddddcbak",
      "kdbcdddddddccbak",
      "kcbccdddddccbaak",
      "kcbcccccccbbaedk",
      ".kcbbbbbbbaeedk.",
      ".kbdaaaaaaeddck.",
      "..kbdddeeddcbk..",
      "...kkbccccbkk...",
      ".....kkkkkk.....",
    ],
  },
  {
    name: "Cloth",
    shades: ["lychee-950", "lychee-800", "lychee-600", "lychee-400", "lychee-200"],
    rows: [
      ".....kkkkkk.....",
      "...kkcccbcckk...",
      "..kcddeebdccck..",
      ".kdddeddbddccck.",
      ".kdedddbdcdccbk.",
      "kcdedddbdcdccbbk",
      "kdddddbdcdcccbbk",
      "kcddbbdccdccbbbk",
      "kccbdcccddccbbak",
      "kbbdcccdcccbbbak",
      "kadcccdcccbbbaak",
      ".kcccdccbbbbaak.",
      ".kbccccbbbaaabk.",
      "..kbbbbbaaaaak..",
      "...kkbaaaaakk...",
      ".....kkkkkk.....",
    ],
  },
];

/** Nine lamp positions. Keep the hand-drawn left light as the reference pose. */
export function lightBead({ name, rows }: typeof materials[number], step: number): string[] {
  const ramp = "abcde";
  const t = step / 8;
  return rows.map((row, y) => [...row].map((letter, x) => {
    if (letter === "." || letter === "k" || !step) return letter;
    const tone = ramp.indexOf(letter);
    // The seam and grain stay attached to the bead. Shift their light by at most one tone.
    if (name === "Wood" || name === "Cloth") {
      const patch = (center: number) => Math.max(0, 1 - Math.hypot(x - center, y - 5) / 7);
      const shift = Math.round(1.4 * (patch(4 + t * 7) - patch(4)));
      return ramp[Math.max(0, Math.min(4, tone + shift))];
    }
    // Blend broad reflections at whole shade steps. Carry the sharp glints across
    // separately so they never fade into two dim spots halfway through the turn.
    const opposite = ramp.indexOf(row[15 - x]);
    const shade = Math.round((1 - t) * Math.min(3, tone) + t * Math.min(3, opposite));
    const travel = 15 - row.indexOf("e") - row.lastIndexOf("e");
    return row[x - Math.round(travel * t)] === "e" ? "e" : ramp[shade];
  }).join(""));
}

export function beadColors(shades: string[]) {
  return new Map([..."kabcde"].map((letter, i) => [letter, i ? shades[i - 1] : "bruh-eye"]));
}
