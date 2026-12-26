/**
 * The native rules of the Bruhs theme, for SwiftUI and AppKit: what `bruhs-theme-lint-native` checks, and what an app's
 * own lint can add its rules to. Plain JavaScript, so an installed copy runs it as it is.
 *
 * A rule is a pattern and the fix to write. `codeOnly` leaves comments alone, `skip` names files the rule doesn't read,
 * `decodesEscapes` reads Swift's and JavaScript's \u escapes as the characters they stand for, and `unless` is given what
 * comes before a match and says whether it is right there. A line that carries, or follows, a `bruhs-native-ignore`
 * comment is skipped; the comment says why.
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

/** Whether a mask's bracket is still open. Its gradient is a shape and no color. */
function isInMask(before) {
  return [...before.matchAll(/\.mask\s*(?:\([^(){}]*\)\s*(?=\{))?(?=[({])/g)].some(({ 0: said, index }) => {
    let depth = 0;
    for (const char of before.slice(index + said.length)) {
      if (/[({[]/.test(char)) depth++;
      else if (/[)}\]]/.test(char) && --depth === 0) return false;
    }
    return true;
  });
}

/** System colors change meaning with the user's settings, and iOS-style big titles aren't how Mac windows label themselves. */
export const THEME_RULES = [
  { pattern: /\bBruhsSpinner\b|\bProgressView\(\)/, fix: "use a content-shaped skeleton (BruhsSkeleton) for an unknown wait; keep progress bars for measured progress", codeOnly: true },
  { pattern: /\.accentColor\b|Color\.accentColor/, fix: "use BruhsColor.accent; the system accent changes with the user's setting" },
  { pattern: /\bColor\.(red|orange|yellow|green|mint|teal|cyan|blue|indigo|purple|pink|brown|gray|black|white)\b/, fix: "use a BruhsColor role, or a BruhsPalette token for data colors" },
  { pattern: /\.(foregroundStyle|foregroundColor|tint|fill|background)\(\.(red|orange|yellow|green|blue|purple|pink|gray)\)/, fix: "use a BruhsColor role, or a BruhsPalette token for data colors" },
  { pattern: /NSColor\.system(Red|Orange|Yellow|Green|Blue|Purple|Pink|Teal|Indigo|Brown|Gray|Mint|Cyan)\b/, fix: "use BruhsPalette or a BruhsColor role" },
  { pattern: /\.font\(\.largeTitle/, fix: "Mac windows show their title in the toolbar; drop the in-content large title" },
  // The files that define type roles, the package's and an app's own, name the system's sizes.
  { pattern: /\.font\(\.(system\(size|title|title2|title3|headline|subheadline|body|callout|footnote|caption|caption2)\b/, fix: "use a BruhsType style, adding a role to the app's own if the scale lacks it", skip: ["Type.swift", "Theme.swift"] },
  { pattern: /\b(?:Linear|Radial|Angular|Elliptical|Mesh|NS)Gradient\(|\.(?:linear|radial|angular|conic|elliptical)Gradient\(|\b(?:BruhsColor|BruhsPalette|Color)\.\w+\.gradient\b|\(\.\w+\.gradient\)/, fix: "fill with one flat color, a BruhsColor role", codeOnly: true, unless: isInMask },
  { pattern: /\.shadow\((?:color|radius):/, fix: "show an edge with a hairline or a step of tone; the system draws a window's shadow", codeOnly: true },
  // What the system draws as a picture. A key's sign, such as ⌘, is type.
  { pattern: /\p{Emoji_Presentation}|\p{Extended_Pictographic}\u{FE0F}|(?=[\u{1F300}-\u{1FAFF}])\p{Extended_Pictographic}/u, fix: "use a symbol: an emoji takes no color and looks different on every system", codeOnly: true, decodesEscapes: true },
  { pattern: /\b(?:Button\(|addButton\(withTitle:\s*)"(?:OK|Okay|Submit|Yes|No|Confirm|Proceed|Go|Click Here)"/i, fix: 'name what the button does, such as "Delete Snapshot", or "Close" where it only closes', codeOnly: true },
];

/**
 * Checked on code lines only: comments may use dashes. Bullets, middle dots, the en, em, figure and horizontal-bar
 * dashes, hyphenation points and bullet operators, written as characters or as escapes.
 */
export const SEPARATORS = {
  pattern: /[•·—–‒―‧∙]/,
  fix: 'show the parts as separate views, a BruhsBadge or a sentence; write ranges with "to" and leave a missing value empty',
  codeOnly: true,
  decodesEscapes: true,
};

const isComment = (line) => /^\s*(\/\/|\/\*|\*|\{\/\*)/.test(line);

/** Swift's `\u{2012}` and JavaScript's `‒` and `\u{2012}` escapes, as the characters they stand for. */
const decodeEscapes = (line) =>
  line
    .replace(/\\u\{([0-9a-fA-F]{1,6})\}/g, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)));

/** Every file under `dir` with the extension, except the generated tokens, which no rule is about. */
export function* filesWith(dir, extension) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* filesWith(full, extension);
    else if (entry.name.endsWith(extension) && entry.name !== "BruhsTokens.swift") yield full;
  }
}

/** Every Swift file under `dir`. */
export const swiftFiles = (dir) => filesWith(dir, ".swift");

/** Each place in the file that breaks a rule, as `file:line  "match": fix`, the file relative to where it runs. */
export function lintFile(file, rules) {
  const findings = [];
  const lines = readFileSync(file, "utf8").split("\n");
  const name = path.basename(file);
  lines.forEach((line, i) => {
    if (line.includes("bruhs-native-ignore") || lines[i - 1]?.includes("bruhs-native-ignore")) return;
    for (const rule of rules) {
      const skip = rule.skip === undefined ? [] : Array.isArray(rule.skip) ? rule.skip : [rule.skip];
      if (skip.includes(name)) continue;
      if (rule.codeOnly && isComment(line)) continue;
      const said = rule.decodesEscapes ? decodeEscapes(line) : line;
      // Enough lines above for a modifier with a few views in it.
      const above = rule.unless ? `${lines.slice(Math.max(0, i - 12), i).join("\n")}\n` : "";
      const every = new RegExp(rule.pattern, `${rule.pattern.flags.replace("g", "")}g`);
      const match = [...said.matchAll(every)].find(({ index }) => !rule.unless?.(above + said.slice(0, index)));
      if (match) findings.push(`${path.relative(process.cwd(), file)}:${i + 1}  "${match[0]}": ${rule.fix}`);
    }
  });
  return findings;
}
