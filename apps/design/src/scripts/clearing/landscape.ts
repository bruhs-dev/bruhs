import { DataTexture, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace } from "three";
import { clamp, mix, Strokes, type Ramp, type Point } from "./paint";

const stone: Ramp = [0x253957, 0x536581, 0x8e9eaa, 0xc3cbb5];
const moss: Ramp = [0x16554c, 0x478440, 0x87be52, 0xc2df5c];
const bark: Ramp = [0x18283b, 0x343247, 0x624553, 0x886453];
const persimmon: Ramp = [0x75391c, 0xbc5c15, 0xe47422, 0xf3a34a];

function hash(x: number, z: number) {
  let n = Math.imul(x, 374761393) + Math.imul(z, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function noise(x: number, z: number) {
  const i = Math.floor(x), j = Math.floor(z);
  const a = x - i, b = z - j;
  return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b)
    + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b;
}

// A shared canopy mask keeps the strokes and the floor in the same pools of sunlight.
function light(x: number, z: number) {
  const along = x - z * 0.62;
  const gap = noise(along * 0.36 + 4, z * 0.32) * 0.75 + noise(along * 1.1, z * 0.82) * 0.3 + noise(x * 3, z * 3) * 0.15;
  const edge = (x * x + z * z * 0.85) / 180;
  return clamp(0.85 + (gap - 0.55) * 2.6 - edge * 1.75);
}

function bank(x: number, z: number) {
  const center = -3.65 * Math.sin(0.46 * z) + 0.38 * Math.sin(1.1 * z);
  return Math.abs(x - center) - 1.24 - noise(x, z) * 0.72 + (noise(x * 4, z * 4) - 0.5) * 0.7;
}

const trees = [[-9, -3, 1.3], [-7, -5.6, 0.88], [-5.8, -8.6, 0.6], [-0.4, -9, 0.55], [6.3, -7.3, 1], [8.9, -4, 1.4], [9.7, 4.5, 0.97], [-9.6, 6, 1.08]];
const rocks = [[-4.3, -2.5, 0.77], [-5.1, -1.9, 0.4], [-3.6, -2, 0.28], [4.7, 1, 0.46], [3.1, 1, 0.31], [6.4, 5.7, 0.92], [5.6, 6, 0.44], [-6.5, 6, 0.71], [2.8, -7.5, 0.37], [-1.7, -6, 0.36]];
export const marker = { x: 3.8, z: 0.5 };
const casters = [...trees, ...rocks].map(([x, z, r]) => ({ x, z, r, length: 1.25 }));
casters.push({ ...marker, r: 0.96, length: 2.6 });

function castShadow(x: number, z: number) {
  let shadow = 0;
  for (const { x: cx, z: cz, r, length } of casters) {
    const dx = (x - cx) / r, dz = (z - cz) / r;
    const t = clamp(dx / length);
    const d = (dx - t * length) ** 2 + (dz - t * length * 0.7) ** 2;
    shadow = Math.max(shadow, clamp((1 - d) * 4) * 0.68, clamp(1.35 - dx * dx - dz * dz));
  }
  return shadow;
}

// Bake both studies once. Texture rows run from the front of the clearing to the back.
function floor() {
  const width = 384, height = 404;
  const day = new Uint8Array(width * height * 4), flat = new Uint8Array(day.length);
  for (let i = 0; i < day.length / 4; i++) {
    const x = 20 * ((i % width + 0.5) / width - 0.5);
    const z = 21 * (0.5 - (Math.floor(i / width) + 0.5) / height);
    const edge = bank(x, z);
    const patch = noise(x * 1.4, z * 1.4) + 0.5 * noise(x * 5, z * 5);
    const tone = Math.floor(patch * 5) / 7;
    const path = edge < 0 || (edge < 0.32 && patch > 1);
    const shade = path ? mix(0x273855, 0x68818a, tone) : mix(0x082c40, 0x197052, tone);
    const sunny = path ? mix(0xb97f3b, 0xffe791, tone) : mix(0x268552, 0x9cc83c, tone);
    const shadow = castShadow(x, z);
    const sunlight = light(x, z);
    for (const data of [day, flat]) {
      const amount = data === day ? sunlight : 0.68;
      const color = mix(mix(shade, sunny, amount), 0x0a2839, shadow * 0.88);
      data.set([color >> 16, (color >> 8) & 255, color & 255, 255], i * 4);
    }
  }
  const maps = [day, flat].map((data) => {
    const map = new DataTexture(data, width, height);
    map.colorSpace = SRGBColorSpace;
    map.needsUpdate = true;
    return map;
  });
  const plane = new Mesh(new PlaneGeometry(20, 21), new MeshBasicMaterial({ map: maps[0] }));
  plane.rotation.x = -Math.PI / 2;
  return { plane, maps };
}

function milestone(s: Strokes) {
  const { x, z } = marker;
  s.solid([x, 0, z], [1.04, 0.32, 0.86], 0.86, stone, 7);
  s.solid([x, 0.31, z], [0.88, 0.2, 0.68], 1.03, stone, 6);
  s.solid([x, 0.5, z], [0.8, 1.95, 0.63], 0.83, stone, 5, 0.07, -0.09);
  s.solid([x - 0.08, 2.43, z], [0.71, 0.24, 0.59], 0.75, stone, 5, 0.07, -0.09);
  s.solid([x - 0.17, 2.63, z], [0.62, 0.14, 0.52], 0.77, moss, 7);
  for (let i = 0; i < 14; i++) {
    const mx = x - 0.5 + hash(i, 6) * 0.74;
    const my = 2.62 + hash(i, 8) * 0.15;
    s.triangle([mx, my, z + 0.13], [mx + 0.15, my, z + 0.12], [mx + 0.14, my + hash(i, 5) * 0.32, z + 0.2], moss[i % 4]);
  }
  for (let i = 0; i < 7; i++) {
    s.solid([x - 0.63 + i * 0.14, 2.48 + Math.sin(i) * 0.1, z + 0.31], [0.16, 0.22, 0.18], 0.61, moss);
  }
  // A recessed persimmon carved on the front plane of the orchard stone.
  function front(dx: number, dy: number, depth: number): Point {
    return [x - 0.02 + dx, 1.56 + dy, z + depth - dx * 0.07 - dy * 0.045];
  }
  // Dark carved niche.
  s.quad(front(-0.4, -0.44, 0.49), front(0.4, -0.44, 0.49), front(0.4, 0.48, 0.49), front(-0.4, 0.48, 0.49), 0x1b3048);
  // Faceted persimmon fruit inside the niche.
  s.quad(front(-0.27, -0.24, 0.505), front(0.27, -0.24, 0.505), front(0.3, 0.14, 0.505), front(-0.3, 0.14, 0.505), 0xda7825);
  s.quad(front(-0.2, -0.34, 0.505), front(0.2, -0.34, 0.505), front(0.27, -0.22, 0.505), front(-0.27, -0.22, 0.505), 0xbc5c15);
  s.quad(front(-0.24, 0.02, 0.51), front(0.06, 0.02, 0.51), front(0.02, 0.2, 0.51), front(-0.22, 0.18, 0.51), 0xeebe81);
  // Pandan leaf crown on top of the persimmon.
  s.quad(front(-0.26, 0.17, 0.515), front(0.26, 0.17, 0.515), front(0.18, 0.31, 0.515), front(-0.18, 0.31, 0.515), 0x87be52);
  s.quad(front(-0.05, 0.28, 0.518), front(0.05, 0.28, 0.518), front(0.04, 0.41, 0.518), front(-0.04, 0.41, 0.518), 0x614328);
}

/** A small faceted persimmon with crossed pandan leaves on top. */
function persimmonFruit(s: Strokes, [fx, fy, fz]: Point, r: number) {
  s.sphere([fx, fy, fz], [r, r * 0.86, r], persimmon, 7, 4);
  const top = fy + r * 0.82;
  s.triangle([fx - r * 0.85, top, fz], [fx + r * 0.85, top, fz], [fx, top + r * 0.42, fz + r * 0.35], 0x87be52);
  s.triangle([fx, top, fz - r * 0.85], [fx, top, fz + r * 0.85], [fx - r * 0.28, top + r * 0.42, fz], 0x5e802f);
}

export function landscape() {
  const solid = new Strokes(), grass = new Strokes();
  let seed = 1;
  const rand = () => hash(++seed, 7);
  milestone(solid);
  for (const [x, z, r] of rocks) {
    solid.solid([x, 0, z], [r, r * 0.93, r * 0.83], 0.57, stone, 6, x, -r * 0.17);
    solid.solid([x - r * 0.18, r * 0.87, z], [r * 0.68, r * 0.17, r * 0.59], 0.71, moss, 6, x);
  }
  // Fallen persimmons nestled beside the mossy stones, outside the walkable path.
  for (const [fx, fy, fz, r] of [[-3.35, 0.24, -1.65, 0.22], [-3.72, 0.2, -1.35, 0.19], [3.1, 0.45, 1.02, 0.2], [4.68, 0.58, 1.02, 0.2], [5.15, 0.26, 5.25, 0.22]]) {
    persimmonFruit(solid, [fx, fy, fz], r);
  }
  for (const [x, z, r] of trees) {
    solid.solid([x, 0, z], [r * 1.5, 1.7, r * 1.4], 0.58, bark, 8, x);
    solid.solid([x, 1.64, z], [r * 0.91, 13, r * 0.88], 0.57, bark, 8, x, r * 0.79);
    // Broken strips of bark and climbing moss on the near side of the trunk.
    for (let j = 0; j < 48; j++) {
      const a = (hash(j, x) - 0.5) * 2.65, y = 1.58 + hash(j, z) * 6.5;
      const w = (0.98 - (y - 1.64) * 0.03) * r;
      const bx = x + Math.sin(a) * w + (y - 1.64) * r * 0.06, bz = z + Math.cos(a) * w;
      const tone = a < -0.42 ? 0x83504b : a < 0.2 ? 0x463046 : 0x12263b;
      solid.triangle([bx - 0.095, y, bz], [bx + 0.08, y, bz], [bx + 0.14, y + hash(x, j) * 2.3, bz], tone);
      if (j % 4 === 0) solid.solid([bx, y, bz], [0.16, 0.24, 0.13], 0.42, [0x0a3042, 0x114c4b, 0x397444, 0x659645], 5, a, -0.1);
    }
    for (let i = 0; i < 6; i++) {
      const dx = Math.cos(i) * r * 1.65;
      solid.solid([x + dx, 0, z + Math.sin(i) * r], [r * 0.46, 0.94, r * 0.48], 0.35, bark, 5, i, -dx * 0.65);
    }
  }
  for (let i = 0; i < 5400; i++) {
    const x = rand() * 20 - 10, z = rand() * 21 - 10.5;
    const shade = light(x, z);
    const edge = bank(x, z);
    const h = (0.08 + noise(x * 0.76, z * 0.76) ** 2 * 0.62) * (0.7 + rand());
    if (edge < -0.18) {
      if (rand() < 0.83) continue;
      const r = 0.035 + rand() ** 3 * 0.17;
      const color = rand() < 0.55 ? 0xab7539 : 0xffebac;
      solid.quad([x - r, 0.01, z], [x, 0.01, z - r], [x + r * 1.5, 0.01, z], [x + r, 0.01, z + r], mix(0x35465c, color, shade), color);
      continue;
    }
    const tint = rand(), exposure = 1 - castShadow(x, z);
    const dark = mix(0x083343, 0x268866, tint), bright = mix(0x359242, 0xd4eb58, tint);
    for (let blade = 0; blade < 5; blade++) {
      const bx = x + rand() * 0.32, bz = z + rand() * 0.14;
      const size = h * (0.35 + rand() * 0.72);
      grass.triangle([bx, 0, bz], [bx + size * 0.34, 0, bz], [bx + size * (rand() - 0.25), size, bz],
        mix(dark, bright, shade * exposure), mix(dark, bright, 0.68 * exposure), size * 0.32);
    }
    if (edge > 0 && rand() < 0.062) {
      const petal = [0xfefad9, 0xf6e296, 0xf0a29b, 0xe992c8, 0xa8cbff][Math.floor(rand() * 5)];
      for (let j = 0; j < 4; j++) {
        const fx = x + rand() * 0.6, fz = z + rand() * 0.54, y = h * 0.7 + rand() * 0.12;
        const r = 0.045 + rand() * 0.032;
        grass.triangle([fx - 0.025, 0, fz], [fx + 0.025, 0, fz], [fx, y, fz], 0x40733b);
        grass.quad([fx - r, y - r, fz], [fx + r, y - r, fz], [fx + r, y + r, fz], [fx - r, y + r, fz], mix(0x488ba5, petal, 0.42 + shade * 0.58), petal);
      }
    }
  }
  // Overlap irregular crowns around the perimeter, then break up each rim with leaf strokes.
  for (const [cx, cz, radius] of [[-8, -1, 2.1], [-6.3, -6, 1.5], [-1, -8, 1.25], [8, -3, 2.4], [8.8, 4, 1.4], [8.5, 9.6, 2.8], [-8.6, 9.7, 2.8], [-4, 10.8, 1.9], [0.7, 11, 1.7], [5.4, -7, 1.3]]) {
    for (let i = 0; i < 17; i++) {
      const x = cx + (rand() - 0.5) * radius * 1.8, z = cz + (rand() - 0.5) * radius;
      const r = radius * (0.26 + rand() * 0.39), h = r * (0.7 + rand() * 0.55);
      const sun = clamp(light(x, z) + rand() * 0.36);
      const leaf = mix(0x115264, 0x86bb36, sun);
      solid.solid([x, 0, z], [r, h, r], 0.52, [0x082a40, 0x0b464e, mix(0x124353, leaf, 0.64), leaf], 7, x);
      for (let j = 0; j < 32; j++) {
        const angle = hash(i, j) * Math.PI * 2, reach = hash(j, i) * r * 0.62;
        const bx = x + Math.cos(angle) * reach, bz = z + Math.sin(angle) * reach;
        const color = mix(leaf, j % 2 ? 0xf6ff67 : 0x04314a, (j % 2 ? sun * 0.46 : 0.52) * hash(j, 73));
        solid.triangle([bx - 0.16, h, bz], [bx + 0.17, h, bz], [bx - 0.12, h + 0.18, bz + 0.045], color);
      }
      for (let j = 0; j < 72; j++) {
        const a = rand() * Math.PI * 2, t = rand(), reach = r * (1.13 - t * 0.5);
        const bx = x + Math.sin(a) * reach, bz = z + Math.cos(a) * reach;
        const color = mix(0x062537, leaf, clamp(t * 0.76 + rand() * 0.58 - Math.sin(a) * 0.3));
        solid.triangle([bx - 0.16, h * t, bz], [bx + 0.16, h * t, bz], [bx + rand() * 0.43 - 0.22, h * t + 0.23, bz + 0.12], color);
      }
      // Hang a persimmon on the sunlit front side of selected perimeter bushes.
      if (i % 5 === 1 && cz < 8.5) {
        const fr = 0.22 + rand() * 0.08;
        persimmonFruit(solid, [x + (rand() - 0.5) * r * 0.5, h * (0.62 + rand() * 0.24), z + r * 0.62], fr);
      }
    }
  }
  return { solid, grass, ...floor() };
}
