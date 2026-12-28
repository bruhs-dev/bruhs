import { bruhGeometry } from "@bruhs/theme/logo";
import { Group, type ShaderMaterial } from "three";
import { Strokes, type Point, type Ramp, clamp } from "./paint";

const yellow: Ramp = [0xb97620, 0xdfa83e, 0xfada5e, 0xfdf0aa];
const leather: Ramp = [0x2a190d, 0x614328, 0x916f38, 0xbc9c51];
const scarf: Ramp = [0x950014, 0xbc5215, 0xe47422, 0xf3a34a];
const gold: Ramp = [0x98481a, 0xda7825, 0xf6e296, 0xfefad9];

const eyeColor = 0x0a0a0a;
const mouthColor = 0xec6055;

const headCenter: Point = [0, 1.38, 0];
const headRadius = 0.8;

/** Project a bar from the 600x600 logo viewBox onto the front curve of the Bruh sphere. */
function feature(s: Strokes, cx: number, cy: number, halfWidth: number, halfHeight: number, color: number, slices: number) {
  const { base } = bruhGeometry;
  const u0 = (cx - halfWidth - base.cx) / base.r;
  const u1 = (cx + halfWidth - base.cx) / base.r;
  const v0 = (base.cy - (cy + halfHeight)) / base.r;
  const v1 = (base.cy - (cy - halfHeight)) / base.r;
  const pitch = 0.44;
  const yaw = 0.06;
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const cyaw = Math.cos(yaw), syaw = Math.sin(yaw);
  const r = headRadius + 0.032;
  const project = (u: number, v: number): Point => {
    const z0 = Math.sqrt(Math.max(0.06, 1 - u * u - v * v));
    const y1 = v * cp + z0 * sp;
    const z1 = -v * sp + z0 * cp;
    return [
      headCenter[0] + (u * cyaw + z1 * syaw) * r,
      headCenter[1] + y1 * r,
      headCenter[2] + (-u * syaw + z1 * cyaw) * r,
    ];
  };
  for (let i = 0; i < slices; i++) {
    const a = u0 + (u1 - u0) * (i / slices);
    const b = u0 + (u1 - u0) * ((i + 1) / slices);
    s.quad(project(a, v0), project(b, v0), project(b, v1), project(a, v1), color);
  }
}

function figure() {
  const s = new Strokes();
  // Round faceted Bruh head/body.
  s.sphere(headCenter, [headRadius, headRadius * 0.98, headRadius], yellow, 14, 8);
  // Iconic eyes and mouth, scaled to the small-cut thickness so they hold at 192x120.
  const { faces: { original }, eye, mouth } = bruhGeometry;
  const thick = 21;
  feature(s, original.leftEye.x, original.leftEye.y, eye.rx * 1.15, thick, eyeColor, 3);
  feature(s, original.rightEye.x, original.rightEye.y, eye.rx * 1.15, thick, eyeColor, 3);
  feature(s, original.mouth.x, original.mouth.y, mouth.rx * 1.05, thick, mouthColor, 5);
  // Persimmon scarf wrapped snugly around the base, clear of the mouth.
  s.solid([0, 0.44, 0], [0.64, 0.29, 0.59], 1.08, scarf, 10);
  s.solid([-0.57, 0.51, 0.14], [0.22, 0.28, 0.19], 0.78, scarf, 6);
  // Left resting hand tucked by the scarf.
  s.sphere([-0.74, 0.78, 0.12], [0.16, 0.15, 0.16], yellow, 7, 5);
  return s;
}

function sword() {
  const s = new Strokes();
  // Small round hand gripping the hilt so the blade moves naturally in a swing.
  s.sphere([-0.04, -0.02, 0], [0.16, 0.15, 0.16], yellow, 7, 5);
  s.solid([0, -0.24, 0], [0.065, 0.5, 0.065], 1, leather);
  s.sphere([0, -0.28, 0], [0.1, 0.1, 0.1], scarf, 6, 4);
  s.solid([0, 0.18, 0], [0.29, 0.1, 0.11], 0.9, gold);
  for (const side of [-1, 1]) {
    s.quad([0, 0.28, 0.09], [0.13 * side, 0.28, 0], [0.11 * side, 1.24, 0], [0, 1.54, 0.04], side < 0 ? 0xf5ede7 : 0x7fb3ff);
  }
  return s;
}

function crescent() {
  const s = new Strokes();
  function at(t: number, offset: number): Point {
    const a = -0.86 + t * 3.04;
    const r = 2.26 - Math.sin(Math.PI * t) * offset;
    return [Math.cos(a) * r, 1.06 - t * 0.44, Math.sin(a) * r];
  }
  for (let i = 0; i < 28; i++) {
    const t = i / 28, u = (i + 1) / 28;
    for (const [outer, inner, color] of [[-0.07, 0, 0xe6974d], [0, 0.24, 0xfefeee], [0.24, 0.4, 0xf6e296]]) {
      s.quad(at(t, outer), at(u, outer), at(u, inner), at(t, inner), color);
    }
  }
  return s;
}

export function bruhHero(material: ShaderMaterial) {
  const root = new Group(), body = new Group();
  const blade = sword().mesh(material), arc = crescent().mesh(material);
  const fabric = new Strokes();
  fabric.quad([0, 0, 0], [-0.58, 0.06, 0], [-0.58, 0.36, 0], [0, 0.26, 0], 0xe47422);
  fabric.quad([-0.58, 0.06, 0], [-1.24, -0.04, 0.03], [-1.05, 0.24, 0], [-0.58, 0.36, 0], 0xda561c);
  fabric.triangle([-0.42, 0.14, 0], [-0.46, -0.1, 0], [-0.94, -0.26, 0], 0x950014);
  const tail = fabric.mesh(material);
  tail.position.set(-0.56, 0.56, 0);
  blade.position.set(0.88, 0.84, 0.24);
  body.add(figure().mesh(material), blade, tail);
  const boots = [-1, 1].map((side) => {
    const s = new Strokes();
    s.solid([side * 0.27, 0, 0.06], [0.19, 0.48, 0.23], 0.84, leather);
    return s.mesh(material);
  });
  const glint = new Strokes();
  glint.quad([-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0], 0xfefad9);
  const spark = glint.mesh(material);
  const sparks = Array.from({ length: 11 }, () => spark.clone());
  root.add(body, arc, ...boots, ...sparks);

  function pose(wind: number, stride: number, attack: number) {
    tail.rotation.z = Math.sin(wind * 3) * 0.15 + stride * 0.08;
    body.position.y = Math.abs(stride) * 0.09;
    body.rotation.z = -stride * 0.05;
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
      p.position.set(Math.cos(a) * (2.05 + t * 1.6), 0.94 + Math.sin(t * Math.PI) * (0.42 + i % 4 * 0.26), Math.sin(a) * (2.15 + t));
      p.scale.setScalar((1 - t) * (i % 2 ? 0.16 : 0.1));
    });
  }
  return { root, pose };
}
