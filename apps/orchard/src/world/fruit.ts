/** Pixel fruit sprites for the 8 Bruhs fruit patches (matching Longidude's fruit.ts). */
import type { BiomeKey } from "../game/biomes.ts";
import { col } from "./ink.ts";

const FRUIT_ART: Record<BiomeKey, { ramp: readonly string[]; rows: readonly string[] }> = {
  pandan: {
    ramp: ["persimmon-800", "persimmon-600", "persimmon-500", "persimmon-400", "durian-300"],
    rows: [
      "....gg.....",
      "..kkGgkk...",
      ".k44k45kk..",
      "k454k344k3k",
      "k34k454k33k",
      "kkk4343kkkk",
      "k44k33k332k",
      "k343k3332k.",
      ".kkk323kk..",
      "...kk2k....",
      "....kk.....",
    ],
  },
  durian: {
    ramp: [
      "pandan-900+durian-800",
      "pandan-700+durian-700",
      "pandan-600+durian-600",
      "durian-500+pandan-400",
      "durian-300",
    ],
    rows: [
      "......s......",
      ".....ss......",
      "..k.kk.k.k...",
      ".k5k55k44k3k.",
      "..k55254342k.",
      "k552554243k2k",
      ".k5254424322k",
      "k554244232k2k",
      ".k5244232422k",
      "k442442322k1k",
      ".k2442324221k",
      "..k42322321k.",
      ".k.k3k22k1.k.",
      "...k.k.k.k...",
    ],
  },
  dragonfruit: {
    ramp: ["dragonfruit-900", "dragonfruit-700", "dragonfruit-600", "dragonfruit-500", "dragonfruit-300"],
    rows: [
      "..g..g..g..",
      "..Gg.G.gG..",
      "..kGgGgGk..",
      ".k44GgG43kg",
      "gk554444kG.",
      ".Gg544443gk",
      "k5Gg44443Gk",
      "k5544443g2k",
      "gk444433G2k",
      ".Gg4433322k",
      "..kG43322k.",
      "...kg322k..",
      "....kkkk...",
    ],
  },
  blueberry: {
    ramp: ["blueberry-950", "blueberry-800", "blueberry-700", "blueberry-500", "blueberry-300"],
    rows: [
      "..k1k1k..",
      ".k41114k.",
      "k4511443k",
      "k4544433k",
      "k4444333k",
      "k4443332k",
      ".k33322k.",
      "..kkkkk..",
    ],
  },
  persimmon: {
    ramp: ["persimmon-700", "persimmon-600", "persimmon-500", "persimmon-400", "durian-200"],
    rows: [
      "....ss.....",
      "..gGgGgg...",
      ".kkgGGgkkk.",
      "k44kgg44kk.",
      "k5544444433",
      "k5444444332",
      "k4444443332",
      "k4444433322",
      ".k33333222k",
      "..kkkkkkkk.",
    ],
  },
  lychee: {
    ramp: ["lychee-900", "lychee-700", "lychee-600", "lychee-500", "lychee-300"],
    rows: [
      "...ss...",
      "..kkkk..",
      ".k4543k.",
      "k454343k",
      "k543432k",
      "k434323k",
      ".k3232k.",
      "..kkkk..",
    ],
  },
  mangosteen: {
    ramp: [
      "mangosteen-950",
      "mangosteen-800+dragonfruit-900",
      "mangosteen-700+dragonfruit-800",
      "mangosteen-600+dragonfruit-600",
      "mangosteen-400",
    ],
    rows: [
      "....ss.....",
      ".gGGggGGg..",
      ".gGgGGgGgk.",
      "k4gg44gg33k",
      "k5544443332",
      "k5444433332",
      "k4444333322",
      "k4443333222",
      ".k33332222k",
      "..kk222kk..",
      "....kkk....",
    ],
  },
  longan: {
    ramp: [
      "persimmon-900",
      "persimmon-700+longan-600",
      "persimmon-600+longan-500",
      "persimmon-500+durian-500",
      "durian-300",
    ],
    rows: [
      "...ss...",
      "..kkkk..",
      ".k4443k.",
      "k554433k",
      "k544433k",
      "k444332k",
      ".k3322k.",
      "..kkkk..",
    ],
  },
};

const NAMED: Record<string, string> = { g: "pandan-500", G: "pandan-300", s: "persimmon-900" };
const cache = new Map<BiomeKey, HTMLCanvasElement>();

export function fruitSprite(key: BiomeKey): HTMLCanvasElement {
  const existing = cache.get(key);
  if (existing) return existing;
  const spec = FRUIT_ART[key];
  const w = Math.max(...spec.rows.map((r) => r.length));
  const h = spec.rows.length;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  spec.rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === ".") return;
      const tone = ch === "k" ? "bruh-eye" : (NAMED[ch] ?? spec.ramp[Number(ch) - 1]!);
      g.fillStyle = col(tone);
      g.fillRect(x, y, 1, 1);
    });
  });
  cache.set(key, c);
  return c;
}

export function clearFruitCache(): void {
  cache.clear();
}
