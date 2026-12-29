/**
 * What the site knows of icons: the class that writes one, what one copies as, and how a drawn icon is read back.
 * Pure, and shared by the Icons page, search and the script that draws icons at any size or cut.
 */
import { drawingOf } from "@bruhs/theme/icons/table.mjs";
import type { Copies } from "./formats.ts";

export type IconSize = 16 | 20 | 24;
export const ICON_SIZES: readonly IconSize[] = [16, 20, 24];

/** A drawing on a square grid `box` units wide. */
export interface Drawing {
  readonly box: number;
  readonly paths: readonly string[];
}

/** Bruhs' own drawings: for each name, the sizes it was drawn at, each on a grid of its own size. */
export type OwnTable = Readonly<Record<string, Readonly<Record<string, readonly string[]>>>>;

/** An icon as it is drawn at each size, with its matched Bruhs fill cuts when drawn. */
export interface Drawn {
  readonly 16: Drawing;
  readonly 20: Drawing;
  readonly 24: Drawing;
  readonly fill?: Readonly<Record<IconSize, Drawing>>;
}

/** The Bruh's faces, the plain one first. No other set has them: they are Bruhs' alone, with no SF Symbol to match. */
export const FACE_ICONS = ["bruh", "bruh-happy", "bruh-sad", "bruh-surprised", "bruh-wink", "bruh-asleep", "bruh-dead"] as const;
/** The fruits the palette is named for, in the palette's order. They are Bruhs' alone too. */
export const FRUIT_ICONS = ["lychee", "persimmon", "durian", "pandan", "blueberry", "mangosteen", "dragonfruit", "rambutan", "longan"] as const;

/** What the Icons guide says of whose drawings the set holds. */
export function coreWords(total: number): string {
  return `All ${total} are Bruhs' own drawings, in one 1.5px stroke at 16, 20 and 24, with their straight edges on the pixel grid.`;
}

/** The class that writes an icon at a size. 16 is the class alone. */
export function iconClass(name: string, size: IconSize = 16, fill = false): string {
  const base = fill ? `icon-${name}-fill` : `icon-${name}`;
  return size === 16 ? base : `${base}/${size}`;
}

/** A drawing as an SVG to paste: sized, and filled with the color of the text around it. */
export function iconSvg(drawing: Drawing, size: IconSize): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${drawing.box} ${drawing.box}" width="${size}" height="${size}" fill="currentColor">${drawing.paths.map((d) => `<path d="${d}"/>`).join("")}</svg>`;
}

/**
 * What an icon copies as in each format. `drawing` is what is drawn at that size, when it is to hand: without it the
 * icon copies as its class and its markup. `symbol` is its SF Symbol, which only a core icon has.
 */
export function iconCopies(name: string, size: IconSize, drawing: Drawing | undefined, symbol?: string, fill = false): Copies {
  const written = iconClass(name, size, fill);
  return {
    class: written,
    html: `<span class="${written}"></span>`,
    // Path data for several paths is one string: a `d` may hold as many subpaths as it likes.
    ...(drawing ? { svg: iconSvg(drawing, size), path: drawing.paths.join(" ") } : {}),
    ...(symbol ? { swift: symbol } : {}),
  };
}

/**
 * The drawing a mask was made from: the mask as the theme writes it, or as a browser hands a computed `mask-image`
 * back. Undefined for no mask, and for one that is no drawing of ours. It is how the page copies what it shows: the
 * icon on the screen is the source, at whatever size was chosen.
 */
export function readMask(mask: string): Drawing | undefined {
  const encoded = mask.match(/^url\(["']?data:image\/svg\+xml,(.*?)["']?\)/)?.[1];
  if (!encoded) return undefined;
  let svg: string;
  try {
    svg = decodeURIComponent(encoded);
  } catch {
    return undefined;
  }
  const box = Number(svg.match(/viewBox=["']0 0 (\d+) \d+["']/)?.[1]);
  const paths = [...svg.matchAll(/<path d=["']([^"']+)["']\/>/g)].map((match) => match[1]);
  return box > 0 && paths.length > 0 ? { box, paths } : undefined;
}

/**
 * Every named Bruhs icon at 16, 20 and 24px, plus its matched fill cuts when drawn.
 */
export function drawnIcons(bruhs: OwnTable, names: readonly string[]): Record<string, Drawn> {
  const all = { bruhs } as unknown as Parameters<typeof drawingOf>[0];
  return Object.fromEntries(
    names.map((name) => {
      const at = (size: IconSize, fill = false): Drawing => {
        const drawing = drawingOf(all, name, size, fill);
        if (!drawing) throw new Error(`The icon ${name} has no drawing at ${size}.`);
        return drawing;
      };
      const own = Object.hasOwn(bruhs, name) ? bruhs[name] : undefined;
      const hasOwnFill = Boolean(own && ICON_SIZES.every((size) => own[`fill-${size}`]));
      return [
        name,
        {
          16: at(16),
          20: at(20),
          24: at(24),
          ...(hasOwnFill ? { fill: { 16: at(16, true), 20: at(20, true), 24: at(24, true) } } : {}),
        },
      ];
    }),
  );
}
