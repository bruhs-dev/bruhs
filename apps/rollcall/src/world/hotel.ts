import { bruhGeometry } from "@bruhs/theme/logo";
import { ALL } from "../game/schedule.ts";

export type Inks = Record<string, string>;
export const locations = ["Sunset Hotel", "Moonrise Inn", "Snowcap Lodge", "Palm Hotel", "Starliner"];
export function locationName(day: number) {
  return locations[(day - 1) % locations.length]!;
}

export function paint(canvas: HTMLCanvasElement, inks: Inks, day: number, t: number, mask: number, marked = 0) {
  const ctx = canvas.getContext("2d")!;
  const portrait = mask === ALL;
  const scene = (day - 1) % locations.length;
  const snow = scene === 2,
    coast = scene === 3,
    ship = scene === 4;
  const color = (name: string) => inks[name]!;
  const ink = color("bruh-eye"),
    dark = color("mangosteen-950"),
    deep = color("mangosteen-900"),
    wall = color("mangosteen-800"),
    lit = color("mangosteen-600"),
    gold = color("bruh-base"),
    cream = color("durian-300"),
    pink = color("dragonfruit-300"),
    leaf = color("pandan-300"),
    rose = color("lychee-500");
  const sets = [
    [
      color("mangosteen-500"),
      color("dragonfruit-300"),
      color("lychee-300"),
      color("persimmon-300"),
      color("mangosteen-600"),
      color("mangosteen-700"),
    ],
    [
      color("mangosteen-800"),
      color("mangosteen-600"),
      color("mangosteen-400"),
      color("dragonfruit-300"),
      color("mangosteen-700"),
      color("mangosteen-900"),
    ],
    [
      color("blueberry-950"),
      color("blueberry-900"),
      color("blueberry-800"),
      color("blueberry-600"),
      color("blueberry-900"),
      color("blueberry-950"),
    ],
    [
      color("blueberry-500"),
      color("blueberry-400"),
      color("blueberry-300"),
      color("durian-200"),
      color("pandan-500"),
      color("blueberry-800"),
    ],
    [
      color("mangosteen-950"),
      color("mangosteen-800"),
      color("mangosteen-600"),
      color("dragonfruit-300"),
      color("mangosteen-700"),
      color("blueberry-900"),
    ],
  ];
  const sky = sets[scene]!;
  const box = (c: string, x: number, y: number, w = 1, h = 1) => {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  };
  function disk(c: string, x: number, y: number, r: number) {
    for (let j = -r; j <= r; j++) {
      const k = Math.floor(Math.sqrt(r * r - j * j));
      box(c, x - k, y + j, k * 2 + 1);
    }
  }
  for (let i = 0; i < 4; i++) {
    const y = 8 * i;
    box(sky[i]!, 0, y, 192, 24);
    if (i) for (let x = 0; x < 192; x += 2) box(sky[i - 1]!, x, y);
  }
  for (let i = 0; i < 25; i++) box(i % 4 ? cream : pink, (i * 73) % 192, (i * 23) % 21);
  disk(cream, 160, 12, 7);
  if (scene && !coast) disk(sky[1]!, 163, 10, 5);
  for (let i = 0; i < 5; i++) {
    const x = ((i * 53 + t * 2) % 213) - 20,
      y = 7 + i * 4;
    box(sky[scene === 0 ? 3 : 2]!, x, y, 21, 1);
    box(sky[scene === 0 ? 3 : 2]!, x + 5, y - 1, 9, 1);
  }
  for (let i = 0; i < 24; i++) {
    let x = i * 9,
      y = 20 + ((i * 17) % 23);
    box(sky[4]!, x, y, 9, 116);
    box(sky[4]!, x + 2, y - 3, 4, 3);
    for (let j = 0; j < 9; j++) box(j % 3 ? sky[2]! : cream, x + 2, y + 3 + j * 6, 2, 2);
  }
  for (let x of [0, 13, 166, 178, 188]) {
    let y = 42 + ((x * 13) % 25);
    box(sky[5]!, x, y, 12, 96);
    for (let j = 0; j < 12; j++)
      for (let i = 0; i < 2; i++) box((j * 17 + i + x) % 5 ? sky[4]! : pink, x + 2 + i * 5, y + 4 + j * 7, 3, 3);
  }

  if (coast || ship) {
    for (let y = 49; y < 136; y++) {
      box(y < 55 ? color("blueberry-500") : sky[5]!, 0, y, 192);
      for (let k = 0; k < 5; k++) box(y % 4 ? sky[2]! : cream, (k * 47 + y * 37 + t * 2) % 192, y, 2 + (y % 5));
    }
  }
  if (snow) {
    for (let x = 0; x < 192; x++) {
      const y = 26 + Math.abs((x % 48) - 24);
      box(sky[5]!, x, y, 1, 110);
      box(sky[2]!, x, y, 1, 3 + (x % 3));
    }
  }
  // Roof, antenna, little water tower and neon sign.
  box(dark, 44, 6, 1, 20);
  box(dark, 36, 10, 17);
  box(dark, 39, 13, 11);
  box(rose, 43, 5, 3, 2);
  if (ship) {
    for (const x of [126, 139]) {
      box(dark, x, 7, 10, 16);
      box(rose, x + 1, 10, 8, 9);
      box(cream, x + 1, 13, 8, 3);
    }
  } else {
    box(dark, 128, 10, 15, 15);
    box(sky[1]!, 131, 19, 9, 5);
    box(dark, 126, 10, 19, 2);
    box(dark, 129, 8, 13, 2);
    box(dark, 132, 6, 7, 2);
    box(wall, 129, 12, 13, 6);
    box(lit, 131, 12, 2, 6);
    box(deep, 128, 15, 15);
  }
  box(dark, 27, 24, 138, 112);
  box(wall, 29, 27, 134, 109);
  box(dark, 23, 23, 146, 5);
  box(pink, 24, 23, 144);
  box(lit, 24, 24, 144);
  box(dark, 67, 7, 58, 17);
  box(rose, 68, 8, 56, 14);
  box(deep, 69, 9, 54, 12);
  const glyphs: Record<string, string> = {
    H: "101101111101101",
    O: "111101101101111",
    T: "111010010010010",
    E: "111100110100111",
    L: "100100100100111",
    A: "010101111101101",
    M: "101111111101101",
    N: "101111111111101",
    S: "111100111001111",
    W: "101101111111101",
    P: "111101111100100",
    I: "111010010010111",
    R: "110101110101101",
    U: "101101101101111",
    D: "110101101101110",
    G: "111100101101111",
  };
  const sign = ["HOTEL", "MOON", "LODGE", "PALM", "STAR"][scene]!;
  const hotelLetters = Array.from({ length: 5 }, (_, row) =>
    [...sign].map((char) => glyphs[char]!.slice(row * 3, row * 3 + 3)).join(""),
  );
  hotelLetters.forEach((row, y) =>
    [...row].forEach((p, x) => {
      if (p === "1") box(cream, (sign.length === 5 ? 75 : 80) + x * 2 + Math.floor(x / 3) * 3, 10 + y * 2, 2, 2);
    }),
  );
  for (let j = 0; j < 3; j++) {
    const y = 31 + j * 34;
    box(deep, 29, y - 3, 134, 3);
    for (let k = 0; k < 18; k++)
      box(k % 3 ? deep : color("mangosteen-700"), 30 + ((k * 41 + j * 7) % 125), y + ((k * 19) % 29), 5, 1);
    box(dark, 25, y + 27, 142, 4);
    box(lit, 26, y + 27, 140);
    box(deep, 26, y + 28, 140);
    if (snow || ship) box(color("blueberry-100"), 26, y + 27, 140, 2);
    for (let k = 0; k < 15; k++) {
      const x = 29 + k * 9;
      box(dark, x, y + 29, 3, 3);
      box(k % 2 ? cream : pink, x + 1, y + 30, 1, 2);
    }
    for (let i = 0; i < 4; i++) {
      const n = j * 4 + i,
        x = 48 + i * 32,
        open = (mask >> n) & 1;
      box(dark, x - 13, y, 26, 26);
      box(lit, x - 12, y + 1, 24, 24);
      box(dark, x - 11, y + 2, 22, 23);
      if (open) {
        box(color("persimmon-400"), x - 10, y + 3, 20, 21);
        box(color("durian-400"), x - 9, y + 6, 18, 18);
        for (let side of [-1, 1]) {
          for (let k = 0; k < 4; k++)
            box(k % 2 ? rose : color("lychee-700"), x + side * (10 - k), y + 3, 1, 21 - k * 5);
        }
        const pose = portrait ? day : t;
        const cy = y + 16 + ((pose + n) % 2);
        // bruhGeometry original, scaled to a nine-pixel radius.
        disk(ink, x, cy, 9);
        disk(color("durian-600"), x, cy, 8);
        disk(gold, x, cy - 1, 7);
        box(gold, x - 7, cy - 2, 15, 5);
        box(cream, x - 4, cy - 6, 4);
        const { faces, base } = bruhGeometry;
        for (const eye of [faces.original.leftEye, faces.original.rightEye]) {
          const dx = Math.round(((eye.x - base.cx) * 9) / base.r);
          box(ink, x + dx - 1, cy - 2, 3, 1);
          if (portrait) {
            box(ink, x + dx, cy - 3);
            box(gold, x + dx, cy - 2);
          }
        }
        box(color("bruh-mouth"), x - 2, cy + 2, 5, 2);
        if (portrait) {
          box(gold, x - 1, cy + 2, 3);
          box(cream, x - 7, cy + 2, 2);
          box(cream, x + 6, cy + 2, 2);
        }
        const style = (j + Math.floor((day - 1) / 5) + i) % 4;
        const hat = [rose, color("blueberry-600"), leaf, pink][(i + 2 * j + day) % 4]!;
        if (style === 0) {
          box(ink, x - 7, cy - 10, 14, 4);
          box(hat, x - 6, cy - 10, 12, 3);
          box(ink, x - 8, cy - 7, 17);
          box(hat, x - 4, cy - 12, 8, 2);
        }
        if (style === 1) {
          box(color("pandan-700"), x, cy - 11, 1, 4);
          box(color("pandan-500"), x - 4, cy - 12, 4, 3);
          box(leaf, x + 1, cy - 13, 4, 3);
          box(ink, x - 5, cy - 8, 11, 2);
          box(hat, x - 4, cy - 8, 9, 1);
        }
        if (style === 2) {
          box(ink, x - 5, cy - 12, 11, 5);
          box(hat, x - 4, cy - 11, 9, 3);
          box(hat, x - 4, cy - 13, 2, 2);
          box(hat, x + 3, cy - 13, 2, 2);
          box(cream, x, cy - 13, 1, 4);
        }
        if (style === 3) {
          box(ink, x - 6, cy - 11, 13, 5);
          box(hat, x - 5, cy - 11, 11, 4);
          box(ink, x - 9, cy - 8, 6, 2);
          box(cream, x - 4, cy - 10, 3);
        }
      } else {
        box(deep, x - 10, y + 3, 20, 21);
        for (let k = 0; k < 5; k++) box(wall, x - 10, y + 5 + k * 4, 20);
        box(dark, x - 10, y + 4, 20);
        box(dark, x - 10, y + 22, 20, 2);
        box(lit, x - 2, y + 20, 4);
      }
      box(dark, x - 14, y + 24, 28, 3);
      box(open ? color("persimmon-300") : lit, x - 13, y + 24, 26);
      if (!portrait && (marked >> n) & 1) {
        box(dark, x + 4, y + 17, 11, 10);
        box(color("pandan-700"), x + 5, y + 18, 9, 8);
        for (let q = 0; q < 3; q++) box(leaf, x + 6 + q, y + 21 + q, 1, 2);
        for (let q = 0; q < 5; q++) box(leaf, x + 8 + q, y + 23 - q, 1, 2);
      }
    }
  }
  for (let x of [20, 169]) {
    box(dark, x, 42, 3, 94);
    box(lit, x, 43, 1, 93);
    for (let y of [54, 88, 122]) box(deep, x - 1, y, 5, 3);
  }
  if (!ship)
    for (let x = 0; x < 192; x += 5) {
      let y = 137 - Math.floor(Math.max(0, 32 - Math.min(x, 192 - x)) * 0.68) - ((x * 13) % 7);
      disk(dark, x, y, 6);
      disk(color("pandan-900"), x, y, 5);
      box(color("pandan-600"), x - 2, y - 4, 4);
    }

  if (snow)
    for (let i = 0; i < 100; i++) {
      const x = (i * 79 + 2 * t) % 192,
        y = (i * 43 + 3 * t) % 136;
      if (x < 25 || x > 167 || y < 7) box(cream, x, y);
    }
  if (coast)
    for (const x of [10, 181]) {
      box(dark, x - 2, 75, 4, 57);
      box(color("persimmon-700"), x - 1, 75, 2, 57);
      for (const dx of [-1, 1])
        for (let i = 0; i < 13; i++) {
          const y = 74 + Math.floor((i - 4) ** 2 / 8);
          box(dark, x + i * dx, y, 2, 7);
          box(color("pandan-500"), x + i * dx, y + 1, 2, 4);
          box(color("pandan-700"), x + Math.floor(i / 2) * dx, y + 4, 1, 9);
        }
    }
  if (portrait)
    for (let i = 0; i < 34; i++) {
      const x = i % 2 ? 3 + ((i * 13 + day) % 20) : 169 + ((i * 7 + day) % 20),
        y = 9 + ((i * 19) % 112);
      box(i % 3 ? cream : pink, x, y, 3);
      box(i % 3 ? cream : pink, x + 1, y - 1, 1, 3);
    }
}
