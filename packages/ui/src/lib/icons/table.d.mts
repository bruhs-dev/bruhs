/** The types of table.mjs, which is plain JavaScript so that every tool reads it as it is. */

/** A drawing on a square grid `box` units wide. */
export interface Drawing {
  box: number;
  paths: string[];
}

export interface Tables {
  /** Bruhs' own drawings: for each name, the sizes it was drawn at ("16", "20", "24", and "fill-16" and so on), each on a grid of its own size. */
  bruhs: Record<string, Record<string, string[]>>;
  /** The core list: each icon an app uses, with its SF Symbol. */
  core: Record<string, string>;
}

/** Every icon's name, sorted. */
export function namesOf(tables: Pick<Tables, "bruhs">): string[];
/** Every icon that has a matched Bruhs fill cut. */
export function fillNamesOf(tables: Pick<Tables, "bruhs">): string[];
/** An icon's drawing at a size and cut. */
export function drawingOf(tables: Pick<Tables, "bruhs">, name: string, size?: 16 | 20 | 24 | 40, fill?: boolean): Drawing | undefined;
/** A drawing as an SVG document, with no fill named. */
export function svgOf(drawing: Drawing): string;
/** An SVG document as a CSS `url()` of a data URL, for a mask. */
export function dataUrl(svg: string): string;
