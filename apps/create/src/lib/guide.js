import { C, ink, faces, hats, extras, fresh, hatColor, extraColor } from "./model.js";
const shape = { face: faces, hat: hats, extra: extras };
export function brief(state, pixel, idea) {
  const now = {
    face: faces[state.Face.i],
    hat: hats[state.Hats.i],
    extra: extras[state.Extras.i],
    color: state.color,
    hatColor: state.Hats.c,
    extraColor: state.Extras.c,
  };
  return [
    "Style a round Bruh. Reply with only a JSON object. No Markdown.",
    "Use these exact choices for face, hat and extra: " + JSON.stringify(shape),
    'Use six-digit hex values with a leading # for color, hatColor and extraColor. color means body. Use "tip" for one short practical editing suggestion. Preserve unspecified details for small edits. Do not change the body shape.',
    "Current " + (pixel ? "pixel" : "OG") + " look: " + JSON.stringify(now),
    "Request: " + (idea.trim() || "Design a playful new look."),
  ].join("\n");
}
export function propose(state, str) {
  let v;
  try {
    v = JSON.parse(
      str
        .trim()
        .replace(/^\x60\x60\x60(?:json)?\s*/i, "")
        .replace(/\x60\x60\x60$/, ""),
    );
  } catch {
    throw Error("Paste the JSON reply only.");
  }
  if (!v || Array.isArray(v) || typeof v !== "object") throw Error("Expected a JSON object.");
  let draft = structuredClone(state),
    changes = 0;
  // Validate all the settings before a caller can preview the result. Apply colors
  // last so a hat choice cannot overwrite a color earlier in the JSON.
  for (let [k, vv] of Object.entries(v)) {
    if (typeof vv !== "string") throw Error("Each setting must be text.");
    if (k === "tip" && typeof vv === "string") continue;
    if (Object.hasOwn(shape, k)) {
      const i = shape[k].findIndex((a) => a.toLowerCase() === String(vv).toLowerCase());
      if (i < 0) throw Error("Unknown " + k + ". Try " + shape[k].join(", ") + ".");
      let key = { hat: "Hats", extra: "Extras", face: "Face" }[k];
      if (draft[key].i !== i)
        draft[key] = fresh(i, k === "hat" ? hatColor[i] : k === "extra" ? extraColor[i] : ink);
    } else if (
      ["color", "hatColor", "extraColor"].includes(k) &&
      typeof vv === "string" &&
      /^#[a-f0-9]{6}$/i.test(vv)
    ) {
      continue;
    } else throw Error("Use only the supported settings and six-digit hex colors.");
    changes++;
  }
  if (!changes && !v.color && !v.hatColor && !v.extraColor) throw Error("The reply needs at least one change.");

  if (v.color) draft.color = v.color;
  if (v.hatColor) draft.Hats.c = v.hatColor;
  if (v.extraColor) draft.Extras.c = v.extraColor;
  return { draft, tip: v.tip?.slice(0, 180) };
}
export const presets = [
  [
    "Berry wizard",
    {
      hat: "Wizard hat",
      face: "Sleepy",
      color: C("blueberry-300"),
      hatColor: C("mangosteen-600"),
      extra: "Stars",
      extraColor: C("durian-100"),
    },
  ],
  [
    "Frog scout",
    {
      hat: "Frog hat",
      face: "Wink",
      color: C("bruh-base"),
      extra: "Freckles",
      hatColor: C("pandan-400"),
      extraColor: C("persimmon-700"),
    },
  ],
  [
    "Disco king",
    {
      hat: "Crown",
      face: "Happy",
      color: C("dragonfruit-300"),
      extra: "Shades",
      extraColor: C("mangosteen-900"),
      hatColor: C("bruh-base"),
    },
  ],
];
