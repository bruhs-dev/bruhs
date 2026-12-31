/** Both studies ship a complete still. Load the frame builders on the first interaction. */
import { pixelPaths } from "@/site/pixel-art";
import { beadColors, lightBead, materials } from "@/site/materials";
import { changes, frameCount, windFrame } from "@/site/wind";

function paint(target: NodeListOf<SVGPathElement>, paths: ReturnType<typeof pixelPaths>["paths"]) {
  paths.forEach(({ d }, i) => target[i].setAttribute("d", d));
}

export function lightStudy(light: HTMLInputElement) {
  const root = light.closest("[data-materials]")!;
  const step = light.valueAsNumber;
  const side = step < 4 ? "Left" : step > 4 ? "Right" : "Center";
  const distance = Math.abs(step - 4);
  root.querySelector("[data-direction]")!.textContent = side;
  light.setAttribute("aria-valuetext", distance ? `${distance} ${distance === 1 ? "step" : "steps"} ${side.toLowerCase()} of center` : side);
  root.querySelectorAll("svg").forEach((svg, i) => {
    const bead = materials[i];
    paint(svg.querySelectorAll("path"), pixelPaths(lightBead(bead, step), beadColors(bead.shades)).paths);
  });
}

export function windPainter(root: HTMLElement) {
  const still = root.dataset.wind!.split("\n");
  const colors = new Map([...root.dataset.inks!].map(key => [key, key]));
  const count = root.querySelector("[data-frame]")!;
  const compare = root.querySelector<HTMLInputElement>("[data-compare]")!;
  const inspector = root.querySelector<HTMLElement>("[data-inspector]")!;
  const captions = root.querySelectorAll("[data-caption]");
  const [scene, before, after, diff] = Array.from(root.querySelectorAll("svg"), svg => svg.querySelectorAll("path"));
  return (frame: number, shared: boolean) => {
    const rows = windFrame(still, frame, shared);
    const current = pixelPaths(rows, colors);
    paint(scene, current.paths);
    count.textContent = `${frame + 1} of ${frameCount}`;
    inspector.hidden = !compare.checked;
    if (!compare.checked) return;
    const last = (frame + frameCount - 1) % frameCount;
    const previous = windFrame(still, last, shared);
    const delta = changes(previous, rows);
    paint(before, pixelPaths(previous, colors).paths);
    paint(after, current.paths);
    paint(diff, pixelPaths(delta, new Map([["x", "mark"]])).paths);
    captions[0].textContent = `Frame ${last + 1}`;
    captions[1].textContent = `Frame ${frame + 1}`;
    captions[2].textContent = `${delta.join("").replaceAll(".", "").length} changed pixels`;
  };
}
