/**
 * Search. The index is one file, fetched the first time someone reaches for search and then kept. Matching runs
 * here, on every key. Enter copies a token, a class or an icon in the chosen format, and opens a page, section or example;
 * Command Enter opens the page a token, a class or an icon is on. Right lists what else a row can do: each format it
 * copies in, and its page. Nothing typed is ever turned into markup.
 *
 * The dialog is the theme's command palette, and the theme's script does what it does for any palette: it opens this
 * one on Command K, moves the mark with Down and Up, names the marked row to the field, presses that row on Enter,
 * and opens the menu of its actions. What is here is the search's own: its index, its rows, what a row says, and what a press on one does.
 */
import { navigate } from "astro:transitions/client";
import { copy } from "@bruhs/theme/script";
import { chosenFormat } from "@/scripts/copy";
import { drawFound } from "@/scripts/icon-drawings";
import { onPage } from "@/scripts/page";
import { copyMessage, FORMAT_LABELS, type FormatId, pick } from "@/site/formats";
import { clearHistory, pageSuggestions, rememberQuery, type PaletteGroup, type Recent } from "@/scripts/search-history";
import type { Scope } from "@/site/search-scopes";
import type { SearchRecord } from "@/site/search-index";

// The theme supplies a minimum row height for both a mouse and a finger.
const row = "menu-item text-code @max-xs:flex-wrap @max-xs:py-1 @max-xs:gap-y-0";

let index: Promise<void> | undefined;
let loaded: { tools: typeof import("./search-results"); records: SearchRecord[] } | undefined;
type Row = SearchRecord | Recent;
let shown: Row[] = [];
let scope: Scope = "All";
let suggestions: ReturnType<typeof pageSuggestions>;

/** The index, fetched once. A failure is forgotten, so the next try fetches again. */
function load(): Promise<void> {
  index ??= Promise.all([
    import("./search-results"),
    fetch("/search.json").then(response => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json() as Promise<SearchRecord[]>;
    }),
  ]).then(([tools, records]) => {
    loaded = { tools, records };
  });
  index.catch(() => {
    index = undefined;
  });
  return index;
}

const part = <Kind extends HTMLElement = HTMLElement>(name: string): Kind | null => document.querySelector<Kind>(`[data-search-${name}]`);
// Search is not one page's: it copies in the chosen format wherever it is opened, and a record without it copies as a class.
const copies = (record: SearchRecord): string | null => (record.c ? pick(record.c, chosenFormat()).text : null);

function mark(name: string): Node {
  const found = part<HTMLTemplateElement>("marks")?.content.querySelector(`[data-mark="${name}"]`);
  return found ? found.cloneNode(true) : document.createTextNode("");
}

function status(message: string, retry = false): void {
  const slot = part("status");
  if (!slot) return;
  slot.replaceChildren(message);
  if (!retry) return;
  const again = document.createElement("button");
  again.type = "button";
  again.className = "btn btn-outline btn-sm";
  again.dataset.searchRetry = "";
  again.textContent = "Try again";
  slot.append(again);
}

/** The row the theme's script has marked, and the record a row stands for. */
const marked = (): HTMLElement | null => part("results")?.querySelector<HTMLElement>('[role="option"][aria-selected="true"]') ?? null;
const recordOf = (option: Element | null): Row | undefined => (option instanceof HTMLElement ? shown[Number(option.dataset.at)] : undefined);

/**
 * Says, on the rows and in the line of keys, what Enter does. Every row says where it leads. The marked one says what
 * Enter does instead: for a token, the text it copies, which stands in for its page; for a page or a section, "Open"
 * beside the page it is on. The theme's script moves the mark, and this follows it.
 */
