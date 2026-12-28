import { Group, type ShaderMaterial } from "three";
import { Strokes, type Point, type Ramp, clamp } from "./paint";

const coat: Ramp = [0x161c3c, 0x233865, 0x355a94, 0x75a3c8];
const leather: Ramp = [0x22192c, 0x502d35, 0x985034, 0xe7a746];
const scarf: Ramp = [0xa9202e, 0xf44817, 0xff6922, 0xffab48];
const straw: Ramp = [0x9d502f, 0xe29946, 0xffdc82, 0xffefb9];

function figure() {
  const s = new Strokes();
  s.solid([0, 0.36, 0], [0.53, 0.13, 0.41], 0.92, straw);
  s.solid([0, 0.45, 0], [0.51, 0.7, 0.41], 0.57, coat);
  s.solid([0, 0.72, 0], [0.43, 0.14, 0.36], 0.94, leather);
  s.solid([0.08, 0.72, 0.33], [0.1, 0.14, 0.05], 1, straw, 4);
  for (const side of [-1, 1]) {
    s.solid([side * 0.43, 0.77, 0], [0.18, 0.42, 0.22], 0.72, coat, 6, 0, -side * 0.13);
    s.solid([side * 0.46, 0.68, 0.12], [0.14, 0.21, 0.16], 0.83, leather);
  }
  s.solid([0, 1.16, 0], [0.45, 0.74, 0.42], 1.1, [0x16182a, 0x201b2b, 0x382537, 0x704539]);
  for (const x of [-0.09, 0.19]) {
    s.quad([x, 1.47, 0.435], [x + 0.093, 1.47, 0.435], [x + 0.093, 1.66, 0.435], [x, 1.66, 0.435], 0xffed9c);
  }
  s.solid([0, 1.02, 0], [0.47, 0.24, 0.48], 1.1, scarf, 8);
  s.solid([-0.43, 1.05, 0.13], [0.21, 0.3, 0.18], 0.8, scarf, 5);
  s.solid([0, 1.91, 0], [0.81, 0.1, 0.61], 1, leather, 10);
  s.solid([0, 2, 0], [0.83, 0.26, 0.64], 0.54, straw, 10);
  s.solid([0, 2.24, 0], [0.48, 0.11, 0.4], 0.86, coat, 9);
  s.solid([0, 2.34, 0], [0.43, 0.31, 0.36], 0.38, straw, 9, 0, -0.09);
  return s;
}

function sword() {
  const s = new Strokes();
  s.solid([0, -0.21, 0], [0.06, 0.5, 0.06], 1, leather);
  s.solid([0, 0.19, 0], [0.27, 0.1, 0.11], 0.9, straw);
  for (const side of [-1, 1]) {
    s.quad([0, 0.29, 0.09], [0.12 * side, 0.29, 0], [0.1 * side, 1.21, 0], [0, 1.5, 0.04], side < 0 ? 0xf4ffff : 0x76afce);
  }
  return s;
}

function crescent() {
  const s = new Strokes();
  function at(t: number, offset: number): Point {
    const a = -0.86 + t * 3.04;
    const r = 2.16 - Math.sin(Math.PI * t) * offset;
    return [Math.cos(a) * r, 1.08 - t * 0.46, Math.sin(a) * r];
  }
  for (let i = 0; i < 28; i++) {
    const t = i / 28, u = (i + 1) / 28;
    for (const [outer, inner, color] of [[-0.07, 0, 0xff9a34], [0, 0.24, 0xffffda], [0.24, 0.4, 0xffcd4b]]) {
      s.quad(at(t, outer), at(u, outer), at(u, inner), at(t, inner), color);
    }
  }
  return s;
}

export function traveler(material: ShaderMaterial) {
  const root = new Group(), body = new Group();
  const blade = sword().mesh(material), arc = crescent().mesh(material);
  const fabric = new Strokes();
  fabric.quad([0, 0, 0], [-0.57, 0.06, 0], [-0.57, 0.36, 0], [0, 0.26, 0], 0xff571b);
  fabric.quad([-0.57, 0.06, 0], [-1.23, -0.03, 0.03], [-1.04, 0.25, 0], [-0.57, 0.36, 0], 0xef3417);
  fabric.triangle([-0.42, 0.15, 0], [-0.46, -0.1, 0], [-0.93, -0.26, 0], 0xb21e33);
  const tail = fabric.mesh(material);
  tail.position.set(-0.4, 1.09, 0);
  blade.position.set(0.54, 0.84, 0.22);
  body.add(figure().mesh(material), blade, tail);
  const boots = [-1, 1].map((side) => {
    const s = new Strokes();
    s.solid([side * 0.24, 0, 0.06], [0.18, 0.49, 0.22], 0.84, leather);
    return s.mesh(material);
  });
  const glint = new Strokes();
  glint.quad([-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0], 0xfff4a0);
  const spark = glint.mesh(material);
  const sparks = Array.from({ length: 11 }, () => spark.clone());
  root.add(body, arc, ...boots, ...sparks);

  function pose(wind: number, stride: number, attack: number) {
    tail.rotation.z = Math.sin(wind * 3) * 0.15 + stride * 0.08;
    body.position.y = Math.abs(stride) * 0.09;
    boots.forEach((boot, i) => {
      const step = i ? stride : -stride;
      boot.position.set(0, Math.max(0, step) * 0.16, step * 0.23);
    });
    const sweep = clamp((attack - 0.14) / 0.46);
    blade.rotation.z = -0.76 + Math.sin(attack * Math.PI) * 0.52;
    blade.rotation.x = Math.sin(attack * Math.PI) * (sweep * 2.5 - 0.55);
    blade.rotation.y = -sweep * Math.sin(attack * Math.PI) * 1.55;
    arc.visible = attack > 0.14 && attack < 0.76;
    arc.rotation.y = (0.7 - sweep) * 1.24;
    arc.scale.setScalar(0.7 + 0.32 * sweep);
    sparks.forEach((p, i) => {
      const t = clamp((attack - 0.24 - i % 3 * 0.05) / 0.6);
      const a = i * 2.34;
      p.visible = t > 0 && t < 1;
      p.position.set(Math.cos(a) * (1.95 + t * 1.6), 0.94 + Math.sin(t * Math.PI) * (0.42 + i % 4 * 0.26), Math.sin(a) * (2.12 + t));
      p.scale.setScalar((1 - t) * (i % 2 ? 0.16 : 0.1));
    });
  }
  return { root, pose };
}
