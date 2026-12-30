/**
 * Marks the section in view in the contents column and the mobile sheet. The list is plain links without this, so it only adds the mark.
 * Bound on every page load, since the router swaps the page without a reload.
 */
import { onPage } from "@/scripts/page";

function bind(): void {
  const links = [...document.querySelectorAll<HTMLAnchorElement>("[data-contents] a[href^='#'], [data-sheet-jump]")];
  const headings = [...document.querySelectorAll<HTMLElement>("[data-page-main] [data-heading]")];
  const page = document.querySelector<HTMLElement>("[data-page-scroll]");
  if (!page || !links.length || !headings.length || !("IntersectionObserver" in window)) return;
  /** The last heading that has passed the top third of the window is the section being read. */
  const mark = (): void => {
    const visible = headings.filter(heading => !heading.closest("[hidden]"));
    let current = visible[0];
    for (const heading of visible) if (heading.getBoundingClientRect().top <= window.innerHeight / 3) current = heading;
    const scroller = getComputedStyle(page).overflowY === "auto" ? page : document.scrollingElement;
    if (scroller && scroller.scrollTop > 0 && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1) current = visible[visible.length - 1];
    for (const link of links) {
      if (decodeURIComponent(link.hash.slice(1)) === current?.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  };

  const observer = new IntersectionObserver(mark, { rootMargin: "0px 0px -66% 0px", threshold: [0, 1] });
  for (const heading of headings) observer.observe(heading);
  mark();
  // A jump can cross several headings between observer callbacks. Recheck when the sheet opens.
  document.querySelector("[data-pages-sheet]")?.addEventListener("toggle", mark);
  document.addEventListener("astro:before-swap", () => observer.disconnect(), { once: true });
}

onPage(bind);
