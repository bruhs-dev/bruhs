import type { Playground, Values } from "../playground";
import { escape, slug } from "./text";

export const messages: Record<string, [string, string]> = {
  Normal: ["Changes saved.", "icon-check"],
  Critical: ["Couldn’t save changes. Check your connection and try again.", "icon-warning-circle"],
  Warning: ["You have unsaved changes.", "icon-warning"],
  Accent: ["A new version is available.", "icon-info"],
  Neutral: ["Drafts are stored on this device.", "icon-info"],
};

export function button(v: Values): string {
  const label = escape(v.label.trim() || "Save draft");
  const small = v.size === "Small";
  const icon = v.icon && v.placement !== "None" ? `<span class="icon-${escape(v.icon)}"></span>` : "";
  const only = icon && v.placement === "Icon only";
  const before = v.placement === "Before";
  const padding = before ? (small ? " pl-2" : " pl-2.5") : (small ? " pr-2" : " pr-2.5");
  const classes = `btn btn-${slug(v.tone)}${small ? " btn-sm" : ""}${only ? " btn-icon" : icon ? padding : ""}`;
  const state = v.state === "Disabled" ? " disabled" : v.state === "Loading" ? ' aria-busy="true" aria-disabled="true"' : "";
  const content = only ? icon : !icon ? label : before ? `${icon} ${label}` : `${label} ${icon}`;
  return `<button type="button" class="${classes}"${only ? ` aria-label="${label}"` : ""}${state}>${content}</button>`;
}

export function feedback(v: Values): string {
  const [fallback, icon] = messages[v.tone];
  const tone = v.tone === "Neutral" ? "" : ` tone-${slug(v.tone)}`;
  return `<div class="${slug(v.kind)}${tone}" role="${v.tone === "Critical" ? "alert" : "status"}">${v.iconMode === "None" ? "" : `\n  <span class="${icon}"></span>`}
  <p>${escape(v.message.trim() || fallback)}</p>
</div>`;
}

export function example(kind: Extract<Playground, "button" | "feedback">, values: Values): string {
  return { button, feedback }[kind](values);
}
