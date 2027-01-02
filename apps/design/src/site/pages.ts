/**
 * Every page of the site, in order. The sidebar, the contents, section headings, search, titles, descriptions, cards
 * and each page's plain text all read this list, so a name or a line is written once. Pure data.
 */
import { slug } from "./guide.ts";

export type Kind = "home" | "specimen" | "component" | "pattern" | "guide" | "plain";
export type Group = "Start" | "Foundations" | "Components" | "Patterns" | "Guidelines" | "Brand" | "Header";

export interface SectionEntry {
  readonly id: string;
  readonly title: string;
  readonly children?: readonly { readonly id: string; readonly title: string }[];
}

export interface PageEntry {
  /** `/colors`, and `/` for Overview. */
  readonly path: string;
  readonly name: string;
  readonly group: Group;
  readonly kind: Kind;
  /** One short line with no full stop: the tile, the description, the search hint and the card. */
  readonly line: string;
  /** The guide blocks this page covers, as addresses. `motion/*` is a section and all its parts. */
  readonly guide: readonly string[];
  /** The covered blocks a hand-built page renders from the guide, after its own sections. A guide page renders all. */
  readonly renders?: readonly string[];
  /** Sections written by hand, in order. */
  readonly sections?: readonly SectionEntry[];
}

/** The sidebar's groups, in order. The header's two pages have no group there. */
export const GROUPS: readonly Group[] = ["Start", "Foundations", "Components", "Patterns", "Guidelines", "Brand"];

const section = (title: string, children: readonly string[] = []): SectionEntry =>
  children.length ? { id: slug(title), title, children: children.map((child) => ({ id: slug(child), title: child })) } : { id: slug(title), title };
const sections = (...titles: string[]): SectionEntry[] => titles.map((title) => section(title));
const parts = (...names: string[]): string[] => names.map((name) => `component-patterns/${name}`);

