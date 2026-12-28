import { BufferGeometry, DoubleSide, Float32BufferAttribute, Mesh, ShaderMaterial } from "three";

export type Point = [number, number, number];
export type Ramp = [number, number, number, number];
export const clamp = (t: number) => Math.max(0, Math.min(1, t));

/** Palette entries and their blends are sRGB, including the bytes sent to the canvas. */
export function mix(a: number, b: number, t: number) {
  const channel = (n: number) => Math.round(((a >> n) & 255) * (1 - t) + ((b >> n) & 255) * t);
  return (channel(16) << 16) | (channel(8) << 8) | channel(0);
}

export function paint() {
  const wind = { value: 0 };
  const sun = { value: 1 };
  const material = new ShaderMaterial({
    uniforms: { wind, sun },
    side: DoubleSide,
    vertexShader: `
      uniform float wind, sun;
      attribute vec3 lit, flatColor;
      attribute float bend;
      varying vec3 pigment;
      void main() {
        vec3 p = position;
        if (bend != 0.) {
          float gust = sin(wind * 2.7 - p.x * 1.75 - p.z * .82);
          p.x += bend * (gust + .4 * sin(wind * 4. - p.z * 2.));
        }
        pigment = mix(flatColor, lit, sun);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
      }
    `,
    fragmentShader: `
      varying vec3 pigment;
      void main() { gl_FragColor = vec4(pigment, 1.); }
    `,
  });
  return { material, wind, sun };
}

/** Pack a whole stand of plants or a moving part into one draw. Only the tips bend. */
export class Strokes {
  private positions: number[] = [];
  private lit: number[] = [];
  private flat: number[] = [];
  private bend: number[] = [];

  triangle(a: Point, b: Point, c: Point, color: number, flat = color, tip = 0) {
    this.positions.push(...a, ...b, ...c);
    this.bend.push(0, 0, tip);
    for (let i = 0; i < 3; i++) {
      this.lit.push((color >> 16) / 255, ((color >> 8) & 255) / 255, (color & 255) / 255);
      this.flat.push((flat >> 16) / 255, ((flat >> 8) & 255) / 255, (flat & 255) / 255);
    }
  }

  quad(a: Point, b: Point, c: Point, d: Point, color: number, flat = color) {
    this.triangle(a, b, c, color, flat);
    this.triangle(a, c, d, color, flat);
  }

  /** A tapered solid. The four tones run from the far side to the top. */
  solid([x, y, z]: Point, [rx, height, rz]: Point, top: number, colors: Ramp, sides = 7, turn = 0, lean = 0) {
    const ring = (i: number, upper: number): Point => {
      const a = turn + (i - 0.5) * 2 * Math.PI / sides;
      const r = upper ? top : 1;
      return [x + Math.sin(a) * rx * r + upper * lean, y + upper * height, z + Math.cos(a) * rz * r];
    };
    for (let i = 0; i < sides; i++) {
      const a = turn + i * 2 * Math.PI / sides;
      const side = Math.cos(a + 1.15);
      this.quad(ring(i, 0), ring(i + 1, 0), ring(i + 1, 1), ring(i, 1), colors[side > 0.58 ? 2 : side > 0 ? 1 : 0]);
      if (top) this.triangle(ring(i, 1), ring(i + 1, 1), [x + lean, y + height, z], colors[3]);
    }
  }

  /** A faceted ellipsoid lit from the upper left. Each band keeps one flat tone. */
  sphere([cx, cy, cz]: Point, [rx, ry, rz]: Point, colors: Ramp, sides = 12, rings = 7) {
    const at = (r: number, i: number): Point => {
      const phi = (r / rings - 0.5) * Math.PI;
      const theta = (i / sides) * Math.PI * 2;
      const c = Math.cos(phi);
      return [cx + Math.sin(theta) * c * rx, cy + Math.sin(phi) * ry, cz + Math.cos(theta) * c * rz];
    };
    const tone = (r: number, i: number) => {
      const phi = ((r + 0.5) / rings - 0.5) * Math.PI;
      const theta = ((i + 0.5) / sides) * Math.PI * 2;
      const c = Math.cos(phi);
      const light = Math.sin(theta) * c * -0.68 + Math.sin(phi) * 0.64 + Math.cos(theta) * c * 0.36;
      return colors[light > 0.72 ? 3 : light > 0.14 ? 2 : light > -0.24 ? 1 : 0];
    };
    for (let r = 0; r < rings; r++) {
      for (let i = 0; i < sides; i++) {
        const color = tone(r, i);
        if (r === 0) this.triangle([cx, cy - ry, cz], at(1, i + 1), at(1, i), color);
        else if (r === rings - 1) this.triangle(at(r, i), at(r, i + 1), [cx, cy + ry, cz], color);
        else this.quad(at(r, i), at(r, i + 1), at(r + 1, i + 1), at(r + 1, i), color);
      }
    }
  }

  mesh(material: ShaderMaterial) {
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute("lit", new Float32BufferAttribute(this.lit, 3));
    geometry.setAttribute("flatColor", new Float32BufferAttribute(this.flat, 3));
    geometry.setAttribute("bend", new Float32BufferAttribute(this.bend, 1));
    return new Mesh(geometry, material);
  }
}
