/**
 * The Icons page: the size and cut (outline/fill) its icons are drawn at, the rest of Phosphor fetched when asked for,
 * and what a tile copies. Listeners sit on `document`, so they survive the router swapping the page.
 *
 * A tile copies what it shows. Its class and markup come from its name, size and cut, and its SVG and path data are
 * read back from the drawing on the screen, so the four can't disagree.
 */
import { allDrawings, coreDrawings, drawOn } from "@/scripts/icon-drawings";
import { applyFilter } from "@/scripts/filter";
import { onPage } from "@/scripts/page";
import { ICON_SIZE_KEY, remember, remembered } from "@/site/appearance";
import { type Drawn, ICON_SIZES, type IconSize, type IconTable, iconCopies, readMask } from "@/site/icons";

function storage(): Storage | undefined {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

/** A stored size, or 24 for anything else. */
function readSize(stored: unknown): IconSize {
  return ICON_SIZES.find((size) => String(size) === String(stored)) ?? 24;
}

/**
 * The size and cut the page is asked to draw at. Kept here so storage only remembers size for the next visit.
 */
let chosen: IconSize | undefined;
let chosenFill = false;
const chosenSize = (): IconSize => chosen ?? readSize(remembered(storage(), ICON_SIZE_KEY));

const tiles = (): HTMLElement[] => [...document.querySelectorAll<HTMLElement>("[data-page-main] [data-icon]")];
const drawnOf = (tile: HTMLElement): HTMLElement | null => tile.querySelector<HTMLElement>("[data-draw]");

/** What a tile copies right now: its class and markup at the size/cut it is drawn at, and the drawing on the screen. */
function copiesOf(tile: HTMLElement): string {
  const drawn = drawnOf(tile);
  const size = readSize(drawn?.dataset.draw);
  const fill = Boolean(drawn?.hasAttribute("data-draw-fill"));
  return JSON.stringify(iconCopies(tile.dataset.icon ?? "", size, drawn ? readMask(drawn.style.getPropertyValue("--drawing")) : undefined, tile.dataset.symbol, fill));
}

/** Prepare the current drawing before the copy handler reads it. */
function prime(event: Event): void {
  const tile = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-page-main] [data-icon]") : null;
  if (tile?.dataset.icon) tile.dataset.copy = copiesOf(tile);
}
document.addEventListener("click", prime, { capture: true });

/** Says on the controls which size and cut the page is drawn at. */
function pressSize(size: IconSize): void {
  for (const button of document.querySelectorAll<HTMLElement>("[data-set-icon-size]")) button.setAttribute("aria-pressed", String(button.dataset.setIconSize === String(size)));
}

function pressStyle(fill: boolean): void {
  for (const button of document.querySelectorAll<HTMLElement>("[data-set-icon-style]")) button.setAttribute("aria-pressed", String(button.dataset.setIconStyle === (fill ? "fill" : "outline")));
}

/** The size and cut the tiles on the page are drawn at now. */
const drawnSize = (): IconSize => readSize(document.querySelector<HTMLElement>("[data-icon-library] [data-draw]")?.dataset.draw);
const drawnFill = (): boolean => Boolean(document.querySelector<HTMLElement>("[data-icon-library] [data-draw]")?.hasAttribute("data-draw-fill"));

/**
 * Draws every tile on the page at a size and cut, from whichever tables are to hand, and says so on the controls.
 * False when the drawings for it could not be fetched, and the tiles are as they were.
 */
async function show(size: IconSize, fill: boolean): Promise<boolean> {
  pressSize(size);
  pressStyle(fill);
  const all = document.querySelector<HTMLElement>("[data-icons-all]");
  const needed = tiles().some((tile) => {
    if (fill && tile.hasAttribute("data-no-fill")) return false;
    const d = drawnOf(tile);
    return readSize(d?.dataset.draw) !== size || Boolean(d?.hasAttribute("data-draw-fill")) !== fill;
  });
  if (!needed) return true;
  let core: Readonly<Record<string, Drawn>>;
  try {
    core = await coreDrawings();
  } catch {
    return false;
  }
  // Fill mode needs Phosphor's fill cuts for icons without a custom Bruhs fill cut.
  const needsRest = all?.dataset.loaded !== undefined || fill;
  const rest = needsRest ? await allDrawings().catch(() => undefined) : undefined;
  if (fill && !rest) return false;
  // The choice may have changed while the table was on its way.
  if (chosenSize() !== size || chosenFill !== fill) return true;
  for (const tile of tiles()) {
    if (fill && tile.hasAttribute("data-no-fill")) continue;
    const drawn = drawnOf(tile);
    const name = tile.dataset.icon;
    if (drawn && name) drawOn(drawn, { core, rest }, name, size, fill);
    if (document.activeElement === tile) tile.dataset.copy = copiesOf(tile);
  }
  return true;
}

