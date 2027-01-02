/**
 * The lantern and the bead's light, on the pixel art page. They ship as one file: a file each would repeat what
 * wraps it, and that page is close to the most script a page may load.
 */
import { onPage } from "@/scripts/page";

onPage(() => {
  const root = document.querySelector<HTMLElement>("[data-lantern]");
  if (!root) return;
  const light = root.querySelector<HTMLInputElement>("[data-lamp]");
  const play = root.querySelector<HTMLButtonElement>("[data-play]");
  const step = root.querySelector<HTMLButtonElement>("[data-step]");
  const count = root.querySelector("[data-count]");
  const frames = root.querySelectorAll("[data-reflection]");
  const choices = root.querySelectorAll<HTMLButtonElement>("[data-paints]");
  if (!light || !play || !step || !count || !frames.length) return;

  for (const choice of choices) {
    choice.onclick = () => {
      for (const other of choices) other.setAttribute("aria-pressed", String(other === choice));
      root.style.cssText = choice.dataset.paints ?? "";
    };
  }

  let frame = 0;
  let timer: number | undefined;
  const advance = (): void => {
    frames[frame].setAttribute("display", "none");
    frame = (frame + 1) % frames.length;
    frames[frame].setAttribute("display", "inline");
    count.textContent = `${frame + 1} of ${frames.length}`;
  };
  const pause = (): void => {
    clearInterval(timer);
    timer = undefined;
    play.textContent = "Play";
  };
  const setLight = (): void => {
    if (!light.checked) pause();
    root.toggleAttribute("data-unlit", !light.checked);
    play.disabled = step.disabled = !light.checked;
  };
  light.onchange = setLight;
  setLight();
  step.onclick = () => {
    pause();
    advance();
  };
  play.onclick = () => {
    if (timer !== undefined) return pause();
    play.textContent = "Pause";
    timer = window.setInterval(advance, 200);
  };
  document.addEventListener("astro:before-swap", pause, { once: true });
});

onPage(() => {
  const light = document.querySelector<HTMLInputElement>("[data-bead-light]");
  if (!light) return;
  light.oninput = async () => {
    const { lightStudy } = await import("@/scripts/pixel-frames");
    lightStudy(light);
  };
  if (light.valueAsNumber) light.dispatchEvent(new Event("input"));
});
