/**
 * Lets the keyboard into a block that scrolls sideways: a wide table, or code with a long line. Such a block can be
 * scrolled from the keyboard only if it, or something in it, can take focus. Giving every code block a place in the
 * Tab order would add dozens of stops to a page for the sake of the few that overflow, so only those get one, and
 * they give it up when the window grows wide enough to show them whole.
 */
import { onPage } from "@/scripts/page";

const CANDIDATES = "[data-page-main] :is(pre, [data-scroll], .overflow-x-auto:has(> table))";
const FOCUSABLE = "a[href], button, input, select, textarea, summary, [tabindex]";

/** A persistent cue for touch screens with overlay scrollbars. Keep it outside copied markup. */
function indicator(box: HTMLElement): () => void {
  const anchor = box.closest("[data-demo-preview]") ?? box;
  const track = document.createElement("div");
  track.dataset.scrollTrack = "";
  track.setAttribute("aria-hidden", "true");
  track.className = "mx-4 mb-2 h-1 overflow-hidden rounded-orb bg-fill";
  const thumb = document.createElement("div");
  thumb.className = "h-full rounded-orb bg-fg-tertiary forced-colors:bg-[CanvasText]";
  track.append(thumb);
  const position = () => {
    thumb.style.width = `${100 * box.clientWidth / box.scrollWidth}%`;
    thumb.style.marginLeft = `${100 * box.scrollLeft / box.scrollWidth}%`;
  };
  box.addEventListener("scroll", position, { passive: true });
  return () => {
    const style = getComputedStyle(box);
    const overflow = box.clientWidth && box.scrollWidth > box.clientWidth + 1 && /auto|scroll/.test(style.overflowX);
    const borders = parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
    if (!overflow || box.offsetHeight - box.clientHeight > borders + 1) return track.remove();
    if (!track.isConnected) {
      if (anchor.nextElementSibling?.hasAttribute("data-scroll-track")) return;
      anchor.after(track);
    }
    position();
  };
}

function settle(box: HTMLElement): void {
  // Leave demo controls alone. A wide code example needs the same keyboard access as the guide.
  if (box.closest("[data-demo-preview]") && !box.matches("pre.code-block")) return;
  const overflows = /auto|scroll/.test(getComputedStyle(box).overflowX) && box.scrollWidth > box.clientWidth + 1;
  // Something inside that takes focus already brings the keyboard in.
  const needs = overflows && !box.querySelector(FOCUSABLE);
  if (needs === box.hasAttribute("data-scroll-focus")) return;
  box.toggleAttribute("data-scroll-focus", needs);
  // A box with a name, such as a table's, is announced by it. Code is read as it stands.
  const name = box.dataset.scroll;
  if (needs) {
    box.tabIndex = 0;
    if (name) {
      box.setAttribute("role", "group");
      box.setAttribute("aria-label", name);
    }
  } else {
    box.removeAttribute("tabindex");
    if (name) {
      box.removeAttribute("role");
      box.removeAttribute("aria-label");
    }
  }
}

// Some engines focus a scrolling pre but still send arrows to the page.
document.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
  const box = event.target;
  if (!(box instanceof HTMLElement) || !box.matches("pre[data-scroll-focus]")) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  box.scrollBy({ left: (event.key === "ArrowRight" ? 1 : -1) * box.clientWidth / 2 });
});

function bind(): void {
  if (!("ResizeObserver" in window)) return;
  // A block is measured when it is first laid out and whenever its width changes, such as when its fold opens.
  const indicators = new WeakMap<HTMLElement, () => void>();
  const touch = matchMedia("(pointer: coarse)").matches;
  const observer = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const box = entry.target as HTMLElement;
      settle(box);
      indicators.get(box)?.();
    }
  });
  const watch = (box: HTMLElement) => {
    if (box.matches("pre") && box.closest("[data-scroll]")) return;
    // Desktop phone previews can overflow even with a wide browser window.
    if (touch || box.closest("[data-demo]:has([data-preview-tools]) [data-demo-preview]")) {
      indicators.set(box, indicator(box));
    }
    observer.observe(box);
  };
  document.querySelectorAll<HTMLElement>(CANDIDATES).forEach(watch);
  // Playgrounds replace the example, and resetting a pattern replaces its entire subtree.
  const preview = document.querySelector<HTMLElement>('[data-demo]:has([data-playground="code"], [data-playground="table"], [data-pattern-controls]) [data-demo-preview]');
  if (preview) {
    let boxes = preview.querySelectorAll<HTMLElement>(CANDIDATES);
    new MutationObserver(() => {
      for (const box of boxes) {
        observer.unobserve(box);
        indicators.get(box)?.();
      }
      boxes = preview.querySelectorAll<HTMLElement>(CANDIDATES);
      boxes.forEach(watch);
    }).observe(preview, { childList: true });
  }
  document.addEventListener("astro:before-swap", () => observer.disconnect(), { once: true });
}

onPage(bind);
