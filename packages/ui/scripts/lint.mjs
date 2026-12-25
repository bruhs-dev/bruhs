#!/usr/bin/env node
/**
 * bruhs-theme-lint — fails when app code steps outside the Bruhs vocabulary.
 *
 *   bruhs-theme-lint [paths…] [--light] [--skip rule,rule] [--ignore path-substring]…
 *
 * Paths default to `src`. Pass `--light` in an app that supports light: it adds the `neutral` rule, which sends raw
 * longan, rambutan and white to a role. Silence one line with a `bruhs-theme-ignore` comment at its end or on a line of
 * its own above, and say why next to it.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { loadTables } from "../src/lib/icons/load.mjs";
import { fillNamesOf, namesOf } from "../src/lib/icons/table.mjs";
import { CODE, readSource, STRING, STYLE, TAG } from "./lib/lint-source.mjs";

/** Every icon's name, and with -fill every name that has a fill cut, read once and only when a file names an icon. */
let iconNames;
function icons() {
  if (!iconNames) {
    const tables = loadTables();
    const [names, filled] = [namesOf(tables), fillNamesOf(tables)];
    iconNames = { plain: new Set(names), filled: new Set(filled), all: [...names, ...filled.map((name) => `${name}-fill`)] };
  }
  return iconNames;
}

/** How many single-letter edits turn one word into another, or `limit + 1` once it is clear there are more. */
function editsBetween(a, b, limit) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (Math.min(...next) > limit) return limit + 1;
    row = next;
  }
  return row[b.length];
}

/**
 * Where what opens just before `from` ends: a quote's partner, or the bracket that closes this one. In code only the
 * brackets of the code count, so that one in a string, a sentence or a regular expression closes nothing. Inside a
 * string that holds markup, the strings within it are skipped by their quotes.
 */
function closeOf(text, from, opener, kinds) {
  if (opener === '"' || opener === "'" || opener === "`") {
    for (let at = from; at < text.length; at++) {
      if (text[at] === "\\") at++;
      else if (text[at] === opener) return at;
    }
    return text.length;
  }
  const closer = opener === "{" ? "}" : ")";
  let depth = 1;
  if (kinds[from - 1] === CODE || kinds[from - 1] === TAG) {
    for (let at = from; at < text.length; at++) {
      if (kinds[at] !== CODE && kinds[at] !== TAG) continue;
      if (text[at] === opener) depth++;
      else if (text[at] === closer && --depth === 0) return at;
    }
    return text.length;
  }
  for (let at = from; at < text.length; at++) {
    const char = text[at];
    if (char === '"' || char === "'" || char === "`") at = closeOf(text, at + 1, char, kinds);
    else if (char === opener) depth++;
    else if (char === closer && --depth === 0) return at;
  }
  return text.length;
}

