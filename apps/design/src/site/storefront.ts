/** The sign keeps the letters of the guide's persimmon. Capitals H, L, R, T and P catch the shop light. */
export const street = {
  A: "mangosteen-600", B: "mangosteen-500", C: "mangosteen-400", D: "mangosteen-700",
  E: "mangosteen-800", F: "mangosteen-900", K: "mangosteen-950",
  m: "longan-500", d: "longan-700", t: "longan-300", w: "persimmon-100",
  r: "lychee-600", s: "lychee-400", u: "lychee-800",
  f: "persimmon-900", h: "persimmon-400", p: "pandan-800",
  H: "durian-200", L: "durian-400", R: "persimmon-300", P: "persimmon-400", T: "persimmon-300",
};

export const lightsOff: Record<string, string> = {
  H: street.D, L: street.E, R: street.F, P: street.E, T: street.E,
};

export const shopper = [
  "...kkkkkk...",
  "..kssssrrk..",
  ".kssrrrrrrk.",
  ".krrrrruuuk.",
  ".kuukkkkuuk.",
  "..kffffffk..",
  ".khkffffkhk.",
  "..kkkkkkkk..",
  ".kwnggggnwk.",
  "kwngllllgnwk",
  "kwnggggggnwk",
  "khngnnnngnhk",
  ".kkpnnnnpkk.",
  "..kEEkkEEk..",
  "..kFFkkFFk..",
  "..kkkkkkkk..",
];

const threshold = 50;
const windows = [14, 58];
const width = 96;
const height = 60;

function layer() {
  const rows = Array.from({ length: height }, () => Array<string>(width).fill("."));
  function rect(x: number, y: number, w: number, h: number, letter: string) {
    if (x < 0 || x + w > width || y < 0 || y + h > height) throw new Error("Shop part outside the street");
    for (let i = y; i < y + h; i++) rows[i].fill(letter, x, x + w);
  }
  function stamp(x: number, y: number, part: readonly string[]) {
    part.forEach((line, i) => [...line].forEach((letter, j) => {
      if (letter !== ".") rect(x + j, y + i, 1, 1, letter);
    }));
  }
  return { rect, stamp, rows: () => rows.map(row => row.join("")) };
}

function building(sign: readonly string[]) {
  const { rect, stamp, rows } = layer();
  // Dusk, distant rooftops and the pavement. Light falls between the paving joints.
  rect(0, 0, width, 50, "A");
  rect(0, 9, width, 41, "B");
  rect(0, 16, width, 34, "C");
  for (const [x, y, w] of [[0, 20, 6], [6, 14, 9], [80, 17, 12], [92, 24, 4]]) {
    rect(x, y, w, 50 - y, "D");
    rect(x + 1, y + 3, 2, 3, "B");
  }
  stamp(4, 5, [".C.", "CwC", ".C."]);
  stamp(74, 4, ["...CCCCCC", "CCCCCCCCCCCC..CCC"]);
  rect(0, 39, width, 11, "F");
  rect(0, threshold, width, 10, "E");
  for (let y = 50; y < 56; y++) {
    const spread = y - threshold;
    rect(41 - spread, y, 14 + 2 * spread, 1, spread < 2 ? "T" : "P");
  }
  for (let x = 6; x < width; x += 16) rect(x, 53, 1, 3, "F");
  rect(0, 56, width, 1, "D");
  rect(0, 57, width, 3, "K");
  rect(0, 52, width, 1, "F");
  for (let x = 14; x < width; x += 16) rect(x, 50, 1, 2, "F");

  // Cornice, timber fascia, plaster and a recessed entrance.
  rect(10, 10, 76, 40, "K");
  rect(11, 12, 74, 36, "d");
  rect(12, 13, 72, 33, "t");
  rect(8, 9, 80, 4, "K");
  rect(9, 10, 78, 1, "m");
  rect(9, 11, 78, 1, "F");
  rect(11, 13, 74, 7, "f");
  rect(12, 14, 72, 1, "e");
  stamp(24, 15, [".........hh..", "hhhhhhhhhh.hh", ".........hh.."]);
  stamp(59, 15, ["..hh.........", "hh.hhhhhhhhhh", "..hh........."]);
  rect(12, 18, 72, 1, "h");
  rect(11, 20, 74, 2, "m");
  // The downpipe runs behind the canopy. Two straps hold it to the wall.
  rect(86, 9, 3, 41, "K");
  rect(86, 10, 2, 39, "F");
  rect(86, 10, 1, 39, "D");
  for (const y of [16, 38]) stamp(85, y, ["KmmK", "KKKK"]);
  rect(39, 28, 18, 22, "K");
  rect(40, 29, 16, 21, "f");
  rect(41, 30, 14, 20, "L");
  rect(41, 30, 14, 2, "R");
  rect(41, 41, 14, 9, "H");
  for (const x of windows) {
    rect(x, 28, 24, 17, "K");
    rect(x + 1, 29, 22, 15, "f");
    rect(x + 2, 30, 20, 13, "L");
    rect(x + 2, 30, 20, 2, "R");
    rect(x + 2, 37, 20, 6, "H");
    rect(x + 11, 30, 2, 13, "e");
    rect(x + 2, 34, 20, 1, "e");
    rect(x - 1, 45, 26, 1, "f");
  }
  stamp(40, 1, sign);
  stamp(42, threshold - shopper.length, shopper);
  return rows();
}

function canopy() {
  const { rect, stamp, rows } = layer();
  rect(11, 22, 74, 6, "d");
  rect(8, 19, 80, 6, "K");
  for (let x = 8; x < 88; x += 16) {
    stamp(x, 20, [
      "sssssssswwwwwwww",
      "rrrrrrruwwwwwwwt",
      "rrrrrrruwwwwwwwt",
      "rrrrrrruwwwwwwwt",
      "uuuuuuuutttttttt",
      "kuuuuuukkttttttk",
      ".kkkkkk..kkkkkk.",
    ]);
  }
  return rows();
}

function produce() {
  const { rect, stamp, rows } = layer();
  for (const x of windows) {
    rect(x, 44, 24, 6, "K");
    rect(x + 1, 45, 22, 4, "e");
    rect(x + 1, 45, 22, 1, "h");
    rect(x + 1, 47, 22, 1, "f");
    for (const post of [x + 2, x + 20]) rect(post, 45, 2, 4, "b");
  }
  stamp(15, 39, [
    ".....nn...gg..........",
    "....naaa.ng..naa...n..",
    ".naaahabbaannaabanaaa.",
    "ahaaebbaaahaabebaahaab",
    "bbbeahabbebaaahaebbaab",
  ]);
  stamp(59, 40, [
    "........nlg..n...gg...",
    "..ng..ngggg.ngggnglg..",
    ".glggggnnngggnlgggnggg",
    "ngnnglgnggnngggnngglgn",
  ]);
  return rows();
}

export function storefront(sign: readonly string[]) {
  return { shop: building(sign), awning: canopy(), stock: produce() };
}
