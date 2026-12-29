import { dataUrl, svgOf } from "@bruhs/theme/icons/table.mjs";
import { coreDrawings } from "@/scripts/icon-drawings";
import { bindPreviewTools } from "@/scripts/preview-tools";
import { onPage } from "@/scripts/page";
import { button } from "@/site/playgrounds/original";

// Some icons have no static use on the site. Keep their drawing on the preview so Copy HTML
// gives an app just the class Tailwind needs, without shipping every mask in the site's CSS.
async function drawIcon(preview: HTMLElement, name: string): Promise<void> {
  preview.removeAttribute("data-play-icon");
  preview.style.removeProperty("--drawing");
  const icon = preview.querySelector("span");
  if (!name || !icon || getComputedStyle(icon).maskImage !== "none") return;
  const drawings = await coreDrawings().catch(() => undefined);
  const drawing = drawings?.[name]?.[16];
  if (!drawing || !icon.isConnected) return;
  preview.style.setProperty("--drawing", dataUrl(svgOf({ box: drawing.box, paths: [...drawing.paths] })));
  preview.setAttribute("data-play-icon", "");
}

function setup(form: HTMLFormElement): void {
  const demo = form.closest("[data-demo]")!;
  const preview = demo.querySelector<HTMLElement>("[data-demo-preview]")!;
  const input = (name: string) => form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
  const names = new Set([...form.querySelectorAll("datalist option")].map((option) => option.getAttribute("value")));

  function render(): void {
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const icon = values.icon.trim().toLowerCase().replace(/^icon-/, "");
    const invalid = icon !== "" && !names.has(icon);
    form.querySelector<HTMLElement>("#play-icon-error")!.hidden = !invalid;
    input("icon").setAttribute("aria-invalid", String(invalid));
    values.icon = invalid ? "" : icon;
    preview.dataset.state = values.state;
    form.querySelector<HTMLElement>("[data-state-hint]")!.hidden = !["Hover", "Pressed", "Focused"].includes(values.state);
    preview.innerHTML = button(values);
    void drawIcon(preview, values.icon);
  }

  const search = input("icon");
  if (search instanceof HTMLInputElement) search.addEventListener("focus", () => search.select());
  if (bindPreviewTools(form)) render();
  form.addEventListener("input", render);
  form.addEventListener("submit", (event) => event.preventDefault());
  form.addEventListener("reset", () => requestAnimationFrame(render));
}

onPage(() => document.querySelectorAll<HTMLFormElement>('[data-playground="button"]').forEach(setup));
