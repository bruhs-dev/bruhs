import { escape } from "./playgrounds/text";

// Static illustrations inside Pair. Keep long labels and sample values readable at large text sizes.
export function action(label: string, style: "btn-primary" | "btn-ghost" | "btn-outline" | "btn-soft" | "btn-danger" = "btn-primary", disabled = false): string {
  return `<button type="button" class="btn btn-sm ${style} max-w-full whitespace-normal wrap-anywhere"${disabled ? " disabled" : ""}>${escape(label)}</button>`;
}

export function field(label: string, value: string): string {
  return `<div class="field"><span class="text-label">${escape(label)}</span><span class="input input-sm wrap-anywhere">${escape(value)}</span></div>`;
}
