/**
 * The rules of `bruhs-theme-lint` for a plain interface: no glow and no blended color, no emoji where an icon goes, no
 * label above a heading, a button that names its action, and no marks that stand in for layout. Each is written as the
 * rules in lint.mjs are. What needs a person to judge, such as whether a live dot is live, is in the guide alone.
 */
import { SIGNAL_NAME, SIGNAL_VARIABLE } from "./lint-colors.mjs";
import { PATTERN, readSource, STRING, STYLE, TEXT } from "./lint-source.mjs";

/** Where the bracket that `from` is just past closes. */
function closing(text, from, open = "(", close = ")") {
  let depth = 1;
  for (let at = from; at < text.length; at++) {
    if (text[at] === open) depth++;
    else if (text[at] === close && --depth === 0) return at;
  }
  return text.length;
}

/** The parts of a list at its own commas, and not at those inside a function. */
function parts(list) {
  const out = [];
  let from = 0;
  for (let at = 0; at < list.length; at++) {
    if (list[at] === "(") at = closing(list, at + 1);
    else if (list[at] === ",") {
      out.push(list.slice(from, at));
      from = at + 1;
    }
  }
  return [...out, list.slice(from)].map((part) => part.trim()).filter(Boolean);
}

/** The words of a value at its own spaces, each function whole. */
function words(value) {
  const out = [];
  let word = "";
  for (let at = 0; at < value.length; at++) {
    if (/\s/.test(value[at])) {
      if (word) out.push(word);
      word = "";
      continue;
    }
    const end = value[at] === "(" ? closing(value, at + 1) : at;
    word += value.slice(at, end + 1);
    at = end;
  }
  return word ? [...out, word] : out;
}

/** A place in a gradient: a length, a share, an angle, or a sum or a variable that stands for one. */
const PLACE = /^(?:[-+]?[\d.]+(?:[a-z]+|%)?|(?:calc|min|max|clamp)\(.*\))$/s;
const isNothing = (color) => /^transparent$|\/\s*0(?:%|\.0+)?\s*\)$|^#(?:[\da-f]{3}0|[\da-f]{6}00)$/i.test(color);

/** Whether one color's end and the next one's start are the same place, give or take the pixel that smooths an edge. */
function isEdge(end, start) {
  if (end === undefined || start === undefined) return false;
  if (end === start || /^0(?:[a-z]+|%)?$/.test(start)) return true;
  const [one, other] = [end, start].map((place) => place.match(/^([-+]?[\d.]+)([a-z]*|%)$/));
  if (one && other) return one[2] === other[2] && other[2] !== "%" && Number(other[1]) - Number(one[1]) <= 1;
  // `calc(var(--dot) + 0.5px)` after `var(--dot)`.
  const added = start.match(/^calc\((.*)\s\+\s([\d.]+)px\)$/s);
  return added !== null && added[1].trim() === end && Number(added[2]) <= 1;
}

/**
 * Whether a gradient, by what is in its brackets, blends one color into another. Bands, dots and stripes have hard
 * edges, so they are drawings. A neutral that fades to nothing keeps words readable over a picture. Both pass.
 */
function isBlend(inside) {
  const stops = [];
  for (const [index, part] of parts(inside).entries()) {
    const said = words(part);
    // Where a variable comes after a color it is that color's place, and before any other word it is the color.
    const color = said.find((word) => !PLACE.test(word));
    if (color === undefined) continue;
    // The first part may be a direction or a shape instead, which starts with a word no color does.
    if (index === 0 && (/^(?:to|from|at|in|circle|ellipse|closest-|farthest-)/.test(color) || said.includes("at"))) continue;
    const places = said.filter((word) => word !== color);
    stops.push({ color, start: places[0], end: places.at(-1) });
  }
  const blends = stops.some((stop, index) => {
    const next = stops[index + 1];
    return next !== undefined && next.color !== stop.color && !isEdge(stop.end, next.start);
  });
  if (!blends) return false;
  return stops.some(({ color }) => SIGNAL_VARIABLE.test(color)) || !stops.some(({ color }) => isNothing(color));
}

