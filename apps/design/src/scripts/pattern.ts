import { bindPreviewTools } from "@/scripts/preview-tools";
import { onPage } from "@/scripts/page";

type Connect = (root: HTMLElement, request: () => Promise<void>, scenario: HTMLSelectElement) => void | (() => void);

/** Keep simulation controls outside the example so the copied code works on its own. */
export function pattern(selector: string, connect: Connect): void {
  onPage(() => {
    const root = document.querySelector<HTMLElement>(selector);
    if (!root) return;
    const toolbar = root.closest("[data-demo]")!.querySelector<HTMLFormElement>("[data-pattern-controls]")!;
    bindPreviewTools(toolbar);
    const scenario = toolbar.querySelector<HTMLSelectElement>("[name=scenario]")!;
    const original = root.cloneNode(true) as HTMLElement;
    let current = root;
    const request = async () => {
      const outcome = scenario.value;
      if (outcome === "Fail once") scenario.selectedIndex = 0;
      await new Promise((done) => setTimeout(done, outcome === "Slow" ? 3000 : 650));
      if (outcome === "Fail once") throw new Error("Simulated failure");
    };
    let cleanup = connect(current, request, scenario);
    toolbar.addEventListener("reset", () => {
      cleanup?.();
      const next = original.cloneNode(true) as HTMLElement;
      current.replaceWith(next);
      current = next;
      scenario.selectedIndex = 0;
      cleanup = connect(current, request, scenario);
    });
    document.addEventListener("astro:before-swap", () => cleanup?.(), { once: true });
  });
}
