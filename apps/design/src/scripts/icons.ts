/**
 * The Icons page: size (16/20/24), style (outline/fill), collection filtering, and copying. Listeners sit on
 * `document`, so they survive the router swapping the page.
 *
 * A tile copies what it shows. Its class and markup come from its name, size and cut, and its SVG and path data are
 * read back from the drawing on the screen, so the four can't disagree.
 */
import { iconFilter } from "@/scripts/icon-filter";
import { setupPreview } from "@/scripts/icon-preview";
import { coreDrawings, drawOn } from "@/scripts/icon-drawings";
import { onPage } from "@/scripts/page";
import { ICON_SIZE_KEY, remember, remembered } from "@/site/appearance";
import { type Drawn, ICON_SIZES, type IconSize, iconCopies, readMask } from "@/site/icons";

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

let filter: (() => void) | undefined;
/** The size and cut the page is asked to draw at. Storage remembers size across visits. */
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

function pressSize(size: IconSize): void {
  for (const button of document.querySelectorAll<HTMLElement>("[data-set-icon-size]")) button.setAttribute("aria-pressed", String(button.dataset.setIconSize === String(size)));
}

function pressStyle(fill: boolean): void {
  for (const button of document.querySelectorAll<HTMLElement>("[data-set-icon-style]")) button.setAttribute("aria-pressed", String(button.dataset.setIconStyle === (fill ? "fill" : "outline")));
}

const visibleDrawing = () => document.querySelector<HTMLElement>("[data-icon-library] [data-icon]:not([hidden]) [data-draw]");

/**
 * Draws every tile on the page at a size and cut, and updates the controls.
 * Returns false when the drawings file could not be fetched.
 */
async function show(size: IconSize, fill: boolean): Promise<boolean> {
  pressSize(size);
  pressStyle(fill);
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
  if (chosenSize() !== size || chosenFill !== fill) return true;
  for (const tile of tiles()) {
    if (fill && tile.hasAttribute("data-no-fill")) continue;
    const drawn = drawnOf(tile);
    const name = tile.dataset.icon;
    if (drawn && name) drawOn(drawn, core, name, size, fill);
    if (document.activeElement === tile) tile.dataset.copy = copiesOf(tile);
  }
  return true;
}

async function choose(size: IconSize, keepSize: boolean, fill = chosenFill): Promise<void> {
  const beforeSize = readSize(visibleDrawing()?.dataset.draw ?? chosenSize());
  const beforeFill = chosenFill;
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
  filter?.();
}

/** Arriving at an icon's address focuses it cleanly. */
function land(): void {
  if (!document.querySelector("[data-icon-library]")) return;
  let id = "";
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch {
    return;
  }
  if (!id.startsWith("icon-")) return;
  const tile = document.getElementById(id);
  if (tile && !tile.hidden && document.activeElement !== tile) {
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
      for (const button of document.querySelectorAll("[data-filter-scope]")) button.setAttribute("aria-current", String(button.getAttribute("data-filter-scope") === "core"));
    }
    void choose(chosenSize(), false, wantFill);
    return;
  }
  const size = target?.closest<HTMLElement>("[data-set-icon-size]");
  if (size) {
    void choose(readSize(size.dataset.setIconSize), true, chosenFill);
  }
});

document.addEventListener("input", (event) => {
  if (!(event.target instanceof HTMLInputElement) || !event.target.matches("[data-library-search] [data-filter-input]")) return;
  filter?.();
  const library = document.querySelector<HTMLElement>("[data-icon-library]");
  const toolbar = event.target.closest<HTMLElement>("[data-toolbar]");
  if (library && toolbar && library.getBoundingClientRect().top < toolbar.getBoundingClientRect().bottom) {
    library.scrollIntoView({ block: "start" });
  }
});

window.addEventListener("hashchange", async () => {
  if (!document.querySelector("[data-icon-library]")) return;
  if (location.hash.startsWith("#icon-")) {
    const field = document.querySelector<HTMLInputElement>("[data-filter-input]");
    if (field) field.value = "";
    document.querySelector<HTMLButtonElement>('[data-filter-scope="all"]')?.click();
    // A link from the palette may lead to an outline-only icon while Fill is selected.
    if (chosenFill && document.querySelector("[data-icon]:target[data-no-fill]")) await choose(chosenSize(), false, false);
  }
  land();
  document.dispatchEvent(new CustomEvent("bruhs:filtered"));
});

onPage(() => {
  const library = document.querySelector<HTMLElement>("[data-icon-library]");
  filter = library ? iconFilter(library) : undefined;
  if (!library) return;
  setupPreview(library);
  chosen = undefined;
  chosenFill = false;
  void choose(chosenSize(), false, false);
  land();
});
