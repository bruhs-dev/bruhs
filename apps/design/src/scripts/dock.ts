/**
 * The mobile header opens the page and section sheet, or the menu of copy formats.
 * Listeners sit on `document`, so they survive the router swapping the page.
 */
import { onPage } from "@/scripts/page";
import { currentFormat, offeredFormats } from "@/scripts/copy";
import { FORMAT_LABELS, type FormatId } from "@/site/formats";

const sheet = (): HTMLDialogElement | null => document.querySelector<HTMLDialogElement>("[data-pages-sheet]");
const menu = (): HTMLElement | null => document.querySelector<HTMLElement>("[data-format-menu]");
const opener = (): HTMLElement | null => document.querySelector<HTMLElement>("[data-open-formats]");

/** A format's name on this page: its toolbar's own word for it, such as OKLCH. */
function labelOf(format: FormatId): string {
  return document.querySelector(`[data-toolbar] [data-set-format="${format}"]`)?.textContent?.trim() || FORMAT_LABELS[format];
}

function showFormat(): void {
  const label = document.querySelector("[data-dock-format-label]");
  if (label) label.textContent = labelOf(currentFormat());
}

function closeMenu(): void {
  const list = menu();
  if (!list || list.hidden) return;
  list.hidden = true;
  opener()?.setAttribute("aria-expanded", "false");
}

function openMenu(): void {
  const list = menu();
  if (!list) return;
  const chosen = currentFormat();
  const check = document.querySelector<HTMLTemplateElement>("[data-format-check]");
  list.replaceChildren(
    ...offeredFormats().map((format) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "menu-item";
      item.setAttribute("role", "menuitemradio");
      item.setAttribute("aria-checked", String(format === chosen));
      // `copy.ts` hears this press and keeps the choice.
      item.dataset.setFormat = format;
      item.textContent = labelOf(format);
      if (format === chosen && check) item.append(check.content.cloneNode(true));
      return item;
    }),
  );
  list.hidden = false;
  opener()?.setAttribute("aria-expanded", "true");
  list.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
}

function showTab(name: string): void {
  for (const tab of document.querySelectorAll<HTMLElement>("[data-sheet-tab]")) tab.setAttribute("aria-pressed", String(tab.dataset.sheetTab === name));
  for (const panel of document.querySelectorAll<HTMLElement>("[data-sheet-panel]")) panel.hidden = panel.dataset.sheetPanel !== name;
}

/** Keep the active row visible without moving the document behind the sheet. */
function revealCurrent(): void {
  const panel = sheet()?.querySelector<HTMLElement>("[data-sheet-panel]:not([hidden])");
  const row = panel?.querySelector<HTMLElement>("[aria-current]");
  if (panel && row) {
    const offset = row.getBoundingClientRect().top - panel.getBoundingClientRect().top;
    panel.scrollTop += offset - (panel.clientHeight - row.offsetHeight) / 2;
  }
}

/** How far a finger may slip, in pixels, and still tap. */
const SLIP = 8;

/** A finger or a pointer on the sheet's top part: where it began, across and down, how far down it is, how fast it goes, in pixels a millisecond, and when that was. */
interface Pull {
  across: number;
  from: number;
  by: number;
  speed: number;
  at: number;
  isMoving: boolean;
}
let pull: Pull | undefined;
/** Whether the last press moved the sheet. What a mouse lets go of is then clicked too, which was no press on it. */
let hasPulled = false;

document.addEventListener("pointerdown", (event) => {
  const isOnGrab = event.target instanceof Element && event.target.closest("[data-sheet-grab]") !== null;
  hasPulled = false;
  pull = isOnGrab && event.isPrimary && event.button === 0 ? { across: event.clientX, from: event.clientY, by: 0, speed: 0, at: event.timeStamp, isMoving: false } : undefined;
});

document.addEventListener("pointermove", (event) => {
  const pages = sheet();
  if (!pull || !pages || !event.isPrimary) return;
  const by = Math.max(0, event.clientY - pull.from);
  if (!pull.isMoving && by < SLIP) return;
  if (!pull.isMoving && event.target instanceof Element) event.target.closest("[data-sheet-grab]")?.setPointerCapture(event.pointerId);
  pull = { ...pull, by, speed: (by - pull.by) / Math.max(1, event.timeStamp - pull.at), at: event.timeStamp, isMoving: true };
  pages.style.transitionProperty = "none";
  pages.style.translate = `0 ${by}px`;
});

/** Lets the sheet go: down when it was pulled a quarter of its height or flicked, and otherwise back up. */
function letGo(event: PointerEvent): void {
  const pages = sheet();
  const last = pull;
  pull = undefined;
  if (!last?.isMoving || !pages) return;
  hasPulled = true;
  pages.style.removeProperty("transition-property");
  pages.style.removeProperty("translate");
  // A finger that rested before it was lifted is not flicking.
  const isFlick = last.speed > 0.5 && event.timeStamp - last.at < 80;
  if (event.type === "pointerup" && (isFlick || last.by > pages.offsetHeight / 4)) pages.close();
}
document.addEventListener("pointerup", letGo);
document.addEventListener("pointercancel", letGo);

/**
 * Claims a swipe on the sheet's top part, whichever way it goes, as the page's own. Unclaimed, Chrome takes a flick for a
 * scroll that runs on after it, and the next tap, such as the one that opens the sheet again, only stops that scroll:
 * nothing is clicked.
 */
function claim(event: TouchEvent): void {
  const finger = event.touches[0];
  if (!pull || !finger || !event.cancelable) return;
  if (Math.hypot(finger.clientX - pull.across, finger.clientY - pull.from) >= SLIP) event.preventDefault();
}

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  // A key's click has no detail, and is always a press.
  if (!target || (hasPulled && event.detail > 0)) return;
  const sections = target.closest("[data-open-sections]");
  if (sections || target.closest("[data-open-pages]")) {
    // With script the link opens the sheet. Without it, it goes to the list at the foot of the page.
    event.preventDefault();
    closeMenu();
    showTab(sections ? "sections" : "pages");
    sheet()?.showModal();
    requestAnimationFrame(revealCurrent);
    return;
  }
  if (target.closest("[data-open-formats]")) return menu()?.hidden ? openMenu() : closeMenu();
  const tab = target.closest<HTMLElement>("[data-sheet-tab]");
  if (tab) {
    showTab(tab.dataset.sheetTab ?? "pages");
    return revealCurrent();
  }
  // The handle, a jump to a section, or a press on the backdrop puts the sheet away.
  if (target.closest("[data-sheet-close], [data-sheet-jump]") || target === sheet()) sheet()?.close();
  closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || menu()?.hidden !== false) return;
  closeMenu();
  opener()?.focus();
});

document.addEventListener("bruhs:format", showFormat);
onPage(() => {
  showFormat();
  // On the sheet's top part alone: heard from the document, it would hold up every scroll of the page.
  document.querySelector<HTMLElement>("[data-sheet-grab]")?.addEventListener("touchmove", claim, { passive: false });
});
