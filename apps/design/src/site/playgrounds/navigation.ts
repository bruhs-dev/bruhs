import type { Values } from "../playground";
import { escape } from "./text";

export function navigation(v: Values): string {
  const label = escape(v.label.trim() || "Projects");
  const detail = escape(v.detail.trim() || "Your shared workspaces.");
  switch (v.kind) {
    case "Tabs":
      return `<div class="tabs" role="tablist" aria-label="Workspace">
  <button type="button" class="tab" role="tab" id="work-tab" aria-controls="work-panel" aria-selected="true">${label}</button>
  <button type="button" class="tab" role="tab" id="team-tab" aria-controls="team-panel" aria-selected="false" tabindex="-1">Team</button>
</div>
<div role="tabpanel" id="work-panel" aria-labelledby="work-tab" tabindex="0" class="pt-4 text-body-sm">${detail}</div>
<div role="tabpanel" id="team-panel" aria-labelledby="team-tab" tabindex="0" class="pt-4 text-body-sm" hidden>Three team members have access.</div>`;
    case "Sidebar":
      return `<nav class="sidebar w-56 max-w-full" aria-label="Workspace">
  <ul role="list">
    <li><a class="sidebar-item" href="#playground" aria-current="page">${label}</a></li>
    <li><a class="sidebar-item" href="#playground">Team</a></li>
    <li><a class="sidebar-item" href="#playground">Settings</a></li>
  </ul>
</nav>`;
    case "Breadcrumb":
      return `<nav aria-label="Breadcrumb" class="-ml-1.5">
  <ol role="list" class="breadcrumb">
    <li><a href="#playground">Workspace</a></li>
    <li><span aria-current="page">${label}</span></li>
  </ol>
</nav>`;
    case "Link":
      return `<p class="text-body text-fg-secondary">Go to <a href="#link" class="link${v.style === "Quiet" ? " link-quiet" : v.style === "No underline" ? " no-underline" : ""}">${label}</a></p>`;
    case "List row":
      return `<ul role="list" class="-mx-3">
  <li><a href="#list-row" class="list-row">
    <span class="min-w-0 flex-1">${label}<span class="block text-body-sm text-fg-secondary">${detail}</span></span>
    <span class="icon-caret-right text-fg-secondary"></span>
  </a></li>
</ul>`;
    case "Pagination": {
      const page = Number(v.page);
      const link = (to: number, rel: string) => to < 1 || to > 3 ? 'aria-disabled="true"' : `href="?page=${to}" rel="${rel}"`;
      return `<nav class="flex flex-wrap items-center justify-between gap-4" aria-label="Pages of projects">
  <p class="text-body-sm text-fg-secondary tabular-nums">${10 * page - 9} to ${10 * page} of 30</p>
  <div class="flex flex-wrap gap-2">
    <a ${link(page - 1, "prev")} class="btn btn-outline btn-sm">Previous</a>
    <a ${link(page + 1, "next")} class="btn btn-outline btn-sm">Next</a>
  </div>
</nav>`;
    }
    default:
      return `<details class="disclosure" open>
  <summary>${label}</summary>
  <p>${detail}</p>
</details>`;
  }
}