/** Where classes are written: a class attribute's value, a call that joins class names, and @apply. */
const CLASS_OPENERS = /(?<![\w-])(?:class|className|class:list|:class|v-bind:class|ngClass|\[ngClass\]|\[class\])\s*=\s*(["'`{])|(?<![\w.$])(?:cn|clsx|cx|cva|tv|twMerge|twJoin|classNames|classnames)\s*(\()|@apply\b|@source\s+inline(\()/g;
/** Where a name is something else: an id or a reference to one, a data or ARIA attribute, a name CSS takes for itself. */
const OTHER_OPENERS = /(?<![\w-])(?:id|for|htmlFor|href|name|key|aria-[\w-]+|data-[\w-]+)\s*=\s*(["'`{])|@keyframes\s|(?<![\w-])(?:animation(?:-name)?|view-transition-name|anchor-name|container(?:-name)?|grid-area)\s*:/g;

/** Where a hash names an element: a link, a label's field, a target. A tag's attributes, since code may call a color `to`. */
const REFERENCE_OPENERS = /(?<![\w:-])(?:(?:xlink:?)?href|id|to|for|htmlFor|[\w:-]*(?:target|selector))\s*=\s*(["'`{])/gi;
/** Where an element's own style is written. */
const STYLE_OPENERS = /(?<![\w:-])style\s*=\s*(["'`{])/g;

/** Each stretch of a text that an opener starts, as where it begins and ends. */
function stretches({ text, kinds, strings }, openers) {
  // A string knows its own end, even where code in it has quotes of its own.
  const ends = new Map(strings);
  return [...text.matchAll(openers)].map((match) => {
    const from = match.index + match[0].length;
    const opener = match[1] ?? match[2] ?? match[3];
    // With no bracket or quote to close, it runs to the end of the declaration or the start of a block.
    const end = opener ? (ends.get(from) ?? closeOf(text, from, opener, kinds)) : text.slice(from).search(/[;{]/);
    return [from, opener ? end : end < 0 ? text.length : from + end];
  });
}

/** Every class starting icon- that a linted stylesheet defines: a class of the app's own, which is no icon and no slip. */
const ownIconClasses = new Set();

/**
 * What is wrong with an `icon-…` name, or undefined when nothing is. A real icon's name is checked wherever it is
 * written, and so is a slip in one. Any other name is judged only where classes are written, which is the one place it
 * would be asked to draw.
 */
function iconFault([whole, name, size, late], where) {
  const { plain, filled, all } = icons();
  const isIcon = (candidate) => plain.has(candidate) || (candidate.endsWith("-fill") && filled.has(candidate.slice(0, -5)));
  if (isIcon(name)) {
    if (late) return `"${whole}": the cut comes before the size: icon-${name}-fill/${size}`;
    if (size !== undefined && size !== "20" && size !== "24") return `"${whole}": an icon is 16px as icon-${name}, or icon-${name}/20 or icon-${name}/24`;
    return undefined;
  }
  // An icon that is Bruhs' alone, asked for in a cut it was never drawn in. Tailwind would write nothing for it.
  if (name.endsWith("-fill") && plain.has(name.slice(0, -5)) && !where.notClass) return `"${whole}": ${name.slice(0, -5)} has no fill cut. It is drawn as icon-${name.slice(0, -5)}${size === undefined ? "" : `/${size}`}`;
  const lower = name.toLowerCase();
  if (lower !== name) return isIcon(lower) ? `"${whole}": an icon's name is lowercase: icon-${lower}` : undefined;
  // The nearest name within two edits, if there is one.
  const near = all.map((candidate) => [candidate, editsBetween(name, candidate, 2)]).filter(([, edits]) => edits <= 2).sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]))[0];
  // A letter or two from a real icon's name, in a name too long to be a word of its own: a slip, wherever it is.
  if (near && near[1] <= (name.length >= 12 ? 2 : name.length >= 6 ? 1 : 0) && !where.notClass) return `"${whole}": no such icon. Did you mean icon-${near[0]}?`;
  if (!where.inClass || ownIconClasses.has(name)) return undefined;
  // A hint only when it is near enough to be meant: "heart" is no help to someone who wrote "heavy".
  const hint = near && near[1] <= (name.length >= 9 ? 2 : 1);
  return `"${whole}": no such icon. ${hint ? `Did you mean icon-${near[0]}?` : "icon- is the theme's prefix for icons: find one at design.bruhs.dev/icons, or give a class of your own another name"}`;
}

/** Utilities that are plainly classes: a name, a hyphen and a value, under any variants. */
const UTILITY = /^(?:[^\s:]+:)*!?-?(?:[a-z]+(?:-[a-z]+)*-(?:\d[\w./]*|\[\S+\]|\(\S+\))|(?:text|bg|border|rounded|shadow|font|ring|inset-ring|items|justify|content|self|place|flex|grid|inline|overflow|whitespace|divide|outline|surface|min|max|size|w|h|z|duration|ease|transition|icon)-[\w./-]+)!?$/;
/** Utilities that are also English, and count beside one that is plain. */
const SHORT_UTILITY = /^(?:[^\s:]+:)*!?(?:flex|grid|block|inline|hidden|absolute|relative|fixed|sticky|truncate|uppercase|italic|underline|container|border|outline|ring|rounded|shadow|drop-shadow|transition)!?$/;

/** Whether a string is a list of classes and not a sentence: most of its words are utilities, and one is plainly so. */
function isClassList(said) {
  const words = said.replace(/\$\{[^}]*\}/g, " ").split(/\s+/).filter(Boolean);
  const plain = words.filter((word) => UTILITY.test(word)).length;
  return plain > 0 && words.length > 1 && (plain + words.filter((word) => SHORT_UTILITY.test(word)).length) * 2 > words.length;
}

/**
 * Whether a name in code is a class with a condition, as in `clsx({ rounded: open })` and `class:list={[{ rounded: open }]}`.
 * The same shape in any other call is an option called rounded, and in `cva` it is a variant.
 */
function isClassKey({ text, kinds }, at, word) {
  if (!/^\s*:(?!:)/.test(text.slice(at + word.length, at + word.length + 20)) || !/[{,]\s*$/.test(text.slice(Math.max(0, at - 80), at))) return false;
  let depth = 0;
  let objects = 0;
  for (let back = at - 1; back >= 0; back--) {
    if (kinds[back] !== CODE && kinds[back] !== TAG) continue;
    const char = text[back];
    if (char === ")" || char === "]" || char === "}") depth++;
    else if (char !== "(" && char !== "[" && char !== "{") continue;
    else if (depth > 0) depth--;
    else if (char === "(") return /(?<![\w.$])(?:cn|clsx|cx|twMerge|twJoin|classNames|classnames)\s*$/.test(text.slice(Math.max(0, back - 20), back));
    else if (char === "{" && ++objects === 2) return /(?:class:list|ngClass\]?)\s*=\s*$/.test(text.slice(Math.max(0, back - 20), back));
  }
  return false;
}

/** What a string of classes is given to when it isn't a class attribute: `cardClass`, `classNames` or `classList.add`. */
const CLASS_NAMED = /class(?:es|names?)?["']?\s*[:=]\s*\{?\s*$|\.classList\.\w+\([^()]*$/i;
/** What a string holding a curve is given to. */
const CURVE_NAMED = /(?:easing|transition\w*|animation\w*|timing-?function)["']?\s*[:=]\s*\{?\s*$/i;

/**
 * Whether a word that is also English, or a name in code, is written as a class here. `rounded` is all three, so it
 * counts only in the strings of a class attribute or a call that joins classes, in a string that is evidently a list
 * of classes, and after @apply.
 */
function isWrittenAsClass([word], where) {
  if (where.kind === STYLE) return where.inClass;
  if (where.kind === CODE) return where.inClass && isClassKey(where, where.at, word);
  if (where.kind !== STRING) return false;
  // `shape === "rounded"` asks which shape it is.
  if (/[=!]=\s*["'`]$/.test(where.lead)) return false;
  return where.inClass || CLASS_NAMED.test(where.lead.slice(0, -1)) || isClassList(where.said);
}

/** The same for a curve's name, which is also CSS: there it counts in a declaration, and in a script where a curve goes. */
function isWrittenAsCurve(match, where) {
  return isWrittenAsClass(match, where) || (where.isCss ? where.isDeclared : where.kind === STRING && CURVE_NAMED.test(where.lead.slice(0, -1)));
}

/** A call that finds an element by its selector. */
const FINDS_ELEMENT = /(?:querySelector(?:All)?|closest|matches|getElementById|locator|\$\$?)\s*(?:<[^<>]*>)?\(\s*$/;
/** A name in code that holds an address or a selector, being given or compared. */
const HOLDS_REFERENCE = /(?:href|hash|anchor|selector|target|(?<![\w-])id)["']?\s*(?:[:=]|[=!]==?)\s*\{?\s*$/i;
/** A name that holds a color, before the color or a function around it. */
const HOLDS_COLOR = /(?:colou?r|fill|stroke|background|bg|border|outline|shadow|gradient|tint|ink|stop|theme|paint|accent|swatch)[\w-]*[\\"'\]]*\s*[:=(][^;]*$/i;

/** Whether what looks like a color is one, and not an element's id, a selector or the number of an issue. */
function isColor([whole], where) {
  const { text, at } = where;
  const before = text.slice(Math.max(0, at - 80), at);
  if (/url\(\s*["']?$/.test(before)) return false;
  // A stylesheet's own strings are words, such as what `content` says.
  if (where.isCss) return where.isDeclared && !(where.kind === STYLE && /["']/.test(before.at(-1) ?? ""));
  // In code a call named rgb is a function, and in a sentence a number is a number.
  if (where.kind !== STRING) return false;
  if (whole[0] !== "#") return true;
  const name = where.lead.slice(0, -1);
  if (where.isReference || FINDS_ELEMENT.test(name) || HOLDS_REFERENCE.test(name)) return false;
  // A selector in CSS that a script writes: a block opens after it.
  if (/^[^;{}"'`\n]*(?<!\$)\{/.test(text.slice(at + whole.length, at + 200))) return false;
  // "#123" is an issue unless something says color. "#000" is always a color.
  return !/^#(\d)(?!\1+$)\d{2,3}$/.test(whole) || text[at - 1] === "[" || HOLDS_COLOR.test(before);
}

const LENGTH = "[-+]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)(?:px|rem|pt|ms|s)?";
/** Numbers written out, alone, in a list or in a sum. One that follows the text, the box, the window or a variable is not. */
const WRITTEN_OUT = new RegExp(`^(?:length:)?(?:${LENGTH}(?:(?:_?[/,]_?|_)${LENGTH})*|(?:(?:calc|min|max|clamp)\\()+${LENGTH}(?:[_/,*+-]+${LENGTH})*\\)+)$`);

/** Whether the value in a match's brackets is a number written out. Zero is no size of anyone's own. */
const isWrittenOut = ({ groups }) => groups.value === undefined || (WRITTEN_OUT.test(groups.value) && /[1-9]/.test(groups.value));

/** Whether a shadow in brackets falls outside the element. One drawn inside passes, and so does a ring with no offset and no blur. */
function isDropShadow(value) {
  return value.split(/,(?![^(]*\))/).some((layer) => {
    if (/(?<![\w-])inset(?![\w-])/.test(layer)) return false;
    const lengths = layer.replace(/[\w-]+\([^)]*\)+/g, " ").match(/(?<![\w#.-])-?(?:\d+(?:\.\d+)?|\.\d+)(?=[a-z]*(?![\w-]))/g) ?? [];
    return lengths.length > 1 && lengths.slice(0, 3).some((length) => Number(length) !== 0);
  });
}

/**
 * Lists the theme has taken the markers from and that say nothing of being lists: Safari then reads them as plain text.
 * A list with markers of its own, a role or props from elsewhere passes. So does one in a nav, where Safari keeps it a
 * list, and a plain one in long text, where the theme gives the markers back. A list in a string is one when it has
 * attributes or items, and otherwise a sentence that names the tag.
 */
function bareLists({ shown = "", text, tags, strings }, inString = false, inNav = false) {
  const found = [];
  // MDX is long text from its first line to its last.
  const open = shown.endsWith(".mdx") ? [{ keeps: "prose" }] : [];
  const outer = strings.filter(([from, to]) => /<[uo]l[\s>]/.test(text.slice(from, to)));
  let end = 0;
  const isIn = (place) => open.some((element) => element.keeps === place) || (place === "nav" && inNav);
  /** Reads the markup in each string before `at`, in the place it is written. */
  const readStrings = (at) => {
    while (outer.length && outer[0][0] < at) {
      const [from, to] = outer.shift();
      if (from < end) continue;
      end = to;
      const inner = text.slice(from, to);
      for (const [offset, name] of bareLists(readSource(inner, ".svelte"), true, isIn("nav"))) found.push([from + offset, name]);
    }
  };
  for (const { name, from, to, closes, itself } of tags) {
    readStrings(from);
    const written = text.slice(from, to);
    if (closes) {
      const nearest = open.findLastIndex((element) => element.name === name);
      if (nearest >= 0) open.length = nearest;
      continue;
    }
    if (name === "ul" || name === "ol") {
      const says = /(?<![\w-])role(?![\w-])|\{\s*\.\.\.|(?<![\w-])v-bind=|(?<![\w-])list-(?:disc|decimal|\[|\()/.test(written);
      const isPlain = !/(?<![\w-])class/.test(written);
      const isMarkup = !inString || /\s\w/.test(written) || text.includes("<li");
      if (!says && isMarkup && !isIn("nav") && !(isPlain && isIn("prose"))) found.push([from, name]);
    }
    if (!itself) open.push({ name, keeps: /^nav$/i.test(name) ? "nav" : /^prose$/i.test(name) || /(?<![\w-])prose(?!\w)/.test(written) ? "prose" : undefined });
  }
  readStrings(text.length);
  return found;
}

/** The seven fruits a fill can be written in. */
const FRUITS = "lychee|persimmon|durian|pandan|blueberry|mangosteen|dragonfruit";
/** The fruits the old badge recipes were written in. Rambutan's is the neutral badge. */
const BADGE_FRUITS = `${FRUITS}|rambutan`;

/** The colors that make a side border a signal: a fruit, the accent, danger, a status or a tone. A neutral divides. */
const SIGNAL_NAME = new RegExp(`^(?:(?:${FRUITS})-\\d{2,3}|(?:accent|danger|status)(?:-[a-z]+)*)(?:/[\\w.%[\\]]+)?$`);
const SIGNAL_VARIABLE = new RegExp(`--(?:tone-|(?:role|color)-(?:accent|danger|status)|color-(?:${FRUITS})-)`);

const pixels = (size) => parseFloat(size) * (/r?em$/.test(size) ? 16 : 1);

/**
 * The borders a list of classes draws, whatever joins them: a string, a call, a template. Each is the variant it
 * waits for, the side it is on ("" for all round), and its width or whether its color is a signal.
 */
function bordersOf(classes) {
  const out = [];
  for (const word of classes.split(/[\s"'`]+/)) {
    const found = word.match(/^((?:[^\s[\]]|\[[^\]]*\])*:)?-?border(?:-([lrsetbxy]))?(?:-(\[[^\]]+\]|\([^)]+\)|[a-z\d][\w./%[\]-]*))?!?$/);
    if (!found) continue;
    const [, variant = "", side = "", value] = found;
    if (value === undefined || /^\d+$/.test(value)) out.push({ word, variant, side, width: Number(value ?? 1) });
    else if (/^[[(]/.test(value)) {
      if (SIGNAL_VARIABLE.test(value)) out.push({ word, variant, side, signal: true });
      else if (/^\[(?:length:)?[\d.]/.test(value)) out.push({ word, variant, side, width: pixels(value.replace(/^\[(?:length:)?|\]$/g, "")) });
    } else if (SIGNAL_NAME.test(value)) out.push({ word, variant, side, signal: true });
  }
  return out;
}

/** The string a match sits in, on its own line, or the line where no quote is. */
function stringAround(line, at) {
  const quote = /["'`]/;
  let from = at;
  let to = at;
  while (from > 0 && !quote.test(line[from - 1])) from--;
  while (to < line.length && !quote.test(line[to])) to++;
  return line.slice(from, to);
}

/** Whether the class at hand draws a colored bar down one side, among the classes it is written with. */
function isBar(word, classes) {
  const borders = bordersOf(classes);
  const own = bordersOf(word)[0];
  if (!own || !"lrse".includes(own.side) || own.side === "") return false;
  const ends = (border) => border.side === "t" || border.side === "b" || border.side === "y";
  // A color for this side alone. With a top or a bottom in a signal's color too it is a corner.
  if (own.signal) return !borders.some((border) => border.signal && ends(border));
  if (own.width === 0 || !borders.some((border) => border.signal && border.side === "")) return false;
  // The color is for every side there is, so the others count: a border as wide all round, or a corner.
  return !borders.some((border) => border.width >= own.width && (border.side === "" || ends(border)) && (border.variant === own.variant || border.variant === ""));
}

/** Whether a shadow has a layer that draws the same bar: inset, moved sideways alone, with no blur, in a signal's color. */
function isShadowBar(value, inset = false) {
  return value.split(/,(?![^(]*\))/).some((layer) => {
    if (!(inset || /(?<![\w-])inset(?![\w-])/.test(layer)) || !SIGNAL_VARIABLE.test(layer)) return false;
    const [x = 0, y = 0, blur = 0] = (layer.replace(/[\w-]+\([^)]*\)+/g, " ").match(/(?<![\w-])-?[\d.]+(?=[a-z]*(?![\w-]))/g) ?? []).map(Number);
    return x !== 0 && y === 0 && blur === 0;
  });
}

/** Where a declaration's value ends, and the block or the style attribute it is written in. */
function declarationAt(text, at) {
  const value = text.slice(at).match(/^[^:]*:\s*(?:"([^"]*)"|'([^']*)'|`([^`]*)`|([^;{}"'`<>]*))/);
  const open = Math.max(text.lastIndexOf("{", at), text.lastIndexOf('"', at), text.lastIndexOf("'", at));
  const close = text.slice(at).search(text[open] === "{" ? /\}/ : new RegExp(text[open] ?? "$"));
  return { value: value?.slice(1).find((part) => part !== undefined) ?? "", block: text.slice(open + 1, close < 0 ? undefined : at + close) };
}

/** Whether a side's border, as CSS or as an inline style, is a colored bar. */
function isBarDeclaration(text, at) {
  const { value, block } = declarationAt(text, at);
  const part = text.slice(at).match(/^[\w-]+?(?:-?(color|width))?\s*:/i)?.[1]?.toLowerCase();
  const width = /(?<![\w.-])0(?:px|rem|em)?(?![\w.%-])/;
  if (part === "width") return !width.test(value) && /(?<![\w-])border-?color\s*:[^;}]*/i.test(block) && SIGNAL_VARIABLE.test(block.match(/(?<![\w-])border-?color\s*:[^;}]*/i)[0]);
  if (!SIGNAL_VARIABLE.test(value) || (part === undefined && width.test(value.replace(/\([^)]*\)+/g, "")))) return false;
  const ends = block.match(/(?<![\w-])border-?(?:top|bottom|block)[\w-]*\s*:[^;}]*/gi) ?? [];
  return !ends.some((end) => SIGNAL_VARIABLE.test(end));
}

/** What to write in place of an animation that is not the theme's. */
const NAMED_ANIMATION = "use a named animation: animate-fade-in, animate-rise-in, animate-drop-in or animate-pop-in, each with an -out";
const ANIMATION_FIX = {
  spin: "use the spinner class, which slows for reduced motion",
  pulse: `use the skeleton class for something that is loading, or ${NAMED_ANIMATION.slice(4)}`,
  other: NAMED_ANIMATION,
};

/** Every utility that takes a color. A border's may be for one side. */
const COLOR_UTILITIES = "bg|text|border(?:-(?:[xytrblse]|bs|be))?|ring(?:-offset)?|inset-ring|outline|fill|stroke|divide|from|via|to|placeholder|decoration|accent|caret|(?:drop-|inset-|text-)?shadow";
/** A raw neutral as a utility, or as the variable itself: `var(--color-longan-900)` and Tailwind's `bg-(--color-longan-900)`. */
const RAW_NEUTRAL = `\\b(?:${COLOR_UTILITIES})-(?:(?:longan|rambutan)-\\d{2,3}|white)(?:\\/\\d+)?(?![\\w-])|\\(--color-(?:longan|rambutan)-\\d{2,3}\\)`;

const HEX = "#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\\b(?![\\w-])";
/** A color function. `color()` is also what many a script calls its own, so it needs the space it is in. */
const COLOR_FUNCTION = "(?<![\\w-])(?:(?:rgba?|hsla?|hwb|oklch|oklab|lch|lab)\\(|color\\(\\s*(?:from\\s|srgb|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz|--))";

/**
 * Each rule has an id and a `fix`, or a `check` that says itself what is wrong with a match. `pattern` is read on every
 * line, `cssPattern` in a stylesheet and in a style attribute in its place, and `shortPattern` finds words that are also
 * English. Those count where `shortCounts` says so, which by default is where a class is written. `counts` is asked
 * about every other match. A rule with `find` reads the whole file instead.
 */
const RULES = [
  {
    id: "shadow",
    pattern: /(?:(?<![\w-])(?:drop|inset|text)-)?\bshadow-(?:(?:2xs|xs|sm|md|lg|xl|2xl)\b|\[(?<drop>[^\]\s]+)\])/g,
    shortPattern: /(?<![\w-])(?:drop-)?shadow(?![\w-])/g,
    // One in brackets is judged by what is in them: an inset shadow is drawn inside, however it is written.
    counts: ({ 0: whole, groups }) => groups.drop === undefined || (!whole.startsWith("inset-") && isDropShadow(groups.drop.replace(/_/g, " "))),
    fix: "Bruhs has no drop shadows; use a surface-* class or a tone step plus inset-ring",
  },
  {
    id: "radius",
    pattern: /\brounded(?:-(?:t|r|b|l|tl|tr|br|bl|s|e|ss|se|es|ee))?(?:-(?:xs|sm|md|lg|xl|2xl|3xl|4xl|full)\b|-\[(?<value>[^\]\s]+)\]|(?<=-[a-z]+)(?![\w-]))/g,
    shortPattern: /(?<![\w-])rounded(?![\w-])/g,
    counts: isWrittenOut,
    fix: "use a fruit radius: rounded-seed, grape, lychee, mango, pomelo or orb",
  },
  {
    id: "palette",
    pattern: new RegExp(
      `\\b(?:${COLOR_UTILITIES})-(?:(?:slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\\d{2,3}|black)\\b`,
      "g",
    ),
    fix: "Tailwind's default palette isn't in Bruhs; use a fruit colour (rambutan and longan for neutrals)",
  },
  {
    id: "type",
    pattern: /\btext-(?:xs|sm|base|lg|xl|[2-9]xl)\b|\btext-\[(?:length:)?(?:\d[\d.]*|\.\d+)em\]|\btext-\[(?<value>(?:length:)?(?:[\d.]|calc\(|min\(|max\(|clamp\()[^\]\s]*)\]/g,
    counts: isWrittenOut,
    fix: "use a role utility such as text-body-sm, text-label or text-h3 instead of a raw size",
  },
  {
    id: "weight",
    pattern: /\bfont-(?:(?:bold|extrabold|black)\b|\[(?:weight:)?[7-9]\d\d\])/g,
    fix: "use font-semibold or font-medium",
  },
  {
    id: "motion",
    pattern: /\bduration-(?:\d+\b|\[(?<value>[^\]\s]+)\])|\bease-\[cubic-bezier\([\d.,_-]+\)\]|\btransition-all\b/g,
    counts: isWrittenOut,
    shortPattern: /(?<![\w-])ease-(?:in-out|linear|in|out)(?![\w-])/g,
    shortCounts: isWrittenAsCurve,
    fix: "use duration-blink/fast/standard/slow/bloom, ease-standard/entrance/exit, and name the transitioned properties",
  },
  {
    id: "animation",
    // Tailwind's stock animations run on values of their own, and a bracketed one on whatever is written in it. Neither
    // stands still for reduced motion. A stylesheet's own keyframes are an app's own business and are not read.
    // A bracketed one is brackets that close and end the class: `animate-[a-z]+` in a regular expression is neither.
    pattern: /(?<![\w-])animate-(?:(spin|ping|pulse|bounce)(?![\w-])|\[(?=[^\]\s]*\](?![\w+*?{-])))/g,
    check: ([whole, stock]) => `"${whole}": ${ANIMATION_FIX[stock] ?? ANIMATION_FIX.other}`,
  },
  {
    id: "recipe",
    // A long recipe the theme has a class for. Only the recipe whole, on one line: a soft fill with its own fruit's
    // ring, set in the small label type, is the old soft badge, and a ring at 30% with its fruit's text and no fill,
    // in that type, the old outline one. A fill with its ring and no such type is a tinted panel, which the guide's
    // opacity pattern still offers for a shape of an app's own.
    //
    // The form controls the same way. A control stripped of the system's look that takes a fill when it is checked
    // is a checkbox or a radio drawn by hand. A pill of a fixed width that takes a fruit's fill when the box inside
    // it is checked is the old toggle's track: a chip that does the same has no width of its own. And a select
    // stripped of its look is one with a caret drawn beside it. A range input or a control of an app's own, stripped
    // and nothing more, is none of these.
    pattern: new RegExp(
      [
        `(?<![\\w-])bg-(?<soft>${BADGE_FRUITS})-500/15(?![\\w-])`,
        `(?<![\\w-])inset-ring-(?<outline>${BADGE_FRUITS})-400/30(?![\\w-])`,
        // The fill a control takes when it is checked, and not the one it takes when it is also disabled.
        `(?<![\\w:-])(?<box>checked:bg-[\\w/.()-]+)`,
        `(?<![\\w:-])(?<track>has-checked:bg-(?:(?:${FRUITS})-\\d{2,3}|accent-fill))(?![\\w/-])`,
        `(?<![\\w:-])(?<bare>appearance-none)(?![\\w-])`,
      ].join("|"),
      "g",
    ),
    check: (match) => {
      const { soft, outline, box, track, bare } = match.groups;
      const has = (utility) => new RegExp(`(?<![\\w-])${utility}(?![\\w-])`).test(match.input);
      const tone = (fruit) => (fruit === "rambutan" ? "" : ` tone-${fruit}`);
      if (soft) return has(`inset-ring-${soft}-400/20`) && has("text-label-sm") ? `"${match[0]}": with its ring and its small label type this is the old soft badge, which is a class now: badge${tone(soft)}` : undefined;
      if (outline) return has(`text-${outline}-300`) && has("text-label-sm") && !new RegExp(`(?<![\\w-])bg-${outline}-`).test(match.input) ? `"${match[0]}": with its text this is the old outline badge, which is a class now: badge badge-outline${tone(outline)}` : undefined;
      if (box) return has("appearance-none") ? `"${box}": with appearance-none this is a checkbox or a radio drawn by hand, which is a class now: checkbox, or radio` : undefined;
      if (track) return has("rounded-orb") && has("w-(?:9|10|11|12)") ? `"${track}": with rounded-orb and a width of its own this is the old toggle, which is a class now: toggle, on the checkbox itself with role="switch"` : undefined;
      return /<select\b/.test(match.input) ? `"${bare}": a select drawn by hand is a class now: put select on an element around it, and leave the control bare` : undefined;
    },
  },
  {
    id: "edge",
    // A colored bar down one side of a card or a row. It says a kind or a state by color alone, in the one shape
    // every generated interface has. A neutral border there is a divider, and a side with a top or a bottom beside
    // it is a corner: both pass. So does a border as wide all round. It reads one class list, one call that joins
    // classes, or one block of CSS at a time: a width in one and its color in another are not put together.
    pattern: /(?<![\w-])(?<side>border-[lrse](?![\w])[^\s"'`]*)|(?<![\w-])(?:inset-)?shadow-\[(?<shadow>[^\]\s]+)\]|(?<![\w-])(?<declared>border-(?:left|right|inline-start|inline-end)(?:-color|-width)?|border(?:Left|Right|InlineStart|InlineEnd)(?:Color|Width)?)\s*:|(?<![\w-])(?<cast>box-shadow|boxShadow)\s*:/g,
    check: (match, where) => {
      const { side, shadow, declared, cast } = match.groups;
      const found = side
        ? isBar(side, where.classes ?? stringAround(match.input, match.index))
        : shadow
          ? isShadowBar(shadow.replace(/_/g, " "), match[0].startsWith("inset-"))
          : declared
            ? isBarDeclaration(where.text, where.at)
            : cast && isShadowBar(declarationAt(where.text, where.at).value);
      return found ? `"${match[0].replace(/\s*:$/, "")}": a colored bar down one side says little by itself; leave it out, and use a badge where the item is an exception` : undefined;
    },
  },
  {
    id: "z-index",
    pattern: /(?<![\w-])-?z-(?:[1-9]\d*\b|\[(?<value>[^\]\s]+)\])/g,
    counts: isWrittenOut,
    fix: "use z-raised, z-sticky, z-overlay, z-modal, z-popover, z-toast or z-tooltip",
  },
  {
    id: "color",
    // Hex only where a color value can start. Whether it is one depends on what the string is for: see isColor.
    pattern: new RegExp(`(?:(?<=[[(,:]\\s*)|(?<=["'\`]))${HEX}|${COLOR_FUNCTION}`, "g"),
    // In CSS any value position counts, e.g. `border: 1px solid #0a0a0a`. In an element's own style it may be quoted.
    cssPattern: new RegExp(`(?<=[\\s[(,:"'\`])${HEX}|${COLOR_FUNCTION}`, "g"),
    counts: isColor,
    fix: "use a colour token: a fruit utility or var(--color-…)",
  },
  {
    id: "neutral",
    // Only with --light. A raw neutral is one tone in every appearance, so it is wrong in one of them.
    light: true,
    // A utility, or the variable itself: `var(--color-longan-900)` and Tailwind's short form `bg-(--color-longan-900)`.
    pattern: new RegExp(RAW_NEUTRAL, "g"),
    // In CSS the same, since `@apply` takes utilities, and the keyword `white` as a value.
    cssPattern: new RegExp(`${RAW_NEUTRAL}|(?<![\\w-])white(?![\\w-])`, "g"),
    counts: ([whole], where) => whole !== "white" || where.isDeclared,
    fix: "this app supports light; use a role such as bg-canvas, text-fg-secondary or border-hairline",
  },
  {
    id: "icon-unknown",
    // A class that names no icon, or a size the set has no cut for. Tailwind writes nothing for either and says nothing,
    // so the icon is simply not there. Not a file name (icon-512.png), a variable (--icon-size), part of a longer
    // word (btn-icon, data-icon-name), an id (#icon-copy), a selector (.icon-grid) or a value in brackets.
    pattern: /(?<![\w/.#-])icon-([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)(?:\/(\d+)(-fill)?)?(?![\w.[(/-])/g,
    check: iconFault,
  },
  {
    id: "icon-set",
    // Another icon set: its package by name, or its Iconify classes. Iconify itself stays, for pictures Phosphor has
    // none of, such as file type logos.
    // A package of either set for any framework, with or without a path inside it; the bare package where it is
    // imported; an Iconify name such as "lucide:copy"; and the classes Iconify and UnoCSS write for either.
    pattern: /["'](?:lucide-[a-z-]+(?:\/[\w./-]+)?|@lucide\/[\w./-]+|@heroicons\/[\w./-]+|@iconify(?:-json|-icons)\/(?:lucide|heroicons[\w-]*)(?:\/[\w-]+)?|(?:lucide|heroicons(?:-outline|-solid)?):[a-z0-9-]+)["']|(?:\bfrom\s*|\bimport\s*\(\s*|\brequire\s*\(\s*)["'](?:lucide|heroicons)["']|(?<![\w-])(?:lucide|heroicons(?:-outline|-solid)?)--[a-z0-9-]+|(?<![\w-])i-(?:lucide|heroicons)[-:][a-z0-9-]+/g,
    // A package is matched with its quotes, so that a word in a sentence is not. The message names it without them.
    check: ([whole]) => `"${whole.match(/["']([^"']+)["']/)?.[1] ?? whole}": Bruhs draws its icons from Phosphor: write a class such as icon-copy, and see design.bruhs.dev/icons`,
  },
  {
    id: "list",
    // It reads tags and not patterns: what a list is inside of decides, and its attributes may be on any line.
    find: bareLists,
    say: (name) => `"<${name}>": the theme hides a list's markers, and Safari then stops calling it a list; add role="list"`,
  },
];

const EXTENSIONS = new Set([".astro", ".tsx", ".ts", ".jsx", ".js", ".mjs", ".css", ".html", ".svelte", ".vue", ".mdx"]);
const SKIP_DIRS = new Set(["node_modules", "dist", "build", ".astro", ".output", ".vercel", ".turbo", ".react-router"]);
const IGNORE_MARK = "bruhs-theme-ignore";

const USAGE = `Usage: bruhs-theme-lint [paths…] [--light] [--skip rule,rule] [--ignore part-of-a-path]…

Fails when code steps outside the Bruhs vocabulary. Paths default to src.

  --light          for an app that supports light: raw longan, rambutan and white fail too
  --skip <rules>   leave out these rules, with commas between them
  --ignore <part>  leave out files whose path holds this. It can be given more than once
  -h, --help       print this

Rules: ${RULES.map((rule) => rule.id).join(", ")}

A ${IGNORE_MARK} comment silences the line it ends, or the line below when it has a line of its own. Say why in it.`;

/** Says what was wrong with the command, and stops. */
function refuse(message) {
  console.error(`bruhs-theme-lint: ${message}`);
  process.exit(2);
}

function parseArgs(argv) {
  const paths = [];
  const skip = new Set();
  const ignore = [];
  let light = false;
  for (let i = 0; i < argv.length; i++) {
    const [arg, name, given] = argv[i].match(/^(--(?:skip|ignore))(?:=(.*))?$/s) ?? [argv[i]];
    if (name) {
      const value = given ?? argv[++i];
      if (!value || (given === undefined && value.startsWith("--"))) refuse(`${name} needs a value after it`);
      if (name === "--skip") for (const id of value.split(",")) skip.add(id.trim());
      else ignore.push(value);
    } else if (arg === "--light") light = true;
    else if (arg === "--help" || arg === "-h") {
      console.log(USAGE);
      process.exit(0);
    } else if (arg.startsWith("-")) refuse(`unknown flag "${arg}". --help lists the flags`);
    else paths.push(arg);
  }
  const known = new Set(RULES.map((r) => r.id));
  for (const id of skip) if (!known.has(id)) refuse(`unknown rule "${id}" in --skip (rules: ${[...known].join(", ")})`);
  return { paths: paths.length ? paths : ["src"], skip, ignore, light };
}

function* walk(path, isNamed = true) {
  const stat = statSync(path, { throwIfNoEntry: false });
  if (!stat) {
    // One found on the way is a link to something that is gone.
    if (!isNamed) return;
    refuse(`"${path}" does not exist`);
  }
  if (stat.isFile()) {
    if (EXTENSIONS.has(extname(path))) yield path;
    return;
  }
  for (const entry of readdirSync(path, { withFileTypes: true })) {
    if (entry.isDirectory() && SKIP_DIRS.has(entry.name)) continue;
    if (entry.name.endsWith(".gen.ts")) continue;
    yield* walk(join(path, entry.name), false);
  }
}

/** Where each line of a text starts. */
function lineStarts(text) {
  const starts = [0];
  for (let at = text.indexOf("\n"); at >= 0; at = text.indexOf("\n", at + 1)) starts.push(at + 1);
  return starts;
}

/** The line a character is on, counted from 0. */
function lineAt(starts, at) {
  let [low, high] = [0, starts.length - 1];
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (starts[middle] <= at) low = middle;
    else high = middle - 1;
  }
  return low;
}

/**
 * The lines an ignore comment silences: its own where there is code beside it, and otherwise the first line under it
 * that is more than a comment, so that a reason can take as many lines as it needs.
 */
function silencedLines(source, comments, quiet, starts) {
  const silenced = new Set();
  for (const [from, to] of comments) {
    if (!source.slice(from, to).includes(IGNORE_MARK)) continue;
    const [first, last] = [lineAt(starts, from), lineAt(starts, to - 1)];
    let hasCode = false;
    for (let line = first; line <= last; line++) {
      silenced.add(line);
      hasCode ||= quiet[line].trim() !== "";
    }
    if (hasCode) continue;
    let next = last + 1;
    while (next < quiet.length && quiet[next].trim() === "" && source.slice(starts[next], starts[next] + quiet[next].length).trim() !== "") next++;
    silenced.add(next);
  }
  return silenced;
}

/** Whether something in a stylesheet is a value: after a colon in its declaration, and in no selector. */
function isDeclaration(text, at) {
  let start = at;
  while (start > 0 && !/[;{}]/.test(text[start - 1])) start--;
  if (!text.slice(start, at).includes(":")) return false;
  let end = at;
  while (end < text.length && !/[;{}]/.test(text[end])) end++;
  return text[end] !== "{";
}

/** What a rule can ask about the place a match is in. Each answer is worked out once, and only when it is asked. */
function placesOf(page) {
  const { text, kinds, strings } = page;
  const known = new Map();
  const within = (openers, at) => {
    if (!known.has(openers)) known.set(openers, stretches(page, openers));
    return known.get(openers).find(([from, to]) => at >= from && at <= to);
  };
  return (at) => ({
    /** The file with its comments blanked, what each character of it is, and where the match is in it. */
    text,
    kinds,
    at,
    kind: kinds[at],
    /** The whole class list the match is in, over as many lines as it takes: an attribute, a call or an @apply. */
    get classes() {
      const found = within(CLASS_OPENERS, at);
      return found && text.slice(...found);
    },
    get inClass() {
      return within(CLASS_OPENERS, at) !== undefined;
    },
    get notClass() {
      return within(OTHER_OPENERS, at) !== undefined;
    },
    /** Whether the match is in an attribute that names an element. */
    get isReference() {
      const found = within(REFERENCE_OPENERS, at);
      return found !== undefined && kinds[found[0] - 2] !== CODE;
    },
    /** Whether the match is written as CSS: in a stylesheet, or in an element's own style. */
    get isCss() {
      return kinds[at] === STYLE || (kinds[at] === STRING && within(STYLE_OPENERS, at) !== undefined);
    },
    /** Whether it is a value there. An element's own style holds nothing else but the names of properties. */
    get isDeclared() {
      return kinds[at] === STYLE ? within(CLASS_OPENERS, at) !== undefined || isDeclaration(text, at) : this.isCss;
    },
    /** The innermost string the match is in. */
    get string() {
      return strings.findLast(([from, to]) => at >= from && at < to) ?? [at, at];
    },
    get said() {
      return text.slice(...this.string);
    },
    /** What comes before that string, with its quote. */
    get lead() {
      const [from] = this.string;
      return text.slice(Math.max(0, from - 80), from);
    },
  });
}

/** The patterns a rule is read with, each with what makes a match of it count. */
function readingsOf({ pattern, cssPattern, shortPattern, shortCounts = isWrittenAsClass, counts = () => true }) {
  const readings = [];
  if (pattern) readings.push({ pattern, counts: cssPattern ? (match, where) => !where.isCss && counts(match, where) : counts });
  if (cssPattern) readings.push({ pattern: cssPattern, counts: (match, where) => where.isCss && counts(match, where) });
  if (shortPattern) readings.push({ pattern: shortPattern, counts: shortCounts });
  return readings;
}

const { paths, skip, ignore, light } = parseArgs(process.argv.slice(2));
const rules = RULES.filter((r) => !skip.has(r.id) && (light || !r.light));
const findings = [];

const files = [];
for (const root of paths) {
  for (const file of walk(root)) {
    const shown = relative(process.cwd(), file);
    if (ignore.some((part) => part && shown.includes(part))) continue;
    const source = readFileSync(file, "utf8");
    files.push({ shown, source, ...readSource(source, extname(file)) });
  }
}

// A class a stylesheet here defines is the app's own, whatever it starts with. They are gathered before any file is read.
for (const { text, kinds } of files) {
  for (const { 1: name, index } of text.matchAll(/\.icon-([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)(?![\w-])/g)) if (kinds[index] === STYLE) ownIconClasses.add(name);
}

for (const page of files) {
  const { shown, source, text, kinds, comments } = page;
  const starts = lineStarts(text);
  const lines = text.split("\n");
  const silenced = silencedLines(source, comments, lines, starts);
  const whereIs = placesOf(page);
  const faults = [];
  const report = (line, column, id, said) => faults.push({ line, text: `${shown}:${line + 1}:${column + 1}  ${id}  ${said}` });
  // Only what is somewhere in the file is looked for on each of its lines, which is what keeps a run short.
  const readings = rules.flatMap((rule) => readingsOf(rule).filter(({ pattern }) => text.search(pattern) >= 0).map((reading) => ({ rule, ...reading })));
  lines.forEach((line, index) => {
    if (readings.length === 0 || silenced.has(index)) return;
    for (const { rule, pattern, counts } of readings) {
      for (const match of line.matchAll(pattern)) {
        const where = whereIs(starts[index] + match.index);
        if (!counts(match, where)) continue;
        // A rule that needs more than a pattern says what is wrong itself, or that nothing is.
        const said = rule.check ? rule.check(match, where) : `"${match[0]}": ${rule.fix}`;
        if (said !== undefined) report(index, match.index, rule.id, said);
      }
    }
  });
  for (const rule of rules) {
    for (const [at, name] of rule.find?.(page) ?? []) {
      const line = lineAt(starts, at);
      if (!silenced.has(line)) report(line, at - starts[line], rule.id, rule.say(name));
    }
  }
  findings.push(...faults.sort((a, b) => a.line - b.line).map((fault) => fault.text));
}

if (findings.length) {
  console.error(findings.join("\n"));
  console.error(
    `\nbruhs-theme-lint: ${findings.length} value(s) outside the Bruhs vocabulary. ` +
      `Fix them, or mark a deliberate exception with a "${IGNORE_MARK}" comment saying why.`,
  );
  process.exit(1);
}
console.log(`bruhs-theme-lint: clean (${rules.map((r) => r.id).join(", ")})`);
