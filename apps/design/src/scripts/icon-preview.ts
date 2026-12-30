import { coreDrawings } from "@/scripts/icon-drawings";

/** Preview has its own size and style. Closing it leaves the library and clipboard alone. */
export function setupPreview(library: HTMLElement): void {
  const mode = document.querySelector<HTMLButtonElement>("[data-preview-mode]")!;
  const hint = library.querySelector<HTMLElement>("[data-preview-hint]")!;
  const dialog = library.querySelector<HTMLDialogElement>("[data-icon-preview]")!;
  const status = dialog.querySelector<HTMLElement>("[data-preview-status]")!;
  const options = dialog.querySelector<HTMLElement>("[data-preview-options]")!;
  const feedback = dialog.querySelector<HTMLElement>("[data-preview-feedback]")!;
  let active = false;
  let current: HTMLElement | undefined;
  mode.onclick = () => {
    active = !active;
    mode.setAttribute("aria-pressed", String(active));
    hint.hidden = !active;
    for (const tile of library.querySelectorAll("[data-icon]")) {
      if (active) tile.setAttribute("aria-haspopup", "dialog");
      else tile.removeAttribute("aria-haspopup");
    }
  };

  dialog.addEventListener("bruhs:copy", event => {
    event.preventDefault();
    event.stopPropagation();
    feedback.textContent = event.detail.ok ? "Copied" : "Copy failed. Select the code and copy it manually.";
  });

  async function open(tile: HTMLElement): Promise<void> {
    current = tile;
    const name = tile.dataset.icon!;
    dialog.querySelector("#preview-name")!.textContent = name;
    dialog.querySelector<HTMLElement>("[data-preview-large]")!.style.setProperty("--drawing", tile.querySelector<HTMLElement>("[data-draw]")!.style.getPropertyValue("--drawing"));
    options.hidden = true;
    status.hidden = false;
    status.textContent = "Loading sizes";
    dialog.showModal();
    dialog.scrollTop = 0;
    try {
      const [{ renderPreview }, drawings] = await Promise.all([import("./preview-drawing"), coreDrawings()]);
      if (!dialog.open || current !== tile) return;
      renderPreview(dialog, tile, drawings);
      status.hidden = true;
      options.hidden = false;
    } catch {
      if (current !== tile) return;
      status.textContent = "Couldn’t load sizes. Close the preview and try again.";
    }
  }

  library.addEventListener("click", event => {
    const tile = event.target instanceof Element && event.target.closest<HTMLElement>("[data-icon]");
    if (!active || !tile) return;
    event.stopPropagation();
    void open(tile);
  });
}