export const pages: readonly PageEntry[] = [
  // Start
  { path: "/", name: "Overview", group: "Start", kind: "home", line: "A design system with colors named after fruit and type set in Monaspace", guide: [], sections: sections("Start", "Foundations", "Components", "Patterns", "Guidelines", "Brand") },
  { path: "/start", name: "Get started", group: "Start", kind: "guide", line: "Set up Bruhs with Tailwind or plain HTML", guide: ["quick-start/*", "adoption/*", "global-document-setup/*"] },
  { path: "/script", name: "Script", group: "Start", kind: "component", line: "One optional file for tabs, menus, the palette, copying and toasts", guide: ["the-script/*"], sections: sections("What it does", "How to load it", "The keys", "Without it") },
  { path: "/principles", name: "Principles", group: "Start", kind: "guide", line: "How to prioritize content, actions and visual cues", guide: ["core-philosophy", "required-design-rules", "when-in-doubt/*"] },

  // Foundations
  {
    path: "/colors",
    name: "Colors",
    group: "Foundations",
    kind: "specimen",
    line: "Seven accents and two warm neutrals in OKLCH",
    guide: ["color-vocabulary", "color-vocabulary/utilities", "color-vocabulary/canvas-panel-card-tones", "opacity-conventions"],
    renders: ["color-vocabulary/utilities", "color-vocabulary/canvas-panel-card-tones", "opacity-conventions"],
    sections: [section("Accents", ["Lychee", "Persimmon", "Durian", "Pandan", "Blueberry", "Mangosteen", "Dragonfruit"]), section("Neutrals", ["Rambutan", "Longan"])],
  },
  { path: "/roles", name: "Roles", group: "Foundations", kind: "specimen", line: "What each color is for, in dark and in light", guide: ["color-vocabulary/roles", "color-vocabulary/tones", "color-vocabulary/charts"], renders: ["color-vocabulary/charts"], sections: sections("Surfaces", "Text", "Lines and fills", "Accents", "Danger", "Status", "Tones", "Scroll bars") },
  { path: "/appearance", name: "Appearance", group: "Foundations", kind: "specimen", line: "Dark, light and increased contrast", guide: ["color-vocabulary/appearance", "color-vocabulary/paper", "color-vocabulary/forced-colors"], sections: sections("Every component", "Choosing an appearance", "Paper and forced colors") },
  { path: "/typography", name: "Typography", group: "Foundations", kind: "specimen", line: "A Monaspace family for each text role", guide: ["typography/*", "type-details/*"], renders: ["typography/rules"], sections: sections("Families", "Scale", "Three sizes", "Above a heading", "Characters", "Italics", "Joined symbols", "Long text", "Before the font loads") },
  { path: "/icons", name: "Icons", group: "Foundations", kind: "specimen", line: "163 bespoke Bruhs icons drawn on a 1.5px pixel grid", guide: ["icons/*"], sections: sections("Writing one", "Emoji", "Rules") },
  { path: "/radius", name: "Radius", group: "Foundations", kind: "specimen", line: "Six corner sizes named after fruit", guide: ["radius-vocabulary/*"], sections: sections("Scale", "Concentric nesting", "Rules") },
  { path: "/spacing", name: "Spacing", group: "Foundations", kind: "specimen", line: "Spacing for each layout, and what lines up", guide: ["spacing/*"], sections: sections("Common values", "Control heights", "Left edge", "Rules") },
  { path: "/elevation", name: "Elevation", group: "Foundations", kind: "specimen", line: "Depth through background tones and inset rings", guide: ["elevation", "elevation/flat-color"], sections: sections("Surface levels", "Flat color", "Rules") },
  { path: "/surfaces", name: "Surfaces", group: "Foundations", kind: "specimen", line: "Separate content with space or surfaces", guide: parts("surfaces", "divided-grid"), sections: sections("Hierarchy", "Colored bars", "Divided grid", "Rules") },
  { path: "/motion", name: "Motion", group: "Foundations", kind: "specimen", line: "Durations, easing curves, and four ways to enter and leave", guide: ["motion/*"], sections: sections("Durations", "Easings", "Enter and leave", "Rules") },

  // Components
  { path: "/buttons", name: "Buttons", group: "Components", kind: "component", line: "Styles for primary and secondary actions", guide: ["component-patterns", ...parts("buttons", "copy-button"), "showing-work/confirm-button"], sections: sections("Playground", "Action priority", "Tones", "Name the action", "Sizes and states", "Busy", "With icons", "Copy button", "Confirm button", "Rules") },
  { path: "/forms", name: "Forms", group: "Components", kind: "component", line: "Native controls for text and choices", guide: [...parts("field", "text-input-and-textarea", "select", "checkbox", "radio", "toggle", "segmented-control", "slider", "a-whole-form"), "showing-work/drop-area"], sections: sections("Playground", "Field labels", "Field", "Help text", "Text input", "File", "Drop area", "Select", "Checkbox", "Radio", "Toggle", "Slider", "Segmented control", "One job, one control", "A whole form", "Rules") },
  { path: "/badges", name: "Badges", group: "Components", kind: "component", line: "Status labels in any tone, and a picture of a person", guide: parts("badge", "avatar"), sections: sections("Playground", "When to use one", "Soft", "Outline", "With icons", "Live", "Avatar") },
  { path: "/navigation", name: "Navigation", group: "Components", kind: "component", line: "Links, tabs, a sidebar, breadcrumbs, list rows, disclosures and pagination", guide: parts("link", "tabs", "sidebar", "breadcrumb", "list-row", "disclosure", "pagination"), sections: sections("Playground", "Current page", "Link", "Tabs", "Sidebar", "Breadcrumb", "List row", "Disclosure", "Pagination") },
  { path: "/tables", name: "Tables", group: "Components", kind: "component", line: "Rows of data, sorted and chosen, and the facts of one thing", guide: [...parts("table"), "showing-work/facts"], sections: [...sections("Playground", "Scanning rows"), { id: "table", title: "Columns and alignment" }, ...sections("Rows that open", "Sorting", "Choosing rows", "Facts")] },
  { path: "/overlays", name: "Overlays", group: "Components", kind: "component", line: "Floating content and stacking order", guide: [...parts("dialog", "sheet", "menu-listbox-and-command-palette", "tooltip", "command-palette"), "elevation/stacking-layers"], sections: sections("Playground", "One at a time", "Dialog", "Sheet", "Menu", "Tooltip", "Command palette", "Layers") },
  { path: "/feedback", name: "Feedback", group: "Components", kind: "component", line: "Sound, haptics, alerts, toasts, steps, loading and empty states", guide: ["sound-and-haptics", ...parts("alert", "toast", "progress-and-meter", "skeleton", "spinner", "empty-error-and-404-states"), "showing-work", "showing-work/steps", "showing-work/split-meter"], sections: sections("Playground", "Sound and haptics", "Error recovery", "Alert", "Toast", "Progress and meter", "Split meter", "Steps", "Skeleton", "Holding the room", "Spinner", "Waiting", "Empty state", "Rules") },
  { path: "/code", name: "Code", group: "Components", kind: "component", line: "Code blocks, inline code and keys", guide: parts("code-and-keys"), sections: sections("Playground", "Keyboard shortcuts", "Code block", "Inline code", "Keys", "Key hints") },

  // Patterns
  { path: "/authentication", name: "Authentication", group: "Patterns", kind: "pattern", line: "Sign in, create an account or request a password reset", guide: ["signing-in-and-recovering-access"], renders: ["signing-in-and-recovering-access"], sections: sections("Account access", "Password recovery") },
  { path: "/onboarding", name: "Onboarding", group: "Patterns", kind: "pattern", line: "Set up a workspace, choose preferences and review before finishing", guide: ["moving-between-steps"], renders: ["moving-between-steps"], sections: sections("Workspace setup", "Step progress") },
  { path: "/search", name: "Search", group: "Patterns", kind: "pattern", line: "Find projects with suggestions, recent searches and keyboard navigation", guide: ["choosing-a-result"], renders: ["choosing-a-result"], sections: sections("Project search", "Search recovery") },
  { path: "/file-uploads", name: "File uploads", group: "Patterns", kind: "pattern", line: "Choose or drop a file, track progress, cancel and retry", guide: ["handling-files"], renders: ["handling-files"], sections: sections("Upload a file", "Upload status") },
  { path: "/settings", name: "Settings", group: "Patterns", kind: "pattern", line: "Edit a profile, discard changes or retry a failed save", guide: ["saving-edits"], renders: ["saving-edits"], sections: sections("Profile settings", "Unsaved edits") },
  { path: "/data-management", name: "Data management", group: "Patterns", kind: "pattern", line: "Find, sort and archive projects across pages", guide: ["working-with-rows"], renders: ["working-with-rows"], sections: sections("Project list", "Bulk selection") },
  { path: "/destructive-actions", name: "Destructive actions", group: "Patterns", kind: "pattern", line: "Undo a move to trash or confirm permanent deletion", guide: ["undo-and-confirmation"], renders: ["undo-and-confirmation"], sections: sections("Project removal", "Removal choices") },
  { path: "/approvals", name: "Approvals", group: "Patterns", kind: "pattern", line: "Ask before an app acts for someone, then show the work and keep the answer", guide: ["asking-before-acting"], renders: ["asking-before-acting"], sections: sections("Approve a refund", "Approval details") },

  // Guidelines
  { path: "/accessibility", name: "Accessibility", group: "Guidelines", kind: "guide", line: "Contrast, focus and what every control must say", guide: ["accessibility", "focus-and-states"] },
  { path: "/behavior", name: "Behavior", group: "Guidelines", kind: "guide", line: "What to show for a wait, when to offer Undo, and what the address keeps", guide: ["focus-and-states/waiting", "focus-and-states/changes", "focus-and-states/the-address"] },
  { path: "/responsive", name: "Responsive", group: "Guidelines", kind: "guide", line: "Breakpoints and what changes at each one", guide: ["responsive-breakpoints/*"] },
  { path: "/writing", name: "Writing", group: "Guidelines", kind: "guide", line: "Change one fact and see how it changes the words on screen", guide: ["writing/*"] },
  { path: "/mac", name: "Native apps", group: "Guidelines", kind: "guide", line: "A Swift package for Mac apps, and tokens for React Native", guide: ["native-apps/*"] },

  // Brand
  {
    path: "/bruhs",
    name: "Logo",
    group: "Brand",
    kind: "specimen",
    line: "Three expressions, eight palettes, and the files every app needs",
    guide: ["brand-assets/*"],
    renders: ["brand-assets/pieces", "brand-assets/files-for-an-app", "brand-assets/rules"],
    sections: sections("Expressions and palettes", "Sizes"),
  },
  { path: "/dither", name: "Dither", group: "Brand", kind: "specimen", line: "The dot Bruh, a level meter and a dotted rule", guide: ["dither/*"], renders: ["dither/page-transitions", "dither/rules"], sections: sections("Bruh", "Level meter", "Rule") },
  { path: "/pixel-art", name: "Pixel art", group: "Brand", kind: "specimen", line: "Draw materials, light a scene and animate a hop or a gust of wind", guide: ["pixel-art/*"], renders: ["pixel-art/the-grid", "pixel-art/a-drawing", "pixel-art/pixel-cleanup", "pixel-art/silhouette-and-pose", "pixel-art/materials", "pixel-art/color-and-light", "pixel-art/depth-and-composition", "pixel-art/environment-art", "pixel-art/layering", "pixel-art/motion-and-loops", "pixel-art/wind", "pixel-art/frames", "pixel-art/lettering"], sections: sections("Lantern on the lake", "Up close") },
  {
    path: "/voxel-art",
    name: "Voxel art",
    group: "Brand",
    kind: "specimen",
    line: "Build a persimmon, turn the Bruh and frame a miniature orchard",
    guide: ["voxel-art/*"],
    renders: ["voxel-art/the-orchard", "voxel-art/a-fruit-tree", "voxel-art/from-pixels-to-voxels", "voxel-art/the-bruh", "voxel-art/light-and-materials", "voxel-art/in-an-app"],
  },

  {
    path: "/painterly-3d-pixel-art",
    name: "Painterly 3D pixel art",
    group: "Brand",
    kind: "specimen",
    line: "Walk a Bruh down a persimmon grove path, change the light and swing a sword",
    guide: ["painterly-3d-pixel-art/*"],
    renders: ["the-clearing", "camera-and-grid", "facets-and-silhouettes", "grass-and-paths", "dappled-light", "wind-and-impact", "in-an-app"].map((id) => `painterly-3d-pixel-art/${id}`),
  },

  // The header's links
  { path: "/agents", name: "Agents", group: "Header", kind: "plain", line: "Use these rules for Bruhs UI work and read only the topics needed for the task", guide: [] },
  { path: "/changelog", name: "Changelog", group: "Header", kind: "plain", line: "What changed in each release", guide: [] },
];