/**
 * Takes a size and cut as the page's: draws at them and, when asked, remembers the size.
 */
async function choose(size: IconSize, keepSize: boolean, fill = chosenFill): Promise<void> {
  const beforeSize = drawnSize();
  const beforeFill = drawnFill();
  const failed = document.querySelector<HTMLElement>("[data-icon-size-failed]");
  chosen = size;
  chosenFill = fill;
  const drawn = await show(size, fill);
  if (chosen !== size || chosenFill !== fill) return;
  if (failed) failed.hidden = drawn;
  if (!drawn) {
    chosen = beforeSize;
    chosenFill = beforeFill;
    pressSize(beforeSize);
    pressStyle(beforeFill);
    return;
  }
  if (keepSize) remember(storage(), ICON_SIZE_KEY, size === 24 ? null : String(size));
  const field = document.querySelector<HTMLInputElement>("[data-filter-input]");
  applyFilter(field?.value ?? "");
}

/** Fetches the rest of Phosphor and adds a tile for each icon the page doesn't already show. Once for each visit. */
async function showAll(): Promise<void> {
  const all = document.querySelector<HTMLElement>("[data-icons-all]");
  const blank = document.querySelector<HTMLTemplateElement>("[data-icon-tile]")?.content.querySelector<HTMLElement>("[data-icon]");
  if (!all || !blank || all.dataset.loaded !== undefined || all.dataset.loading !== undefined) return;
  const button = document.querySelector<HTMLButtonElement>("[data-icons-load]");
  const failed = document.querySelector<HTMLElement>("[data-icons-failed]");
  const prompt = document.querySelector<HTMLElement>("[data-icons-prompt]");
  const loading = (busy: boolean) => {
    all.toggleAttribute("data-loading", busy);
    prompt?.setAttribute("aria-busy", String(busy));
    button?.setAttribute("aria-disabled", String(busy));
  };
  if (failed) failed.hidden = true;
  loading(true);
  let table: IconTable;
  try {
    table = await allDrawings();
  } catch {
    loading(false);
    if (failed) failed.hidden = false;
    return;
  }
  if (!all.isConnected) return;
  const started = performance.now();
  const size = drawnSize();
  const fill = chosenFill;
  const shown = new Set(tiles().map((tile) => tile.dataset.icon));
  const built = document.createDocumentFragment();
  for (const name of Object.keys(table)) {
    if (shown.has(name)) continue;
    const tile = blank.cloneNode(true) as HTMLElement;
    tile.id = `icon-${name}`;
    tile.dataset.icon = name;
    tile.dataset.filter = name;
    tile.dataset.copy = JSON.stringify(iconCopies(name, size, undefined, undefined, fill));
    tile.tabIndex = -1;
    const label = tile.querySelector<HTMLElement>("[data-icon-name]");
    if (label) label.textContent = name;
    const drawn = drawnOf(tile);
    if (drawn) drawOn(drawn, { core: {}, rest: table }, name, size, fill);
    built.append(tile);
  }
  all.replaceChildren(built);
  loading(false);
  all.dataset.loaded = "";
  all.hidden = false;
  const asked = button && document.activeElement === button;
  if (prompt) prompt.hidden = true;
  performance.measure("icons:tiles", { start: started, end: performance.now() });
  const field = document.querySelector<HTMLInputElement>("[data-filter-input]");
  applyFilter(field?.value ?? "");
  if (!field?.value && !asked && location.hash.startsWith("#icon-")) land();
  if (asked) {
    const first = all.querySelector<HTMLElement>("[data-icon]:not([hidden])");
    if (first && !location.hash.startsWith("#icon-")) first.focus();
    const status = document.getElementById("copy-status");
    if (status) status.textContent = `Showing ${all.childElementCount.toLocaleString("en-US")} more icons`;
  }
}

