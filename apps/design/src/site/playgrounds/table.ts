import type { Values } from "../playground";
import { escape } from "./text";

const files = [
  ["Photos Library", "Images", "214.2 GB"],
  ["Xcode", "Apps", "38.7 GB"],
  ["Final cut of the trip", "Movies", "31.0 GB"],
  ["node_modules", "Code", "12.4 GB"],
];

export function table(v: Values): string {
  const choose = v.selection === "Checkboxes";
  const compact = v.density === "Compact" ? " table-compact" : "";
  const hover = v.hover === "On" ? " table-hover" : "";
  const caption = escape(v.caption.trim());
  const headers = ["Name", "Kind", "Size"].map((name) => {
    const align = name === "Size" ? ' class="text-right"' : "";
    const sort = name === "Size" ? "descending" : "none";
    return v.sort === "On"
      ? `<th scope="col" aria-sort="${sort}"${align}><button type="button">${name}</button></th>`
      : `<th scope="col"${align}>${name}</th>`;
  });
  if (choose) headers.unshift('<th scope="col"><span class="sr-only">Chosen</span></th>');
  const rows = files.slice(0, Number(v.rows)).map(([name, kind, size]) => `      <tr${choose ? ' aria-selected="false"' : ""}>${choose ? `
        <td class="w-px p-0"><label class="choice px-3"><input type="checkbox" class="checkbox" aria-label="${name}" /></label></td>` : ""}
        <td class="whitespace-nowrap">${name}</td>
        <td>${kind}</td>
        <td class="text-right whitespace-nowrap tabular-nums">${size}</td>
      </tr>`);
  return `<div class="-mx-3 overflow-x-auto" role="region" aria-label="${caption || "Files"}" tabindex="0">
  <table class="table${compact}${hover}">${caption ? `\n    <caption>${caption}</caption>` : ""}
    <thead>
      <tr>
        ${headers.join("\n        ")}
      </tr>
    </thead>
    <tbody>
${rows.join("\n")}
    </tbody>
  </table>
</div>`;
}
