/** Drawing tables used by both site search and the icon library. */
import { dataUrl, svgOf } from "@bruhs/theme/icons/table.mjs";
import type { Drawing, Drawn, IconSize, IconTable } from "@/site/icons";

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

/** The core icons as they are drawn at each size, Bruhs' own among them: small, and all the page needs for them. */
export const coreDrawings = (): Promise<Readonly<Record<string, Drawn>>> => fileAt("/icons/core.json");
/** Phosphor's table: every other icon's bold, regular and fill cuts. */
export const allDrawings = (): Promise<IconTable> => fileAt("/icons/phosphor.json");

/** What the page has to draw from: the core icons as drawn, and Phosphor's table once it has been fetched. */
interface Sources {
  readonly core: Readonly<Record<string, Drawn>>;
  readonly rest?: IconTable;
}

/** An icon's drawing at a size and cut: Bruhs' own where there is one, or Phosphor's bold/regular/fill cut. */
function drawingFor({ core, rest }: Sources, name: string, size: IconSize, fill = false): Drawing | undefined {
  if (fill) {
    const ownFill = core[name]?.fill?.[size];
    if (ownFill) return ownFill;
    const cuts = rest?.[name];
    return cuts ? { box: 256, paths: cuts[2] } : undefined;
  }
  const drawn = core[name]?.[size];
  if (drawn) return drawn;
  const cuts = rest?.[name];
  return cuts ? { box: 256, paths: cuts[size === 16 ? 0 : 1] } : undefined;
}

/** Draws an element marked `data-draw` as an icon at a size and cut. */
export function drawOn(element: HTMLElement, sources: Sources, name: string, size: IconSize, fill = false): void {
  const drawing = drawingFor(sources, name, size, fill);
  if (!drawing) return;
  element.style.setProperty("--drawing", dataUrl(svgOf({ box: drawing.box, paths: [...drawing.paths] })));
  element.dataset.draw = String(size);
  element.toggleAttribute("data-draw-fill", fill);
}

/** Draws the icons search found, each on the element that names it, once the core icons' drawings are in. */
export function drawFound(root: ParentNode): void {
  const waiting = [...root.querySelectorAll<HTMLElement>("[data-icon-drawing]")];
  if (!waiting.length) return;
  void coreDrawings()
    .then((core) => {
      for (const element of waiting) if (element.isConnected) drawOn(element, { core }, element.dataset.iconDrawing ?? "", 16);
    })
    .catch(() => undefined);
}
