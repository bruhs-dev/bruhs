import { copy } from "@bruhs/theme/script";

// Only the choices offered by the settings forms may travel in a link. Never read
// the example's form, user-written labels, messages, code or arbitrary URL fields.
function choices(form: HTMLFormElement) {
  return [...form.querySelectorAll<HTMLSelectElement>("select[name]")];
}

function iconName(value: string, field: HTMLInputElement): string | undefined {
  const name = value.trim().toLowerCase().replace(/^icon-/, "");
  if (!name || Array.from(field.list!.options).some((option) => option.value === name)) return name;
}

function restoreChoices(form: HTMLFormElement): boolean {
  const params = new URLSearchParams(location.search);
  let changed = false;
  for (const select of choices(form)) {
    const value = params.get(select.name);
    if (value === null || !Array.from(select.options).some((option) => option.value === value)) continue;
    select.value = value;
    changed = true;
  }
  const icon = form.querySelector<HTMLInputElement>("#play-icon");
  if (icon && params.has("icon")) {
    const name = iconName(params.get("icon")!, icon);
    if (name !== undefined) {
      icon.value = name;
      changed = true;
    }
  }
  return changed;
}

function previewLink(demo: Element): string {
  const url = new URL(location.pathname, location.origin);
  url.hash = demo.closest("section")!.querySelector("[data-heading]")!.id;
  for (const form of demo.querySelectorAll<HTMLFormElement>("[data-preview-tools], [data-playground]")) {
    for (const select of choices(form)) {
      const initial = Array.from(select.options).find((option) => option.defaultSelected) ?? select.options[0];
      if (select.value !== initial.value) url.searchParams.set(select.name, select.value);
    }
    const icon = form.querySelector<HTMLInputElement>("#play-icon");
    if (icon && icon.value !== icon.defaultValue) url.searchParams.set("icon", iconName(icon.value, icon) ?? "");
  }
  // Capture the effective appearance even if the recipient uses different site preferences.
  const theme = demo.querySelector<HTMLElement>('[data-demo-theme] [aria-pressed="true"]')!;
  url.searchParams.set("theme", theme.dataset.value!);
  url.searchParams.set("contrast", demo.querySelector('[data-demo-contrast][aria-pressed="true"]') ? "more" : "standard");
  return url.href;
}

/** Restore before the route renders its component or connects its sample workflow. */
export function bindPreviewTools(form: HTMLFormElement): boolean {
  const demo = form.closest<HTMLElement>("[data-demo]")!;
  const toolbar = demo.querySelector<HTMLFormElement>("[data-preview-tools]")!;
  const preview = demo.querySelector<HTMLElement>("[data-demo-preview]")!;
  const settings = demo.querySelector<HTMLFormElement>("[data-playground]");
  const width = toolbar.querySelector<HTMLSelectElement>("[name=width]")!;
  const link = toolbar.querySelector<HTMLButtonElement>("[data-preview-link]")!;
  restoreChoices(toolbar);
  const resize = () => {
    demo.style.setProperty("--preview-width", width.value);
    preview.toggleAttribute("data-constrained", Boolean(width.value));
  };
  resize();
  width.addEventListener("change", resize);
  toolbar.addEventListener("submit", (event) => event.preventDefault());
  toolbar.addEventListener("reset", () => {
    width.selectedIndex = 0;
    resize();
    settings?.reset();
  });
  link.addEventListener("click", () => void copy(previewLink(demo), link));
  return settings ? restoreChoices(settings) : false;
}
