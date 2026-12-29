// Loaded alongside the index. Opening suggestions and history work even if either request fails.
import { chosenFormat } from "@/scripts/copy";
import type { PaletteGroup } from "@/scripts/search-history";
import { FORMAT_LABELS, FORMATS, pick } from "@/site/formats";
import { search, type SearchRecord } from "@/site/search-index";
import type { Scope } from "@/site/search-scopes";

const TITLES: Readonly<Record<SearchRecord["k"], string>> = { token: "Tokens", class: "Classes", icon: "Icons", section: "Sections", example: "Examples", page: "Pages" };
const featured = {
  Tokens: ["canvas", "surface", "fg", "accent", "persimmon-500", "rounded-grape", "duration-fast"],
  Icons: ["magnifying-glass", "check", "copy", "arrow-right", "gear", "trash", "bruh"],
};

export function results(records: SearchRecord[], query: string, scope: Scope): PaletteGroup[] {
  if (!query && (scope === "Tokens" || scope === "Icons")) {
    const kind = scope === "Tokens" ? "token" : "icon";
    const names = featured[scope];
    const results = records.filter(record => record.k === kind && names.includes(record.n));
    return [{ title: "Suggested " + scope.toLowerCase(), results }];
  }
  return search(records, query, 6, scope).map(group => ({ ...group, title: group.approximate ? "Similar " + TITLES[group.kind].toLowerCase() : TITLES[group.kind] }));
}

/** A name with the letters that matched in the accent: text nodes and spans, never markup from what was typed. */
export function highlighted(name: string, query: string): DocumentFragment {
  const lowered = name.toLowerCase();
  const hit = new Array<boolean>(name.length).fill(false);
  for (const term of query.toLowerCase().split(/\s+/).filter(Boolean)) {
    const at = lowered.indexOf(term);
    if (at >= 0) hit.fill(true, at, at + term.length);
  }
  const out = document.createDocumentFragment();
  for (let i = 0; i < name.length; ) {
    let end = i;
    while (end < name.length && hit[end] === hit[i]) end += 1;
    const text = name.slice(i, end);
    if (hit[i]) {
      const span = document.createElement("span");
      span.className = "text-accent";
      span.textContent = text;
      out.append(span);
    } else out.append(text);
    i = end;
  }
  return out;
}

/** Fills the menu for the row it is about to open on: the format Enter copies in first, the others, then its page. */
export function fill(menu: HTMLElement, record: SearchRecord, keys: Node): void {
  const held = record.c;
  if (!held) return;
  const first = pick(held, chosenFormat()).format;
  const item = (words: string, side: Node | string): HTMLButtonElement => {
    const made = document.createElement("button");
    made.type = "button";
    made.className = "menu-item @max-xs:flex-wrap @max-xs:gap-y-0";
    made.setAttribute("role", "menuitem");
    const says = document.createElement("span");
    says.className = "min-w-0 shrink-0 @xs:max-w-2/3";
    says.textContent = words;
    made.append(says, side);
    return made;
  };
  const formats = [first, ...FORMATS.filter((format) => format !== first && held[format] !== undefined)];
  const rows = formats.map((format) => {
    const text = document.createElement("span");
    text.className = "ml-auto min-w-0 text-code-sm text-fg-secondary @xs:truncate @xs:pl-3 @max-xs:w-full @max-xs:wrap-anywhere";
    text.textContent = held[format] ?? "";
    const made = item(`Copy ${FORMAT_LABELS[format]}`, text);
    made.dataset.searchCopy = format;
    // The row says "Copied" before the search closes itself, as it does for a press on the row.
    made.setAttribute("data-keep-open", "");
    return made;
  });
  const line = document.createElement("div");
  line.className = "my-1 border-t border-hairline";
  line.setAttribute("role", "separator");
  const open = item("Open the page", keys);
  open.dataset.searchVisit = "";
  menu.setAttribute("aria-label", `Actions for ${record.n}`);
  menu.replaceChildren(...rows, line, open);
}
