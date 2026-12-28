import { bruhGeometry } from "@bruhs/theme/logo";
import { Model, type Paint, type Point, ramp, solid } from "./voxels.ts";

const skin = ramp("persimmon", 300, 500, 700);
const leaf = ramp("pandan", 400, 600, 800);
const wood = ramp("durian", 600, 700, 900);

export function persimmon(widths: number[], cutout = false) {
  const model = new Model();
  const h = widths.length;
  widths.forEach((width, y) => {
    const r = width / 2;
    for (let x = -r; x < r; x++)
      for (let z = -r; z < r; z++)
        if (cutout ? z === 0 : Math.hypot(x + 0.5, z + 0.5) <= r) model.put(x, y, z, skin);
  });
  model.box([-1, h, 0], [2, 3, 1], wood);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const start = side > 0 ? i : -i - 1;
      const y = h + (i > 4 ? 1 : 0);
      const height = i === 4 ? 2 : 1;
      const half = i === 5 ? 1 : 2;
      model.box([start, y, cutout ? 0 : -half], [1, height, cutout ? 1 : half * 2], leaf);
      if (!cutout) model.box([-half, y, start], [half * 2, height, 1], leaf);
    }
  }
  return model;
}

/** Paint each feature at the front of the sphere's column, following its curve. */
export function bruh(model: Model, [cx, bottom, cz]: Point, size: number) {
  const { base, faces: { original }, eye, mouth } = bruhGeometry;
  const radius = size / 2;
  const unit = radius / base.r;
  const yellow: Paint = ["durian-400", "bruh-base", "durian-600"];
  for (let x = 0; x < size; x++) {
    for (let row = 0; row < size; row++) {
      const depth = Math.sqrt(radius ** 2 - (x + 0.5 - radius) ** 2 - (row + 0.5 - radius) ** 2);
      if (!(depth >= 0.5)) continue;
      const front = Math.floor(depth + 0.5) - 1;
      const left = cx + x - radius, y = bottom + size - row - 1;
      model.box([left, y, cz - front - 1], [1, 1, 2 * (front + 1)], yellow);
      const covers = (point: { x: number; y: number }, rx: number) => {
        const width = Math.round(rx * unit * 2);
        const start = Math.round(point.x * unit - width / 2);
        return row === Math.floor(point.y * unit) && x >= start && x < start + width;
      };
      if (covers(original.leftEye, eye.rx) || covers(original.rightEye, eye.rx))
        model.put(left, y, cz + front, solid("bruh-eye"));
      if (covers(original.mouth, mouth.rx)) model.put(left, y, cz + front, solid("bruh-mouth"));
    }
  }
  return model;
}

export function block(material: "wood" | "iron" | "gold", flat = false) {
  const model = new Model();
  const gold: Paint = ["durian-400", "durian-500", "persimmon-700"];
  const iron = ramp("blueberry", 200, 300, 800);
  model.box([0, 0, 0], [12, 9, 8], material === "wood" ? wood : material === "gold" ? gold : iron);
  if (material === "wood") {
    const grain = ramp("durian", 700, 800, 900);
    for (const [x, y, length] of [[0, 2, 4], [5, 3, 4], [0, 6, 7], [7, 5, 4], [8, 1, 4]])
      model.box([x, y, 7], [length, 1, 1], grain);
    model.box([6, 2, 7], [2, 1, 1], grain);
    model.box([1, 8, 2], [8, 1, 1], grain);
    model.box([6, 8, 5], [6, 1, 1], grain);
  } else {
    const shine = solid(material === "gold" ? "durian-100" : "blueberry-50");
    const shade = material === "gold" ? skin : ramp("blueberry", 400, 600, 900);
    for (let y = 0; y < 9; y++) {
      const x = 2 + Math.floor(y / 2);
      model.box([x, y, 7], [material === "gold" ? 1 : 2, 1, 1], shine);
      model.box([x + 2, y, 7], [2, 1, 1], shade);
    }
    model.box([6, 8, 0], [material === "gold" ? 1 : 2, 1, 8], shine);
    model.box([0, 0, 7], [12, 1, 1], shade);
    if (material === "gold") model.box([1, 7, 7], [3, 1, 1], shine);
  }
  if (flat) {
    for (const cell of model.cells.values()) cell.paint = solid(cell.paint[1]);
  }
  return model;
}

