/**
 * The Icons page: the size its icons are drawn at, the rest of Phosphor, fetched when it is asked for, and what a
 * tile copies. Listeners sit on `document`, so they survive the router swapping the page.
 *
 * A tile copies what it shows. Its class and markup come from its name and the size it is drawn at, and its SVG and
 * path data are read back from the drawing on the screen, so the four can't disagree.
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
 * The size the page is asked to draw at. It is kept here, and storage only remembers it for the next visit: a browser
 * that refuses to store anything still has a size control that works.
 */
let chosen: IconSize | undefined;
const chosenSize = (): IconSize => chosen ?? readSize(remembered(storage(), ICON_SIZE_KEY));

const tiles = (): HTMLElement[] => [...document.querySelectorAll<HTMLElement>("[data-page-main] [data-icon]")];
const drawnOf = (tile: HTMLElement): HTMLElement | null => tile.querySelector<HTMLElement>("[data-draw]");

/** What a tile copies right now: its class and markup at the size it is drawn at, and the drawing on the screen. */
function copiesOf(tile: HTMLElement): string {
  const drawn = drawnOf(tile);
  const size = readSize(drawn?.dataset.draw);
  return JSON.stringify(iconCopies(tile.dataset.icon ?? "", size, drawn ? readMask(drawn.style.getPropertyValue("--drawing")) : undefined, tile.dataset.symbol));
}

/** Prepare the current drawing before the copy handler reads it. */
function prime(event: Event): void {
  const tile = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-page-main] [data-icon]") : null;
  if (tile?.dataset.icon) tile.dataset.copy = copiesOf(tile);
}
document.addEventListener("click", prime, { capture: true });

/** Says on the control which size the page is drawn at. */
function press(size: IconSize): void {
  for (const button of document.querySelectorAll<HTMLElement>("[data-set-icon-size]")) button.setAttribute("aria-pressed", String(button.dataset.setIconSize === String(size)));
}

/** The size the tiles on the page are drawn at now. */
const drawnSize = (): IconSize => readSize(document.querySelector<HTMLElement>("[data-icon-library] [data-draw]")?.dataset.draw);

/**
 * Draws every tile on the page at a size, from whichever tables are to hand, and says so on the control. False when
 * the drawings for it could not be fetched, and the tiles are as they were.
 */
async function show(size: IconSize): Promise<boolean> {
  press(size);
  const all = document.querySelector<HTMLElement>("[data-icons-all]");
  // The page draws its core icons at 24 itself. Anything else needs the table: the core's rows of it, or all of it.
  const needed = tiles().some((tile) => readSize(drawnOf(tile)?.dataset.draw) !== size);
  if (!needed) return true;
  let core: Readonly<Record<string, Drawn>>;
  try {
    core = await coreDrawings();
  } catch {
    return false;
  }
  const rest = all?.dataset.loaded === undefined ? undefined : await allDrawings().catch(() => undefined);
  // The choice may have changed while the table was on its way.
  if (chosenSize() !== size) return true;
  for (const tile of tiles()) {
    const drawn = drawnOf(tile);
    const name = tile.dataset.icon;
    if (drawn && name) drawOn(drawn, { core, rest }, name, size);
    // What it copied was read at the old size.
    if (document.activeElement === tile) tile.dataset.copy = copiesOf(tile);
  }
  return true;
}

/**
 * Takes a size as the page's: draws at it and, when asked, remembers it. A size whose drawings will not come is given
 * up: the control goes back to the size on the screen, which is said beside it, and nothing is remembered.
 */
async function choose(size: IconSize, keep: boolean): Promise<void> {
  const before = drawnSize();
  const failed = document.querySelector<HTMLElement>("[data-icon-size-failed]");
  chosen = size;
  const drawn = await show(size);
  // Another size was chosen while this one was on its way, and it has the say now.
  if (chosen !== size) return;
  if (failed) failed.hidden = drawn;
  if (!drawn) {
    chosen = before;
    press(before);
    return;
  }
  if (keep) remember(storage(), ICON_SIZE_KEY, size === 24 ? null : String(size));
}

