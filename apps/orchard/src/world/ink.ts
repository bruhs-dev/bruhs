/** Palette lookup, midpoint blends, deterministic hash, and 4x4 Bayer dithering. */

let palette: Record<string, string> = {};
const mixed = new Map<string, string>();

export function dress(colors: Record<string, string>): void {
  palette = colors;
  mixed.clear();
}

export const hash = (a: number, b = 0): number => {
  const n = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return n - Math.floor(n);
};

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16);
export const bayer = (x: number, y: number): number => BAYER[(y & 3) * 4 + (x & 3)]!;

function blendHex(a: string, b: string, t = 0.5): string {
  const ch = (i: number) =>
    Math.round(
      Number.parseInt(a.slice(i, i + 2), 16) +
        (Number.parseInt(b.slice(i, i + 2), 16) - Number.parseInt(a.slice(i, i + 2), 16)) * t,
    )
      .toString(16)
      .padStart(2, "0");
  return `#${ch(1)}${ch(3)}${ch(5)}`;
}

/** A theme color by token name, or two mixed at 50/50: "durian-800+pandan-800". */
export function col(name: string): string {
  const plain = palette[name] ?? mixed.get(name);
  if (plain) return plain;
  const parts = name.split("+");
  const a = parts[0] ? palette[parts[0]] : undefined;
  const b = parts[1] ? palette[parts[1]] : undefined;
  if (!a || !b) throw new Error(`The theme has no color for "${name}"`);
  const made = blendHex(a, b, 0.5);
  mixed.set(name, made);
  return made;
}
