/**
 * What search knows: one record per page, section, example, token, class and icon of Bruhs' own. Built once at build time from the page list, the
 * guide and the token file, and searched in the page. Keys are one letter, since the file travels to every visitor.
 */
import { CLASS_PAGES, UTILITY_PAGES } from "./classes.ts";
import type { Copies } from "./formats.ts";
import { type GuideBlock, outlineOf } from "./guide.ts";
import { fuzzyMatcher } from "./fuzzy.ts";
import { iconRecord } from "./icon-search.ts";
import { score } from "./match.ts";
import type { Scope } from "./search-scopes.ts";
import type { PageEntry } from "./pages.ts";
import type { TokenKind, TokenRow } from "./tokens.ts";

export type RecordKind = "token" | "class" | "icon" | "section" | "example" | "page";

export interface SearchRecord {
  readonly k: RecordKind;
  /** The name shown and matched first. */
  readonly n: string;
  /** Other strings that find it: a variable, a hex, a Swift name. */
  readonly a?: readonly string[];
  /** A hint at the row's end: the page it is on, or a page's group. */
  readonly h: string;
  /** Where it lives, with its anchor. */
  readonly u: string;
  /** What Enter copies, for a token or a class. */
  readonly c?: Copies;
  /** A CSS color to draw beside a color or a role. */
  readonly w?: string;
  /** Set on an icon that shares its name with a section, which leads when both fit a query equally. */
  readonly s?: 1;
}

export interface SearchGroup {
  readonly approximate?: boolean;
  readonly kind: RecordKind;
  /** The best few. */
  readonly results: readonly SearchRecord[];
  /** How many matched in all, which may be more than `results` holds. */
  readonly total: number;
}

/** The page each kind of token is listed on. The mascot's colors sit on the logo's page, which has no row for them. */
const TOKEN_PAGES: Readonly<Record<TokenKind, string>> = { color: "/colors", role: "/roles", radius: "/radius", duration: "/motion", ease: "/motion", font: "/typography", type: "/typography", layer: "/overlays" };