/** Fetches the rest of Phosphor and adds a tile for each icon the page doesn't already show. Once for each visit. */
async function showAll(): Promise<void> {
  const all = document.querySelector<HTMLElement>("[data-icons-all]");
  const blank = document.querySelector<HTMLTemplateElement>("[data-icon-tile]")?.content.querySelector<HTMLElement>("[data-icon]");
  if (!all || !blank || all.dataset.loaded !== undefined || all.dataset.loading !== undefined) return;
  // The button that asks for them goes away once they are here. Focus on it would be dropped with it.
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
  // The page was swapped while the table was on its way.
  if (!all.isConnected) return;
  const started = performance.now();
  const size = drawnSize();
  const shown = new Set(tiles().map((tile) => tile.dataset.icon));
  const built = document.createDocumentFragment();
  for (const name of Object.keys(table)) {
    if (shown.has(name)) continue;
    const tile = blank.cloneNode(true) as HTMLElement;
    tile.id = `icon-${name}`;
    tile.dataset.icon = name;
    tile.dataset.filter = name;
    tile.dataset.copy = JSON.stringify(iconCopies(name, size, undefined));
    // Only one tile of a group is a tab stop, and the keyboard layer picks which.
    tile.tabIndex = -1;
    const label = tile.querySelector<HTMLElement>("[data-icon-name]");
    if (label) label.textContent = name;
    const drawn = drawnOf(tile);
    if (drawn) drawOn(drawn, { core: {}, rest: table }, name, size);
    built.append(tile);
  }
  all.replaceChildren(built);
  loading(false);
  all.dataset.loaded = "";
  all.hidden = false;
  const asked = button && document.activeElement === button;
  if (prompt) prompt.hidden = true;
  performance.measure("icons:tiles", { start: started, end: performance.now() });
  // Reapply the query without moving someone browsing the end of the grid back to the top.
  const field = document.querySelector<HTMLInputElement>("[data-filter-input]");
  applyFilter(field?.value ?? "");
  if (!field?.value && !asked && location.hash.startsWith("#icon-")) land();
  if (asked) {
    // Whoever pressed the button is put on the first of what it brought, and told how many came.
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
    document.querySelector("[data-filter-input]")?.dispatchEvent(new Event("input", { bubbles: true }));
    return;
  }
  const size = target?.closest<HTMLElement>("[data-set-icon-size]");
  if (size) {
    void choose(readSize(size.dataset.setIconSize), true);
    return;
  }
  if (target?.closest("[data-icons-load]")) void showAll();
});

// The first thing typed into the page's filter asks for the rest: someone looking for an icon wants all of them searched.
document.addEventListener("input", (event) => {
  if (!(event.target instanceof HTMLInputElement) || !event.target.matches("[data-library-search] [data-filter-input]")) return;
  // A search from the pinned toolbar should start at the first match, even deep in the grid.
  const library = document.querySelector<HTMLElement>("[data-icon-library]");
  const toolbar = event.target.closest<HTMLElement>("[data-toolbar]");
  if (library && toolbar && library.getBoundingClientRect().top < toolbar.getBoundingClientRect().bottom) {
    library.scrollIntoView({ block: "start" });
  }
  const scope = document.querySelector<HTMLElement>('[data-filter-scope][aria-current="true"]')?.dataset.filterScope;
  const prompt = document.querySelector<HTMLElement>("[data-icons-prompt]");
  if (prompt) prompt.hidden = scope === "bruhs" || !!library?.querySelector("[data-icons-all][data-loaded]");
  if (scope === "phosphor" || (scope !== "bruhs" && event.target.value.trim())) void showAll();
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
  // Each arrival starts from what is remembered. It is already remembered, so it is not stored again.
  chosen = undefined;
  void choose(chosenSize(), false);
  land();
  // Keep the initial page small. Continue the grid when a reader reaches the end of the bundled icons.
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