function say(): void {
  const chosen = marked();
  for (const option of part("results")?.querySelectorAll<HTMLElement>('[role="option"]') ?? []) {
    const record = recordOf(option);
    const side = option.querySelector<HTMLElement>("[data-side]");
    if (!record || !side) continue;
    if (option !== chosen) side.textContent = record.h;
    else if (record.c) side.textContent = `Copy ${copies(record)}`;
    else {
      const does = document.createElement("span");
      does.className = "ml-3 text-fg";
      does.textContent = record.k === "recent" ? "Search" : "Open";
      side.replaceChildren(record.h, does);
    }
  }
  const record = recordOf(chosen);
  const enter = part("enter");
  if (enter) enter.textContent = record?.c ? "Copy" : record?.k === "recent" ? "Search" : "Open";
  const hint = part("actions-hint");
  if (hint) hint.hidden = !record?.c || !("popover" in HTMLElement.prototype);
}

function render(groups: PaletteGroup[], query: string): void {
  const list = part("results");
  if (!list) return;
  shown = groups.flatMap((group) => group.results);
  const copyHint = part("copy-hint");
  if (copyHint) copyHint.hidden = !shown.some((record) => record.c);
  const built: Node[] = [];
  let at = 0;
  for (const group of groups) {
    const heading = document.createElement("p");
    heading.className = "palette-heading";
    heading.setAttribute("role", "presentation");
    heading.textContent = group.title;
    if (group.total !== undefined) {
      const count = document.createElement("span");
      count.className = "tabular-nums";
      count.textContent = group.total > group.results.length ? `${group.results.length} of ${group.total}` : String(group.total);
      heading.append(count);
    }
    built.push(heading);
    for (const record of group.results) {
      const option = document.createElement("div");
      option.id = `search-option-${at}`;
      option.className = row + (record.k === "example" ? " py-1" : " py-0");
      option.setAttribute("role", "option");
      // The first row is the marked one. The theme's script moves the mark from there.
      option.setAttribute("aria-selected", String(at === 0));
      option.dataset.at = String(at);
      // A row that copies says "Copied" for a moment before the search closes itself, so a press leaves it open.
      if (record.k === "recent") option.dataset.keepOpen = "";
      if (record.c) {
        option.setAttribute("data-keep-open", "");
        option.dataset.actions = "search-actions";
        option.setAttribute("aria-haspopup", "menu");
      }
      const lead = document.createElement("span");
      lead.className = "flex w-4 shrink-0 justify-center";
      if (record.w) {
        const swatch = document.createElement("span");
        swatch.className = "block size-4 rounded-seed inset-ring inset-ring-hairline forced-color-adjust-none";
        swatch.style.background = record.w;
        lead.append(swatch);
      } else lead.append(mark(record.k === "token" ? "class" : record.k));
      // An icon's row starts with the icon itself, drawn once its drawing is in.
      const picture = record.k === "icon" ? lead.querySelector<HTMLElement>("[data-draw]") : null;
      if (picture) picture.dataset.iconDrawing = record.n;
      const name = document.createElement("span");
      name.className = "min-w-0 flex-1 wrap-anywhere";
      name.append(query && loaded ? loaded.tools.highlighted(record.n, query) : record.n);
      const side = document.createElement("span");
      side.className = "ml-auto shrink-0 pl-3 text-label-sm text-fg-secondary @xs:max-w-1/2 @max-xs:order-last @max-xs:w-full @max-xs:pl-0 @max-xs:wrap-anywhere";
      side.dataset.side = "";
      // The last words often distinguish tasks. Let their names and destinations wrap on a phone.
      if (record.k !== "example" && record.k !== "recent" && record.k !== "page") {
        name.classList.add("@xs:truncate");
        side.classList.add("@xs:truncate");
      }
      // Suggested pages all open. In a narrow list, give the page name the whole row.
      if (!query && record.k === "page") {
        lead.classList.add("@max-xs:hidden");
        side.classList.add("@max-xs:hidden");
      }
      option.append(lead, name, side);
      if (record.c) option.append(mark("actions"));
      built.push(option);
      at += 1;
    }
  }
  list.replaceChildren(...built);
  list.scrollTop = 0;
  drawFound(list);
  // The field says whether it has a list open and which row is the chosen one. With no rows it names neither.
  const field = part("input");
  field?.setAttribute("aria-expanded", String(shown.length > 0));
  if (shown.length) field?.setAttribute("aria-activedescendant", "search-option-0");
  else field?.removeAttribute("aria-activedescendant");
  say();
}