/** The same for Tailwind's classes, by the stops written beside the gradient's own class. */
function isBlendOfClasses(classes) {
  const stops = [...classes.matchAll(/(?<![\w-])(from|via|to)-([^\s"'`]+)/g)].map(([, place, value]) => ({ place, value })).filter(({ value }) => !/^\[?[\d.]+%\]?$/.test(value));
  if (stops.length === 0) return false;
  if (stops.some(({ value }) => SIGNAL_NAME.test(value) || SIGNAL_VARIABLE.test(value))) return true;
  // With no first or no last color, Tailwind has it start from nothing or end in it.
  const isFade = !stops.some(({ place }) => place === "from") || !stops.some(({ place }) => place === "to") || stops.some(({ value }) => value === "transparent" || /\/0$/.test(value));
  return !isFade && new Set(stops.map(({ value }) => value)).size > 1;
}

/** Whether a shadow has a layer that spreads evenly all round and is soft: a glow. A ring has no blur. */
function isGlow(value) {
  return parts(value).some((layer) => {
    const [x, y, blur] = words(layer).filter((word) => /^-?(?:\d|\.\d)/.test(word)).map(parseFloat);
    return x === 0 && y === 0 && blur > 0;
  });
}

/** What a property is given: in a class with brackets, in CSS, and in a script. */
function valueAt(text, at) {
  const from = text.indexOf(":", at) + 1;
  if (text[at - 1] === "[") return text.slice(from, closing(text, from, "[", "]")).replace(/_/g, " ");
  const rest = text.slice(from);
  const quoted = rest.match(/^\s*(["'`])([^"'`]*)\1/);
  if (quoted) return quoted[2];
  // A list of steps, or a choice between two: every string in it.
  const list = rest.match(/^\s*\[/);
  const either = list ? rest.slice(0, closing(rest, list[0].length, "[", "]")) : rest.match(/^[^;{}"'`,]*\?(?:[^;{}"'`,]|(["'`])[^"'`]*\1)*/)?.[0];
  if (either) return [...either.matchAll(/(["'`])([^"'`]*)\1/g)].map((match) => match[2]).join(", ");
  return rest.match(/^[^;{}"'`<>]*/)[0];
}

/** The class list a match is in, or the string or line around it where no class attribute is. */
const listAt = (match, where) => where.classes ?? (where.kind === STRING ? where.said : match.input);

const FLAT = "Bruhs is flat; use a role such as bg-surface-card, or a tone";
const glow = {
  id: "glow",
  // A gradient that blends a color, a soft shadow with no offset, and a blurred blob of color. The `shadow` rule has the
  // drop shadows, and a `shadow-[…]` with blur, which would be said twice.
  pattern: new RegExp(
    [
      "(?<![\\w-])(?<utility>-?bg-(?:linear|gradient-to|radial|conic)(?![a-z])[^\\s\"'`]*)",
      "(?<![\\w-])(?<gradient>(?:linear|radial|conic)-gradient\\()",
      "(?<![\\w-])(?<cast>(?:box-shadow|boxShadow|text-shadow|textShadow|--(?:inset-|text-|drop-)?shadow-[\\w-]+)\\s*:)",
      "(?<![\\w-])(?<drop>drop-shadow\\()",
      "(?<![\\w-])(?:inset-shadow-\\[|shadow-\\[inset_)(?<inner>[^\\]\\s]+)\\]",
      "(?<bloom>--shadow-bloom(?![\\w-])|(?<![\\w-])shadow-bloom(?![\\w-]))",
      "(?<![\\w-])(?<blur>blur-(?:md|lg|xl|2xl|3xl|\\[(?:length:)?(?<by>[\\d.]+)(?<unit>px|rem)\\]))(?![\\w-])",
    ].join("|"),
    "g",
  ),
  check: (match, where) => {
    const { utility, gradient, cast, drop, inner, bloom, blur, by, unit } = match.groups;
    const { text, at, kind } = where;
    if (kind === TEXT || kind === PATTERN) return undefined;
    const said = `"${match[0].replace(/[\s:(]+$/, "")}"`;
    if (bloom) return `${said}: the theme's glow is gone; focus has its ring, and the choice made has bg-selection`;
    if (utility) {
      // The stops are in its own brackets, or in classes beside it.
      const own = utility.match(/-\[(.*)\]/)?.[1].replace(/_/g, " ") ?? "";
      return isBlend(own) || isBlendOfClasses(listAt(match, where)) ? `${said}: a gradient of color; ${FLAT}` : undefined;
    }
    if (gradient) {
      const inside = text.slice(at + gradient.length, closing(text, at + gradient.length));
      // A mask is a shape and no color. Its property is what the declaration, or the class, starts with.
      const before = text.slice(Math.max(0, at - 400), at).split(where.inClass ? /[\s"'`]/ : /[;{}]/).at(-1);
      return !/mask/i.test(before) && isBlend(where.inClass ? inside.replace(/_/g, " ") : inside) ? `${said}: a gradient of color; ${FLAT}` : undefined;
    }
    if (blur) {
      const isWide = by === undefined || Number(by) * (unit === "rem" ? 16 : 1) >= 12;
      const isColored = [...listAt(match, where).matchAll(/(?<![\w-])bg-([^\s"'`]+)/g)].some(([, value]) => SIGNAL_NAME.test(value) || SIGNAL_VARIABLE.test(value) || /^(?:linear|gradient|radial|conic)-/.test(value));
      return isWide && isColored ? `${said}: a blurred blob of color is a glow; ${FLAT}` : undefined;
    }
    const value = cast ? valueAt(text, at) : drop ? text.slice(at + drop.length, closing(text, at + drop.length)) : inner.replace(/_/g, " ");
    return isGlow(value) ? `${said}: a soft shadow with no offset is a glow; use inset-ring for an edge, or a step of tone` : undefined;
  },
};

/** The icon for an emoji people reach for. Any other is sent to the list of them all. */
const EMOJI_ICONS = {
  "🚀": "rocket",
  "🔥": "fire",
  "✨": "sparkle",
  "⭐": "star",
  "❤": "heart",
  "🎉": "confetti",
  "✅": "check-circle",
  "✔": "check",
  "❌": "x-circle",
  "✖": "x",
  "⚠": "warning",
  "🚫": "prohibit",
  "ℹ": "info",
  "❓": "question",
  "💡": "lightbulb",
  "⚡": "lightning",
  "🔒": "lock",
  "🔑": "key",
  "🛡": "shield",
  "⚙": "gear",
  "🔧": "wrench",
  "🔍": "magnifying-glass",
  "🔔": "bell",
  "📈": "chart-line-up",
  "📊": "chart-bar",
  "💰": "money",
  "💳": "credit-card",
  "🛒": "shopping-cart",
  "📦": "package",
  "📁": "folder",
  "📂": "folder-open",
  "📄": "file-text",
  "📝": "note-pencil",
  "✏": "pencil-simple",
  "🗑": "trash",
  "📎": "paperclip",
  "🔗": "link-simple",
  "📷": "camera",
  "🎵": "music-note",
  "▶": "play",
  "📅": "calendar-blank",
  "⏰": "alarm",
  "⏱": "timer",
  "✉": "envelope-simple",
  "📧": "envelope-simple",
  "💬": "chat-circle",
  "📞": "phone",
  "👤": "user",
  "👥": "users",
  "👋": "hand-waving",
  "🏠": "house",
  "🌍": "globe",
  "📍": "map-pin",
  "🌙": "moon",
  "☀": "sun",
  "🎯": "target",
  "🏆": "trophy",
  "🎁": "gift",
  "🤖": "robot",
};

/** Whether the code before a place gives it to something named emoji: one, or a list, a map or a choice of them. */
function isNamedEmoji(text, at) {
  const before = text.slice(Math.max(0, at - 2000), at);
  const name = [...before.matchAll(/emoji\w*["']?\s*(?::[^=;{}\n]*=(?![=>])|[:=](?!=))\s*/gi)].at(-1);
  if (!name) return false;
  let depth = 0;
  for (const char of before.slice(name.index + name[0].length)) {
    if (/[([{]/.test(char)) depth++;
    else if (/[)\]}]/.test(char) && --depth < 0) return false;
    else if (depth === 0 && /[,;\n]/.test(char)) return false;
  }
  return true;
}

const emoji = {
  id: "emoji",
  // What a system draws as a picture: by itself, because the character after it asks for one, or because no font has it as
  // type, as with 🗑. ⌘, ✓ and ™ are type.
  pattern: /\p{Regional_Indicator}{2}|[\d#*]\u{FE0F}\u{20E3}|(?:\p{Emoji_Presentation}|\p{Extended_Pictographic}\u{FE0F}|(?=[\u{1F300}-\u{1FAFF}])\p{Extended_Pictographic})(?:[\p{Emoji_Modifier}\u{FE0F}]|\u{200D}\p{Extended_Pictographic})*/gu,
  // Text to share or to send may hold one, and says so in its name.
  counts: (_, where) => where.kind !== PATTERN && !(where.kind === STRING && isNamedEmoji(where.text, where.at)),
  check: ([whole]) => {
    const name = EMOJI_ICONS[whole.replace(/\u{FE0F}/gu, "")];
    return `"${whole}": an emoji looks different on every system and takes no color; use an icon: ${name ? `icon-${name}` : "find one at design.bruhs.dev/icons"}`;
  },
};

/** The markup in a page: its own, and that of each string that holds some. A string's is read where it is written. */
function* markupOf({ text, tags, strings }) {
  yield { text, tags, from: 0 };
  let end = 0;
  for (const [from, to] of strings) {
    if (from < end || !/<[a-z][^<>]*>/i.test(text.slice(from, to))) continue;
    end = to;
    const inner = readSource(text.slice(from, to), ".svelte");
    yield { text: inner.text, tags: inner.tags, from };
  }
}

const hasClass = (written, names) => new RegExp(`(?<![\\w-])(?:${names})(?![\\w-])`).test(written);
/** Whether classes set a line in spaced capitals, which is an eyebrow whatever it is called. */
const isSpacedCapitals = (classes) => hasClass(classes, "uppercase") && /(?<![\w-])tracking-(?:wide(?:r|st)?(?![\w-])|\[(?:0?\.\d*[1-9]|[1-9]))/.test(classes);

/** Whether an element looks like a label of the heading after it. A way to other pages, a drawing in text and a badge in a corner aren't. */
function isLabel({ name, written }) {
  if (/^(?:nav|pre|ul|ol)$/i.test(name) || hasClass(written, "absolute|fixed|sr-only|float-(?:left|right|start|end)")) return false;
  // The two that say so by themselves are found by their classes.
  if (hasClass(written, "text-eyebrow") || isSpacedCapitals(written)) return false;
  // A link back is small too. One drawn as a badge is a label that leads somewhere.
  return hasClass(written, /^(?:a|button)$/i.test(name) ? "badge|uppercase" : "badge|text-label-sm|text-code-sm|text-button-sm|uppercase");
}

/** Every small label that stands right above a heading: closed just before it, in the same column. */
function labelsAboveHeadings(page) {
  const found = [];
  for (const { text, tags, from: offset } of markupOf(page)) {
    const open = [];
    // The element that closed last, while nothing has come after it.
    let last;
    for (const { name, from, to, closes, itself } of tags) {
      if (closes) {
        const nearest = open.findLastIndex((element) => element.name === name);
        last = nearest < 0 ? undefined : { ...open[nearest], end: to };
        if (nearest >= 0) open.length = nearest;
        continue;
      }
      const written = text.slice(from, to);
      const parent = open.at(-1)?.written ?? "";
      const isRow = hasClass(parent, "flex|inline-flex|grid-cols-(?:\\d+|\\[[^\\s\"'`]+)|grid-flow-col") && !hasClass(parent, "flex-col");
      if (last && /^h[1-6]$/i.test(name) && !isRow && /^[\s})]*$/.test(text.slice(last.end, from)) && isLabel(last)) found.push([offset + last.from, last.name]);
      last = undefined;
      if (!itself) open.push({ name, from, written });
    }
  }
  return found;
}

const NOTHING_ABOVE = "nothing stands above a heading; delete it, or put what it says in the heading or in a line under it";
const eyebrow = {
  id: "eyebrow",
  pattern: /(?<![\w-])(?:(?<role>text-eyebrow)|(?<declared>text-transform|textTransform)\s*:\s*["']?uppercase|(?<caps>uppercase))(?![\w-])/g,
  check: (match, where) => {
    const { role, declared, caps } = match.groups;
    if (role) return `"${role}": the theme has no such role; ${NOTHING_ABOVE}. A label on its own is text-label-sm`;
    const isDrawn = declared
      ? /letter-?spacing["']?\s*:\s*["']?(?:0?\.\d*[1-9]|[1-9])/i.test(where.text.slice(where.text.lastIndexOf("{", where.at), where.at + where.text.slice(where.at).search(/\}|$/)))
      : caps && where.kind !== TEXT && where.kind !== PATTERN && isSpacedCapitals(listAt(match, where));
    return isDrawn ? `"${match[0]}": spaced capitals are an eyebrow label; ${NOTHING_ABOVE}. A label on its own is text-label-sm in sentence case` : undefined;
  },
  find: labelsAboveHeadings,
  say: (name) => `"<${name}>": a small label right above a heading; ${NOTHING_ABOVE}`,
};

/** Only adjacent, literal text. A live region or an expression can change after the first render. */
const repeatedCopy = {
  id: "repeated-copy",
  find(page) {
    const found = [];
    const plain = (line) => line.trim().replace(/\s+/g, " ").replace(/\.$/, "").toLowerCase();
    for (const { text, tags, from: offset } of markupOf(page)) {
      for (let i = 0; i + 3 < tags.length; i++) {
        const heading = tags[i];
        if (heading.closes || heading.itself || !/^h[1-6]$/.test(heading.name)) continue;
        const end = tags[i + 1], paragraph = tags[i + 2], close = tags[i + 3];
        if (!end.closes || end.name !== heading.name || text.slice(end.to, paragraph.from).trim()) continue;
        if (paragraph.name !== "p" || paragraph.closes || paragraph.itself || close.name !== "p" || !close.closes) continue;
        const attributes = text.slice(heading.from, heading.to) + text.slice(paragraph.from, paragraph.to);
        if (/\b(?:hidden|sr-only|aria-live|role)\b/.test(attributes)) continue;
        const title = plain(text.slice(heading.to, end.from));
        if (title && !/[{}<>]/.test(title) && title === plain(text.slice(paragraph.to, close.from))) found.push([offset + paragraph.from, "p"]);
      }
    }
    return found;
  },
  say: () => "The paragraph repeats its heading. Delete it or explain what the reader needs next.",
};

/** What a button says when it doesn't say what it does. "Continue" leads to the next step, so it is a true name. */
const VAGUE = new Set(["submit", "ok", "okay", "yes", "no", "confirm", "proceed", "go", "click here", "click me", "press here", "tap here"]);

/** Whether a button is one of a set of choices or turns something on: its label is an answer, such as Yes, and no action. */
const isChoice = (name, written) => /(?<![\w-])(?:aria-(?:pressed|checked|selected)|role\s*=\s*\{?["'](?:radio|option|tab|switch))/.test(written) || /(?:radio|toggle)button$/i.test(name);

/** Every button whose whole label is one of those. One with an expression in its label is left to a person. */
function vagueButtons(page) {
  const found = [];
  const judge = (at, label) => {
    const said = label.replace(/&nbsp;|\s+/g, " ").trim().replace(/[\s.!?…]+$/, "");
    if (VAGUE.has(said.toLowerCase())) found.push([at, said]);
  };
  for (const { text, tags, from: offset } of markupOf(page)) {
    for (const [index, { name, from, to, closes, itself }] of tags.entries()) {
      if (closes) continue;
      const written = text.slice(from, to);
      if (/^input$/i.test(name) && /(?<![\w-])type\s*=\s*\{?["'](?:submit|button)["']/i.test(written)) judge(offset + from, written.match(/(?<![\w-])value\s*=\s*\{?["']([^"']*)["']/i)?.[1] ?? "");
      const isButton = /button$/i.test(name) || (/^(?:a|link)$/i.test(name) && hasClass(written, "btn"));
      if (!isButton || itself || isChoice(name, written)) continue;
      const end = tags.slice(index + 1).find((tag) => tag.closes && tag.name === name)?.from;
      if (end === undefined) continue;
      const label = text.slice(to, end).replace(/<[^>]*>/g, " ").replace(/\{\s*(["'`])([^"'`{}]*)\1\s*\}/g, "$2");
      if (!label.includes("{")) judge(offset + from, label);
    }
  }
  return found;
}

const button = {
  id: "button",
  find: vagueButtons,
  say: (label) => `"${label}": name what the button does, such as Send invite or Delete 3 files`,
};

/** What to write in place of each mark, and of the ones that are drawn as an icon. */
const GLYPH_ICONS = { "❤": "heart", "♥": "heart", "⚙": "gear", "✉": "envelope-simple", "☀": "sun", "✏": "pencil-simple", "✓": "check", "✔": "check", "✕": "x", "✖": "x", "✗": "x", "✘": "x", "★": "star-fill", "☆": "star", "●": "circle-fill", "○": "circle", "▶": "play", "►": "play", "▸": "caret-right", "▾": "caret-down", "▼": "caret-down", "▲": "caret-up", "☰": "list", "⋮": "dots-three-vertical", "⋯": "dots-three", "⚠": "warning", "→": "arrow-right", "➜": "arrow-right", "➔": "arrow-right", "←": "arrow-left", "↑": "arrow-up", "↓": "arrow-down", "↗": "arrow-up-right" };
const MARKS = [
  [/[—–‒―]/, 'use a comma or a full stop, "to" in a range, and "None" for an empty cell'],
  [/[•·‣∙‧◦]/, "set the parts apart with a gap, a label or a list"],
  [/…/, "say what is happening in words, or let truncate cut the text"],
  [/[¶§†‡※]/, "leave it out"],
];
/** The same marks where a page writes them by name. */
const ENTITIES = { mdash: "—", ndash: "–", horbar: "―", bull: "•", middot: "·", hellip: "…", rarr: "→", larr: "←", uarr: "↑", darr: "↓", check: "✓", star: "☆", starf: "★", para: "¶", sect: "§", dagger: "†", Dagger: "‡" };
/** The mark itself, however it is written. */
function markIn(written) {
  const [, name, hex, number] = written.match(/^&(?:([a-z]+)|#x([\da-f]+)|#(\d+));$/i) ?? [];
  if (name) return ENTITIES[name];
  return hex || number ? String.fromCodePoint(hex ? Number.parseInt(hex, 16) : Number(number)) : written;
}

/** Elements that show keys and code, where a mark is what is meant. */
const SHOWS_CODE = ["kbd", "code", "pre", "samp", "script", "style"];

/** Whether a place in markup is inside one of the named elements. */
function isInside(tags, at, names) {
  let depth = 0;
  for (const tag of tags) {
    if (tag.from >= at) break;
    if (names.includes(tag.name.toLowerCase()) && !tag.itself) depth += tag.closes ? -1 : 1;
  }
  return depth > 0;
}

/** Whether a string is something said, with a word in it, and not a sign, an address, a path or a list of classes. */
function isSaying(said) {
  // What a template fills in is a word too.
  const words = said.replace(/\$\{[^{}]*\}/g, "name").trim();
  return /\p{L}{3}/u.test(words) && !/^(?:https?:|[./#]|--)|[{}]$/.test(words);
}

/** Whether a string in code is what an element shows, as in `<td>{price ?? "—"}</td>`. */
function isShown({ text, kinds, tags }, from) {
  const inBraces = text.slice(Math.max(0, from - 200), from).match(/\{(?:(?!=>)[^{}<])*$/);
  if (!inBraces) return false;
  const before = from - inBraces[0].length - 1;
  return (kinds[before] === TEXT || /[>}]/.test(text[before] ?? "")) && !isInside(tags, from, SHOWS_CODE);
}

/** Whether a mark is in words a person reads: the text of a page, what an attribute says, or a sentence in code. */
function isRead(page, at, [from, to]) {
  if (page.kinds[at] === TEXT) return !isInside(page.tags, at, SHOWS_CODE);
  return page.kinds[at] === STRING && (isSaying(page.text.slice(from, to)) || isShown(page, from));
}

const character = {
  id: "character",
  pattern: new RegExp(`[—–‒―•‣∙‧◦…¶§†‡※${Object.keys(GLYPH_ICONS).join("")}]|(?<!\\p{L})·|·(?!\\p{L})|&(?:${Object.keys(ENTITIES).join("|")}|#\\d{2,6}|#[xX][\\da-fA-F]{2,5});`, "gu"),
  counts: ([mark], where) => {
    // The same sign drawn as a picture is the `emoji` rule's.
    if (where.text[where.at + mark.length] === "\u{FE0F}" || where.inClass) return false;
    if (where.kind !== STRING || !/<\/?[a-z][^<>]*>/i.test(where.said)) return isRead(where, where.at, where.string);
    // Markup in a string: what the mark is there, and what is around it.
    const inner = readSource(where.said, ".svelte");
    const at = where.at - where.string[0];
    return isRead(inner, at, inner.strings.findLast(([start, end]) => at >= start && at < end) ?? [at, at]);
  },
  check: ([written]) => {
    const mark = markIn(written);
    const fix = GLYPH_ICONS[mark] ? `a sign drawn from the font; use icon-${GLYPH_ICONS[mark]}, or leave it out` : MARKS.find(([marks]) => marks.test(mark))?.[1];
    // Any other character may be written by its number.
    return fix && `"${written}": ${fix}`;
  },
};

export const PLAIN_RULES = [glow, emoji, eyebrow, repeatedCopy, button, character];
