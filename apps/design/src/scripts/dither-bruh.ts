/**
 * The Bruh in dots, on every `canvas[data-dither-bruh]` of a page. It turns its head toward the pointer, and holds
 * still for someone who asked for reduced motion and for a finger.
 */
import { type BrailleBruh, bruhDots, drawDots } from "@bruhs/theme/dither";
import { onPage } from "@/scripts/page";

/** Ends what one arrival started: its listeners and its observers. Without it each visit left its own behind. */
let leave: AbortController | undefined;
document.addEventListener("astro:before-swap", () => leave?.abort());

function start(canvas: HTMLCanvasElement, signal: AbortSignal): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const css = getComputedStyle(document.documentElement);
  const colors = { face: css.getPropertyValue("--color-bruh-base").trim(), mouth: css.getPropertyValue("--color-bruh-mouth").trim() };
  let face: BrailleBruh = { cx: 0, cy: 0, r: 1 };
  let size = 0;
  const draw = () => drawDots(ctx, size, size, bruhDots(size, size, face), colors);
  const sized = new ResizeObserver(() => {
    size = canvas.clientWidth;
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = canvas.height = Math.round(size * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    face = { ...face, cx: size / 2, cy: size / 2, r: size * 0.42 };
    draw();
  });
  sized.observe(canvas);
  signal.addEventListener("abort", () => sized.disconnect());
  // Ease toward where the pointer is, whatever the frame rate: each frame covers 1 - e^(-dt/70ms) of the turn that is
  // left, about 200ms to settle.
  let target = { x: 0, y: 0 };
  let frame = 0;
  let last = 0;
  const turn = (now: number) => {
    frame = 0;
    const dt = last ? Math.min(64, now - last) : 16;
    last = now;
    const k = 1 - Math.exp(-dt / 70);
    const dx = target.x - (face.lookX ?? 0);
    const dy = target.y - (face.lookY ?? 0);
    if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) {
      last = 0;
      return;
    }
    face = { ...face, lookX: (face.lookX ?? 0) + dx * k, lookY: (face.lookY ?? 0) + dy * k };
    draw();
    frame = requestAnimationFrame(turn);
  };
  signal.addEventListener("abort", () => cancelAnimationFrame(frame));
  const reach = (value: number) => Math.max(-1, Math.min(1, value)) * 0.7;
  document.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rect = canvas.getBoundingClientRect();
      target = { x: reach((event.clientX - rect.left - face.cx) / 480), y: reach((event.clientY - rect.top - face.cy) / 360) };
      frame ||= requestAnimationFrame(turn);
    },
    { signal },
  );
  document.documentElement.addEventListener(
    "mouseleave",
    () => {
      target = { x: 0, y: 0 };
      frame ||= requestAnimationFrame(turn);
    },
    { signal },
  );
}

// Runs on every arrival, since the router swaps the page without loading this module again.
onPage(() => {
  leave?.abort();
  leave = new AbortController();
  for (const canvas of document.querySelectorAll<HTMLCanvasElement>("canvas[data-dither-bruh]")) start(canvas, leave.signal);
});
