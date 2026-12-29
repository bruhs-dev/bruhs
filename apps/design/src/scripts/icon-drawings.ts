/** Drawing table used by both site search and the icon library. */
import { dataUrl, svgOf } from "@bruhs/theme/icons/table.mjs";
import type { Drawing, Drawn, IconSize } from "@/site/icons";

/** What an address serves, fetched once. A failure is forgotten, so the next try fetches again. */
const fetched = new Map<string, Promise<unknown>>();
function fileAt<T>(url: string): Promise<T> {
  if (!fetched.has(url)) {
    fetched.set(
      url,
      fetch(url).then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<unknown>;
      }),
    );
    fetched.get(url)?.catch(() => fetched.delete(url));
  }
  return fetched.get(url) as Promise<T>;
}

/** All Bruhs icons at 16, 20 and 24px, plus matched fill cuts. */
export const coreDrawings = (): Promise<Readonly<Record<string, Drawn>>> => fileAt("/icons/core.json");

/** An icon's drawing at a size and cut. */
function drawingFor(core: Readonly<Record<string, Drawn>>, name: string, size: IconSize, fill = false): Drawing | undefined {
  return fill ? core[name]?.fill?.[size] : core[name]?.[size];
}

/** Draws an element marked `data-draw` as an icon at a size and cut. */
export function drawOn(element: HTMLElement, core: Readonly<Record<string, Drawn>>, name: string, size: IconSize, fill = false): void {
  const drawing = drawingFor(core, name, size, fill);
  if (!drawing) return;
  element.style.setProperty("--drawing", dataUrl(svgOf({ box: drawing.box, paths: [...drawing.paths] })));
  element.dataset.draw = String(size);
  element.toggleAttribute("data-draw-fill", fill);
}

/** Draws the icons search found, each on the element that names it, once the drawings are in. */
export function drawFound(root: ParentNode): void {
  const waiting = [...root.querySelectorAll<HTMLElement>("[data-icon-drawing]")];
  if (!waiting.length) return;
  void coreDrawings()
    .then((core) => {
      for (const element of waiting) if (element.isConnected) drawOn(element, core, element.dataset.iconDrawing ?? "", 16);
    })
    .catch(() => undefined);
}
