/** Astro restores the window's position. Here the page scrolls inside the window, between the two bars. */
import { onPage } from "@/scripts/page";

const page = () => document.querySelector<HTMLElement>("[data-page-scroll]");
const positions = new Map<number, number>();
let path = location.pathname;
let restore: number | undefined;

onPage(() => {
  path = location.pathname;
  const box = page();
  if (!box) return;
  if (restore !== undefined) {
    const top = restore;
    restore = undefined;
    box.scrollTop = top;
    // Wide examples can add a scroll indicator on first layout. Retry if the page was still too short.
    if (box.scrollTop < top) requestAnimationFrame(() => requestAnimationFrame(() => (box.scrollTop = top)));
  }
  box.addEventListener("scroll", () => {
    if (history.state && path === location.pathname) positions.set(history.state.index, box.scrollTop);
  });
});

// Back and Forward between sections leave the same page in place. Across pages, wait for the new body.
window.addEventListener("popstate", (event) => {
  if (!event.state) return;
  const top = positions.get(event.state.index) ?? 0;
  if (location.pathname !== path) {
    restore = top;
    return;
  }
  const box = page();
  if (box) box.scrollTop = top;
});

// Before a link or control takes focus, let the browser scroll the page with its usual keys.
document.addEventListener("keydown", (event) => {
  if (event.target === document.body && ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
    page()?.focus({ preventScroll: true });
  }
});
