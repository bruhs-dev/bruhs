/** Orthographic studies, drawn once at build time. Coordinates are in cubes, with Y up and Z toward the viewer. */
import { Resvg } from "@resvg/resvg-js";
import tokens from "@bruhs/theme/tokens.json" with { type: "json" };

export type Point = [number, number, number];
export type Paint = readonly [top: string, front: string, side: string];
export const solid = (token: string): Paint => [token, token, token];
export const ramp = (name: string, top: number, front: number, side: number): Paint =>
  [`${name}-${top}`, `${name}-${front}`, `${name}-${side}`];

export class Model {
  cells = new Map<string, { at: Point; paint: Paint }>();

  put(x: number, y: number, z: number, paint: Paint) {
    const at: Point = [x, y, z];
    this.cells.set(at.join(), { at, paint });
  }

  box([x, y, z]: Point, [width, height, depth]: Point, paint: Paint) {
    for (let i = x; i < x + width; i++)
      for (let j = y; j < y + height; j++)
        for (let k = z; k < z + depth; k++) this.put(i, j, k, paint);
  }
}

interface View {
  yaw: number;
  pitch: number;
  center: Point;
  scale: number;
  width: number;
  height: number;
}

const radians = (degrees: number) => degrees * Math.PI / 180;

/** Paint exposed faces from back to front. Shared corners round to the same screen pixel on both cubes. */
function project(model: Model, view: View, offset: number) {
  const { yaw, pitch, center: [cx, cy, cz], scale, width, height } = view;
  const s = Math.sin(radians(yaw)), c = Math.cos(radians(yaw));
  const up = Math.sin(radians(pitch)), flat = Math.cos(radians(pitch));
  const screen = (x: number, y: number, z: number) => {
    const u = (x - cx) * c - (z - cz) * s;
    const v = ((x - cx) * s + (z - cz) * c) * up - (y - cy) * flat;
    return `${offset + Math.round(width / 2 + scale * u)} ${Math.round(height / 2 + scale * v)}`;
  };
  const sx = Math.sign(s), sz = Math.sign(c);
  // Darken a face when its outward normal points right. A face square to the camera keeps the middle tone.
  const frontTone = -s * sz > 0.3 ? 2 : 1;
  const sideTone = c * sx > 0.3 ? 2 : 1;
  const faces: { depth: number; path: string }[] = [];
  const colors: Record<string, { hex: string }> = tokens.colors;
  for (const { at: [x, y, z], paint } of model.cells.values()) {
    const top = up > 0 && !model.cells.has([x, y + 1, z].join());
    const front = Math.abs(c) > 1e-6 && !model.cells.has([x, y, z + sz].join());
    const side = Math.abs(s) > 1e-6 && !model.cells.has([x + sx, y, z].join());
    if (!top && !front && !side) continue;
    const a = x + (sx > 0 ? 1 : 0), b = x + (sx > 0 ? 0 : 1);
    const d = z + (sz > 0 ? 1 : 0), e = z + (sz > 0 ? 0 : 1);
    const corner = screen(a, y + 1, d);
    const across = screen(b, y + 1, d), back = screen(a, y + 1, e);
    const base = screen(a, y, d);
    const quad = (tone: string, p: string, q: string, r: string) =>
      `<path fill="${colors[tone].hex}" d="M${corner}L${p} ${q} ${r}Z"/>`;
    faces.push({
      depth: (x * s + z * c) * flat + y * up,
      path: (top ? quad(paint[0], across, screen(b, y + 1, e), back) : "") +
        (front ? quad(paint[frontTone], across, screen(b, y, d), base) : "") +
        (side ? quad(paint[sideTone], back, screen(a, y, e), base) : ""),
    });
  }
  return faces.sort((a, b) => a.depth - b.depth).map((face) => face.path).join("");
}

/** A single picture or a strip of views about the same pivot. */
export function render(model: Model, view: View, frames = 1) {
  const art = Array.from({ length: frames }, (_, i) =>
    project(model, { ...view, yaw: view.yaw + i * 360 / frames }, i * view.width));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${view.width * frames}" height="${view.height}" shape-rendering="crispEdges">${art.join("")}</svg>`;
  return new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng();
}