/** The orchard and all three studies use the same tree on the same grid. */
export function tree(model: Model, stage: "branches" | "leaves" | "fruit") {
  model.box([6, 7, 9], [9, 2, 3], wood);
  model.box([8, 7, 8], [5, 8, 5], wood);
  model.box([9, 15, 9], [3, 9, 3], wood);
  model.box([10, 24, 10], [1, 4, 1], wood);

  // Step up and out from the trunk, with a shorter fork reaching toward the camera.
  model.box([6, 13, 9], [3, 3, 3], wood);
  model.box([4, 15, 9], [3, 2, 2], wood);
  model.box([4, 17, 9], [2, 3, 2], wood);
  model.box([11, 16, 9], [5, 2, 2], wood);
  model.box([15, 17, 8], [2, 4, 2], wood);
  model.box([10, 14, 12], [2, 2, 4], wood);
  model.box([10, 16, 15], [2, 3, 2], wood);
  if (stage === "branches") return model;

  const grass = ramp("pandan", 400, 500, 700);
  const turf = ramp("pandan", 500, 600, 800);
  for (const [x, y, z, w] of [[2, 17, 5, 10], [11, 18, 3, 9], [8, 17, 11, 10], [4, 22, 6, 12], [8, 26, 8, 6]]) {
    model.box([x, y, z], [w, 5, w - 2], leaf);
    model.box([x + 1, y + 5, z + 1], [w - 2, 1, w - 4], grass);
    model.box([x + 2, y - 1, z + 1], [w - 4, 1, w - 4], turf);
  }
  if (stage === "leaves") return model;

  for (const [x, y, z] of [[2, 17, 12], [7, 14, 18], [15, 19, 18], [19, 18, 7], [11, 23, 15], [15, 24, 8], [6, 21, 10]]) {
    model.box([x, y, z], [3, 3, 3], skin);
    model.box([x, y + 3, z + 1], [2, 1, 1], turf);
  }
  return model;
}

export function orchard() {
  const model = new Model();
  const grass = ramp("pandan", 400, 500, 700);
  const turf = ramp("pandan", 500, 600, 800);
  const shade = ramp("pandan", 600, 700, 900);
  const water = ramp("blueberry", 400, 500, 700);
  const earth = ramp("durian", 700, 800, 900);
  const stream = (x: number) => 28 + Math.round(2 * Math.sin(x / 6));
  for (let x = 0; x < 48; x++) {
    for (let z = 0; z < 36; z++) {
      const bank = z - stream(x);
      const wet = Math.abs(bank) <= 3;
      const shadow = Math.hypot((x - 15) / 1.4, z - 10) < 8 || Math.hypot(x - 34, z - 14) < 7;
      model.box([x, 0, z], [1, 4, 1], earth);
      if (wet) {
        model.box([x, 4, z], [1, 2, 1], bank === -3 || (x > 12 && x < 21) ? ramp("blueberry", 600, 700, 800) : water);
      } else {
        model.box([x, 4, z], [1, 3, 1], shadow ? shade : Math.abs(bank) === 4 ? turf : grass);
      }
    }
  }

  // Exposed soil, ripples and a plank bridge across the bend.
  for (const [x, y, length] of [[2, 2, 5], [9, 3, 2], [19, 1, 3], [29, 3, 6], [36, 2, 2], [43, 3, 3]])
    model.box([x, y, 35], [length, 1, 1], wood);
  for (const x of [1, 6, 21, 29, 36, 42])
    model.box([x, 5, stream(x) + (x % 3) - 1], [3, 1, 1], solid("blueberry-200"));
  for (let z = 23; z < 36; z += 2)
    model.box([11, 7, z], [8, 1, z === 35 ? 1 : 2], z % 4 === 3 ? wood : ramp("durian", 500, 700, 800));
  for (const x of [10, 19])
    for (const z of [24, 33]) model.box([x, 6, z], [1, 4, 1], wood);

  tree(model, "fruit");
  for (const [x, z] of [[3, 18], [7, 21], [23, 19], [39, 6], [42, 10], [44, 17], [27, 33], [40, 34], [4, 34], [22, 5]]) {
    model.box([x, 7, z], [1, 3, 1], shade);
    model.box([x - 1, 8, z], [3, 1, 1], turf);
    model.box([x, 10, z], [2, 1, 2], x % 2 ? ramp("lychee", 300, 500, 700) : ramp("durian", 200, 400, 600));
  }
  // Leave the clearing quiet. The fence and tall grass follow the far bank and the edge of the plot.
  for (const x of [22, 30, 38, 46]) model.box([x, 7, 1], [2, 6, 2], wood);
  for (const y of [8, 11]) model.box([22, y, 2], [26, 1, 1], ramp("durian", 500, 600, 800));
  for (const [x, z] of [[1, 14], [8, 17], [2, 22], [23, 8], [22, 15], [24, 21], [36, 21], [40, 12], [43, 5], [44, 21], [21, 34], [33, 31], [44, 32]]) {
    model.box([x, 7, z], [3, 1, 1], turf);
    model.put(x + 1, 8, z, grass);
    model.put(x + 2, 7, z - 1, grass);
  }
  const stone = ramp("longan", 200, 400, 600);
  for (const [x, z] of [[2, 26], [21, 26], [38, 30], [43, 26]]) {
    model.box([x, 5, z], [3, 2, 2], stone);
    model.box([x + 1, 7, z], [2, 1, 2], stone);
  }
  return bruh(model, [31, 7, 15], 16);
}
