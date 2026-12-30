import { drawOn } from "@/scripts/icon-drawings";
import { type Drawn, ICON_SIZES, iconCopies, type IconSize } from "@/site/icons";

export function renderPreview(dialog: HTMLDialogElement, tile: HTMLElement, core: Readonly<Record<string, Drawn>>): void {
  const name = tile.dataset.icon!;
  const drawn = tile.querySelector<HTMLElement>("[data-draw]")!;
  const large = dialog.querySelector<HTMLElement>("[data-preview-large]")!;
  const feedback = dialog.querySelector<HTMLElement>("[data-preview-feedback]")!;
  let size: IconSize = ICON_SIZES.find(value => String(value) === drawn.dataset.draw) ?? 24;
  let fill = drawn.hasAttribute("data-draw-fill");
  const icon = core[name];
  const render = () => {
    feedback.textContent = "";
    drawOn(large, core, name, size, fill);
    dialog.querySelector<HTMLElement>("[data-preview-styles]")!.hidden = !icon.fill;
    for (const button of dialog.querySelectorAll<HTMLButtonElement>("[data-preview-style]")) {
      const filled = button.dataset.previewStyle === "fill";
      button.setAttribute("aria-pressed", String(fill === filled));
      button.onclick = () => { fill = filled; render(); };
    }
    for (const value of ICON_SIZES) {
      const button = dialog.querySelector<HTMLButtonElement>(`[data-preview-size="${value}"]`)!;
      drawOn(button.querySelector<HTMLElement>("[data-draw]")!, core, name, value, fill);
      button.setAttribute("aria-pressed", String(value === size));
      button.onclick = () => { size = value; render(); };
    }
    const copies = iconCopies(name, size, fill ? icon.fill?.[size] : icon[size], tile.dataset.symbol, fill);
    for (const format of ["class", "svg", "swift"] as const) {
      const row = dialog.querySelector<HTMLElement>(`[data-preview-row="${format}"]`)!;
      const text = copies[format];
      row.hidden = !text;
      row.querySelector("code")!.textContent = text ?? "";
      row.querySelector("button")!.dataset.copyText = text ?? "";
    }
  };
  render();
}
