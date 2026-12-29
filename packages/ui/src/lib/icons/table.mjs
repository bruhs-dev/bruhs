/**
 * Bruhs' icon drawings and how to read them: Bruhs' own drawings and the core list.
 *
 * Plain JavaScript, so Tailwind's plugin loader, the linter, a site's build and a page all take it as it is. Everything
 * here is pure and runs anywhere, a browser included. Reading the tables from disk is load.mjs's, which is Node's alone:
 * kept here, a page's bundler followed it and shipped every file beside this one.
 */

/** @typedef {{ box: number, paths: string[] }} Drawing A drawing on a square grid `box` units wide. */
/**
 * @typedef {object} Tables
 * @property {Record<string, Record<string, string[]>>} bruhs Bruhs' own drawings: for each name, the sizes it was drawn at ("16", "20", "24", and "fill-16" and so on), each on a grid of its own size.
 * @property {Record<string, string>} core The core list: each icon an app uses, with its SF Symbol.
 */

/**
 * Every icon's name, sorted.
 * @param {Pick<Tables, "bruhs">} tables
 * @returns {string[]}
 */
export function namesOf(tables) {
  return Object.keys(tables.bruhs).sort();
}

/**
 * Every icon that has a matched Bruhs fill cut. Faces are solid already and fruits and pure strokes are outline-only.
 * @param {Pick<Tables, "bruhs">} tables
 * @returns {string[]}
 */
export function fillNamesOf(tables) {
  return namesOf(tables).filter((name) => Object.keys(tables.bruhs[name]).some((cut) => cut.startsWith("fill-")));
}

/**
 * An icon's drawing at a size and cut. Undefined when no drawing exists at that size or cut.
 * @param {Pick<Tables, "bruhs">} tables
 * @param {string} name
 * @param {16 | 20 | 24 | 40} [size]
 * @param {boolean} [fill]
 * @returns {Drawing | undefined}
 */
export function drawingOf(tables, name, size = 16, fill = false) {
  // A table is an object, and every object answers to "constructor" and "toString". Only a name of its own is an icon.
  const own = Object.hasOwn(tables.bruhs, name) ? tables.bruhs[name][`${fill ? "fill-" : ""}${size}`] : undefined;
  return own ? { box: size, paths: own } : undefined;
}

/**
 * A drawing as an SVG document. It names no fill: a mask needs none, and a caller that shows it adds its own.
 * @param {Drawing} drawing
 * @returns {string}
 */
export function svgOf(drawing) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${drawing.box} ${drawing.box}">${drawing.paths.map((d) => `<path d="${d}"/>`).join("")}</svg>`;
}

/**
 * An SVG document as a CSS url() of a data URL, for a mask. Only what a URL in a stylesheet can't hold as it is gets
 * encoded, which keeps a drawing near the size of its path data.
 * @param {string} svg
 * @returns {string}
 */
export function dataUrl(svg) {
  return `url("data:image/svg+xml,${svg.replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/"/g, "'")}")`;
}
