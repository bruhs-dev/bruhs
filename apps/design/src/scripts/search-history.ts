import { scopes, type Scope } from "@/site/search-scopes";
import type { SearchRecord } from "@/site/search-index";

// Never navigate to a URL from storage. Resolve saved paths against this build's page list.
const key = "bruhs-search-history";
type Query = { query: string; scope: Scope };
type History = { queries: Query[]; paths: string[] };
const empty = (): History => ({ queries: [], paths: [] });
let history = empty();
let memoryOnly = false;

function validQuery(entry: Query): boolean {
  return typeof entry?.query === "string" && !!entry.query.trim() && entry.query.length <= 80 && scopes.includes(entry.scope);
}

function read(): History {
  if (memoryOnly) return history;
  try {
    const stored = JSON.parse(localStorage.getItem(key) ?? "null");
    if (!Array.isArray(stored?.queries) || !Array.isArray(stored.paths)) return empty();
    return { queries: stored.queries.filter(validQuery).slice(0, 3), paths: stored.paths.filter((path: unknown) => typeof path === "string").slice(0, 4) };
  } catch {
    return history;
  }
}

function save(next: History): void {
  history = next;
  try {
    if (next.queries.length || next.paths.length) localStorage.setItem(key, JSON.stringify(next));
    else localStorage.removeItem(key);
  } catch {
    memoryOnly = true;
  }
}

export function clearHistory(): void {
  save(empty());
}

export function rememberQuery(query: string, scope: Scope): void {
  if (!validQuery({ query, scope })) return;
  const { queries, paths } = read();
  const others = queries.filter(item => item.scope !== scope || item.query.toLowerCase() !== query.toLowerCase());
  save({ queries: [{ query, scope }, ...others].slice(0, 3), paths });
}

export type Recent = { k: "recent"; n: string; h: Scope; c?: never; w?: never };
export type PaletteGroup = { title: string; results: readonly (SearchRecord | Recent)[]; total?: number };

export function pageSuggestions(list: HTMLElement) {
  const catalog: [string, string, string][] = JSON.parse(list.dataset.pages!);
  const pages = new Map<string, SearchRecord>(catalog.map(([u, n, h]) => [u, { k: "page", n, u, h }]));
  const current = list.dataset.current!;
  const suggested: string[] = JSON.parse(list.dataset.suggestions!);
  const { queries, paths } = read();
  if (pages.has(current)) save({ queries, paths: [current, ...paths.filter(path => path !== current && pages.has(path))].slice(0, 4) });

  return (scope: Scope): PaletteGroup[] => {
    if (scope !== "All") return [{ title: scope, results: [...pages.values()].filter(page => page.h === scope) }];
    const recent = read();
    const previous = recent.paths.filter(path => path !== current && pages.has(path)).slice(0, 3);
    const groups: PaletteGroup[] = [];
    if (recent.queries.length) groups.push({
      title: "Recent searches",
      results: recent.queries.map(({ query, scope }) => ({ k: "recent", n: query, h: scope })),
    });
    if (previous.length) groups.push({ title: "Recently visited", results: previous.map(path => pages.get(path)!) });
    groups.push({ title: "Suggested pages", results: suggested.filter(path => !previous.includes(path)).map(path => pages.get(path)!) });
    return groups;
  };
}
