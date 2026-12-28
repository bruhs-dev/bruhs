/** Only the affected rows differ from the guide's finished persimmon. */
export function sketches(fruit: readonly string[]) {
  const clusters = [...fruit];
  clusters.splice(7, 5,
    "kaaaekgggnkeabek",
    "kaacaekgnkeaabek",
    "kaaaaaekkeaaabek",
    "kcaaaaaaaaaabbek",
    "kbaaacaaaabbbeek",
  );
  const curves = [...fruit];
  curves.splice(11, 2,
    ".kaaaaaaaabbbeek",
    "kbaaaaaabbbbeek.",
  );
  const banding = [...fruit];
  banding.splice(6, 9,
    "kcbkklgggnnkkbek",
    "kcbbekgggnkebbek",
    "kcbaabkgnkbaabek",
    "kcbaaabkkbaaabek",
    "kebaaaaaaaaaabek",
    "kebbaaaaaaaabbek",
    ".kebbbbbbbbbbek.",
    ".keeeeeeeeeeeek.",
    "..kkeeeeeeeekk..",
  );
  return [
    { name: "Clusters", rows: clusters, note: "Group the four speckles along the left edge to make one highlight." },
    { name: "Curves", rows: curves, note: "Follow the lower left edge. Swap the two uneven steps to smooth the dent." },
    { name: "Banding", rows: banding, note: "The stripes make a second outline. Gather the shadow at the lower right to round the fruit." },
  ];
}

export function shading(fruit: readonly string[]) {
  const flat = fruit.map(row => row.replace(/[cbe]/g, "a").replace(/[ln]/g, "g"));
  const form = [...fruit];
  // Keep the darker right edge when removing the shadow below the leaves.
  form.splice(7, 3,
    "kcaaakgggnkaabek",
    "kcaaaakgnkaaabek",
    "kcaaaaakkaaaabek",
  );
  return [
    { name: "Flat color", rows: flat },
    { name: "Form shadow", rows: form },
    { name: "Cast shadow", rows: fruit },
  ];
}