const clean = (path: string): string => (path.length > 1 ? path.replace(/\/+$/, "") : path) || "/";

/**
 * The page a missing address lands on. It is in no list: no sidebar, search, card or plain text has it, and the host
 * serves it for every address the site doesn't have.
 */
export const notFound: PageEntry = { path: "/404", name: "Page not found", group: "Header", kind: "plain", line: "No page of the Bruhs design system lives at this address", guide: [] };

/** The page at an address. A trailing slash is ignored. */
/** Where a page's plain text lives: its address plus `.md`, and `/index.md` for the first page. */
export function plainTextOf(page: PageEntry): string {
  return page.path === "/" ? "/index.md" : `${page.path}.md`;
}

export function pageAt(path: string): PageEntry {
  if (clean(path) === notFound.path) return notFound;
  const found = pages.find((page) => page.path === clean(path));
  if (!found) throw new Error(`The page list has no page at ${path}.`);
  return found;
}

/** The pages before and after one in the sidebar. The header's pages have neither. */
export function neighbours(path: string): { readonly previous?: PageEntry; readonly next?: PageEntry } {
  const ordered = pages.filter((page) => page.group !== "Header");
  const index = ordered.findIndex((page) => page.path === clean(path));
  if (index < 0) return {};
  return { ...(index > 0 ? { previous: ordered[index - 1] } : {}), ...(index < ordered.length - 1 ? { next: ordered[index + 1] } : {}) };
}
