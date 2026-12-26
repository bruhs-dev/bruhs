/**
 * What each character of a source file is, for `bruhs-theme-lint`: code, a comment, a string, text a person reads, a tag
 * or a stylesheet. The same word means another thing in each. `rounded` is a class in a string, a name in code and plain
 * English in a paragraph, and a slash with a star opens a comment in code and says "any picture" in `accept="image/*"`.
 *
 * It is no parser. It knows where strings, comments, templates, regular expressions, tags and `<style>` begin and end in
 * every language an app is written in, and where it can't tell it takes the reading that ends soonest, so that one
 * mistake costs a line and not the rest of the file.
 */

/** What a character can be. */
export const CODE = 0;
export const COMMENT = 1;
export const STRING = 2;
export const TEXT = 3;
export const TAG = 4;
export const STYLE = 5;
export const PATTERN = 6;

/** Languages that are markup from their first line. In all but HTML and Vue, braces in the markup hold code. */
const MARKUP = new Set([".astro", ".html", ".svelte", ".vue", ".mdx"]);
const BRACES = new Set([".astro", ".svelte", ".mdx"]);
/** Languages where an element can be written in the middle of code. */
const ELEMENTS_IN_CODE = new Set([".tsx", ".jsx", ".js", ".astro", ".mdx"]);

/** Elements with no closing tag. */
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
/** Words a value follows, so that a slash after one starts a regular expression and a < starts an element. */
const BEFORE_A_VALUE = new Set(["return", "typeof", "case", "do", "else", "in", "of", "default", "yield", "await", "void", "delete", "throw", "new", "instanceof"]);

