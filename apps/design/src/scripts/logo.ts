/** The Logo page's face: a press on an expression or a palette changes the drawing and the code under it together. */
import type { LogoCodeValues } from "@/utils/logo-code";

type Colors = Omit<LogoCodeValues, "variant">;
const NAMES: Colors = { baseColor: "--logo-base", eyeColor: "--logo-eyes", mouthColor: "--logo-mouth" };

document.addEventListener("click", (event) => {
  const pressed = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-logo-expression], [data-logo-palette]") : null;
  const box = pressed?.closest("[data-logo]");
  const drawing = box?.querySelector("svg");
  if (!pressed || !box || !drawing) return;
  for (const other of pressed.parentElement?.children ?? []) other.setAttribute("aria-pressed", String(other === pressed));

  const write = (name: string, value: string): void => {
    for (const place of box.querySelectorAll(`[data-logo-value="${name}"]`)) place.textContent = value;
  };
  const { logoExpression: expression, colors } = pressed.dataset;
  if (expression) {
    for (const face of box.querySelectorAll<SVGElement>("[data-logo-face]")) face.classList.toggle("hidden", face.dataset.logoFace !== expression);
    write("variant", expression);
  }
  if (colors) {
    for (const [name, value] of Object.entries(JSON.parse(colors) as Colors)) {
      drawing.style.setProperty(NAMES[name as keyof Colors], value);
      write(name, value);
    }
  }
  const words = [...box.querySelectorAll('[aria-pressed="true"]')].map((button) => button.textContent?.trim() ?? "");
  drawing.setAttribute("aria-label", `The Bruh, ${words[0]?.toLowerCase()}, in ${words[1]}`);
  const code = box.querySelector("[data-logo-code]")?.textContent?.trimEnd();
  if (code) box.querySelector("[data-copy-text]")?.setAttribute("data-copy-text", code);
});
