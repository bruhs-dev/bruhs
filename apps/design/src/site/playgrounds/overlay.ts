import type { Values } from "../playground";
import { escape } from "./text";

export function overlay(v: Values): string {
  const label = escape(v.label.trim() || "Share project");
  const title = escape(v.title.trim() || "Share this project?");
  const action = escape(v.action.trim() || "Share");
  const trigger = "btn btn-outline max-w-full whitespace-normal";
  if (v.kind === "Tooltip") {
    return `<div class="group flex w-full flex-col items-center gap-2">
  <span id="project-hint" role="tooltip" class="tooltip max-w-full wrap-anywhere opacity-0 transition-opacity group-has-focus-visible:opacity-100 group-hover:opacity-100">${escape(v.hint.trim() || "Invite collaborators")}</span>
  <button type="button" class="${trigger}" aria-describedby="project-hint">
  ${label}
  </button>
</div>`;
  }
  if (v.kind === "Menu") {
    return `<button type="button" class="${trigger} pr-2.5" popovertarget="project-menu" aria-haspopup="menu">${label}<span class="icon-caret-down"></span></button>
<div id="project-menu" popover class="popover w-56" role="menu" aria-label="${label}">
  <button type="button" class="menu-item" role="menuitem" popovertarget="project-menu" popovertargetaction="hide">${action}</button>
  <button type="button" class="menu-item" role="menuitem" popovertarget="project-menu" popovertargetaction="hide">Duplicate</button>
  <button type="button" class="menu-item" role="menuitem" popovertarget="project-menu" popovertargetaction="hide">Archive</button>
</div>`;
  }
  const open = `<button type="button" class="${trigger}" onclick="projectDialog.showModal()">${label}</button>`;
  const outside = v.dismiss === "Dismiss" ? ' closedby="any"' : "";
  if (v.kind === "Command palette") {
    return `${open}
<dialog id="projectDialog" class="dialog palette" aria-label="${title}" data-filter${outside}>
  <div class="palette-field">
    <span class="icon-magnifying-glass"></span>
    <input type="text" role="combobox" aria-expanded="true" aria-controls="project-actions" aria-autocomplete="list" aria-activedescendant="project-primary" aria-label="Search commands" placeholder="Search commands" autocomplete="off" />
    <form method="dialog"><button type="submit" class="btn btn-ghost btn-sm btn-icon" aria-label="Close"><span class="icon-x"></span></button></form>
  </div>
  <div class="palette-list" id="project-actions" role="listbox" aria-label="${title}">
    <button type="button" class="menu-item" role="option" id="project-primary" tabindex="-1" aria-selected="true">${action}</button>
    <button type="button" class="menu-item" role="option" id="project-copy" tabindex="-1" aria-selected="false">Duplicate project</button>
    <button type="button" class="menu-item" role="option" id="project-archive" tabindex="-1" aria-selected="false">Archive project</button>
  </div>
  <p class="palette-status" role="status"></p>
</dialog>`;
  }
  const sheet = v.kind === "Sheet";
  return `${open}
<dialog id="projectDialog" class="${sheet ? "sheet sm:mx-auto sm:max-w-md" : "dialog"}" aria-labelledby="project-title"${outside}>
  <form method="dialog" class="flex flex-col gap-4${sheet ? " p-5" : ""}">
    <h2 id="project-title" class="text-h3 wrap-anywhere">${title}</h2>
    <div class="flex flex-wrap justify-end gap-3">
      <button type="button" class="btn btn-ghost" onclick="projectDialog.close()">Cancel</button>
      <button type="submit" value="confirm" class="btn ${v.intent === "Danger" ? "btn-danger" : "btn-primary"} max-w-full whitespace-normal">${action}</button>
    </div>
  </form>
</dialog>`;
}
