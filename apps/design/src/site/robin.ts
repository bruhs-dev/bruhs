// Each pose shares the same face. Hold times belong to the poses.
export const plumage = {
  k: "bruh-eye", b: "blueberry-600", h: "blueberry-400", d: "blueberry-900",
  e: "blueberry-950", w: "durian-100", y: "durian-500", c: "persimmon-300",
  o: "persimmon-500", r: "persimmon-700", a: "persimmon-600",
};

export const landscape = {
  A: "blueberry-300", B: "blueberry-200", C: "persimmon-100", D: "durian-100",
  E: "mangosteen-300", F: "mangosteen-400", G: "blueberry-800",
  H: "pandan-400", I: "pandan-600", J: "pandan-800", K: "mangosteen-950",
  L: "persimmon-400", M: "persimmon-800", N: "lychee-300", O: "lychee-600",
};

// The toes meet the branch at row 38. The last pose lifts the tail before it settles back to rest.
export function hop(rest: string[]) {
  const rows = (...lines: string[]) => lines.map((line) => line.padEnd(24, "."));
  const tucked = rows(".........kk....kk", "...........kk....k");
  // The wing and breast spread as the legs fold. Keep the face and planted toes in register.
  const crouch = [...rest.slice(0, 10), ...rows(
    ".....kbbbbbbdeooooorkkk",
    "...kbbbbbbddddeoooorrk",
    "..kbbdbbbdddddeooooorok",
    ".kddbddddddddkwooorrrok",
    "kddbdddddddekwwooorrrrk",
    "kdddddddeekwwwwooorrrrk",
    "kdddddekkwwwwwwwwrrrrk",
    "kkeekkkeewwwwwwwwrrrk",
    ".....kkkeewwwwwweekk",
    "........kkkkkkkkkk",
  ), rest[23]];
  const raised = rows(
    ".........kkk",
    "........kbbbk",
    ".......kbhbbbk",
    "......kbhbbbdk",
    ".....kbbbbdddk",
    "....kbbdbbddk",
    "...kbbdbdddk",
    "...kddbdddk",
    "..kddbdddk",
    "..kddeedk"
  );
  const airborne = [...rest.slice(0, 21), ...tucked];
  const landing = [...rest.slice(0, 10), ...rows(
    ".....kbbbbbbdeooooorkkk",
    "....kbbbbbddddeoooorrk",
    "...kbbdbbdddddeooooork",
    "..kddbdddddddkwoooorrrok",
    ".kddbddddddekwwoooorrrrk",
    "kdddddddeekwwwwooorrrrk",
    "kdddddekkwwwwwwwwrrrrk",
    "kdeekkkeewwwwwwwwrrrk",
    ".kk..kkkeewwwwwweekk",
    "........kkkkkkkkkk",
  ), rest[21], rest[23]];
  const settle = [...rest];
  settle.splice(14, 6, ...rows(
    "kk.kddbddddddkwooorrrok",
    "kdkkdbdddddekwwooorrrrk",
    ".kddddddeekwwwwoorrrrk",
    "..kddeekkwwwwwwwrrrrk",
    "...kkkkeewwwwwwwrrrk",
    "......kkkeewwwweekk"
  ));
  const lift = [...rest.slice(0, 23), "............kk..kk......"];
  // The near wing rises across the body at the top of the hop.
  const peak = airborne.map((row, i) => {
    const wing = raised[i - 5];
    return wing ? [...wing].map((c, x) => c === "." ? row[x] : c).join("") : row;
  });
  return [
    { name: "Rest", rows: rest, y: 15, ms: 820 },
    { name: "Crouch", rows: crouch, y: 18, ms: 240 },
    { name: "Lift", rows: lift, y: 10, ms: 100 },
    { name: "Peak", rows: peak, y: 4, ms: 180 },
    { name: "Fall", rows: airborne, y: 9, ms: 100 },
    { name: "Land", rows: landing, y: 17, ms: 130 },
    { name: "Settle", rows: settle, y: 15, ms: 180 },
  ];
}