// Match the reader’s words without renaming a component or duplicating its search result.
const sectionTerms: Readonly<Record<string, readonly string[]>> = {
  "/writing#scope": ["microcopy", "button labels", "export scope"],
  "/writing#state": ["status messages", "message delivery"],
  "/writing#recovery": ["error copy", "resume upload"],
  "/start#scroll-bars": ["scrolling", "scrollbars", "scroll bar", "horizontal scroll", "overflow"],
  "/roles#scroll-bars": ["scrollbar", "scrolling"],
  "/authentication#account-access": ["login", "sign in", "registration", "sign up", "forgot password", "password reset"],
  "/onboarding#workspace-setup": ["wizard", "multi-step form"],
  "/search#project-search": ["autocomplete", "typeahead", "recent searches", "suggestions"],
  "/file-uploads#upload-a-file": ["drag and drop", "file picker", "upload progress"],
  "/approvals#approve-a-refund": ["permission", "approval", "consent", "human in the loop"],
  "/buttons#confirm-button": ["are you sure", "two-step button", "press twice"],
  "/forms#drop-area": ["dropzone", "drop zone"],
  "/tables#facts": ["description list", "definition list", "key value"],
  "/feedback#steps": ["stepper", "task list", "pipeline"],
  "/feedback#split-meter": ["stacked bar", "storage bar", "breakdown"],
  "/navigation#tabs": ["tabbed navigation"],
  "/navigation#breadcrumb": ["breadcrumbs"],
  "/navigation#disclosure": ["accordion", "collapse", "expand"],
  "/accessibility#accessibility": ["a11y", "screen readers", "touch targets"],
  "/forms#checkbox": ["check box", "checkboxes"],
  "/forms#radio": ["radio buttons"],
  "/forms#slider": ["range", "range input"],
  "/tables#sorting": ["sortable columns"],
  "/buttons#busy": ["loading", "pending", "spinner", "submitting"],
  "/buttons#tones": ["primary", "secondary", "destructive"],
  "/forms#select": ["dropdown", "drop down", "picker"],
  "/forms#toggle": ["switch", "switches"],
  "/forms#text-input": ["textarea", "textbox"],
  "/overlays#dialog": ["modal", "popup", "pop up"],
  "/overlays#sheet": ["drawer"],
  "/overlays#command-palette": ["search", "shortcuts"],
  "/feedback#sound-and-haptics": ["audio", "sound effects", "vibration", "tactile feedback", "celebrate"],
  "/feedback#toast": ["notification", "snackbar"],
  "/feedback#skeleton": ["loading placeholder"],
  "/feedback#spinner": ["loading indicator"],
  "/voxel-art#the-orchard": ["isometric", "orthographic", "camera angles", "diorama"],
  "/voxel-art#a-fruit-tree": ["branches", "foliage", "canopy", "silhouette"],
  "/voxel-art#from-pixels-to-voxels": ["3D pixel art", "cubes", "persimmon"],
  "/voxel-art#the-bruh": ["rotation", "turntable", "voxel mascot"],
  "/voxel-art#light-and-materials": ["voxel shading", "contact shadows"],
  "/painterly-3d-pixel-art#the-clearing": ["Three.js", "low poly", "forest", "Bruh", "persimmon"],
  "/painterly-3d-pixel-art#camera-and-grid": ["pixel density", "orthographic camera", "nearest neighbor"],
  "/painterly-3d-pixel-art#dappled-light": ["sunlight", "cool shadows", "palette"],
  "/painterly-3d-pixel-art#wind-and-impact": ["attack arc", "pixel sparks", "sword"],
  "/pixel-art#the-grid": ["resolution", "sprite size"],
  "/pixel-art#pixel-cleanup": ["clusters", "orphan pixels", "jaggies", "curves", "banding", "anti-aliasing", "outlines"],
  "/pixel-art#color-and-light": ["shading", "hue shift", "form shadow", "bounce light"],
  "/pixel-art#materials": ["texture", "wood grain", "glass", "cloth", "metal"],
  "/pixel-art#environment-art": ["storefront", "fruit shop", "modular buildings", "character scale", "grayscale"],
  "/pixel-art#lantern-on-the-lake": ["lighting", "cast shadow", "reflection"],
  "/pixel-art#wind": ["gust", "motion", "compare frames", "changed pixels"],
  "/pixel-art#layering": ["layers", "parallax", "foreground", "background", "robin"],
  "/pixel-art#motion-and-loops": ["animation", "timing", "squash and stretch"],
};

// Only fixed choices from the demos and comparisons belong in these links.
// Keep synonyms on the same row so a task has one destination.
type Example = [path: string, name: string, preset: Record<string, string>, terms: string[]];
const examples: Example[] = [
  ["/authentication", "Password reset email", { example: "Check inbox" }, ["check inbox", "recovery email"]],
  ["/authentication", "Sign-in failure", { scenario: "Fail once" }, ["login failed", "sign in error", "retry login"]],
  ["/onboarding", "Review setup", { example: "Review" }, ["review choices", "final step"]],
  ["/onboarding", "Workspace creation failed", { scenario: "Fail once" }, ["retry setup", "creation error"]],
  ["/search", "No results", { scenario: "No matches" }, ["no matches", "empty results", "nothing found"]],
  ["/search", "Search failed", { scenario: "Load error" }, ["load error", "retry search", "failed request"]],
  ["/search", "Loading results", { scenario: "Loading" }, ["search in progress"]],
  ["/file-uploads", "Retry upload", { scenario: "Fail once" }, ["upload failed", "upload error", "failed transfer"]],
  ["/file-uploads", "Cancel upload", { scenario: "Slow" }, ["slow upload", "stop transfer"]],
  ["/settings", "Unsaved changes", { example: "Editing" }, ["dirty form", "discard edits", "discard changes"]],
  ["/settings", "Retry a failed save", { scenario: "Fail once" }, ["save failed", "save error", "retry saving"]],
  ["/data-management", "Empty table", { scenario: "No matches" }, ["no rows", "empty list"]],
  ["/data-management", "Table load error", { scenario: "Load error" }, ["retry list", "table failed"]],
  ["/data-management", "Archive selected rows", { example: "Two checked" }, ["bulk archive", "archive multiple projects"]],
  ["/destructive-actions", "Confirm delete", { example: "Delete forever" }, ["delete forever", "permanent deletion", "delete confirmation", "confirm removal"]],
  ["/destructive-actions", "Move to trash", { example: "Move to trash" }, ["undo delete", "restore project", "recover deleted project"]],
  ["/approvals", "Retry an approved step", { scenario: "Fail once" }, ["refund failed", "step failed"]],
  ["/approvals", "Denied request", { example: "Denied" }, ["deny a request", "record of an answer"]],
  ["/forms", "Form validation", { state: "Invalid" }, ["invalid input", "field error", "validation message"]],
  ["/forms", "Read-only field", { state: "Read only" }, ["readonly input"]],
  ["/buttons", "Disabled button", { state: "Disabled" }, ["disable action"]],
  ["/buttons", "Icon-only button", { placement: "Icon only" }, ["button without text"]],
  ["/feedback", "Error message", { tone: "Critical" }, ["error alert", "critical message"]],
  ["/feedback", "Success notification", { kind: "Toast" }, ["success toast", "saved message"]],
  ["/tables", "Row selection", { selection: "Checkboxes" }, ["select table rows", "checkbox column"]],
  ["/navigation", "Page navigation", { kind: "Pagination" }, ["next page", "page numbers"]],
  ["/overlays", "Outside click", { dismiss: "Dismiss" }, ["dismiss dialog", "click outside modal"]],
  ["/badges", "User avatar", { kind: "Avatar" }, ["profile picture", "user initials"]],
  ["/code", "Shortcut keys", { kind: "Shortcut" }, ["keyboard combination", "key binding"]],
];

