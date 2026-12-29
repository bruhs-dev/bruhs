import type { Values } from "../playground";
import { escape, slug } from "./text";

export function field(v: Values): string {
  const invalid = v.state === "Invalid";
  const required = v.required === "Required";
  const help = invalid ? v.error.trim() || "Check this field." : v.help.trim();
  const id = invalid ? "example-error" : "example-help";
  const state = invalid ? ' aria-invalid="true"' : v.state === "Disabled" ? " disabled" : v.state === "Read only" ? " readonly" : "";
  const attributes = `id="example" name="example" class="input${v.size === "Small" ? " input-sm" : ""}"${required ? " required" : ""}${state}${help ? ` aria-describedby="${id}"` : ""}`;
  const input = v.type === "Textarea" ? `<textarea ${attributes} rows="3"></textarea>` : `<input type="${slug(v.type)}" ${attributes} />`;
  return `<div class="field">
  <label for="example">${escape(v.label.trim() || "Display name")}${v.required === "Optional" ? ' <span class="font-normal text-fg-secondary">(optional)</span>' : ""}</label>
  ${input}${help ? `\n  <p id="${id}" class="field-${invalid ? "error" : "help"}">${escape(help)}</p>` : ""}
</div>`;
}
