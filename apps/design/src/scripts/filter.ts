/**
 * A page's filter. It narrows the page's rows and shades to those whose name, value or use holds every word typed.
 * A row that doesn't match is hidden, all of it: where the words sit on one part of a row, the row says so with
 * `data-filter-row`. A shade that doesn't match is dimmed, since a band with holes in it is no longer a scale; a band
 * with no match at all is hidden. A section or a group left with nothing is hidden with it.
 */
import { onPage } from "@/scripts/page";
import { matches } from "@/site/match";

onPage(() => {
  const field = document.querySelector<HTMLInputElement>("[data-filter-input]");
  if (!field || document.querySelector("[data-icon-library]")) return;
  const items = [...document.querySelectorAll<HTMLElement>("[data-page-main] [data-filter]")];
  const scopes = [...document.querySelectorAll<HTMLButtonElement>("[data-token-scope]")];
  const empty = document.querySelector<HTMLElement>("[data-token-empty]");
  const similar = document.querySelector<HTMLElement>("[data-token-similar]");
  const count = document.querySelector<HTMLElement>("[data-filter-count]");
  const toolbar = field.closest<HTMLElement>("[data-toolbar]")!;
  let included = items;
  let search: typeof import("@/site/search-index").search | undefined;

  // Keep shades in their original bands and text roles in scale order, even on a fuzzy match.
  const apply = () => {
    const query = field.value.trim();
    const hits = query && search ? search(included.map(item => ({
      k: "token", n: item.id, a: [item.dataset.filter!], h: "", u: "#" + item.id,
    })), query, included.length)[0] : undefined;
    const left = new Set(query && search
      ? hits?.results.map(hit => document.getElementById(hit.n)!)
      : included.filter(item => matches(query, item.dataset.filter ?? "")));
    for (const item of items) {
      const fits = left.has(item);
      if (item.hasAttribute("data-shade")) item.toggleAttribute("data-dimmed", !fits);
      else (item.closest<HTMLElement>("[data-filter-row]") ?? item).hidden = !fits;
    }
    // A band, a section or a group made of items goes when none of them is left. One with prose alone has nothing to
    // filter and stays.
    for (const box of document.querySelectorAll<HTMLElement>("[data-page-main] :is(section[aria-labelledby], [data-filter-group])")) {
      const inside = [...box.querySelectorAll<HTMLElement>("[data-filter]")];
      if (inside.length) box.hidden = !inside.some((item) => left.has(item));
    }
    if (count) count.textContent = query ? `${left.size} of ${included.length}` : "";
    if (empty) empty.hidden = left.size > 0;
    if (similar) similar.hidden = !hits?.approximate;
    document.dispatchEvent(new CustomEvent("bruhs:filtered"));
  };

  const change = () => {
    apply();
    if (getComputedStyle(toolbar).position === "sticky") {
      document.querySelector("[data-page-scroll]")?.scrollTo(0, 0);
    }
  };
  field.addEventListener("input", change);
  if (field.value) apply();

  // Literal filtering still works while the palette search loads, or if it is unavailable.
  const load = async () => {
    search = (await import("@/site/search-index").catch(() => undefined))?.search;
    if (field.isConnected && field.value) apply();
  };
  if (field.value || field === document.activeElement) void load();
  else field.addEventListener("focus", load, { once: true });

  const select = (scope: HTMLButtonElement) => {
    for (const button of scopes) button.setAttribute("aria-current", String(button === scope));
    const id = scope.dataset.tokenScope;
    included = id === "all" ? items : items.filter(item => item.closest<HTMLElement>("[data-collection]")?.dataset.collection === id);
  };
  for (const button of scopes) button.onclick = () => {
    select(button);
    change();
  };
  const reset = () => {
    field.value = "";
    if (scopes.length) select(scopes[0]);
    apply();
  };
  empty!.querySelector<HTMLButtonElement>("[data-token-reset]")!.onclick = () => {
    reset();
    field.focus();
  };

  // A contents or command-palette link can point into a collection the filter hid.
  const reveal = (hash: string) => {
    const target = document.getElementById(hash.slice(1));
    if (!target?.closest("[data-collection]") || !target.closest("[hidden], [data-dimmed]")) return;
    reset();
    target.scrollIntoView();
    if (target.matches("[data-copy]")) target.focus({ preventScroll: true });
  };
  const land = () => reveal(location.hash);
  land();
  document.body.addEventListener("click", event => {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
    if (link) reveal(link.hash);
  });
  window.addEventListener("popstate", land, true);
  document.addEventListener("astro:before-swap", () => window.removeEventListener("popstate", land, true), { once: true });
});