/** Arriving at an icon's address puts focus on it, as for any token. One outside the core list is fetched first. */
function land(): void {
  if (!document.querySelector("[data-icons-all]")) return;
  let id = "";
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch {
    return;
  }
  if (!id.startsWith("icon-")) return;
  const tile = document.getElementById(id);
  if (!tile) return void showAll();
  if (!tile.hidden && document.activeElement !== tile) {
    tile.scrollIntoView({ block: "center" });
    tile.focus({ preventScroll: true });
  }
}

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const collection = target?.closest<HTMLElement>("[data-filter-scope]");
  if (collection) {
    for (const button of document.querySelectorAll("[data-filter-scope]")) button.setAttribute("aria-current", String(button === collection));
    // Brand icons have no fill cut, so switching to Brand returns to outline cleanly.
    if (collection.dataset.filterScope === "brand" && chosenFill) void choose(chosenSize(), false, false);
    document.querySelector("[data-filter-input]")?.dispatchEvent(new Event("input", { bubbles: true }));
    return;
  }
  const style = target?.closest<HTMLElement>("[data-set-icon-style]");
  if (style) {
    const wantFill = style.dataset.setIconStyle === "fill";
    const activeScope = document.querySelector<HTMLElement>('[data-filter-scope][aria-current="true"]')?.dataset.filterScope;
    if (wantFill && activeScope === "brand") {
      for (const button of document.querySelectorAll("[data-filter-scope]")) button.setAttribute("aria-current", String(button.getAttribute("data-filter-scope") === "bruhs"));
    }
    void choose(chosenSize(), false, wantFill);
    return;
  }
  const size = target?.closest<HTMLElement>("[data-set-icon-size]");
  if (size) {
    void choose(readSize(size.dataset.setIconSize), true, chosenFill);
    return;
  }
  if (target?.closest("[data-icons-load]")) void showAll();
});

// The first thing typed into the page's filter asks for the rest: someone looking for an icon wants all of them searched.
document.addEventListener("input", (event) => {
  if (!(event.target instanceof HTMLInputElement) || !event.target.matches("[data-library-search] [data-filter-input]")) return;
  const library = document.querySelector<HTMLElement>("[data-icon-library]");
  const toolbar = event.target.closest<HTMLElement>("[data-toolbar]");
  if (library && toolbar && library.getBoundingClientRect().top < toolbar.getBoundingClientRect().bottom) {
    library.scrollIntoView({ block: "start" });
  }
  const scope = document.querySelector<HTMLElement>('[data-filter-scope][aria-current="true"]')?.dataset.filterScope;
  const prompt = document.querySelector<HTMLElement>("[data-icons-prompt]");
  if (prompt) prompt.hidden = scope === "bruhs" || scope === "brand" || !!library?.querySelector("[data-icons-all][data-loaded]");
  if (scope === "phosphor" || (scope !== "bruhs" && scope !== "brand" && event.target.value.trim())) void showAll();
});

window.addEventListener("hashchange", () => {
  if (!document.querySelector("[data-icon-library]")) return;
  if (location.hash.startsWith("#icon-")) {
    const field = document.querySelector<HTMLInputElement>("[data-filter-input]");
    if (field) field.value = "";
    document.querySelector<HTMLButtonElement>('[data-filter-scope="all"]')?.click();
  }
  land();
  document.dispatchEvent(new CustomEvent("bruhs:filtered"));
});

onPage(() => {
  if (!document.querySelector("[data-icons-all]")) return;
  chosen = undefined;
  chosenFill = false;
  void choose(chosenSize(), false, false);
  land();
  const prompt = document.querySelector<HTMLElement>("[data-icons-prompt]");
  if (prompt && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || !prompt.isConnected || !prompt.querySelector("[data-icons-failed][hidden]")) return;
      observer.disconnect();
      void showAll();
    });
    observer.observe(prompt);
    document.addEventListener("astro:before-swap", () => observer.disconnect(), { once: true });
  }
});