function setScope(next: Scope): void {
  scope = next;
  part<HTMLSelectElement>("filter")!.value = scope;
  for (const button of document.querySelectorAll<HTMLElement>("[data-search-scope]")) {
    button.setAttribute("aria-pressed", String(button.dataset.searchScope === scope));
  }
}

function chooseScope(next: Scope): void {
  setScope(next);
  part("input")?.focus({ preventScroll: true });
  update();
}

function update(): void {
  const field = part<HTMLInputElement>("input");
  if (!field) return;
  const query = field.value.trim();
  const format = part("format");
  if (format) format.textContent = FORMAT_LABELS[chosenFormat()];
  const clear = part("clear")!;
  clear.hidden = true;
  const said = part("said")!;
  said.textContent = "";
  if (!query && scope !== "Tokens" && scope !== "Icons") {
    const groups = suggestions(scope);
    clear.hidden = groups.length === 1;
    render(groups, "");
    return status("");
  }
  if (!loaded) {
    render([], "");
    status("Loading");
    // A late response must not replace the selection after the field, filter or page changed.
    const requested = scope;
    const current = () => field.isConnected && field.value.trim() === query && requested === scope;
    load().then(
      () => {
        if (current()) update();
      },
      () => {
        if (current()) status("Search could not load. Check your connection and try again.", true);
      },
    );
    return;
  }
  const groups = loaded.tools.results(loaded.records, query, scope);
  render(groups, query);
  const total = groups.reduce((sum, group) => sum + (group.total ?? group.results.length), 0);
  if (total) said.textContent = `${total} ${total === 1 ? "result" : "results"}`;
  status(total ? "" : `Nothing matches ${query.slice(0, 60)}${scope === "All" ? "" : " in " + scope}.`);
}

function close(): void {
  part<HTMLDialogElement>("dialog")?.close();
}

function open(): void {
  const dialog = part<HTMLDialogElement>("dialog");
  if (dialog && !dialog.open) dialog.showModal();
}

/** What the search does each time it opens, whether a button of the site's opened it or the theme's script did. */
function opened(): void {
  void load().catch(() => undefined);
  const field = part<HTMLInputElement>("input");
  if (field) field.value = "";
  setScope("All");
  // Emptied, so that copying the same thing again is said again.
  const said = part("said");
  if (said) said.textContent = "";
  update();
}

const watched = new WeakSet<Element>();
/** Follows the dialog of the page that is here now: each page the router brings has its own. */
function watch(): void {
  const dialog = part<HTMLDialogElement>("dialog");
  if (!dialog || watched.has(dialog)) return;
  watched.add(dialog);
  suggestions = pageSuggestions(part("results")!);
  const filter = part<HTMLSelectElement>("filter")!;
  // The palette normally uses these keys to move between rows. The native picker needs them too.
  filter.addEventListener("keydown", event => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") event.stopPropagation();
  });
  filter.addEventListener("change", () => chooseScope(filter.value as Scope));
  new MutationObserver(() => {
    if (dialog.open) opened();
  }).observe(dialog, { attributes: true, attributeFilter: ["open"] });
}

