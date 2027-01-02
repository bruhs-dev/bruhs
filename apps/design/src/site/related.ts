import { pageAt, pages, type PageEntry } from "./pages.ts";

// Each pair gives the pattern and the matching component preset. Both directions use the same list.
const examples: [string, string, string?][] = [
  ["/authentication", "/forms", "type=Email"],
  ["/onboarding", "/forms"],
  ["/onboarding", "/buttons"],
  ["/settings", "/forms", "state=Invalid"],
  ["/settings", "/buttons", "state=Loading"],
  ["/search", "/forms", "type=Search"],
  ["/search", "/code", "kind=Shortcut"],
  ["/data-management", "/tables", "selection=Checkboxes"],
  ["/data-management", "/navigation", "kind=Pagination"],
  ["/file-uploads", "/feedback", "tone=Critical"],
  ["/file-uploads", "/buttons", "tone=Outline"],
  ["/destructive-actions", "/overlays", "intent=Danger"],
  ["/destructive-actions", "/badges", "tone=Warning&mark=None"],
  ["/destructive-actions", "/feedback", "kind=Toast"],
  ["/approvals", "/feedback", "tone=Critical"],
  ["/approvals", "/buttons"],
  ["/approvals", "/overlays"],
];

export function relatedExamples(page: PageEntry) {
  const pattern = page.kind === "pattern";
  return examples.filter((pair) => pair[pattern ? 0 : 1] === page.path).map(([workflow, component, preset]) => {
    const target = pageAt(pattern ? component : workflow);
    const query = pattern && preset ? `?${preset}` : "";
    return { target, href: `${target.path}${query}#${target.sections![0].id}` };
  });
}

// Start with the workflows and controls that go together, then nearby reading and common entry points.
export function suggestions(page: PageEntry): PageEntry[] {
  const related = relatedExamples(page).map(({ target }) => target);
  const position = pages.indexOf(page);
  const peers = pages.filter(other => other.group === page.group && other.kind !== "home")
    .sort((a, b) => Math.abs(pages.indexOf(a) - position) - Math.abs(pages.indexOf(b) - position));
  const defaults = ["/start", "/colors", "/typography", "/icons", "/buttons", "/forms", "/tables"].map(pageAt);
  const candidates = page.kind === "home" ? defaults : [...related, ...peers, ...defaults];
  return [...new Set(candidates)].filter(other => other.path !== page.path).slice(0, 6);
}
