/** On desktop the page scrolls inside `[data-page-scroll]` below the header; on mobile the window scrolls natively. */
import { onPage } from "@/scripts/page";

const box = () => {
  const el = document.querySelector<HTMLElement>("[data-page-scroll]");
  return el && getComputedStyle(el).overflowY === "auto" ? el : null;
};
const positions = new Map<number, number>();
let path = location.pathname;
let restore: number | undefined;

onPage(() => {
  path = location.pathname;
  const el = box();
  if (!el) return void (restore = undefined);
  if (restore !== undefined) {
    const top = restore;
    restore = undefined;
    el.scrollTop = top;
    if (el.scrollTop < top) requestAnimationFrame(() => requestAnimationFrame(() => (el.scrollTop = top)));
  }
  el.addEventListener("scroll", () => {
    if (history.state && path === location.pathname && box()) positions.set(history.state.index, el.scrollTop);
  });
});

window.addEventListener("popstate", (event) => {
  const el = event.state && box();
  if (!el) return;
  const top = positions.get(event.state.index) ?? 0;
  if (location.pathname !== path) restore = top;
  else el.scrollTop = top;
});

document.addEventListener("keydown", (event) => {
  if (event.target === document.body && ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
    box()?.focus({ preventScroll: true });
  }
});