/** Runs of characters that start nothing in a template, a tag and a text, taken in one step. */
const IN_TEMPLATE = /[^`$\\]+/y;
const IN_TAG = /[^"'`{/>]+/y;
const IN_TEXT = /[^<{`]+/y;

/**
 * Reads a file.
 *
 * - `text`: the file with its comments blanked, line for line.
 * - `kinds`: one of the numbers above for each character. A string's quotes belong to the code or the tag around it.
 * - `comments`: where each comment begins and ends, with the braces around a comment in markup.
 * - `strings`: where each string's contents begin and end, in the order they begin. A template's is one, code and all.
 * - `tags`: each tag of real markup, with its name, where it begins and ends, and whether it closes.
 */
export function readSource(source, extension) {
  const kinds = new Uint8Array(source.length);
  const comments = [];
  const strings = [];
  const tags = [];
  const braces = BRACES.has(extension);
  // Off in the script part of a file whose elements are all in its markup.
  let elementsInCode = ELEMENTS_IN_CODE.has(extension);
  let at = 0;

  /** Takes everything up to `end` as one kind. */
  const take = (kind, end) => {
    kinds.fill(kind, at, end);
    at = end;
  };
  /** Takes one character, and with it every one after it that `run` says is the same. */
  const takeRun = (kind, run, end) => {
    run.lastIndex = at + 1;
    take(kind, Math.min(end, run.test(source) ? run.lastIndex : at + 1));
  };
  const comment = (end) => {
    comments.push([at, end]);
    take(COMMENT, end);
  };
  /** Where `mark` next is, and past it, or `end` where it isn't. */
  const past = (mark, from, end) => {
    const found = source.indexOf(mark, from);
    return found < 0 || found + mark.length > end ? end : found + mark.length;
  };

  /** A string in code. It ends on its line, so an apostrophe with no partner opens nothing. */
  function string(end) {
    const quote = source[at++];
    let close = at;
    while (close < end && source[close] !== quote && source[close] !== "\n") close += source[close] === "\\" ? 2 : 1;
    if (close >= end || source[close] !== quote) return;
    strings.push([at, close]);
    take(STRING, close);
    at++;
  }

  /** An attribute's value in quotes, over as many lines as it takes. In Svelte, braces in it hold code. */
  function attribute(end) {
    const quote = source[at++];
    const close = source.indexOf(quote, at);
    if (close < 0 || close >= end) return;
    const whole = [at, close];
    strings.push(whole);
    if (extension === ".svelte") {
      while (at < end && source[at] !== quote) {
        if (source[at] === "{") {
          at++;
          code(end, true);
        } else take(STRING, at + 1);
      }
      whole[1] = at;
    } else take(STRING, close);
    at++;
  }

  function template(end) {
    const whole = [++at, end];
    strings.push(whole);
    while (at < end && source[at] !== "`") {
      if (source[at] === "$" && source[at + 1] === "{") {
        at += 2;
        code(end, true);
      } else if (source[at] === "\\") take(STRING, Math.min(end, at + 2));
      else takeRun(STRING, IN_TEMPLATE, end);
    }
    whole[1] = at;
    at++;
  }

  /** A regular expression ends on its line. A slash with no partner there divides. */
  function pattern(end) {
    let inClass = false;
    for (let close = at + 1; close < end && source[close] !== "\n"; close++) {
      const char = source[close];
      if (char === "\\") close++;
      else if (char === "[") inClass = true;
      else if (char === "]") inClass = false;
      else if (char === "/" && !inClass) return take(PATTERN, close + 1);
    }
    at++;
  }

  /** Whether a < in code, where a value is due, opens an element, and not the types of an arrow function. */
  function isElement() {
    const [, name] = source.slice(at, at + 80).match(/^<([A-Za-z_$][\w$.:-]*|(?=>))/) ?? [];
    if (name === undefined || /^<\w+\s*(?:,|extends\b)/.test(source.slice(at, at + 80))) return false;
    // It has to end somewhere: with a closing tag, or in itself.
    return VOID.has(name) || source.includes(`</${name}`, at) || source.includes("/>", at);
  }

  /** Code, up to `end` or, inside braces, past the brace that closes them. */
  function code(end, inBraces = false) {
    const word = /[\w$]+/y;
    const space = /\s+/y;
    let depth = 0;
    // Whether what was just read is a value: after one, a slash divides and a < compares.
    let value = false;
    while (at < end) {
      const char = source[at];
      space.lastIndex = at;
      if (char <= " " && space.test(source)) at = space.lastIndex;
      else if (char === "/" && source[at + 1] === "/") comment(Math.min(end, past("\n", at, source.length + 1) - 1));
      else if (char === "/" && source[at + 1] === "*") comment(past("*/", at + 2, end));
      else if (char === '"' || char === "'") {
        string(end);
        value = true;
      } else if (char === "`") {
        template(end);
        value = true;
      } else if (char === "/" && !value) {
        pattern(end);
        value = true;
      } else if (char === "<" && !value && elementsInCode && isElement()) {
        markup(end, true);
        value = true;
      } else if (char === "}" && inBraces && depth === 0) return void at++;
      else {
        word.lastIndex = at;
        const [found] = word.exec(source) ?? [];
        if (found) value = !BEFORE_A_VALUE.has(found) || source[at - 1] === ".";
        else {
          if (char === "{") depth++;
          if (char === "}") depth--;
          value = char === ")" || char === "]" || char === "}";
        }
        at += found?.length ?? 1;
      }
    }
  }

  /** A stylesheet. A star after a slash inside a string or an address opens no comment. */
  function style(end) {
    const mark = /\/\*|"(?:[^"\\\n]|\\[\s\S])*"|'(?:[^'\\\n]|\\[\s\S])*'|url\([^)"'\n]*\)/g;
    while (at < end) {
      mark.lastIndex = at;
      const found = mark.exec(source);
      if (!found || found.index >= end) return take(STYLE, end);
      take(STYLE, found.index);
      if (found[0] === "/*") comment(past("*/", at + 2, end));
      else take(STYLE, Math.min(end, mark.lastIndex));
    }
  }

  /** One tag, from its < past its >. */
  function tag(end) {
    const from = at;
    const [opening, slash, name] = source.slice(at, at + 200).match(/^<(\/?)([\w$.:-]*)/);
    take(TAG, at + opening.length);
    while (at < end && source[at] !== ">") {
      const char = source[at];
      if (char === '"' || char === "'") attribute(end);
      else if (char === "`") template(end);
      else if (char === "{" && (braces || elementsInCode)) {
        at++;
        code(end, true);
      } else if (char === "/" && source[at + 1] === "*") comment(past("*/", at + 2, end));
      else if (char === "/" && source[at + 1] === "/" && elementsInCode && /\s/.test(source[at - 1])) comment(Math.min(end, past("\n", at, source.length + 1) - 1));
      else takeRun(TAG, IN_TAG, end);
    }
    const closes = slash === "/";
    const itself = source[at - 1] === "/" || source[from + 1] === "!" || (!closes && VOID.has(name.toLowerCase()));
    if (at < end) take(TAG, at + 1);
    const read = { name, from, to: at, closes, itself };
    tags.push(read);
    return read;
  }

  /** Code beside markup, where no element can be written. */
  function script(end) {
    const before = elementsInCode;
    elementsInCode = false;
    code(end);
    elementsInCode = before;
  }

  /** Markup, up to `end` or, for an element in code, past the tag that closes it. */
  function markup(end, one = false) {
    const open = [];
    while (at < end) {
      const char = source[at];
      if (char === "<" && source.startsWith("<!--", at)) comment(past("-->", at + 4, end));
      else if (char === "<" && /[A-Za-z/>!]/.test(source[at + 1] ?? "")) {
        const { name, closes, itself } = tag(end);
        if (closes) {
          const nearest = open.lastIndexOf(name);
          if (nearest >= 0) open.length = nearest;
        } else if (!itself && source[at - 1] === ">") {
          const close = name === "style" || name === "script" ? source.indexOf(`</${name}`, at) : -1;
          const inner = close < 0 || close > end ? end : close;
          if (name === "style") style(inner);
          if (name === "script") script(inner);
          open.push(name);
        }
        if (one && open.length === 0) return;
      } else if (char === "{" && (braces || one)) {
        // A comment in markup is code in braces with nothing else in it, and the braces are part of it.
        const said = source.slice(at, end).match(/^\{\s*\/\*[\s\S]*?\*\/\s*\}/);
        if (said) comment(at + said[0].length);
        else {
          at++;
          // Svelte's {#if}, {:else}, {/if} and {@html}: the slash of one opens no regular expression.
          if (/[#:/@]/.test(source[at] ?? "")) at++;
          code(end, true);
        }
      } else if (char === "`" && extension === ".mdx" && !one) take(PATTERN, source.startsWith("```", at) ? past("```", at + 3, end) : Math.min(past("`", at + 1, end), past("\n", at, end)));
      else takeRun(TEXT, IN_TEXT, end);
    }
  }

  if (source.startsWith("#!")) comment(past("\n", 0, source.length));
  if (extension === ".css") style(source.length);
  else if (MARKUP.has(extension)) {
    const front = extension === ".astro" && source.match(/^\s*---\r?\n[\s\S]*?\n---/);
    if (front) script(front[0].length);
    markup(source.length);
  } else code(source.length);
  strings.sort((a, b) => a[0] - b[0]);
  tags.sort((a, b) => a.from - b.from);
  return { text: withoutComments(source, comments), kinds, comments, strings, tags };
}

/** The same text with its comments blanked, line for line: a rule then reads what a file says, not what it mentions. */
function withoutComments(source, comments) {
  let text = "";
  let from = 0;
  for (const [start, end] of comments) {
    text += source.slice(from, start) + source.slice(start, end).replace(/[^\n]/g, " ");
    from = end;
  }
  return text + source.slice(from);
}