/** Copies what a record stands for, as `text` or in the chosen format, or opens its page. */
async function act(record: Row, go: boolean, format?: FormatId): Promise<void> {
  const field = part<HTMLInputElement>("input")!;
  if (record.k === "recent") {
    field.value = record.n;
    chooseScope(record.h);
    return;
  }
  const query = field.value.trim();
  const chosen = scope;
  const text = go ? null : (format && record.c?.[format]) ?? copies(record);
  if (text === null) {
    rememberQuery(query, chosen);
    close();
    await navigate(record.u);
    return;
  }
  const ok = await copy(text);
  if (ok) rememberQuery(query, chosen);
  // Said inside the dialog: while it is open, the page behind it is inert and a status out there is not read.
  const said = part("said");
  if (said) said.textContent = ok ? copyMessage("copied", text) : "";
  const side = part("results")?.querySelector<HTMLElement>(`[data-at="${shown.indexOf(record)}"] [data-side]`);
  if (!ok) {
    // The value itself goes in the row, to be selected and copied by hand, and the list says why.
    if (side) {
      side.textContent = text;
      side.classList.add("select-all", "text-fg");
    }
    status(copyMessage("failed", text));
    return;
  }
  if (side) side.replaceChildren(mark("copied"), ` Copied ${text}`);
  setTimeout(close, 650);
}

document.addEventListener("bruhs:open-search", open);

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  if (target.closest("[data-open-search]")) return open();
  if (target.closest("[data-search-retry]")) return update();
  const filter = target.closest<HTMLElement>("[data-search-scope]");
  if (filter) return chooseScope(filter.dataset.searchScope as Scope);
  if (target.closest("[data-search-clear]")) {
    clearHistory();
    part("input")?.focus();
    update();
    part("said")!.textContent = "History cleared";
    return;
  }
  const dialog = part<HTMLDialogElement>("dialog");
  // A press on the backdrop lands on the dialog itself.
  if (target === dialog) return close();
  // One of the marked row's actions. The theme's script has put the menu away, and for its page the search with it.
  const action = target.closest<HTMLElement>("[data-search-copy], [data-search-visit]");
  if (action) {
    const on = recordOf(marked());
    if (on) void act(on, action.dataset.searchVisit !== undefined, action.dataset.searchCopy as FormatId | undefined);
    return;
  }
  const option = target.closest<HTMLElement>('[data-search-results] [role="option"]');
  const record = option ? shown[Number(option.dataset.at)] : undefined;
  if (record) void act(record, (event as MouseEvent).metaKey || (event as MouseEvent).ctrlKey);
});

document.addEventListener("input", (event) => {
  if (event.target instanceof Element && event.target.matches("[data-search-input]")) update();
});

// The theme's script moves the mark and says so on the list.
document.addEventListener("bruhs:select", (event) => {
  if (event.target instanceof Element && event.target.matches("[data-search-results]")) say();
});

// It says that a row's actions are about to open, too, and leaves what is in them to the page.
document.addEventListener("bruhs:actions", (event) => {
  const { item, menu } = event.detail;
  const record = menu.matches("[data-search-actions]") ? recordOf(item) : undefined;
  if (record?.c) loaded?.tools.fill(menu, record, mark("open-keys"));
});

// Down, Up, Right and Enter are the theme's script's. With Command or Control, Enter opens the page a token is on,
// from the field and from the menu that says so.
document.addEventListener("keydown", (event) => {
  if (!(event.target instanceof Element) || !event.target.matches("[data-search-input], [data-search-actions] *")) return;
  const record = event.key === "Enter" && (event.metaKey || event.ctrlKey) ? recordOf(marked()) : undefined;
  if (!record) return;
  void act(record, true);
  event.preventDefault();
});

// Reaching for search fetches the index, so it is there by the first key.
for (const reach of ["pointerenter", "focusin", "touchstart"] as const) {
  document.addEventListener(
    reach,
    (event) => {
      if (event.target instanceof Element && event.target.closest("[data-open-search]")) void load().catch(() => undefined);
    },
    { capture: true, passive: true },
  );
}

/** Arriving at a token's address puts focus on it, so the next Enter copies it. */
function land(): void {
  let id = "";
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch {
    return;
  }
  const item = id ? document.getElementById(id) : null;
  if (item?.matches("[data-copy]")) item.focus({ preventScroll: true });
}

onPage(() => {
  close();
  watch();
  land();
});
window.addEventListener("hashchange", land);