export function pageRecord(page: PageEntry): SearchRecord {
  return { k: "page", n: page.name, h: page.group === "Header" ? "" : page.group, u: page.path };
}

export function buildIndex(input: {
  readonly pages: readonly PageEntry[];
  readonly blocks: readonly GuideBlock[];
  readonly changelog: string;
  readonly tokens: readonly TokenRow[];
  readonly classes: readonly string[];
  /** Utilities a page lists by name: the named animations and the tones. */
  readonly utilities?: readonly string[];
  /** The icons the Icons page draws itself: the core ones, each with its SF Symbol, and the faces and fruits, which have none. */
  readonly icons: readonly { readonly name: string; readonly symbol?: string }[];
}): SearchRecord[] {
  const named = (path: string): string => {
    const page = input.pages.find((entry) => entry.path === path);
    if (!page) throw new Error(`Search points at ${path}, which the page list lacks.`);
    return page.name;
  };
  const records: SearchRecord[] = [];
  for (const row of input.tokens) {
    const mascot = row.kind === "color" && !/-\d+$/.test(row.name);
    const path = mascot ? "/bruhs" : TOKEN_PAGES[row.kind];
    const also = Object.values(row.copies).filter((text) => text !== row.name);
    const swatch = row.kind === "color" || row.kind === "role" ? row.copies.variable : undefined;
    records.push({ k: "token", n: row.name, ...(also.length ? { a: also } : {}), h: named(path), u: mascot ? path : `${path}#${row.name}`, c: row.copies, ...(swatch ? { w: swatch } : {}) });
  }
  for (const name of input.classes) {
    const address = CLASS_PAGES[name];
    if (!address) throw new Error(`The class ${name} has no page. Give it one in classes.ts.`);
    records.push({ k: "class", n: name, h: named(address.split("#")[0]), u: address, c: { class: name } });
  }
  for (const name of input.utilities ?? []) {
    const address = UTILITY_PAGES[name];
    if (!address) throw new Error(`The utility ${name} has no page. Give it one in classes.ts.`);
    records.push({ k: "class", n: name, h: named(address.split("#")[0]), u: address, c: { class: name } });
  }
  // A fruit is named for its color, and the plain face for the Bruh. Someone who types such a name is looking for
  // the color or the mascot first, so the icon of the same name follows its section.
  const sections = new Set(input.pages.filter((page) => page.kind !== "home").flatMap((page) => outlineOf(page, input.blocks, input.changelog).flatMap((entry) => [entry, ...(entry.children ?? [])].map((section) => section.title.toLowerCase()))));
  for (const { name, symbol } of input.icons) {
    records.push({ ...iconRecord(name, symbol), ...(sections.has(name) ? { s: 1 as const } : {}) });
  }
  for (const page of input.pages) {
    // Overview's sections are the sidebar's groups: nothing a search should land on.
    if (page.kind === "home") continue;
    for (const entry of outlineOf(page, input.blocks, input.changelog)) {
      for (const section of [entry, ...(entry.children ?? [])]) {
        const u = `${page.path}#${section.id}`;
        records.push({ k: "section", n: section.title, h: page.name, u, a: sectionTerms[u] });
      }
    }
  }
  for (const [path, n, preset, a] of examples) {
    const page = input.pages.find((entry) => entry.path === path);
    // Playgrounds come first, followed by the paired examples.
    const target = page?.sections?.[preset.example ? 1 : 0];
    if (!page || !target) throw new Error(`Missing example for ${n} on ${path}`);
    records.push({ k: "example", n, h: page.name, a, u: `${path}?${new URLSearchParams(preset)}#${target.id}` });
  }
  for (const page of input.pages) records.push(pageRecord(page));
  return records;
}

