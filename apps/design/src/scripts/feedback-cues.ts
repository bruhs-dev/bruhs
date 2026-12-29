import { onPage } from "./page";

onPage(() => {
  const panel = document.querySelector<HTMLElement>("[data-feedback-cues]");
  if (!panel) return;
  const sound = panel.querySelector<HTMLInputElement>("#cue-sound")!;
  const haptics = panel.querySelector<HTMLInputElement>("#cue-haptics")!;
  const buttons = panel.querySelectorAll<HTMLButtonElement>("[data-cue]");
  const results = panel.querySelectorAll<HTMLElement>("[data-result]");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let sweep: Animation | undefined;
  let audio: HTMLAudioElement | undefined;

  const unavailable = (toggle: HTMLInputElement) => {
    toggle.checked = false;
    toggle.disabled = true;
    panel.querySelector<HTMLElement>(`[data-${toggle.name}-unavailable]`)!.hidden = false;
    if (toggle === haptics) panel.querySelector<HTMLElement>("[data-haptics-note]")!.hidden = true;
  };

  if (typeof Audio !== "function") unavailable(sound);
  if (typeof navigator.vibrate !== "function") unavailable(haptics);
  sound.addEventListener("change", () => audio?.pause());
  haptics.addEventListener("change", () => {
    if (!haptics.checked) navigator.vibrate(0);
  });

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const cue = button.dataset.cue;
      for (const other of buttons) other.removeAttribute("aria-current");
      button.setAttribute("aria-current", "true");
      for (const result of results) {
        result.classList.toggle("invisible", result.dataset.result !== cue);
        if (result.dataset.result === cue) {
          // A fresh icon replays the theme animation, even on consecutive presses.
          const icon = result.querySelector("span")!;
          icon.replaceWith(icon.cloneNode(true));
        }
      }
      sweep?.cancel();
      if (!reduced.matches) {
        const wave = button.querySelector("svg")!;
        sweep = wave.animate({ clipPath: ["inset(0 100% 0 0)", "inset(0 0 0 0)"] }, Number(wave.dataset.duration));
      }
      if (haptics.checked && !navigator.vibrate(JSON.parse(button.dataset.pulses!))) unavailable(haptics);
      if (sound.checked) {
        audio ??= new Audio();
        audio.src = `/sounds/${cue}.wav`;
        void audio.play().catch((error) => {
          // Switching cues or muting can interrupt a pending play request.
          if (error.name !== "AbortError") unavailable(sound);
        });
      }
    });
  }
  panel.hidden = false;
  document.addEventListener("astro:before-swap", () => {
    audio?.pause();
    if (haptics.checked) navigator.vibrate(0);
  }, { once: true });
});
