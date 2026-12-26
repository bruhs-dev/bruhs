import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const read = (name: string): string => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
const guide = read("AGENTS.md");
/** The guide's files beside AGENTS.md, each a subject few pages need. */
const SIDE = ["script", "type-details", "native-apps", "dither", "pixel-art", "brand-assets"];
const side = (name: string): string => read(`guide/${name}.md`);
/** Everything the guide says, in one string. */
const whole = [guide, ...SIDE.map(side)].join("\n");

/** What a recipe says while its colours are tuned for dark alone. The docs site shows such a recipe in a dark island. */
const DARK_ONLY = "This recipe is dark-only until it becomes a class.";
const RAW_NEUTRAL = /(?:longan|rambutan)-\d{2,3}|(?<![\w-])white(?:\/\d+)?(?![\w-])/;

/** The guide's `###` sections, or its `##` sections where one has no `###`: the unit a recipe's note covers. */
function sections(markdown: string): { title: string; body: string }[] {
  const out: { title: string; body: string }[] = [];
  for (const line of markdown.split("\n")) {
    if (/^#{2,3} /.test(line)) out.push({ title: line.replace(/^#+ /, ""), body: "" });
    else if (out.length) out[out.length - 1].body += `${line}\n`;
  }
  return out;
}

const fenced = (body: string): string[] => [...body.matchAll(/```[^\n]*\n([\s\S]*?)```/g)].flatMap((match) => match[1].split("\n"));

test("no snippet in the guide holds a raw neutral", () => {
  // Every recipe that was tuned for dark is a class now, so nothing in the guide is excused.
  const found: string[] = [];
  for (const { title, body } of sections(whole)) {
    for (const line of fenced(body)) if (RAW_NEUTRAL.test(line)) found.push(`${title}: ${line.trim().slice(0, 90)}`);
  }
  assert.deepEqual(found, []);
});

test("the guide's words name a raw neutral utility only where the palette is the subject", () => {
  // Advice such as "text-rambutan-200 is fine on inline code" sends a reader to a class the linter then flags.
  const utility = /`[^`]*\b(?:bg|text|border|ring|inset-ring|outline|fill|stroke|divide|decoration|accent|caret)-(?:(?:longan|rambutan)-\d{2,3}|white)(?:\/\d+)?[^`]*`/;
  const found: string[] = [];
  for (const { title, body } of sections(whole)) {
    if (title === "Utilities") continue;
    for (const line of body.replace(/```[^\n]*\n[\s\S]*?```/g, "").split("\n")) if (utility.test(line)) found.push(`${title}: ${line.trim().slice(0, 90)}`);
  }
  assert.deepEqual(found, []);
});

test("the guide, the readme and the changelog spell color one way", () => {
  for (const [name, text] of [["AGENTS.md", guide], ...SIDE.map((file) => [`guide/${file}.md`, side(file)] as const), ["README.md", read("README.md")], ["CHANGELOG.md", read("CHANGELOG.md")]] as const) {
    const lines = text.split("\n").flatMap((line, index) => (/colour|\bgrey/i.test(line) ? [`${name}:${index + 1}`] : []));
    assert.deepEqual(lines, []);
  }
});

test("the guide names every type class the theme has, and none it lacks", () => {
  const section = guide.slice(guide.indexOf("## 5. Typography"), guide.indexOf("## 6. Elevation"));
  assert.ok(section.includes("\n### Long text\n"), "section 5 has no Long text");
  const details = side("type-details");
  for (const heading of ["## Characters", "## Italics", "## Joined symbols", "## Inside long text", "## Before the font loads"]) assert.ok(details.includes(`\n${heading}\n`), `type-details.md has no ${heading}`);
  const type = section + details;
  for (const name of ["font-ss01", "font-ss02", "font-ss03", "font-ss04", "font-ss05", "font-ss06", "font-ss07", "font-ss08", "font-ss09", "font-ligatures", "font-ligatures-none", "prose", "prose-sm", "italic", "not-italic"]) {
    assert.ok(type.includes(`\`${name}\``), `the guide's type doesn't name ${name}`);
  }
  for (const named of type.match(/`font-ss\d\d`/g) ?? []) assert.match(named, /^`font-ss0[1-9]`$/, `${named} is not a set the font has`);
  // A stack an app writes for itself ends in the stand-ins, as the theme's do.
  assert.equal(whole.match(/ui-monospace, Menlo, monospace/g), null);
  assert.ok(type.includes("var(--font-fallback)"));
});

/** One part of the guide's type, from its heading to the next: long text is in section 5, the rest in type-details.md. */
function typePart(heading: string): string {
  const part = sections(whole).find((section) => section.title === heading);
  assert.ok(part, `the guide's type has no ${heading}`);
  return part.body;
}

test("the guide says what an extended file costs and which signs never fetch one", () => {
  const characters = typePart("Characters");
  // The weights are the files' own, so the guide can't fall behind them.
  const sizes = ["Argon", "Krypton", "Neon", "Radon", "Xenon"].map((family) => Math.round(statSync(new URL(`../fonts/extended/Monaspace${family}Variable.woff2`, import.meta.url)).size / 1000));
  assert.ok(characters.includes(`${Math.min(...sizes)} to ${Math.max(...sizes)} KB`), `Characters doesn't say an extended file weighs ${Math.min(...sizes)} to ${Math.max(...sizes)} KB`);
  // Everyday marks are in the extended files, and an author should know before one goes into a label.
  assert.match(characters, /check mark/);
  // A sign that can be written as an emoji stays with the system, selector or not.
  assert.match(characters, /warning sign/);
  assert.match(characters, /selector/);
});

test("the guide says which italics take the slant and which stand upright", () => {
  const italics = typePart("Italics");
  // An inline style gets it, since that is how a highlighter asks. A rule in a stylesheet has to ask with the class.
  assert.match(italics, /inline style/);
  assert.match(italics, /`font-style: italic`/);
  assert.match(italics, /stays upright/);
});

test("the guide says what long text leaves alone and what it fixes", () => {
  const text = typePart("Long text") + typePart("Inside long text");
  // A component inside keeps its look: a link or a list with a class, and a pre in a code block.
  assert.match(text, /a class of its own/);
  assert.match(text, /`code-block`/);
  // A code block's ground is the theme's whatever a highlighter or a utility says.
  assert.match(text, /highlighter/);
  // A box that scrolls has to be reachable by the keyboard, and a screen reader has to be able to name it.
  assert.match(text, /`tabindex="0"`/);
  assert.match(text, /`aria-label`/);
});

test("the guide says what has the stand-in and where it is not fitted", () => {
  const before = typePart("Before the font loads");
  // A family class ends in the stand-ins as a role does, so an author need not write the stack out.
  assert.match(before, /`font-krypton`/);
  // Safari fits the width from 17 on, and never the height.
  assert.match(before, /Safari before 17/);
});

test("the readme says whose the fonts are and where their license is", () => {
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  const license = readme.slice(readme.indexOf("## License"));
  // The package is MIT. The fonts in it are not: they are GitHub Next's, under the SIL Open Font License.
  assert.match(license, /SIL Open Font License/);
  // An installed copy has the fonts in dist/fonts alone.
  assert.match(license, /`(?:dist\/)?fonts\/OFL\.txt`/);
});

test("the guide and the readme say the extended fonts need serving too", () => {
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  const adoption = guide.slice(guide.indexOf("## 1. Adoption"), guide.indexOf("## 2. Core philosophy"));
  assert.ok((adoption.match(/extended/g)?.length ?? 0) >= 2, "section 1 doesn't name the extended folder for both ways of hosting");
  assert.ok(readme.includes("extended"), "the readme doesn't name the extended folder");
});

const core: Record<string, string> = JSON.parse(readFileSync(new URL("../src/lib/icons/core.json", import.meta.url), "utf8"));
const own: Record<string, Record<string, string[]>> = JSON.parse(readFileSync(new URL("../src/lib/icons/bruhs.json", import.meta.url), "utf8"));
/** The icons that are Bruhs' alone: the faces and the fruits. */
const alone = Object.keys(own).filter((name) => !(name in core));
/** An icon the compiled bundle holds, with or without a fill cut named: a core icon, a face or a fruit. */
const carried = (name: string): boolean => name in core || alone.includes(name) || name.replace(/-fill$/, "") in core;

test("the guide's icons section describes the classes, and no other set", () => {
  const section = guide.slice(guide.indexOf("## 11. Icons"), guide.indexOf("## 12. "));
  for (const text of ['<span class="icon-copy"></span>', "`icon-<name>`", "`icon-<name>/20`", "`icon-<name>/24`", "`icon-lock-fill`", "Phosphor Icons", "2.1.1", "1,512", "`btn btn-icon`", "`aria-label`", "`@bruhs/theme/icons`", "icon(lock, { fill: true })", "`dist/bruhs.css`", "`bruhs-theme-lint`"]) {
    assert.ok(section.includes(text), `section 11 doesn't have ${text}`);
  }
  // The set it described before, and the markup that went with it.
  assert.doesNotMatch(section, /Heroicons|viewBox|<svg/);
  // A reader copies these, on a page with the compiled bundle too: each is an icon the bundle has.
  const shown = [...section.matchAll(/(?<![\w/.<-])icon-([a-z0-9]+(?:-[a-z0-9]+)*)(?![\w-])/g)].map((match) => match[1]);
  assert.ok(shown.length >= 8, `section 11 shows only ${shown.length} icon classes`);
  for (const name of shown) assert.ok(carried(name), `section 11 shows icon-${name}, which the compiled bundle does not hold`);
  // The subsections a page of the site is built from.
  for (const heading of ["### Whose drawing", "### Sizes", "### Fill", "### Faces and fruits", "### Color and alignment", "### Naming", "### Buttons with only an icon", "### Rules", "### On a canvas", "### Compiled CSS"]) assert.ok(section.includes(`\n${heading}\n`), `section 11 has no ${heading}`);
});

test("the guide lists each core icon with its SF Symbol", () => {
  const section = side("native-apps");
  assert.ok(section.includes("\n## Symbols\n"), "native-apps.md has no Symbols part");
  assert.ok(section.includes("`BruhsSymbol`") && section.includes("Image(systemName: BruhsSymbol.magnifyingGlass)"));
  const rows = [...section.matchAll(/^\| `icon-([a-z0-9-]+)` \| `([a-z0-9.]+)` \|$/gm)].map((match) => [match[1], match[2]]);
  assert.deepEqual(rows, Object.entries(core));
});

test("the guide gives a Mac app the Swift package and the native lint, and a React Native app its tokens", () => {
  const section = side("native-apps");
  for (const heading of ["## The Swift package", "## Tokens", "## Rules", "## Symbols", "## React Native"]) assert.ok(section.includes(`\n${heading}\n`), `native-apps.md has no ${heading}`);
  const swift = readFileSync(new URL("../../swift/Package.swift", import.meta.url), "utf8");
  const product = swift.match(/\.library\(name: "(\w+)"/)?.[1];
  assert.equal(product, "BruhsTheme");
  for (const text of ["`packages/swift`", '.product(name: "BruhsTheme", package: "swift")', "@_exported import BruhsTheme", "BruhsFonts.register(folder:", "BruhsType.scale", "`BruhsSidePanel`", "`BruhsScroller`", "`BruhsSkeleton`", "`BruhsBadge`", "bruhs-theme-lint-native", "@bruhs/theme/lint-native"]) assert.ok(section.includes(text), `native-apps.md lacks ${text}`);
  // Every public piece the guide names is one the package declares.
  const sources = readdirSync(new URL("../../swift/Sources/BruhsTheme/", import.meta.url)).map((file) => readFileSync(new URL(`../../swift/Sources/BruhsTheme/${file}`, import.meta.url), "utf8")).join("\n");
  for (const name of ["BruhsFonts", "BruhsType", "BruhsBadge", "BruhsSidePanel", "BruhsScroller", "BruhsSkeleton", "bruhsWell", "bruhsScrollers", "bruhsSoft"]) assert.match(sources, new RegExp(`public (?:enum|struct|final class|func|static var) ${name}\\b`), name);
  const native = sections(section).find((part) => part.title === "React Native")?.body ?? "";
  for (const text of ["bruhs-theme-tokens react-native", "--check", "`palette`", "`roles`", "`radius`", "`motion`", "`fonts`", "`darkContrast`", "palette-ts"]) assert.ok(native.includes(text), `the React Native part lacks ${text}`);
  // The package ships web fonts, which a native app can't load: the part says where the files come from instead.
  assert.match(native, /OTF or TTF/);
  assert.doesNotMatch(native, /Monaspace file for each family/);
});

test("the 0.10.0 entry tells an app on 0.9.0 to write its brand files once more, and what the brand fixes are", () => {
  const changelog = readFileSync(new URL("../CHANGELOG.md", import.meta.url), "utf8");
  const entry = changelog.slice(changelog.indexOf("## 0.10.0"), changelog.indexOf("## 0.9.0"));
  const changed = entry.slice(entry.indexOf("### Changed"), entry.indexOf("### Fixed"));
  assert.match(changed, /bruhs-theme-brand --check/);
  assert.match(changed, /once/);
  const fixed = entry.slice(entry.indexOf("### Fixed"));
  assert.match(fixed, /cut.short/);
  assert.match(fixed, /flag/);
});

test("the readme and the changelog say what icons the package brings", () => {
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  assert.match(readme, /- \*\*Icons:\*\* /);
  assert.ok(readme.includes("`icon-copy`") && readme.includes("Phosphor"));
  // Phosphor is MIT, and its notice travels with the table.
  assert.ok(readme.slice(readme.indexOf("## License")).includes("`src/lib/icons/LICENSE-phosphor.txt`"));
  const changelog = readFileSync(new URL("../CHANGELOG.md", import.meta.url), "utf8");
  const entry = changelog.slice(changelog.indexOf("## 0.7.0"), changelog.indexOf("## 0.6.0"));
  for (const text of ["`icon-<name>`", "`@bruhs/theme/icons`", "`BruhsSymbol`", "`icon-unknown`", "`icon-set`", "Phosphor"]) assert.ok(entry.includes(text), `the 0.7.0 entry doesn't have ${text}`);
});

test("the 0.7.0 entry tells an app that took the old guide's icon set what changes for it", () => {
  const changelog = read("CHANGELOG.md");
  const entry = changelog.slice(changelog.indexOf("## 0.7.0"), changelog.indexOf("## 0.6.0"));
  // 0.6.0's guide said to use Heroicons. An app that did fails `bruhs-theme-lint` on 0.7.0, so that is a change, and
  // the entry may not say icons change nothing.
  const changed = entry.slice(entry.indexOf("### Changed"));
  assert.match(changed, /The guide names one icon set/);
  assert.ok(changed.includes("Heroicons") && changed.includes("`icon-set`"), "the changes don't say what happens to an app on Heroicons");
  assert.doesNotMatch(entry, /change nothing until an app writes one/);
});

test("every example in the guide writes an icon as a class, and names a core icon", () => {
  // A placeholder for an inline SVG says to paste a drawing in, which is what the Icons section says not to do.
  assert.deepEqual(guide.match(/<svg\b[^>]*>\s*<!-- icon -->\s*<\/svg>/g) ?? [], []);
  // A page on the compiled bundle has the core icons, the faces and the fruits, and no others.
  // A file name such as icon-192.png, which the brand assets write, is not a class.
  const shown = [...guide.matchAll(/(?<![\w/.<-])icon-([a-z0-9]+(?:-[a-z0-9]+)*)(?![\w-]|\.png)/g)].map((match) => match[1]).filter((name) => !["only", "set", "unknown"].includes(name));
  assert.ok(shown.length >= 60, `the guide shows only ${shown.length} icon classes`);
  for (const name of shown) assert.ok(carried(name), `the guide shows icon-${name}, which the compiled bundle does not hold`);
  // The patterns that show an icon show one that is there.
  const patterns = guide.slice(guide.indexOf("## 10. Component patterns"), guide.indexOf("## 11. Icons"));
  for (const written of ['<span class="icon-magnifying-glass"></span>', '<span class="icon-x"></span>', '<span class="icon-link-simple"></span>', '<span class="icon-warning size-3.5"></span>']) assert.ok(patterns.includes(written), `section 10 has no ${written}`);
});

test("the guide says of icons only what the classes do", () => {
  const icons = guide.slice(guide.indexOf("## 11. Icons"), guide.indexOf("## 12."));
  // In forced colors an icon gives its color up for the one the system gives the text. "Keeps its color" was untrue.
  assert.doesNotMatch(icons, /keeps its color in forced colors/);
  assert.match(icons, /In forced colors an icon takes the color the system gives the text around it/);
  // A class of the app's own named like an icon would draw one, so the prefix is the theme's and the guide says so.
  assert.match(icons, /`icon-` is the theme's prefix/);
  // An icon in a pseudo-element is a use the design names, and the class supports.
  assert.match(icons, /`before:icon-check`/);
  // The compiled stylesheet has the three sizes of each core icon and not the fill cut.
  assert.match(icons.slice(icons.indexOf("### Compiled CSS")), /without the fill cut/);
  // Sizes between the three are written all over the apps, so the rule elsewhere in the guide can't forbid them.
  assert.doesNotMatch(guide, /Keep icons at their native sizes/);
});

test("the readme says what the compiled stylesheet holds of icons, and what the linter checks of them", () => {
  const readme = read("README.md");
  assert.match(readme, /`bruhs\.css` holds the 47 core icons, the seven faces and the nine fruits/);
  assert.match(readme, /Bruhs' own drawings/);
  const lint = readme.slice(readme.indexOf("### Lint"), readme.indexOf("### Mascot geometry"));
  assert.ok(lint.includes("Lucide") && lint.includes("Heroicons") && /names no icon/.test(lint), "the lint paragraph leaves the icon rules out");
});

test("the 0.7.0 entry warns that a class named for an icon now draws one", () => {
  const changelog = read("CHANGELOG.md");
  const entry = changelog.slice(changelog.indexOf("## 0.7.0"), changelog.indexOf("## 0.6.0"));
  assert.match(entry.slice(entry.indexOf("### Changed")), /`icon-` is the theme's prefix/);
  // The sixteen names of Bruhs' own are new names too: an app's class called icon-bruh or icon-lychee now draws one.
  const prefix = entry.slice(entry.indexOf("**`icon-` is the theme's prefix.**"));
  const line = prefix.slice(0, prefix.indexOf("\n"));
  assert.ok(line.includes("`icon-bruh`") && line.includes("`icon-lychee`"), "the entry doesn't warn of the faces' and the fruits' names");
  assert.doesNotMatch(entry, /keeps its color in forced colors/);
});

test("the guide says whose drawing an icon is, and by what rules Bruhs draws its own", () => {
  const section = guide.slice(guide.indexOf("## 11. Icons"), guide.indexOf("## 12. "));
  const whose = section.slice(section.indexOf("### Whose drawing"), section.indexOf("### Sizes"));
  // As the tables stand: every core icon is Bruhs' own at 16, 20 and 24. If one goes back to Phosphor, the guide says which.
  const ours = Object.keys(core).filter((name) => ["16", "20", "24"].every((size) => own[name]?.[size]));
  assert.equal(ours.length, Object.keys(core).length, "a core icon is Phosphor's at some size, and the guide must name it");
  assert.match(whose, /The 47 core icons are Bruhs' own drawings/);
  // The rules a reader can see in them: one weight at every size, edges on the pixel grid, flat ends.
  for (const text of ["1.5px", "16, 20 and 24", "pixel grid", "flat"]) assert.ok(whose.includes(text), `Whose drawing doesn't have ${text}`);
  // Phosphor draws every other icon, and its size picks its cut.
  assert.match(whose, /Phosphor draws every other icon/);
  const sizes = section.slice(section.indexOf("### Sizes"), section.indexOf("### Fill"));
  assert.ok(sizes.includes("Bold") && sizes.includes("Regular"), "Sizes doesn't say which cut of Phosphor's each size draws");
  assert.match(sizes, /A drawing of Bruhs' own/);
  // A fill cut is Phosphor's, apart from the one Bruhs drew.
  const fill = section.slice(section.indexOf("### Fill"), section.indexOf("### Faces and fruits"));
  assert.match(fill, /The lock's fill cut is Bruhs' own/);
});

test("the guide names the faces and the fruits, and says what they lack", () => {
  const section = guide.slice(guide.indexOf("## 11. Icons"), guide.indexOf("## 12. "));
  const part = section.slice(section.indexOf("### Faces and fruits"), section.indexOf("### Color and alignment"));
  assert.equal(alone.length, 16);
  for (const name of alone) assert.ok(part.includes(`\`icon-${name}\``), `Faces and fruits doesn't name icon-${name}`);
  // Neither has a fill cut or an SF Symbol, and the canvas module does not carry them.
  assert.match(part, /no fill cut/);
  assert.match(part, /no SF Symbol/);
  // A face holds at any size: the guide shows one at 40px.
  assert.ok(part.includes('<span class="icon-bruh-asleep/24 size-10 text-fg-tertiary"></span>'), "the guide doesn't show a face at 40px");
  // The compiled stylesheet holds them beside the core icons.
  assert.match(section.slice(section.indexOf("### Compiled CSS")), /the core icons, the faces and the fruits at 16, 20 and 24, without the fill cut/);
  // A name of an app's own that is one of these now draws an icon.
  assert.match(section.slice(section.indexOf("### Rules"), section.indexOf("### On a canvas")), /`icon-bruh`/);
});

test("the 0.7.0 entry says which icons are Bruhs' own drawings", () => {
  const changelog = read("CHANGELOG.md");
  const entry = changelog.slice(changelog.indexOf("## 0.7.0"), changelog.indexOf("## 0.6.0"));
  const added = entry.slice(entry.indexOf("### Added"), entry.indexOf("### Changed"));
  assert.match(added, /\*\*Bruhs' own drawings\.\*\*/);
  assert.match(added, /\*\*The Bruh's faces and the nine fruits\.\*\*/);
  for (const name of alone) assert.ok(added.includes(`\`icon-${name}\``), `the entry doesn't name icon-${name}`);
  assert.ok(added.includes("1.5px") && added.includes("no fill cut"));
});

test("the guide names the four pairs, how each takes a duration, and that they stand still with reduced motion", () => {
  const motion = guide.slice(guide.indexOf("## 7. Motion"), guide.indexOf("## 8. Spacing"));
  assert.match(motion, /^### Enter and leave$/m);
  for (const name of ["fade", "rise", "drop", "pop"]) for (const way of ["in", "out"]) assert.ok(motion.includes("`animate-" + name + "-" + way + "`"), `animate-${name}-${way}`);
  assert.ok(motion.includes("`animate-fade-in duration-bloom`"), "no example of a duration beside an animation");
  assert.ok(motion.includes("`data-leaving:animate-fade-out`"), "no word on something an app removes");
  assert.match(motion, /With reduced motion,? no named animation runs/);
  // The old rule told an author to wrap motion by hand. A named animation needs no wrapping.
  assert.doesNotMatch(motion, /Wrap decorative motion in `motion-safe:` variants\.$/m);
});

test("the guide names the tones, their four variables, and where the ink may be used", () => {
  const start = guide.indexOf("### Tones");
  assert.ok(start > guide.indexOf("### Roles") && start < guide.indexOf("### Appearance"), "Tones sits after Roles and before Appearance");
  const tonesText = guide.slice(start, guide.indexOf("### Appearance"));
  for (const name of ["lychee", "persimmon", "durian", "pandan", "blueberry", "mangosteen", "dragonfruit", "accent", "normal", "warning", "critical"]) assert.ok(tonesText.includes("`tone-" + name + "`"), `tone-${name}`);
  for (const variable of ["--tone-soft", "--tone-soft-text", "--tone-ink", "--tone-ring"]) assert.ok(tonesText.includes("`" + variable + "`"), variable);
  // Each meaning says which fruit it is, as the token file does.
  for (const [meaning, fruit] of [["accent", "persimmon"], ["normal", "pandan"], ["warning", "durian"], ["critical", "lychee"]]) assert.match(tonesText, new RegExp("\\| `tone-" + meaning + "` \\| `tone-" + fruit + "` \\|"));
  assert.match(tonesText, /Put words on a soft fill in the soft text\./);
  assert.ok(tonesText.includes("bg-(--tone-soft)") && tonesText.includes("text-(--tone-soft-text)"), "no example of an app's own surface");
  // What is inside a toned element takes its tone, and tone-none takes it away again.
  assert.ok(tonesText.includes("`tone-none`"), "the guide does not name tone-none");
  assert.match(tonesText, /inside/, "the guide does not say a tone reaches what is inside it");
  // A tone follows the island it is drawn in, wherever its class sits, and reads no role.
  assert.match(tonesText, /island/);
  assert.match(tonesText, /does not move a tone|not a role/);
});

test("badge and link are classes in the guide, with no badge recipe left", () => {
  assert.match(guide, /^### 10\.11 Badge$/m);
  assert.match(guide, /^### 10\.12 Link$/m);
  for (const old of ["Soft badge", "Outline badge", "Badge with icon"]) assert.doesNotMatch(guide, new RegExp(`^### 10\\.\\d+ ${old}$`, "m"), old);
  const badge = sections(guide).find((section) => section.title === "10.11 Badge")?.body ?? "";
  assert.equal(badge.includes(DARK_ONLY), false);
  for (const text of ['class="badge"', 'class="badge tone-pandan"', "badge-outline", "size-3.5", "`pl-1`", "`pr-1`"]) assert.ok(badge.includes(text), `10.11 lacks ${text}`);
  const link = sections(guide).find((section) => section.title === "10.12 Link")?.body ?? "";
  for (const text of ['class="link"', "link-quiet", "tone-"]) assert.ok(link.includes(text), `10.12 lacks ${text}`);
  // The tones' own section now says which components take one.
  const tonesText = guide.slice(guide.indexOf("### Tones"), guide.indexOf("### Appearance"));
  assert.ok(tonesText.includes("`badge`") && tonesText.includes("`link`"));
});

test("the form controls are classes in the guide, and no recipe is left that only works in dark", () => {
  for (const title of ["10.13 Field", "10.14 Select", "10.15 Checkbox", "10.16 Radio", "10.17 Toggle"]) assert.match(guide, new RegExp(`^### ${title.replace(".", "\\.")}$`, "m"), title);
  assert.equal(guide.includes(DARK_ONLY), false, "a recipe still says it is dark-only");
  const body = (title: string): string => sections(guide).find((section) => section.title === title)?.body ?? "";
  for (const text of ['class="field"', "field-help", "field-error", "aria-describedby"]) assert.ok(body("10.13 Field").includes(text), `10.13 lacks ${text}`);
  assert.ok(body("10.14 Select").includes('<span class="select">') && body("10.14 Select").includes("select-sm"));
  for (const text of ['class="checkbox"', 'class="choice"', "data-indeterminate"]) assert.ok(body("10.15 Checkbox").includes(text), `10.15 lacks ${text}`);
  assert.ok(body("10.16 Radio").includes('class="radio"'));
  assert.ok(body("10.17 Toggle").includes('role="switch"') && body("10.17 Toggle").includes('class="toggle"'));
  assert.ok(body("10.2 Text input and textarea").includes("input-sm"));
});

test("the guide says what the theme does under a finger, and no longer sizes a control by the window's width", () => {
  assert.equal(guide.includes("size-5 sm:size-4"), false, "the guide still sizes a choice control by the window");
  assert.equal(guide.includes("w-11 sm:w-9"), false, "the guide still sizes a toggle by the window");
  const body = sections(guide).find((section) => section.title === "Under a finger")?.body ?? "";
  assert.ok(body, "the guide has no section on sizes under a finger");
  // Each kind the theme sizes, and what it does to it.
  for (const text of ["`btn`", "`btn-icon`", "`menu-item`", "`segmented`", "`choice`", "`input`", "`select`", "`input-sm`", "`checkbox`", "`radio`", "`toggle`", "44px", "48px", "20px", "44 by 24"]) assert.ok(body.includes(text), `the section lacks ${text}`);
  // A control of an app's own still needs its size written, and by the pointer.
  assert.ok(body.includes("pointer-coarse:min-h-11"));
  // Stacked buttons: how far a small one's room reaches.
  assert.match(body, /8px/);
});

test("the guide tells the row that is the choice made from the one the pointer or the keys are on", () => {
  const body = sections(guide).find((section) => section.title === "10.5 Menu, listbox and command palette")?.body ?? "";
  for (const text of ["`aria-selected`", "`aria-pressed`", "`aria-checked`", "`aria-current`", "`data-selected`", "`data-highlighted`", "selection tint", 'aria-checked="true"']) assert.ok(body.includes(text), `10.5 lacks ${text}`);
  assert.match(body, /"false"/, "10.5 does not say an attribute that says false marks nothing");
  assert.match(body, /`disabled`/, "10.5 does not say a disabled button is a disabled row");
});

test("the readme names the classes, the tones and the animations the package brings", () => {
  const readme = read("README.md");
  const classes = readme.match(/^- \*\*Component classes:\*\* (.*)$/m)?.[1] ?? "";
  for (const name of ["btn", "input", "field", "select", "checkbox", "radio", "toggle", "choice", "badge", "link", "menu-item"]) assert.ok(classes.includes(`\`${name}\``), `the readme's classes lack ${name}`);
  assert.match(classes, /finger|touch/, "the readme doesn't say the classes size themselves on a touch screen");
  const tones = readme.match(/^- \*\*Tones:\*\* (.*)$/m)?.[1] ?? "";
  assert.ok(tones.includes("`tone-pandan`") && tones.includes("`tone-critical`"), "the readme has no line on tones");
  const animations = readme.match(/^- \*\*Animations:\*\* (.*)$/m)?.[1] ?? "";
  assert.ok(animations.includes("`animate-fade-in`") && /reduced motion|less motion/.test(animations), "the readme has no line on the named animations");
  const lint = readme.slice(readme.indexOf("### Lint"));
  assert.match(lint, /recipe/, "the readme doesn't say the linter names the class for an old recipe");
  assert.match(lint, /animation/, "the readme doesn't say the linter reports an animation");
});

test("the 0.8.0 entry reads as one entry: what was added, what changed, and what an app does about each", () => {
  const changelog = read("CHANGELOG.md");
  const entry = changelog.slice(changelog.indexOf("## 0.8.0"), changelog.indexOf("## 0.7.0"));
  const [added, changed] = [entry.slice(entry.indexOf("### Added"), entry.indexOf("### Changed")), entry.slice(entry.indexOf("### Changed"))];
  const lines = (part: string) => part.split("\n").filter((line) => line.startsWith("- **"));
  const at = (part: string, text: string) => lines(part).findIndex((line) => line.includes(text));
  // Added: the stylesheet without the components, the animations, the tones, the classes, then the linter's rules.
  const order = ["`styles/base.css`", "`animate-fade-in`", "`tone-lychee`", "`badge`", "`link`", "`field`", "`select`", "`checkbox`", "`choice`", "`input-sm`", "`recipe`", "`animation`"].map((text) => at(added, `**${text}`) >= 0 ? at(added, `**${text}`) : at(added, text));
  assert.ok(order.every((index) => index >= 0), `a part is missing from Added: ${order.join(", ")}`);
  assert.deepEqual(order, order.toSorted((a, b) => a - b), "Added is out of order");
  // Every class, tone and animation is named where it was added.
  for (const name of ["badge", "badge-outline", "link", "link-quiet", "field", "field-help", "field-error", "input-sm", "select", "select-sm", "checkbox", "radio", "toggle", "choice"]) assert.ok(added.includes(`\`${name}\``), `Added lacks ${name}`);
  for (const name of ["lychee", "persimmon", "durian", "pandan", "blueberry", "mangosteen", "dragonfruit", "accent", "normal", "warning", "critical"]) assert.ok(added.includes(`\`tone-${name}\``), `Added lacks tone-${name}`);
  for (const name of ["fade", "rise", "drop", "pop"]) assert.ok(added.includes(`\`animate-${name}-in\``), `Added lacks animate-${name}-in`);
  // Changed: where the tokens are, chosen rows, disabled rows, sizes under a finger, the recipes, the names.
  const moved = ["The tokens are in `styles/base.css`", "chosen row", "disabled button", "Under a finger", "recipes", "names are the theme's", "`animate-fade-in` and the other seven"].map((text) => at(changed, text));
  assert.ok(moved.every((index) => index >= 0), `a part is missing from Changed: ${moved.join(", ")}`);
  assert.deepEqual(moved, moved.toSorted((a, b) => a - b), "Changed is out of order");
  // What an app that changes nothing gets: the same look, and a larger stylesheet. It says by how much.
  const lead = entry.slice(0, entry.indexOf("### Added"));
  assert.match(lead, /renders as it did on 0\.7\.0/);
  assert.match(lead, /\d+ KB/, "the entry doesn't say how much larger a stylesheet is");
});

test("the guide's sizes and promises are the ones the stylesheet keeps", () => {
  const body = (title: string): string => sections(guide).find((section) => section.title === title)?.body ?? "";
  // What stands in a row of controls is one of two heights. Section 8 names every class of each, and what sets a
  // padded thing back to the page's left edge.
  const [usual, small = ""] = body("Two control heights").split("The small size is");
  assert.match(usual, /40px/);
  assert.match(small, /^ 32px/);
  for (const name of ["btn", "btn-icon", "input", "select", "segmented"]) assert.ok(usual.includes(`\`${name}\``), `40px lacks ${name}`);
  for (const name of ["btn-sm", "btn-sm btn-icon", "input-sm", "select-sm"]) assert.ok(small.includes(`\`${name}\``), `32px lacks ${name}`);
  // Each is a least height, so the utility someone reaches for first does nothing.
  assert.match(small, /`h-8` does not shorten it/);
  assert.match(body("10.1 Buttons"), /40px tall, and `btn-sm` is 32px\./);
  for (const text of ["`-mx-3`", "`-ml-1.5`", "`px-3` over `p-6`"]) assert.ok(body("One left edge").includes(text), `One left edge lacks ${text}`);
  // With a mouse a choice ends at its words. Under a finger it is the whole row.
  assert.doesNotMatch(body("10.15 Checkbox"), /A press anywhere on the row/);
  assert.match(body("10.15 Checkbox"), /Under a finger/);
  // The theme's script shows a marked box partly chosen. Without it, a script of the app's own does.
  assert.doesNotMatch(body("10.15 Checkbox"), /so the script can find it/);
  assert.match(body("10.15 Checkbox"), /theme's script/);
  // A radio is wrong as a group, and the group is where the mark goes.
  assert.ok(body("10.16 Radio").includes('role="radiogroup"') && body("10.16 Radio").includes('aria-invalid="true"'));
  // An icon in a link takes its own margin.
  assert.ok(body("10.12 Link").includes("`ml-1`") && body("10.12 Link").includes("`mr-1`"));
  // A badge in a row that can be highlighted or chosen.
  assert.match(body("10.11 Badge"), /row/);
  // A choice control has no room of its own under a finger.
  assert.doesNotMatch(body("Under a finger"), /takes room around it as a button does/);
  assert.match(body("Under a finger"), /`choice`/);
  // What an entrance leaves behind, and what moves with an element that moves.
  assert.match(body("Enter and leave"), /fixed/);
});

test("the guide's own markup starts on one left edge, since a page is built by copying it", () => {
  const markup = [...whole.matchAll(/```html\n([\s\S]*?)```/g)].map((match) => match[1]);
  const having = (pattern: RegExp) => markup.filter((block) => pattern.test(block));
  const tables = having(/<table class="table/);
  assert.ok(tables.length >= 3, `only ${tables.length} tables were read`);
  for (const block of tables) assert.match(block, /<div class="-mx-3 overflow-x-auto"[^>]*>\s*<table class="table/, block);
  for (const block of having(/class="breadcrumb/)) assert.match(block, /<nav aria-label="Breadcrumb" class="-ml-1\.5">/, block);
  // A list on a page. One in a sidebar, a menu or a sheet stands in that thing's own padding.
  for (const block of having(/class="list-row"/)) assert.match(block, /<ul role="list" class="-mx-3 /, block);
  // The first page: 12px less than `p-6 md:p-8` puts the menu's icon over the words, and from lg the name over the
  // sidebar's, which stand 12px into its `p-3`.
  const first = markup.find((block) => block.includes("<!doctype html>")) ?? "";
  assert.match(first, /<header class="[^"]*\bpx-3 md:px-5 lg:px-6">/);
  assert.match(first, /<main [^>]*class="[^"]*\bp-6 outline-none md:p-8">/);
  assert.match(first, /<nav class="sidebar [^"]*\bp-3 lg:flex"/);
  // `not-sr-only` takes a button's padding off, and the way past the header is read by whoever it shows for.
  assert.match(first, /<a href="#content" class="[^"]*\bfocus:px-3"/);
});

const bodyOf = (title: string): string => sections(guide).find((section) => section.title === title)?.body ?? "";
const titled = (title: string): RegExp => new RegExp(`^### ${title.replace(".", "\\.")}$`, "m");
const readme = read("README.md");
const entry080 = ((changelog: string) => changelog.slice(changelog.indexOf("## 0.8.0"), changelog.indexOf("## 0.7.0")))(read("CHANGELOG.md"));
const added080 = entry080.slice(entry080.indexOf("### Added"), entry080.indexOf("### Changed"));
const changed080 = entry080.slice(entry080.indexOf("### Changed"));
const readmeClasses = readme.match(/^- \*\*Component classes:\*\* (.*)$/m)?.[1] ?? "";

test("the component patterns are numbered in order, and every number the guide gives is a section it has", () => {
  const titles = [...guide.matchAll(/^### (10\.\d+) (.+)$/gm)].map((match) => [match[1], match[2]]);
  assert.deepEqual(titles.map(([number]) => number), titles.map((_, index) => `10.${index + 1}`), "section 10's numbers skip or repeat");
  const have = new Set([...guide.matchAll(/^#{2,3} (\d+(?:\.\d+)?)\.? /gm)].map((match) => match[1]));
  const told = [...(whole + readme).matchAll(/\bsections? (\d+(?:\.\d+)?)/g)].map((match) => match[1]);
  assert.ok(told.length > 20, `only ${told.length} numbers were read`);
  assert.deepEqual(told.filter((number) => !have.has(number)), []);
});

test("tabs, breadcrumb and disclosure are classes in the guide, after the form controls", () => {
  for (const title of ["10.18 Tabs", "10.19 Breadcrumb", "10.20 Disclosure"]) assert.match(guide, titled(title), title);
  for (const text of ['class="tabs"', 'role="tablist"', 'class="tab"', 'role="tab"', "aria-controls", 'aria-selected="true"', 'tabindex="-1"', 'role="tabpanel"', "hidden", 'aria-current="page"', "`segmented`"]) assert.ok(bodyOf("10.18 Tabs").includes(text), `10.18 lacks ${text}`);
  for (const text of ['class="breadcrumb"', 'aria-label="Breadcrumb"', 'role="list"', 'aria-current="page"', "15rem"]) assert.ok(bodyOf("10.19 Breadcrumb").includes(text), `10.19 lacks ${text}`);
  for (const text of ['class="disclosure"', 'class="disclosure-group"', 'name="', "<details", "<summary>"]) assert.ok(bodyOf("10.20 Disclosure").includes(text), `10.20 lacks ${text}`);
});

test("the guide says what a tab, a disclosure and a breadcrumb do under a finger", () => {
  for (const text of ["`tab`", "`disclosure`", "`breadcrumb`"]) assert.ok(bodyOf("Under a finger").includes(text), `the section lacks ${text}`);
});

test("the readme and the changelog name tabs, breadcrumb and disclosure", () => {
  for (const name of ["tabs", "tab", "breadcrumb", "disclosure"]) assert.ok(readmeClasses.includes(`\`${name}\``), `the readme's classes lack ${name}`);
  const lines = added080.split("\n").filter((line) => line.startsWith("- **"));
  const at = (text: string): number => lines.findIndex((line) => line.startsWith(`- **${text}`));
  // After the form classes and before the linter's rules, in the order they were built.
  const order = ["`input-sm`", "`tabs` and `tab`", "`breadcrumb`", "`disclosure` and `disclosure-group`", "`recipe`"].map(at);
  assert.ok(order.every((index) => index >= 0), `a part is missing from Added: ${order.join(", ")}`);
  assert.deepEqual(order, order.toSorted((a, b) => a - b), "Added is out of order");
  // Each name is the theme's now, which an app with a class of its own by that name must hear.
  const names = changed080.split("\n").find((line) => line.includes("names are the theme's")) ?? "";
  for (const name of ["tabs", "tab", "breadcrumb", "disclosure", "disclosure-group"]) assert.ok(names.includes(`\`${name}\``), `Changed does not say ${name} is the theme's`);
});

test("the table is a class in the guide, and sorting stays the app's", () => {
  assert.match(guide, titled("10.21 Table"));
  const body = bodyOf("10.21 Table");
  for (const text of ['class="table table-hover"', "`table-compact`", '<th scope="col"', 'aria-sort="none"', 'aria-sort="descending"', '<button type="button">', 'aria-selected="true"', "text-right tabular-nums", 'class="-mx-3 overflow-x-auto" role="region"', 'tabindex="0"', "`prose`"]) assert.ok(body.includes(text), `10.21 lacks ${text}`);
  assert.match(body, /Sorting the rows is the app's/);
  // A number stays with its unit, and a box that scrolls needs a tab stop only when nothing in it takes one.
  assert.ok(body.includes("`whitespace-nowrap`"), "10.21 does not say how a number keeps its unit");
  assert.match(body, /needs no `tabindex`/);
  // A div with the name is Tailwind's utility, and draws nothing of the class's.
  assert.match(body, /native `table`/);
});

test("the readme and the changelog name the table", () => {
  assert.ok(readmeClasses.includes("`table`"), "the readme's classes lack table");
  const lines = added080.split("\n").filter((line) => line.startsWith("- **"));
  const at = (text: string): number => lines.findIndex((line) => line.startsWith(`- **${text}`));
  const order = ["`disclosure` and `disclosure-group`", "`table`, `table-hover` and `table-compact`", "`recipe`"].map(at);
  assert.ok(order.every((index) => index >= 0), `a part is missing from Added: ${order.join(", ")}`);
  assert.deepEqual(order, order.toSorted((a, b) => a - b), "Added is out of order");
  const names = changed080.split("\n").find((line) => line.includes("names are the theme's")) ?? "";
  for (const name of ["table", "table-hover", "table-compact"]) assert.ok(names.includes(`\`${name}\``), `Changed does not say ${name} is the theme's`);
  // Tailwind's own `table` utility is the one name an app may already write.
  assert.match(names, /Tailwind/);
});

test("alert, progress and meter, and skeleton are classes in the guide", () => {
  for (const title of ["10.22 Alert", "10.23 Progress and meter", "10.24 Skeleton"]) assert.match(guide, titled(title), title);
  for (const text of ['class="alert tone-critical" role="alert"', 'class="alert-title"', "icon-warning-circle", 'role="status"', "`tone-none`", "`link`"]) assert.ok(bodyOf("10.22 Alert").includes(text), `10.22 lacks ${text}`);
  // An alert says what it is with a word and an icon as well as a color.
  assert.match(bodyOf("10.22 Alert"), /color alone/);
  for (const text of ['<progress id="scan" class="progress" value="40" max="100">', '<label for="scan">', '<meter class="meter"', 'low="700" high="900" optimum="0"', "6px", "`tone-"]) assert.ok(bodyOf("10.23 Progress and meter").includes(text), `10.23 lacks ${text}`);
  // What a meter's color says, its words say too.
  assert.match(bodyOf("10.23 Progress and meter"), /words beside it/);
  for (const text of ['class="skeleton h-3 w-2/3"', 'aria-hidden="true"', 'aria-busy="true"', "Loading"]) assert.ok(bodyOf("10.24 Skeleton").includes(text), `10.24 lacks ${text}`);
  // Motion's own section says what loops, and that it holds still for reduced motion.
  const motion = guide.slice(guide.indexOf("## 7. Motion"), guide.indexOf("## 8. Spacing"));
  assert.ok(motion.includes("`skeleton`") && motion.includes("`progress`"), "section 7 does not name the two loops");
});

test("the readme and the changelog name alert, progress, meter and skeleton", () => {
  for (const name of ["alert", "progress", "meter", "skeleton"]) assert.ok(readmeClasses.includes(`\`${name}\``), `the readme's classes lack ${name}`);
  const lines = added080.split("\n").filter((line) => line.startsWith("- **"));
  const at = (text: string): number => lines.findIndex((line) => line.startsWith(`- **${text}`));
  const order = ["`table`, `table-hover` and `table-compact`", "`alert` and `alert-title`", "`progress` and `meter`", "`skeleton`", "`recipe`"].map(at);
  assert.ok(order.every((index) => index >= 0), `a part is missing from Added: ${order.join(", ")}`);
  assert.deepEqual(order, order.toSorted((a, b) => a - b), "Added is out of order");
  const names = changed080.split("\n").find((line) => line.includes("names are the theme's")) ?? "";
  for (const name of ["alert", "alert-title", "progress", "meter", "skeleton"]) assert.ok(names.includes(`\`${name}\``), `Changed does not say ${name} is the theme's`);
});

test("the sheet is a class in the guide, and the guide says what newer browsers add", () => {
  assert.match(guide, titled("10.25 Sheet"));
  const body = bodyOf("10.25 Sheet");
  for (const text of ['class="sheet"', "<dialog", "showModal()", 'method="dialog"', "`dialog`", "sm:mx-auto sm:max-w-md"]) assert.ok(body.includes(text), `10.25 lacks ${text}`);
  assert.match(body, /never taller than the window/);
  // Where a menu on a native popover opens.
  const menu = bodyOf("10.5 Menu, listbox and command palette");
  for (const text of ["popovertarget=", " popover ", "under the button"]) assert.ok(menu.includes(text), `10.5 lacks ${text}`);
  // The three things that only add polish, each where its class is described.
  assert.match(bodyOf("10.18 Tabs"), /slides/);
  assert.match(bodyOf("10.7 Segmented control"), /slides/);
  assert.match(bodyOf("10.20 Disclosure"), /eases/);
});

test("the readme and the changelog name the sheet and the polish", () => {
  assert.ok(readmeClasses.includes("`sheet`"), "the readme's classes lack sheet");
  const lines = added080.split("\n").filter((line) => line.startsWith("- **"));
  const at = (text: string): number => lines.findIndex((line) => line.startsWith(`- **${text}`));
  const order = ["`skeleton`", "`sheet`", "Marks that slide", "`recipe`"].map(at);
  assert.ok(order.every((index) => index >= 0), `a part is missing from Added: ${order.join(", ")}`);
  assert.deepEqual(order, order.toSorted((a, b) => a - b), "Added is out of order");
  const names = changed080.split("\n").find((line) => line.includes("names are the theme's")) ?? "";
  assert.ok(names.includes("`sheet`"), "Changed does not say sheet is the theme's");
});

test("toast and the command palette are classes in the guide", () => {
  for (const title of ["10.26 Toast", "10.27 Command palette"]) assert.match(guide, titled(title), title);
  const toast = bodyOf("10.26 Toast");
  for (const text of ['class="toaster"', 'aria-label="Notifications"', 'class="toast"', 'class="toast tone-critical" role="alert"', 'role="status"', "`data-leaving`", "floating"]) assert.ok(toast.includes(text), `10.26 lacks ${text}`);
  // What a toast is not for.
  assert.match(toast, /alert/);
  const palette = bodyOf("10.27 Command palette");
  for (const text of ['class="dialog palette"', 'class="palette-field"', 'class="palette-list"', 'class="palette-heading"', 'class="palette-status"', 'class="palette-keys"', 'role="combobox"', 'role="listbox"', 'role="option"', 'aria-selected="true"', 'tabindex="-1"', "`menu-item`"]) assert.ok(palette.includes(text), `10.27 lacks ${text}`);
  // The menu's own section points at it.
  assert.match(bodyOf("10.5 Menu, listbox and command palette"), /section 10\.27/);
});

test("the guide says what the script does for a toast and for a palette", () => {
  const toast = bodyOf("10.26 Toast");
  for (const text of ['import { toast } from "@bruhs/theme/script";', 'toast("Link copied");', 'tone: "tone-critical"', 'icon: "icon-trash"', "`duration: 0`", "`data-dismiss`", "`dismiss()`", "5 seconds", "Three show at once", "inside the dialog"]) assert.ok(toast.includes(text), `10.26 lacks ${text}`);
  // A tone is the class, written whole: the bare name would write no rule.
  assert.doesNotMatch(toast, /tone: "(?!tone-)/);
  const palette = bodyOf("10.27 Command palette");
  for (const text of ["`data-filter`", "`data-keywords`", "`data-keep-open`", '`data-hotkey="k"`', "`bruhs:select`", "Nothing matches"]) assert.ok(palette.includes(text), `10.27 lacks ${text}`);
});

test("the readme and the changelog name the toast and the palette", () => {
  for (const name of ["toast", "palette"]) assert.ok(readmeClasses.includes(`\`${name}\``), `the readme's classes lack ${name}`);
  const lines = added080.split("\n").filter((line) => line.startsWith("- **"));
  const at = (text: string): number => lines.findIndex((line) => line.startsWith(`- **${text}`));
  const order = ["Marks that slide", "`toast` and `toaster`", "`palette`", "`recipe`"].map(at);
  assert.ok(order.every((index) => index >= 0), `a part is missing from Added: ${order.join(", ")}`);
  assert.deepEqual(order, order.toSorted((a, b) => a - b), "Added is out of order");
  const names = changed080.split("\n").find((line) => line.includes("names are the theme's")) ?? "";
  for (const name of ["toast", "toaster", "palette", "palette-field", "palette-list", "palette-heading", "palette-status", "palette-keys"]) assert.ok(names.includes(`\`${name}\``), `Changed does not say ${name} is the theme's`);
});

test("the guide says what the theme's script does to tabs, a menu, a dialog and a marked box, and what is left without it", () => {
  // Each sentence sits with the component it is about. The script has a section of its own as well.
  const tabs = bodyOf("10.18 Tabs");
  for (const text of ["`@bruhs/theme/script`", "Left, Right, Home and End", "`bruhs:select`", "`preventDefault()`"]) assert.ok(tabs.includes(text), `10.18 lacks ${text}`);
  assert.match(tabs, /Without the script, leave `hidden` off/);
  assert.doesNotMatch(tabs, /Choosing a tab takes script\./);
  const menu = bodyOf("10.5 Menu, listbox and command palette");
  for (const text of ["Up, Down, Home and End", "a letter", 'popovertargetaction="hide"', "theme's script"]) assert.ok(menu.includes(text), `10.5 lacks ${text}`);
  // Without it the rows are still reached, and the menu still opens somewhere.
  assert.match(menu, /Without the script, Tab moves through its rows/);
  assert.match(menu, /middle of the window/);
  const dialog = bodyOf("10.4 Dialog");
  assert.ok(dialog.includes('closedby="any"'), "10.4 does not say how a dialog closes on a press outside");
  assert.match(dialog, /theme's script/);
});

/** The rows of the first table under a heading of the script's file, without its header: each row's cells, trimmed. */
function tableOf(title: string): string[][] {
  const body = sections(side("script")).find((section) => section.title === title)?.body ?? "";
  const lines = body.split("\n").filter((line) => line.startsWith("|"));
  return lines.slice(2).map((line) => line.slice(1, -1).split(" | ").map((cell) => cell.trim()));
}

test("the script has a file of its own in four parts, and When in doubt closes the guide", () => {
  const tops = [...guide.matchAll(/^## (\d+)\. (.+)$/gm)].map((match) => `${match[1]}. ${match[2]}`);
  assert.deepEqual(tops.map((top) => Number.parseInt(top, 10)), tops.map((_, index) => index + 1), "the sections skip or repeat a number");
  assert.deepEqual(tops.slice(-2), ["17. Writing", "18. When in doubt"]);
  // Its four parts are the sections of the site's page.
  assert.deepEqual([...side("script").matchAll(/^## (.+)$/gm)].map((match) => match[1]), ["What it does", "How to load it", "The keys", "Without it"]);
  // The guide itself says what loads it, so a reader who never opens the file has the script.
  assert.match(bodyOf("The script"), /import "@bruhs\/theme\/script";/);
});

test("the script's section names everything the script reads and offers, both ways to load it, and its size", () => {
  const section = side("script");
  for (const text of ["`leave()`", "`toast()`", "`bruhs:select`", '`data-hotkey="k"`', "[data-filter]", "`data-keywords`", "`data-keep-open`", '[closedby="any"]', "[data-indeterminate]", 'import "@bruhs/theme/script";', '<script type="module" src=', "dist/bruhs.js", "7 KB", "`copy()`", "[data-copy-text]", "[data-copy-from]", "[data-actions]"]) {
    assert.ok(section.includes(text), `the section lacks ${text}`);
  }
  // What it does, as the design has it: fourteen rows, each with what it is for.
  const does = tableOf("What it does");
  assert.equal(does.length, 14, `${does.length} rows`);
  for (const row of does) assert.equal(row.length, 2, row.join(" | "));
  assert.deepEqual(does.map((row) => row[1].match(/`[^`]+`/)?.[0]), ['`[role="tablist"]`', '`[role="menu"]`', "`[popover]`", "`dialog.palette[data-filter]`", "`dialog.palette`", '`dialog.palette[data-hotkey="k"]`', '`dialog[closedby="any"]`', "`input[data-indeterminate]`", "`toast()`", "`leave()`", '`[role="option"][data-actions]`', "`[data-copy-text]`", "`copy()`", "`.tooltip`"]);
  // The keys, by what they work in.
  const keys = tableOf("The keys");
  assert.deepEqual(keys.map((row) => row[0]), ["Tabs", "A menu or a list", "A command palette", "Toasts"]);
  assert.ok(keys[3][1] === "F8", `the toasts' key is written ${keys[3][1]}`);
  for (const text of ["Left", "Right", "Home", "End", "Down", "Up", "a letter", "Enter", "Command K", "Control K"]) assert.ok(keys.flat().join(" ").includes(text), `the keys lack ${text}`);
  // What each piece does without it.
  const without = tableOf("Without it");
  assert.deepEqual(without.map((row) => row[0]), ["Every class that is not below", "A partly chosen checkbox", "Tabs", "A menu on `[popover]`", "A dialog with `closedby=\"any\"`", "Toast", "Tooltip", "Copy button", "Command palette"]);
  // It is honest about a palette: without the script its rows are out of the keyboard's reach as they are written.
  assert.match(without.at(-1)?.[1] ?? "", /tabindex="-1"/);
});

test("the script's section says what it keeps, what it never does, and how it sits beside a framework", () => {
  const section = side("script");
  // The two functions, with a tone as its class.
  assert.ok(section.includes('import { copy, leave, toast } from "@bruhs/theme/script";'));
  assert.ok(section.includes('tone: "tone-critical"'));
  assert.doesNotMatch(section, /tone: "(?!tone-)/);
  for (const text of ["on a server", "twice", "framework", "`preventDefault()`", "never"]) assert.ok(section.includes(text), `the section lacks ${text}`);
});

test("the readme and the changelog name the script, and the entry says what a stylesheet now weighs", () => {
  const line = readme.match(/^- \*\*Script:\*\* (.*)$/m)?.[1] ?? "";
  for (const text of ["`@bruhs/theme/script`", "`dist/bruhs.js`", "`toast()`", "`leave()`", "optional"]) assert.ok(line.includes(text), `the readme's line on the script lacks ${text}`);
  // A page on the compiled stylesheet is shown how to load it.
  assert.match(readme, /<script type="module" src="https:\/\/cdn\.jsdelivr\.net\/npm\/@bruhs\/theme\/dist\/bruhs\.js"><\/script>/);
  // Added, in the order it was built: the classes, the script, then the linter's rules.
  const lines = added080.split("\n").filter((entry) => entry.startsWith("- **"));
  const at = (text: string): number => lines.findIndex((entry) => entry.startsWith(`- **${text}`));
  const order = ["`tabs` and `tab`", "`breadcrumb`", "`disclosure`", "`table`", "`alert`", "`progress` and `meter`", "`skeleton`", "`sheet`", "Marks that slide", "`toast` and `toaster`", "`palette`", "`@bruhs/theme/script`", "`recipe`"].map(at);
  assert.ok(order.every((index) => index >= 0), `a part is missing from Added: ${order.join(", ")}`);
  assert.deepEqual(order, order.toSorted((a, b) => a - b), "Added is out of order");
  const script = lines[at("`@bruhs/theme/script`")];
  for (const text of ["`toast()`", "`leave()`", "`bruhs:select`", "`dist/bruhs.js`", "6 KB", "optional"]) assert.ok(script.includes(text), `the script's line lacks ${text}`);
  // What an app that changes nothing gets, measured on Pith's stylesheet: 99,759 bytes before, 134,796 now.
  const lead = entry080.slice(0, entry080.indexOf("### Added"));
  assert.match(lead, /about 35 KB larger, under 5 KB compressed/);
});

test("the guide and the changelog say what a popover that carries the class now does by itself, and the way out", () => {
  // It is a change to what already shipped, so it stands under Changed, with what to write to keep the old way.
  const lines = changed080.split("\n").filter((line) => line.startsWith("- **"));
  const placed = lines.find((line) => line.includes("`[popover]`") && line.includes("opens under"));
  assert.ok(placed, "Changed does not say a popover now opens under its button");
  for (const text of ["`position-area: none`", "corner", "shown by a script"]) assert.ok(placed.includes(text), `the line on popovers lacks ${text}`);
  assert.ok(lines.some((line) => line.includes("slide") && line.includes("`segmented`") && line.includes("`tab`")), "Changed does not say the marks now slide");
  const menu = bodyOf("10.5 Menu, listbox and command palette");
  for (const text of ["`position-area: none`", "shown by a script", "corner of the window"]) assert.ok(menu.includes(text), `10.5 lacks ${text}`);
});

test("the guide says what the script acts on, how to keep it off, what it writes, and how a page with no build calls it", () => {
  const section = side("script");
  // It acts on any tab list, menu or list by its role, whoever wrote it. The guide no longer says otherwise.
  assert.doesNotMatch(section, /acts only on markup that asks for it/);
  for (const text of ['`data-bruhs="off"`', "by its role", "another library"]) assert.ok(section.includes(text), `the section lacks ${text}`);
  // Everything it writes into the page.
  for (const text of ["an `id`", "a popover", "inline styles"]) assert.ok(section.includes(text), `the section does not say the script writes ${text}`);
  // There is no global: a page with no build imports the same file.
  assert.ok(section.includes('import { toast } from "https://cdn.jsdelivr.net/npm/@bruhs/theme/dist/bruhs.js";'), "a page with no build is not shown how to call toast()");
});

test("the guide says where a toast goes while a dialog is open, and the key that reaches a toast", () => {
  const toast = bodyOf("10.26 Toast");
  assert.doesNotMatch(toast, /read but not pressed/);
  for (const text of ["inside the dialog", "F8", "comes back"]) assert.ok(toast.includes(text), `10.26 lacks ${text}`);
});


test("the guide writes a rule for each habit that makes an interface look machine-made", () => {
  const part = (from: string) => {
    const at = guide.indexOf(`\n${from}`);
    assert.ok(at >= 0, `the guide has no ${from}`);
    const next = guide.slice(at + 5).search(/\n#{2,3} /);
    return guide.slice(at, next < 0 ? undefined : at + 5 + next);
  };
  assert.match(part("### 10.4 Dialog"), /one dialog at a time/);
  assert.match(part("### 10.11 Badge"), /for the exception/);
  assert.match(part("### 10.13 Field"), /Leave `field-help` out/);
  assert.match(part("### 10.21 Table"), /class="row-link"/);
  assert.match(part("### 10.24 Skeleton"), /one skeleton for one wait/);
  assert.match(part("### 10.24 Skeleton"), /`width` and `height`/);
  assert.match(part("### 10.28 List row"), /class="list-row"/);
  assert.match(part("## 14. Required design rules"), /`edge`/);
  assert.match(part("## 17. Writing"), /Name the thing in a heading/);
  assert.match(part("### Before you start"), /three real apps/);
  assert.match(part("### Before you ship"), /Delete it/);
});

test("the guide writes ten more, each beside what it is about", () => {
  // No glow and no blended color, and no name left for one.
  assert.match(bodyOf("Flat color"), /no colored gradients, no glows/);
  assert.match(bodyOf("Flat color"), /`glow`/);
  assert.doesNotMatch(whole, /shadow-bloom|text-eyebrow|^### Bloom$/m);
  // The parts of the type section, and the guide's one page for a missing address, which has nothing over its heading.
  assert.match(bodyOf("Three sizes"), /three sizes at most/);
  assert.match(bodyOf("Above a heading"), /`eyebrow`/);
  assert.match(bodyOf("10.10 Empty, error and 404 states"), /<main class="empty-state min-h-dvh">\n {2}<h1/);
  // One control for one job, and the action on every button.
  const patterns = guide.slice(guide.indexOf("## 10. Component patterns"), guide.indexOf("### 10.1 "));
  for (const control of ["toggle", "checkbox", "segmented", "radio", "select"]) assert.ok(patterns.includes(`| \`${control}\` |`), `the controls lack ${control}`);
  for (const text of ["| Submit | Send invite |", "| OK | Create term |", "| Confirm | Archive class |", "`button` rule"]) assert.ok(bodyOf("10.1 Buttons").includes(text), `10.1 lacks ${text}`);
  // A live dot is live, and holds still.
  assert.match(bodyOf("10.11 Badge"), /live only while it is/);
  assert.match(bodyOf("10.11 Badge"), /The dot holds still/);
  assert.doesNotMatch(whole, />\s*Live\s*</);
  // Icons, scroll bars, and the words.
  assert.match(sections(guide).filter((section) => section.title === "Rules").map((section) => section.body).join(""), /Never put an emoji where an icon goes/);
  assert.match(bodyOf("Scroll bars"), /`scrollbar-gutter-stable`/);
  assert.match(bodyOf("10.24 Skeleton"), /\| A scroll bar \| `scrollbar-gutter-stable`/);
  assert.match(bodyOf("Plain characters"), /`character`/);
  assert.match(bodyOf("Numbers and dates"), /only if it is true/);
});

/** The guide's examples in HTML, whole. */
const examples = [...whole.matchAll(/```html\n([\s\S]*?)```/g)].map((match) => match[1]);

test("no example in the guide sets more than three sizes of type", () => {
  const { type } = JSON.parse(read("src/lib/tokens.json")) as { type: Record<string, { size: string }> };
  let counted = 0;
  for (const example of examples) {
    const sizes = new Set([...example.matchAll(/(?<![\w:-])text-([a-z0-9]+(?:-[a-z0-9]+)*)/g)].flatMap(([, name]) => (type[name] ? [type[name].size] : [])));
    counted += sizes.size;
    assert.ok(sizes.size <= 3, `${[...sizes].join(", ")} in ${example.slice(0, 80)}`);
  }
  assert.ok(counted > 15, `only ${counted} sizes were read`);
});

test("the guide's examples keep the rules the linter checks", () => {
  // A person copies them first. Each is a page of its own, since a mistake in one can hide the next.
  const folder = mkdtempSync(path.join(tmpdir(), "bruhs-theme-guide-"));
  try {
    assert.ok(examples.length > 60, `only ${examples.length} examples were read`);
    // The color a phone draws around the page is the one a role can't give: a browser reads it before any stylesheet.
    const own = examples.filter((example) => !example.startsWith('<meta name="theme-color"'));
    for (const [index, example] of own.entries()) writeFileSync(path.join(folder, `${index}.html`), example);
    const out = spawnSync(process.execPath, [fileURLToPath(new URL("../scripts/lint.mjs", import.meta.url)), "--light", folder], { encoding: "utf8" });
    assert.equal(out.status, 0, out.stderr);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});

test("no table in the guide puts a badge on every row", () => {
  for (const [, body] of whole.matchAll(/<tbody>([\s\S]*?)<\/tbody>/g)) {
    const rows = body.split("<tr").slice(1);
    const marked = rows.filter((row) => row.includes('class="badge')).length;
    if (rows.length > 1) assert.ok(marked < rows.length, "a badge on every row marks none of them");
  }
});

test("the sidebar, the copy button and the key hints are classes in the guide, and the readme names them", () => {
  for (const text of ['class="sidebar', 'class="sidebar-heading"', 'class="sidebar-item"', 'aria-current="page"', "no colored bar"]) assert.ok(bodyOf("10.29 Sidebar").includes(text), `10.29 lacks ${text}`);
  for (const text of ["copy-button", 'class="copy-idle"', 'class="copy-done"', "`data-copy-from", "`bruhs:copy`", "`preventDefault()`", "aria-label"]) assert.ok(bodyOf("10.30 Copy button").includes(text), `10.30 lacks ${text}`);
  assert.ok(bodyOf("10.8 Code and keys").includes('class="key-hints"'));
  for (const text of ["`data-actions`", "Right arrow", "`bruhs:actions`", "`data-keep-open`"]) assert.ok(bodyOf("10.27 Command palette").includes(text), `10.27 lacks ${text}`);
  for (const name of ["sidebar", "sidebar-heading", "sidebar-item", "copy-button", "key-hints", "show-late"]) assert.ok(readmeClasses.includes(`\`${name}\``), `the readme's classes lack ${name}`);
});

test("the guide says when to show a wait, when to show a change, and what the address keeps", () => {
  for (const text of ["200ms", "300ms", "`show-late`", "ten seconds"]) assert.ok(bodyOf("Waiting").includes(text), `Waiting lacks ${text}`);
  for (const text of ["at once", "put back", "Undo"]) assert.ok(bodyOf("Changes").includes(text), `Changes lacks ${text}`);
  for (const text of ["A search, a filter and a sort", "private", "scroll position"]) assert.ok(bodyOf("The address").includes(text), `The address lacks ${text}`);
});

/** The unnumbered part that opens the guide: what an agent reads before it writes a page. */
const quick = guide.slice(guide.indexOf("## Quick start"), guide.indexOf("## 1. "));

test("the guide opens with a Quick start, and is short enough to read", () => {
  assert.equal(guide.match(/^## (.+)$/m)?.[1], "Quick start");
  assert.deepEqual([...quick.matchAll(/^### (.+)$/gm)].map((match) => match[1]), ["Set it up", "A whole page", "Ten rules", "Every class"]);
  // It was 116 KB with everything in one file. A subject few pages need goes in guide/, not here. The limit went up
  // once, by 4 KB, for the ten rules of 0.14.0, which every page needs.
  assert.ok(Buffer.byteLength(guide) <= 116_000, `AGENTS.md is ${Buffer.byteLength(guide)} bytes`);
  assert.ok(Buffer.byteLength(guide.slice(0, guide.indexOf("## 1. "))) <= 12_000, "the opening is too long to be quick");
});

test("the Quick start names every component class, and points at a section that shows it", () => {
  const css = read("src/styles/components.css").replace(/\/\*[\s\S]*?\*\//g, "");
  const table = sections(quick).find((section) => section.title === "Every class")?.body ?? "";
  const named = new Set([...table.matchAll(/`([a-z][\w-]*)`/g)].map((match) => match[1]));
  const layer = css.slice(css.indexOf("@layer components"));
  const defined = new Set([...layer.matchAll(/^\s{2}\.([a-z][\w-]*)/gm)].map((match) => match[1]).filter((name) => !name.startsWith("tone-")));
  assert.ok(defined.size > 60, `only ${defined.size} classes were read from components.css`);
  assert.deepEqual([...defined].filter((name) => !named.has(name)), [], "components.css has a class the table lacks");
  for (const name of named) assert.ok(layer.includes(`.${name}`), `the table names ${name}, which the theme has no rule for`);
});

test("the Quick start's page is a whole one", () => {
  const page = sections(quick).find((section) => section.title === "A whole page")?.body ?? "";
  for (const text of ["<!doctype html>", '<html lang="en">', '<meta charset="utf-8" />', '<meta name="viewport" content="width=device-width, initial-scale=1" />', "<title>", 'href="#content"', '<main id="content"', "<h1 "]) assert.ok(page.includes(text), `the page lacks ${text}`);
  // A phone has the same places, in a sheet.
  assert.match(page, /<dialog id="places" class="sheet"/);
});

test("the guide names no variable the theme lacks", () => {
  // A role is `--role-fg` in the source and `--color-fg` to a page. Both exist; a name of neither kind sets nothing.
  const css = readdirSync(new URL("../src/styles/", import.meta.url)).map((file) => read(`src/styles/${file}`)).join("\n");
  const examples = [...whole.matchAll(/```[^\n]*\n([\s\S]*?)```/g)].map((match) => match[1]).join("\n");
  const used = new Set([...whole.matchAll(/var\((--[a-z][\w-]*[a-z0-9])\)/g)].map((match) => match[1]));
  assert.ok(used.size >= 10, `only ${used.size} variables were read`);
  // Tailwind's own unit, which the theme leaves as it is.
  used.delete("--spacing");
  assert.deepEqual([...used].filter((name) => !css.includes(`${name}:`) && !examples.includes(`${name}:`)), []);
});

test("each file beside the guide is there, linked and whole", () => {
  assert.deepEqual(readdirSync(new URL("../guide/", import.meta.url)).toSorted(), SIDE.map((name) => `${name}.md`).toSorted());
  const opening = guide.slice(0, guide.indexOf("## Quick start"));
  for (const name of SIDE) {
    assert.ok(opening.includes(`(guide/${name}.md)`), `the opening doesn't link ${name}.md`);
    assert.match(side(name), /^# .+\n/, `${name}.md has no title`);
  }
  for (const [, link] of whole.matchAll(/\]\((?:guide\/)?([\w-]+\.md)\)/g)) assert.ok(link === "AGENTS.md" || SIDE.includes(link.replace(".md", "")), `nothing is at ${link}`);
  // The package carries them: AGENTS.md links to them by path.
  assert.ok(JSON.parse(read("package.json")).files.includes("guide/"));
});
