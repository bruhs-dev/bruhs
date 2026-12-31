import { bruhGeometry as logos } from "@bruhs/theme/logo";
import {
  C,
  ink,
  yellow,
  coral,
  white,
  green,
  blue,
  pink,
  orange,
  mix,
  hatColor,
  extraColor,
  dimensions,
  cv,
} from "./model.js";

let g;
function use(el) {
  g = el.getContext("2d");
  g.imageSmoothingEnabled = false;
  return g;
}
function rect(x, y, w, h, c) {
  g.fillStyle = C(c);
  g.fillRect(Math.floor(x), Math.floor(y), w, h);
}
function oval(x, y, a, b, c) {
  for (let i = Math.floor(y - b); i < y + b; i++) {
    const dx = Math.round(a * Math.sqrt(Math.max(0, 1 - ((i + 0.5 - y) / b) ** 2)));
    rect(x - dx, i, dx * 2, 1, c);
  }
}
function stamp(x, y, s, p) {
  s.split("/").forEach((row, j) =>
    [...row].forEach((k, i) => {
      if (p[k]) rect(x + i, y + j, 1, 1, p[k]);
    }),
  );
}
function outlined(el, c = ink) {
  let old = g,
    out = cv(el.width, el.height);
  use(out);
  for (const [x, y] of [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
  ])
    g.drawImage(el, x, y);
  g.globalCompositeOperation = "source-in";
  rect(0, 0, el.width, el.height, c);
  g.globalCompositeOperation = "source-over";
  g.drawImage(el, 0, 0);
  g = old;
  return out;
}
function hat(id, a) {
  let l = mix(a, white, 0.42),
    s = mix(a, mix(C("persimmon-950"), C("dragonfruit-600"), 0.25), 0.28),
    d = mix(a, mix(C("blueberry-800"), C("lychee-950"), 0.75), 0.5),
    p = { a, l, s, d, k: ink, w: white, g: green, b: "pandan-600", h: "pandan-300", y: yellow };
  if (id === 1) {
    oval(24, 17, 18, 12, s);
    oval(23, 16, 17, 11, a);
    rect(5, 16, 38, 5, ink);
    rect(6, 14, 36, 6, ink);
    rect(6, 16, 36, 4, s);
    rect(7, 15, 34, 4, a);
    rect(8, 15, 28, 1, l);
    rect(7, 16, 3, 2, l);
    rect(36, 16, 4, 3, s);
    rect(40, 17, 2, 3, d);
    rect(9, 19, 27, 1, d);
    g.clearRect(0, 21, 48, 18);
    rect(11, 10, 3, 1, l);
    rect(10, 11, 2, 2, l);
    for (let [x, y] of [
      [14, 9],
      [18, 12],
      [25, 11],
      [31, 10],
      [36, 12],
      [13, 13],
    ]) {
      rect(x, y, 1, 2, s);
      rect(x, y, 1, 1, "durian-200");
    }
    stamp(
      15,
      1,
      "........kkk......./...kkk..kbk...kkk./..khhgkkkgkkkghhk./..kghhhgggghhhggk./...kkgggggggggkk../..kkgggbgggbggkk../.khhgbbggkggbbggk./.kgbbkkgbkkgkkkkk./.kkkk.kbk..k....../......kk..........",
      p,
    );
  } else if (id === 2) {
    oval(24, 16, 17, 10, s);
    oval(23, 15, 16, 9, a);
    g.clearRect(0, 17, 48, 30);
    for (let x of [13, 35]) {
      oval(x, 9, 6, 6, a);
      oval(x, 8, 4, 4, white);
      oval(x, 8, 2, 3, ink);
      rect(x - 1, 6, 1, 1, white);
    }
    rect(20, 12, 2, 1, ink);
    rect(26, 12, 2, 1, ink);
    rect(22, 13, 4, 1, ink);
    rect(6, 16, 36, 2, l);
    rect(4, 18, 40, 2, a);
    rect(4, 20, 40, 1, d);
    rect(35, 18, 9, 2, s);
  } else if (id === 3) {
    for (let j = 0; j < 13; j++) {
      let w = 13 - Math.floor(j / 5);
      rect(24 - w, 6 + j, 2 * w, 1, a);
      if (j < 8) {
        let hole = 8 - j;
        for (let x of [17, 31]) g.clearRect(x - hole + 1, 6 + j, hole * 2 - 2, 1);
      }
    }
    for (let x of [11, 24, 37]) {
      oval(x, 5, 2, 2, l);
      rect(x - 1, 6, 2, 2, a);
    }
    rect(12, 16, 24, 3, s);
    rect(12, 16, 24, 1, l);
    rect(13, 14, 22, 1, l);
    for (let x of [17, 24, 31]) stamp(x - 2, 11, ".xx./xxxx/xxxx/.xx.", { x: x === 24 ? coral : blue });
    rect(23, 12, 1, 1, white);
  } else if (id === 4) {
    oval(24, 24, 20, 17, d);
    g.clearRect(0, 24, 48, 23);
    g.globalCompositeOperation = "destination-out";
    oval(24, 25, 17, 15, ink);
    g.globalCompositeOperation = "source-over";
    rect(18, 7, 12, 1, l);
    for (let x of [5, 43]) {
      oval(x, 26, 4, 8, ink);
      rect(x - 3, 20, 6, 12, d);
      rect(x - 3, 21, 5, 9, a);
      rect(x - 2, 21, 2, 7, l);
      rect(x - 1, 18, 3, 2, s);
    }
  } else if (id === 5) {
    for (let y = 5; y <= 17; y++) {
      let w = 9 + Math.floor((y - 5) / 3);
      rect(24 - w, y, 2 * w, 1, s);
      rect(24 - w, y, 2 * w - 4, 1, a);
      rect(25 - w, y, 2, 1, l);
    }
    rect(19, 5, 10, 1, s);
    rect(12, 13, 24, 3, "longan-800");
    rect(22, 13, 4, 3, yellow);
    rect(4, 13, 4, 3, a);
    rect(40, 13, 4, 3, a);
    rect(5, 15, 38, 2, l);
    rect(7, 17, 34, 2, a);
    rect(10, 19, 28, 1, d);
  } else if (id === 6) {
    for (let j = 0; j < 16; j++) {
      let left = 14 + Math.floor((15 - j) * 0.94),
        w = 3 + j + Math.max(0, j - 10);
      rect(left, j + 2, w, 1, s);
      rect(left, j + 2, Math.ceil(w * 0.7), 1, a);
      rect(left, j + 2, 2, 1, l);
    }
    rect(29, 2, 7, 2, a);
    rect(33, 4, 4, 2, s);
    rect(14, 14, 22, 3, "longan-800");
    rect(21, 14, 5, 3, yellow);
    rect(22, 15, 3, 1, ink);
    rect(8, 17, 32, 1, l);
    rect(5, 18, 38, 2, a);
    rect(8, 20, 32, 1, d);
    stamp(22, 7, "..y../..y../yyyyy/..y../..y..", p);
    rect(30, 6, 1, 1, white);
  } else if (id === 7) {
    rect(23, 7, 2, 6, s);
    stamp(
      12,
      1,
      "..................llllaa/...............lllaaaaaa/..lllll.......llaaaaaass/lllaaaaaa....laaaaaasss./laaaaaaaas..laaaaasss.../.ssaaaaaaasaassssss...../...sssssssass.........../..........ss............",
      p,
    );
  }
}
function body(id, a) {
  let y = 28,
    l = mix(a, white, 0.58),
    s = mix(a, mix(C("lychee-700"), C("persimmon-600"), 0.75), 0.29),
    d = mix(a, mix(C("lychee-900"), C("persimmon-800"), 0.75), 0.42);
  const inside = (x, y) => x * x + y * y <= 289;
  for (let j = 0; j < 48; j++)
    for (let i = 0; i < 48; i++) {
      let x = i - 23.5,
        v = j - y + 0.5;
      if (inside(x, v)) rect(i, j, 1, 1, !inside(x + 1, v + 1) ? d : !inside(x + 2, v + 3) ? s : a);
    }
  rect(12, 23, 2, 3, l);
  rect(14, 22, 2, 1, l);
}
function face(id, a) {
  if (id === 7) return;
  let f = logos.faces[["original", "left", "right"][id] || "original"];
  let xs = [f.leftEye, f.rightEye].map((q) => Math.round(24 + (34 * (q.x - logos.base.cx)) / 600)),
    y = Math.round(28 + (34 * (f.leftEye.y - 300)) / 600),
    m = Math.round(28 + (34 * (f.mouth.y - 300)) / 600);
  xs.forEach((x, i) => {
    if (id === 3 || (id === 4 && i)) stamp(x - 3, y - 2, "..kk../.kkkk./kk..kk/k....k", { k: a });
    else if (id === 5) stamp(x - 3, y, "k....k/kkkkkk/.kkkk.", { k: a });
    else if (id === 6) stamp(x - 3, y - 2, "rr..rr/rrrrrr/rrrrrr/.rrrr./..rr..", { r: a === ink ? coral : a });
    else rect(x - 3, y, 6, 2, a);
  });
  let mc = a === ink ? coral : a;
  if ([3, 4, 6].includes(id)) stamp(18, m - 2, "rr........rr/rrr......rrr/.rrrrrrrrrr./...rrrrrr...", { r: mc });
  else rect(Math.round(24 + (34 * (f.mouth.x - 300)) / 600) - 7, m, 14, 2, mc);
}
function detail(id, a) {
  for (let x of [13, 35]) {
    if (id === 1) {
      rect(x - 2, 28, 5, 2, a);
      rect(x - 1, 28, 1, 1, mix(a, white, 0.55));
    }
    if (id === 2)
      for (let [i, j] of [
        [-1, 0],
        [1, 2],
        [3, 0],
      ])
        rect(x + i, 28 + j, 1, 1, a);
    if (id === 6) stamp(x - 2, 27, "..a../..a../aaaaa/..a../..a..", { a });
  }
  if (id === 3 || id === 4) {
    for (let x of [16, 32]) {
      if (id === 3) {
        oval(x, 25, 7, 6, a);
        g.globalCompositeOperation = "destination-out";
        oval(x, 25, 5, 4, a);
        g.globalCompositeOperation = "source-over";
      } else {
        rect(x - 7, 22, 14, 5, a);
        rect(x - 6, 27, 12, 2, a);
        rect(x - 4, 29, 8, 1, a);
      }
      rect(x - 4, 23, 2, 1, white);
      rect(x - 5, 24, 1, 1, white);
    }
    rect(22, 23, 4, 2, a);
    rect(6, 22, 4, 2, a);
    rect(38, 22, 4, 2, a);
  }
  if (id === 5)
    stamp(30, 27, "....kkk/...kaak/..kaakk/.kaakk./kaakk../kakk.../kkk....", { k: "persimmon-700", a });
  if (id === 7) stamp(30, 28, ".aa.aa./aaaaaaa/aaaaaaa/.aaaaa./..aaa../...a...", { a });
}
function layer(key, id, c) {
  let old = g,
    el = cv();
  use(el);
  ({ Body: body, Hats: hat, Face: face, Extras: detail })[key](id, c);
  g = old;
  return ["Hats", "Body"].includes(key) ? outlined(el) : el;
}
function landscape(W, scene, drawing) {
  const H = 80,
    left = W / 2 - 24,
    topY = 16;
  let old = g,
    el = cv(W, H);
  use(el);
  let seed = 42;
  const rnd = (n) => {
      seed = (seed * 16807) % 2147483647;
      return Math.floor((seed / 2147483647) * n);
    },
    m = W / 2;
  if (scene === 3) {
    g = old;
    return el;
  }
  if (scene === 2) {
    for (let y = 0; y < H; y += 4)
      for (let x = 0; x < W; x += 4) rect(x, y, 4, 4, (x + y) % 8 ? "rambutan-100" : "rambutan-50");
    if (drawing) {
      rect(left - 1, topY - 1, 50, 50, "persimmon-500");
      rect(left, topY, 48, 48, "durian-50");
      for (let j = 0; j < 48; j += 2)
        for (let i = 0; i < 48; i += 2) if ((i + j) % 4) rect(left + i, topY + j, 2, 2, "longan-100");
    }
    g = old;
    return el;
  }
  let night = scene === 1;
  const sky = night
    ? [C("mangosteen-900"), C("mangosteen-800"), C("mangosteen-700"), C("mangosteen-500"), C("dragonfruit-300")]
    : [
        C("blueberry-400"),
        mix(C("blueberry-400"), C("blueberry-100"), 0.25),
        C("blueberry-300"),
        C("blueberry-200"),
        C("blueberry-100"),
      ];
  [0, 10, 20, 30, 38].forEach((y, i) => rect(0, y, W, H - y, sky[i]));
  for (let i = 0; i < 80; i++) {
    let j = rnd(4);
    rect(rnd(W), [10, 20, 30, 38][j] + rnd(3) - 1, 2 + rnd(10), 1, sky[j + rnd(2)]);
  }
  if (night) {
    for (let i = 0; i < 60; i++) rect(rnd(W), rnd(40), 1, 1, white);
    oval(W - 32, 12, 7, 7, "durian-200");
    oval(W - 29, 10, 6, 6, sky[0]);
  }
  function cloud(x, y, w) {
    let base = night ? "mangosteen-700" : "blueberry-100",
      light = night ? "mangosteen-600" : "durian-50";
    for (let n = 0; n < 2; n++) {
      let c = n ? light : base;
      let h = y - n * 2;
      g.save();
      g.beginPath();
      g.rect(0, 0, W, h + 1);
      g.clip();
      rect(x - w, h - 1, 2 * w, 2, c);
      for (let [q, r] of [
        [-0.7, 0.19],
        [-0.34, 0.32],
        [0.12, 0.43],
        [0.5, 0.26],
        [0.75, 0.16],
      ]) {
        let t = Math.round(w * r);
        oval(x + Math.round(q * w), h - 1, t, t, c);
      }
      rect(x - w, h, 2 * w, 1, c);
      g.restore();
    }
  }
  cloud(11, 21, 29);
  cloud(39, 24, 14);
  cloud(W - 8, 27, 30);
  cloud(W - 36, 29, 15);
  cloud(Math.round(W * 0.65), 38, 24);
  for (let [x, y, w] of [
    [34, 8, 8],
    [49, 14, 6],
    [W - 42, 18, 7],
    [W - 16, 8, 5],
    [W - 51, 21, 3],
    [26, 31, 14],
  ]) {
    rect(x, y, w, 1, night ? "mangosteen-600" : "blueberry-50");
    rect(x + 2, y - 1, Math.ceil(w / 2), 1, night ? "mangosteen-600" : "blueberry-50");
  }
  for (let pass = 0; pass < 3; pass++) {
    let c = (
        night
          ? [C("mangosteen-700"), C("mangosteen-800"), C("mangosteen-900")]
          : [
              C("mangosteen-500"),
              mix(C("pandan-600"), C("blueberry-400"), 0.75),
              mix(C("blueberry-600"), C("pandan-400"), 0.5),
            ]
      )[pass],
      light = (
        night
          ? [C("mangosteen-600"), C("mangosteen-700"), C("mangosteen-800")]
          : [
              C("mangosteen-400"),
              mix(C("blueberry-600"), C("durian-300"), 0.5),
              mix(C("blueberry-400"), C("pandan-400"), 0.5),
            ]
      )[pass];
    for (let i = 0; i < W; i++) {
      let z = i + pass * 36;
      let y = Math.round(
        41 + pass * 5 + 4 * Math.sin(z * 0.083) + 3 * Math.sin(z * 0.143) + 1.25 * Math.cos(z * 0.44),
      );
      rect(i, y, 1, 64 - y, c);
      if (Math.sin(z * 0.083 + 1.57) < 0) rect(i, y, 1, 3 + Math.floor(2 * Math.cos(z * 0.3)), light);
    }
  }
  for (let i = 0; i < W; i += 2) {
    let y = 53 + Math.round(2 * Math.sin(i * 0.09)) + rnd(3);
    let c = night ? "mangosteen-900" : "pandan-500";
    oval(i, y, 4, 3, c);
    rect(i, y, 4, 9, c);
  }
  const lawn = night
    ? [
        C("mangosteen-800"),
        C("mangosteen-900"),
        mix(C("blueberry-900"), C("lychee-900"), 0.25),
        C("mangosteen-950"),
      ]
    : [C("pandan-300"), mix(C("pandan-400"), C("pandan-300"), 0.25), C("pandan-400"), C("pandan-500")];
  for (let x = 0; x < W; x++) {
    let y = 55 + Math.round(2 * Math.sin(x * 0.065));
    rect(x, y, 1, H - y, lawn[0]);
    rect(x, y + 4, 1, H - y, lawn[1]);
    rect(x, y + 14, 1, H - y, lawn[2]);
    rect(x, y + 20, 1, 8, lawn[3]);
  }
  for (let i = 0; i < 190; i++) {
    let y = 57 + rnd(23);
    rect(rnd(W), y, rnd(6) + 1, 1, lawn[Math.min(3, Math.max(0, Math.floor((y - 56) / 7) + rnd(3) - 1))]);
  }
  function shrub(x, y, r) {
    let sh = night
      ? [C("mangosteen-950"), C("mangosteen-900"), C("mangosteen-800"), C("mangosteen-600")]
      : [C("pandan-800"), C("pandan-600"), C("pandan-400"), C("pandan-300")];
    oval(x, y, r, r, sh[0]);
    oval(x - 1, y - 2, r - 1, r - 1, sh[1]);
    oval(x - 2, y - 4, r - 2, r - 2, sh[2]);
    oval(x - 3, y - r + 2, r - 4, 2, sh[3]);
    for (let i = 0; i < r; i++) {
      let dx = rnd(r * 2 - 4) - r + 2;
      rect(x + dx, y - r + 2 + rnd(r), 1 + rnd(3), 1, sh[1 + rnd(3)]);
    }
  }
  for (let side of [0, 1]) {
    g.save();
    if (side) {
      g.translate(W, 0);
      g.scale(-1, 1);
    }
    let x = W < 130 ? 0 : 7;
    let y = side ? 22 : 17;
    rect(x - 6, y, 12, 61 - y, "longan-800");
    rect(x - 4, y, 8, 60 - y, "persimmon-800");
    rect(x + 2, y, 2, 60 - y, "persimmon-600");
    for (let i = 0; i < 11; i++) {
      rect(x + 4 + i, 43 - i, 4, 6, "longan-800");
      rect(x + 4 + i, 43 - i, 3, 4, "persimmon-800");
    }
    shrub(x + 2, y + 7, 16);
    shrub(x + 14, y + 3, 11);
    shrub(x - 2, y - 1, 17);
    shrub(x + 5, y - 10, 14);
    shrub(x + 19, y - 8, 8);
    for (let i = 0; i < 5; i++) {
      let xx = x + rnd(21),
        yy = y - 4 + rnd(18);
      rect(xx, yy - 1, 1, 1, "pandan-800");
      oval(xx, yy + 2, 2, 2, "lychee-600");
      rect(xx - 1, yy, 2, 2, coral);
      rect(xx - 1, yy, 1, 1, "lychee-200");
    }
    for (let k = 0; k < 5; k++) shrub(x + 24 - k * 7, 57 + rnd(6), 6 + rnd(4));
    g.restore();
  }
  for (let i = 0; i < W; i++) {
    let x = rnd(W),
      y = 57 + rnd(23);
    if (Math.abs(x - m) < 19 && y < 68) continue;
    let c = night ? "mangosteen-800" : rnd(3) ? "pandan-600" : "pandan-300";
    rect(x, y, 2, 1, c);
    rect(x + 1, y - 1, 1, 1, c);
    if (i % 3 === 0) {
      rect(x - 1, y - 1, 1, 1, c);
      rect(x + 2, y - 2, 1, 1, c);
    }
  }
  function blossom(x, y, c) {
    rect(x, y, 1, 4, night ? "mangosteen-900" : "pandan-600");
    rect(x + 1, y + 1, 2, 1, night ? "mangosteen-600" : "pandan-400");
    rect(x - 1, y - 2, 3, 3, c);
    rect(x, y - 1, 1, 1, yellow);
    rect(x + 1, y - 2, 1, 1, white);
  }
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 12; i++) {
      let x = 4 + rnd(Math.max(5, m - 26));
      blossom(j ? W - x : x, 57 + rnd(22), [white, pink, orange, white][rnd(4)]);
    }
  for (let [x, y] of [
    [m - 30, 30],
    [m + 27, 41],
    [m + 32, 24],
    [m - 25, 46],
  ]) {
    rect(x, y - 2, 1, 5, white);
    rect(x - 1, y, 3, 1, white);
    rect(x + 3, y - 3, 1, 1, white);
  }
  oval(m, 65, 22, 3, night ? "mangosteen-950" : "pandan-600");
  oval(m, 65, 15, 2, night ? "longan-950" : "pandan-800");
  g = old;
  return el;
}
// Map the 600-unit logo to a 36-pixel body. Leave room around it for hats and freehand strokes.
const unit = (logos.base.r * 2) / 36;
function render(state, photos) {
  let out = cv(96);
  use(out);
  g.translate(48, 48);
  function item(key, id, c) {
    let q = key === "Body" ? { x: 0, y: 0, r: 0, s: 100 } : state[key],
      sprite = layer(key, id, c);
    g.save();
    let y = key === "Hats" ? -14 : 0;
    g.translate(Math.round(q.x / unit), y + Math.round(q.y / unit));
    g.rotate((q.r * Math.PI) / 180);
    g.scale(q.s / 100, q.s / 100);
    g.drawImage(sprite, -24, -28 - y);
    g.restore();
  }
  const photo = () => {
    let q = state.Image;
    if (!q.id) return;
    const f = photos.get(q.id);
    g.save();
    if (q.mode === 1) {
      g.beginPath();
      g.arc(0, 0, 16.9, 0, Math.PI * 2);
      g.clip();
    }
    g.translate(Math.round(q.x / unit), Math.round(q.y / unit));
    g.rotate((q.r * Math.PI) / 180);
    let [w, h] = dimensions(q, f).map((n) => Math.max(1, Math.round(n / unit)));
    g.globalAlpha = q.alpha / 100;
    g.imageSmoothingEnabled = true;
    g.drawImage(f.el, -Math.round(w / 2), -Math.round(h / 2), w, h);
    g.restore();
  };
  if (state.Image.mode === 2) photo();
  item("Body", 0, state.color);
  if (state.Image.mode === 1) photo();
  for (let k of ["Face", "Extras", "Hats"]) item(k, state[k].i, state[k].c);
  if (!state.Image.mode) photo();
  if (state.lines.length) {
    let strokes = cv(96),
      p = strokes.getContext("2d");
    p.translate(30, 30);
    p.scale(1 / unit, 1 / unit);
    p.lineCap = p.lineJoin = "round";
    for (let line of state.lines) {
      p.globalCompositeOperation = line.erase ? "destination-out" : "source-over";
      p.strokeStyle = line.c;
      p.lineWidth = Math.max(unit * 1.16, line.w);
      p.stroke(new Path2D(line.d));
    }
    let data = p.getImageData(0, 0, 96, 96);
    for (let i = 3; i < data.data.length; i += 4) data.data[i] = data.data[i] > 82 ? 255 : 0;
    p.putImageData(data, 0, 0);
    g.drawImage(strokes, -48, -48);
  }
  return out;
}
function raster(canvas, x, y, w, h) {
  return (
    '<image class="pixel-art" preserveAspectRatio="none" x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" href="' +
    canvas.toDataURL() +
    '"/>'
  );
}
export function background(w, scene, drawing) {
  if (scene === 3) return "";
  return raster(landscape(2 * Math.round(w / 25), scene, drawing), 300 - w / 2, -200, w, 1000);
}
export function art(state, photos) {
  return raster(render(state, photos), -500, -500, 1600, 1600);
}
export function png(state, photos) {
  let out = render(state, photos),
    buf = out.getContext("2d").getImageData(0, 0, 96, 96).data,
    lo = 29,
    hi = 67,
    top = 29,
    end = 67;
  for (let i = 0; i < 96 * 96; i++)
    if (buf[i * 4 + 3]) {
      let x = i % 96,
        y = Math.floor(i / 96);
      lo = Math.min(lo, x - 1);
      hi = Math.max(hi, x + 2);
      top = Math.min(top, y - 1);
      end = Math.max(end, y + 2);
    }
  let side = Math.max(hi - lo, end - top),
    x = Math.floor((lo + hi - side) / 2),
    y = Math.floor((top + end - side) / 2);
  let dest = cv(side * 24);
  use(dest);
  g.drawImage(out, x, y, side, side, 0, 0, dest.width, dest.height);
  return dest.toDataURL();
}
export function thumb(state, key, i) {
  let out = cv(48);
  use(out);
  out.className = "art";
  out.style.imageRendering = "pixelated";
  if (key === "Hats") g.drawImage(layer(key, i, hatColor[i]), 0, [0, 12, 12, 13, 4, 12, 12, 17][i]);
  else {
    g.drawImage(layer("Body", 0, state.color), 0, -4);
    g.drawImage(layer("Face", key === "Face" ? i : 0, ink), 0, -4);
    if (key === "Extras") g.drawImage(layer(key, i, extraColor[i]), 0, -4);
  }
  return out;
}
