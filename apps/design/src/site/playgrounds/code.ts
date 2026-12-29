import type { Values } from "../playground";
import { escape } from "./text";

export function code(v: Values): string {
  const content = escape(v.content || "pnpm check");
  if (v.kind === "Code block") {
    const wrap = v.overflow === "Wrap" ? " whitespace-pre-wrap wrap-anywhere" : "";
    return `<pre class="code-block${wrap}"><code>${content}</code></pre>`;
  }
  if (v.kind === "Inline code") return `<p class="text-body">Run <code class="code-inline">${content}</code> to check the project.</p>`;
  const keys = (v.keys.trim() || "⌘ K").split(/\s+|\+(?=\S)/).filter(Boolean).map((key) => {
    const wrap = key.length > 10 ? " max-w-full h-auto min-h-6 wrap-anywhere" : "";
    return `<kbd class="kbd${wrap}">${escape(key)}</kbd>`;
  }).join("");
  const label = escape(v.label.trim() || "Search");
  if (v.kind === "Key hints") return `<div class="key-hints" aria-hidden="true">
  <span class="min-w-0 flex-wrap whitespace-normal wrap-anywhere">${keys}${label}</span>
</div>`;
  return `<span class="flex flex-wrap items-center gap-1 text-body-sm text-fg-secondary">
  ${keys} ${label}
</span>`;
}