export function inScope(records: readonly SearchRecord[], scope: Scope): readonly SearchRecord[] {
  if (scope === "All") return records;
  if (scope === "Tokens" || scope === "Icons") return records.filter(record => record.k === (scope === "Tokens" ? "token" : "icon"));
  const paths = new Set(records.filter(record => record.k === "page" && record.h === scope).map(record => record.u));
  return records.filter(record => record.k !== "token" && record.k !== "icon" && paths.has(record.u.split(/[?#]/)[0]));
}

/** Which group leads when two fit a query equally well. */
const ORDER: readonly RecordKind[] = ["token", "class", "icon", "section", "page", "example"];

/** The records that fit a query, grouped by kind. Groups come best first, each with its best few and its count. */
export function search(records: readonly SearchRecord[], query: string, perGroup = 6, scope: Scope = "All"): SearchGroup[] {
  const candidates = inScope(records, scope);
  const direct = ranked(candidates, query, perGroup, score);
  return direct.length ? direct : ranked(candidates, query, perGroup, fuzzyMatcher()).map(group => ({ ...group, approximate: true }));
}

function ranked(records: readonly SearchRecord[], query: string, perGroup: number, match: typeof score): SearchGroup[] {
  const scored = new Map<RecordKind, { record: SearchRecord; fit: number }[]>();
  // Ignore conversational wording for tasks only. Keep literal punctuation in code and token searches.
  const task = query.trim().toLowerCase().replace(/^(?:how (?:do i|can i|to)|show(?: me)?)\s+/i, "")
    .replace(/\?$/, "").split(/\s+/).filter((word) => !/^(?:a|an|the)$/i.test(word)).join(" ");
  for (const record of records) {
    // A section also answers to its page: thirteen are called Rules, and "motion rules" is how one is asked for.
    const example = record.k === "example";
    const includePage = record.k === "section" || (example && task.includes(" "));
    // A whole task phrase ("field error") outranks a partial class match. The literal "field-error" still copies.
    const name = example && record.a?.includes(task) ? task : record.n;
    const fit = match(example ? task : query, name, includePage ? [...(record.a ?? []), record.h] : record.a);
    if (fit <= 0) continue;
    // An icon that shares its name with a section gives way to it by a hair, and to nothing else.
    const rank = record.s ? fit - 0.001 : fit;
    if (!scored.has(record.k)) scored.set(record.k, []);
    scored.get(record.k)?.push({ record, fit: rank });
  }
  return ORDER.filter((kind) => scored.has(kind))
    .map((kind) => {
      const hits = (scored.get(kind) ?? []).sort((a, b) => b.fit - a.fit || a.record.n.length - b.record.n.length || a.record.n.localeCompare(b.record.n));
      return { kind, best: hits[0].fit, results: hits.slice(0, perGroup).map((hit) => hit.record), total: hits.length };
    })
    .sort((a, b) => b.best - a.best || ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind))
    .map(({ kind, results, total }) => ({ kind, results, total }));
}
