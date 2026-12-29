import { toast, type ToastOptions } from "@bruhs/theme/script";
import { bindPreviewTools } from "@/scripts/preview-tools";
import { onPage } from "@/scripts/page";
import { feedback, messages } from "@/site/playgrounds/original";

onPage(() => {
  const form = document.querySelector<HTMLFormElement>('[data-playground="feedback"]');
  if (!form) return;
  const preview = form.closest("[data-demo]")!.querySelector<HTMLElement>("[data-demo-preview]")!;
  const message = form.querySelector<HTMLTextAreaElement>('[name="message"]')!;
  const show = form.querySelector<HTMLButtonElement>("[data-show-toast]")!;
  let edited = false;

  const render = () => {
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;
    show.hidden = values.kind !== "Toast";
    if (!edited) message.value = values.message = messages[values.tone][0];
    preview.innerHTML = feedback(values);
  };

  if (bindPreviewTools(form)) render();
  form.addEventListener("input", (event) => {
    if (event.target === message) edited = true;
    render();
  });
  form.addEventListener("submit", (event) => event.preventDefault());
  form.addEventListener("reset", () => {
    edited = false;
    requestAnimationFrame(() => render());
  });
  show.addEventListener("click", () => {
    const sample = preview.querySelector(".toast")!;
    const tone = [...sample.classList].find((name) => name.startsWith("tone-")) as ToastOptions["tone"];
    toast(sample.querySelector("p")!.textContent ?? "", { tone, icon: sample.querySelector("span")?.className });
  });
});
