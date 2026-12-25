// The site's icons for a home screen: the game's own app icon, drawn again at the sizes a browser asks for. As in
// apps/outside/scripts/render-icon.ts, each sprite pixel is a whole number of icon pixels, and the bruh fills about
// 62% of the side, which leaves its face whole when a phone cuts the icon to a circle.
import { bruhArt } from '@outside/src/pixel/art.ts';
import { artPaths } from '@outside/src/pixel/paths.ts';
import { palette } from '@outside/src/theme/palette.ts';
import { Resvg } from '@resvg/resvg-js';

export const GROUND = palette['longan-950'];

/** Each icon by its file name: its side, and how many of its pixels a sprite pixel takes. */
export const ICONS = {
  'apple-touch-icon': { size: 180, scale: 7 },
  'icon-192': { size: 192, scale: 7 },
  'icon-512': { size: 512, scale: 20 },
} as const;

/** The bruh in the middle of a square. The sprite leaves rows of its grid empty, so what's drawn is centred, not the grid. */
export function iconPng(size: number, scale: number, ground?: string): Uint8Array<ArrayBuffer> {
  const art = bruhArt('original');
  const drawn = art.rows.flatMap((row, y) => [...row].flatMap((key, x) => (key === '.' ? [] : [{ x, y }])));
  const middle = (side: 'x' | 'y') => {
    const at = drawn.map((pixel) => pixel[side]);
    const [first, last] = [Math.min(...at), Math.max(...at)];
    return Math.floor((size - (last - first + 1) * scale) / 2) - first * scale;
  };
  const back = ground ? `<rect width="${size}" height="${size}" fill="${ground}"/>` : '';
  const bruh = artPaths(art)
    .map(([fill, d]) => `<path fill="${fill}" d="${d}"/>`)
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" shape-rendering="crispEdges">${back}<g transform="translate(${middle('x')} ${middle('y')}) scale(${scale})">${bruh}</g></svg>`;
  return new Uint8Array(new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng());
}
