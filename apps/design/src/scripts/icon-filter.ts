/** Keep one set of buttons, including their drawings and keyboard state, in both views. */
export function iconFilter(library: HTMLElement): () => void {
  const field = document.querySelector<HTMLInputElement>("[data-library-search] [data-filter-input]")!;
  const count = document.querySelector<HTMLElement>("[data-library-search] [data-filter-count]")!;
  const results = library.querySelector<HTMLElement>("[data-icon-results]")!;
  const similar = library.querySelector<HTMLElement>("[data-similar]")!;
  const sections = [...library.querySelectorAll<HTMLElement>("[data-icon-category]")].map(section => ({
    section,
    grid: section.querySelector<HTMLElement>("[data-category-grid]")!,
    tiles: [...section.querySelectorAll<HTMLElement>("[data-icon]")],
  }));
  const tiles = sections.flatMap(section => section.tiles);
  const records = tiles.map(tile => ({
    k: "icon" as const,
    n: tile.dataset.icon!,
    a: tile.dataset.filter!.split(" ").slice(1),
    h: "Icons",
    u: `/icons#${tile.id}`,
    tile,
  }));
  const byName = new Map(records.map(record => [record.n, record.tile]));
  let rank: typeof import("@/site/search-index").search | undefined;
  // Load the same search code as the palette on demand. Literal filtering still works offline.
  const load = async () => {
    if (rank) return;
    const tools = await import("@/site/search-index").catch(() => undefined);
    if (!tools || !library.isConnected) return;
    rank = tools.search;
    if (field.value.trim()) filter();
  };
  field.addEventListener("focus", load);
  if (field.value.trim()) void load();

  function filter() {
    const query = field.value.trim().toLowerCase();
    const scope = document.querySelector<HTMLElement>('[data-filter-scope][aria-current="true"]')?.dataset.filterScope;
    const fill = document.querySelector('[data-set-icon-style="fill"][aria-pressed="true"]');
    const included = records.filter(({ tile }) => (scope === "all" || scope === tile.dataset.scope) && !(fill && tile.hasAttribute("data-no-fill")));
    const hits = query && rank ? rank(included, query, included.length, "Icons")[0] : undefined;
    const shown = new Set(query && rank ? hits?.results.map(result => byName.get(result.n)!) : included.map(record => record.tile).filter(tile => tile.dataset.filter!.includes(query)));
    for (const tile of tiles) tile.hidden = !shown.has(tile);

    if (query) {
      // Move matches into ranked order. Unmatched tiles stay in the document for size and style changes.
      const focused = document.activeElement;
      results.append(...shown);
      if (focused instanceof HTMLElement && shown.has(focused)) focused.focus({ preventScroll: true });
    } else if (!results.hidden) {
      for (const { grid, tiles } of sections) grid.append(...tiles);
    }
    results.hidden = !query;
    similar.hidden = !hits?.approximate;
    library.querySelector<HTMLElement>("[data-icon-credit]")!.hidden = !!query;
    for (const { section, tiles } of sections) section.hidden = !!query || tiles.every(tile => tile.hidden);
    count.textContent = query ? `${shown.size} of ${included.length}` : "";
    document.dispatchEvent(new CustomEvent("bruhs:filtered"));
  }
  return filter;
}
