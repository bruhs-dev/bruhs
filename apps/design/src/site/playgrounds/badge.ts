import type { Values } from "../playground";
import { escape, slug } from "./text";

const marks: Record<string, string> = { Check: "icon-check", Warning: "icon-warning", Pulse: "icon-pulse", Star: "icon-star" };

export function badge(v: Values): string {
  if (v.kind === "Avatar") {
    const name = v.person.trim() || "Ada Lin";
    const words = name.split(/\s+/);
    const initials = words.slice(0, 2).map((word) => [...word][0]).join("").toUpperCase();
    const size = v.size === "Small" ? " avatar-sm" : v.size === "Large" ? " avatar-lg" : "";
    return `<span class="flex items-center gap-2 text-body-sm">
  <span class="avatar${size}" aria-hidden="true">${escape(initials)}</span>
  ${escape(name)}
</span>`;
  }

  const tone = v.tone === "Neutral" ? "" : ` tone-${slug(v.tone)}`;
  const outline = v.style === "Outline" ? " badge-outline" : "";
  const before = v.position === "Before";
  const icon = marks[v.mark] ? `<span class="${marks[v.mark]} size-3.5"></span>` : "";
  const padding = !icon ? "" : before ? " pl-1" : " pr-1";
  const label = escape(v.label.trim() || "Synced");
  const content = !icon ? label : before ? `${icon} ${label}` : `${label} ${icon}`;
  return `<span class="badge${tone}${outline}${padding} max-w-full whitespace-normal wrap-anywhere">${content}</span>`;
}
