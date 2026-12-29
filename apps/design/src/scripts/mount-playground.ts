import { bindPreviewTools } from "@/scripts/preview-tools";
import { onPage } from "@/scripts/page";
import type { Playground, Values } from "@/site/playground";

/** Register only the renderer this route uses, including on visits through the client router. */
export function mount(kind: Playground, example: (values: Values, form: HTMLFormElement) => string, restore?: (preview: HTMLElement, previous: Element) => void): void {
  onPage(() => {
    const form = document.querySelector<HTMLFormElement>(`[data-playground="${kind}"]`);
    if (!form) return;
    const preview = form.closest("[data-demo]")!.querySelector<HTMLElement>("[data-demo-preview]")!;
    const control = (name: string) => form.elements.namedItem(name) as HTMLSelectElement;

    const render = (reset = false): void => {
      const values = Object.fromEntries(new FormData(form)) as Values;
      for (const field of form.querySelectorAll<HTMLElement>("[data-kinds]")) {
        field.hidden = !field.dataset.kinds!.split("|").includes(values.kind);
      }
      if (kind === "badge") {
        control("position").disabled = values.mark === "None";
        values.position = control("position").value;
      }
      if (kind === "code") form.querySelector<HTMLElement>("[data-key-note]")!.hidden = values.kind !== "Key hints";
      const previous = preview.firstElementChild;
      preview.innerHTML = example(values, form);
      if (!reset && previous) restore?.(preview, previous);
    };

    if (bindPreviewTools(form)) render(true);
    form.addEventListener("input", () => render());
    form.addEventListener("submit", (event) => event.preventDefault());
    form.addEventListener("reset", () => requestAnimationFrame(() => render(true)));

    // Keep pagination inside the playground. The copied links still have real destinations.
    if (kind === "navigation") preview.addEventListener("click", (event) => {
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>("a[rel]");
      if (!link) return;
      event.preventDefault();
      control("page").value = new URL(link.href).searchParams.get("page")!;
      render();
      const next = preview.querySelector<HTMLAnchorElement>(`a[rel="${link.rel}"]`) ?? preview.querySelector<HTMLAnchorElement>("a[rel]");
      next?.focus();
    });
  });
}
