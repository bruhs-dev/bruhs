import tokens from "@bruhs/theme/tokens.json" with { type: "json" };
// Canvas, SVG and the color picker all need the same sRGB values.
const colors = Object.fromEntries(Object.entries(tokens.colors).map(([k, v]) => [k, v.hex]));
const C = (key) => colors[key] || key,
  ink = C("bruh-eye"),
  yellow = C("bruh-base"),
  coral = C("bruh-mouth"),
  white = C("durian-50"),
  green = C("pandan-400"),
  blue = C("blueberry-500"),
  purple = C("mangosteen-500"),
  pink = C("dragonfruit-300"),
  orange = C("persimmon-400");
function mix(a, b, t) {
  const u = parseInt(a.slice(1), 16),
    v = parseInt(b.slice(1), 16);
  return (
    "#" +
    [16, 8, 0]
      .map((x) =>
        Math.round(((u >> x) & 255) * (1 - t) + ((v >> x) & 255) * t)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}
const hats = ["None", "Strawberry", "Frog hat", "Crown", "Headphones", "Cowboy hat", "Wizard hat", "Sprout"],
  hatColor = [ink, coral, green, yellow, blue, C("persimmon-400"), purple, green],
  extras = ["None", "Blush", "Freckles", "Glasses", "Shades", "Bandage", "Stars", "Heart"],
  faces = ["Original", "Look left", "Look right", "Happy", "Wink", "Sleepy", "Love", "Blank"];
const extraColor = [
  ink,
  C("lychee-300"),
  C("persimmon-700"),
  ink,
  C("mangosteen-900"),
  C("persimmon-200"),
  white,
  coral,
];

const names = { Face: faces, Hats: hats, Extras: extras, Draw: [], Image: [], "AI guide": [] },
  fresh = (i, c) => ({ i, c, x: 0, y: 0, r: 0, s: 100 });
const initial = () => ({
  color: yellow,
  Face: fresh(0, ink),
  Hats: fresh(0, coral),
  Extras: fresh(0, extraColor[1]),
  Image: { ...fresh(0, ink), id: 0, mode: 0, alpha: 100 },
  lines: [],
});

function dimensions(q, f) {
  let k = ((q.mode === 1 ? 600 / Math.min(f.w, f.h) : 264 / Math.max(f.w, f.h)) * q.s) / 100;
  return [f.w * k, f.h * k];
}
export const cv = (w = 48, h = w) => Object.assign(document.createElement("canvas"), { width: w, height: h });
export {
  C,
  ink,
  yellow,
  coral,
  white,
  green,
  blue,
  purple,
  pink,
  orange,
  mix,
  hats,
  hatColor,
  extras,
  faces,
  extraColor,
  fresh,
  initial,
  names,
  dimensions,
};
