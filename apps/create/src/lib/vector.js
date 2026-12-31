import { CUTS } from "@bruhs/theme/brand";
import { bruhGeometry as logos } from "@bruhs/theme/logo";
import { C, ink, yellow, coral, white, blue, orange, mix, dimensions } from "./model.js";
const fill = (c) => ' fill="' + C(c) + '"',
  ell = (x, y, w, h, c) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="' + h + '"' + fill(c) + "/>";
const circle = (x, y, r, c) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"' + fill(c) + "/>";
const path = (d, c) => '<path d="' + d + '"' + fill(c) + "/>";
const stroke = (d, c, w) =>
  '<path fill="none" stroke="' +
  C(c) +
  '" stroke-width="' +
  w +
  '" stroke-linecap="round" stroke-linejoin="round" d="' +
  d +
  '"/>';
const box = (x, y, w, h, r, c) =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '"' + fill(c) + "/>";
const group = (t, v) => '<g transform="' + t + '">' + v + "</g>";
const heart = (x, y, k, c) =>
  group(
    "translate(" + x + " " + y + ") scale(" + k + ")",
    path("M0 38C-17 24-52 4-44-21Q-29-53 0-26Q29-53 44-21C52 4 17 24 0 38", c),
  );
const star = (x, y, k, c) =>
  group("translate(" + x + " " + y + ") scale(" + k + ")", path("M0-45Q4-4 40 0Q4 4 0 45Q-4 4-40 0Q-4-4 0-45", c));
const svg = (view, art) =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + view + '" aria-hidden="true">' + art + "</svg>";
const od = (c) => circle(logos.base.cx, logos.base.cy, logos.base.r, c);
function face(id, c, small = false) {
  if (id === 7) return "";
  let f = logos.faces[["original", "left", "right"][id] || "original"],
    rx = small ? CUTS.small.eyeRx : logos.eye.rx,
    ry = small ? CUTS.small.ry : logos.eye.ry;
  let eyes = [f.leftEye, f.rightEye]
    .map(({ x, y }, i) => {
      if (id === 3 || (id === 4 && i))
        return group("translate(" + x + " " + y + ")", stroke("M-41 10Q0-46 41 10", ink, small ? 30 : 18));
      if (id === 5)
        return group("translate(" + x + " " + y + ")", stroke("M-41-9Q0 39 41-9", ink, small ? 30 : 18));
      if (id === 6) return heart(x, y, 1.25, coral);
      return ell(x, y, rx, ry, c);
    })
    .join("");
  return (
    eyes +
    ([3, 4, 6].includes(id)
      ? stroke("M202 361Q302 451 402 361", coral, small ? 34 : 20)
      : ell(f.mouth.x, f.mouth.y, logos.mouth.rx, ry, coral))
  );
}
function hat(id, c) {
  let d = mix(c, mix(C("bruh-eye"), C("dragonfruit-500"), 0.25), 0.24),
    s = mix(c, mix(C("blueberry-950"), C("dragonfruit-950"), 0.75), 0.4),
    l = mix(c, white, 0.42);
  switch (id) {
    case 1:
      return (
        path("M19 136C25-192 569-196 581 136Z", c) +
        box(-1, 71, 602, 81, 40, d) +
        box(3, 71, 594, 66, 33, c) +
        stroke("M57 77H536", d, 9) +
        [115, 184, 245, 315, 380, 450, 507]
          .map((x, i) => ell(x, [42, 4, 33, 3, 39, 1, 40][i], 8, 13, "durian-200"))
          .join("") +
        path(
          "M292-87Q235-153 172-118Q211-78 248-75Q209-73 181-36Q245-35 287-60Q273-41 289-14Q326-29 333-66Q374-34 425-49Q405-83 363-93Q399-104 413-135Q340-143 315-91",
          "pandan-500",
        ) +
        stroke("M302-79Q303-129 329-149", "pandan-700", 20)
      );
    case 2:
      return (
        path("M25 111C44-131 549-131 575 111Z", c) +
        [123, 477]
          .map(
            (x) =>
              circle(x, -14, 73, c) +
              circle(x, -20, 50, white) +
              circle(x, -20, 29, ink) +
              circle(x - 8, -31, 8, white),
          )
          .join("") +
        stroke("M258 37Q300 69 342 37", s, 12) +
        path("M21 83Q300 65 579 83L630 133Q648 161 601 161H0Q-48 161-30 133Z", d) +
        path("M21 83Q300 72 579 83L610 119Q300 105-10 119Z", c)
      );
    case 3:
      return (
        path("M88-114L206-10L300-158L394-10L512-114L480 91Q300 49 120 91Z", c) +
        [88, 300, 512].map((x, i) => circle(x, i === 1 ? -158 : -114, 22, c)).join("") +
        stroke("M122 84Q300 39 478 84", d, 32) +
        group("translate(300 -23) rotate(45)", box(-26, -26, 52, 52, 7, coral)) +
        circle(178, 4, 15, blue) +
        circle(422, 4, 15, blue)
      );
    case 4:
      return (
        stroke("M-24 292C-24-159 624-159 624 292", s, 42) +
        stroke("M-24 279C-24-156 624-156 624 279", c, 24) +
        [0, 600]
          .map(
            (x) =>
              box(x - 62, 184, 124, 232, 54, s) +
              box(x - 49, 192, 98, 207, 45, c) +
              box(x - 31, 224, 18, 105, 9, l),
          )
          .join("")
      );
    case 5:
      return (
        path("M73 99C122-26 76-139 188-124Q306-86 412-124C524-139 478-26 527 99Z", c) +
        box(94, 24, 412, 66, 12, s) +
        box(264, 30, 72, 56, 8, yellow) +
        box(276, 42, 48, 32, 3, "persimmon-800") +
        path("M-58 17C94 116 511 116 658 17Q642 154 496 144H104Q-42 154-58 17", c) +
        stroke("M-50 21Q300 162 650 21", l, 18)
      );
    case 6:
      return (
        path("M63 116Q244-288 481-130L361-88L540 117Z", c) +
        path("M97 58Q296 39 501 58L539 108H68Z", s) +
        ell(300, 123, 338, 40, d) +
        star(292, -21, 0.82, yellow) +
        star(376, 13, 0.43, white) +
        star(449, -108, 0.43, yellow)
      );
    case 7:
      return (
        stroke("M302 11Q306-87 266-110", "pandan-700", 20) +
        path("M296-63Q280-172 101-162Q140-41 296-63", d) +
        path("M297-47Q333-185 513-177Q459-28 297-47", c)
      );
    default:
      return "";
  }
}
function detail(id, c) {
  switch (id) {
    case 1:
      return ell(103, 302, 58, 32, c) + ell(497, 302, 58, 32, c);
    case 2:
      return [84, 121, 148, 452, 479, 516]
        .map((x, i) => circle(x, [310, 289, 319, 319, 289, 310][i], 10, c))
        .join("");
    case 3:
      return (
        stroke("M13 214L79 228M276 219Q300 191 324 219M521 228L587 214", c, 20) +
        [177, 423]
          .map((x) => '<circle cx="' + x + '" cy="224" r="99" fill="none" stroke="' + c + '" stroke-width="20"/>')
          .join("")
      );
    case 4:
      return (
        path(
          "M12 173H588V205L559 221Q540 329 455 329Q349 329 326 235Q300 200 274 235Q248 329 143 329Q57 329 41 221L12 205Z",
          c,
        ) + stroke("M124 212L91 251M168 212L114 276M413 212L381 252M459 212L405 276", mix(c, white, 0.54), 14)
      );
    case 5:
      return group(
        "rotate(-32 478 330)",
        box(396, 296, 163, 68, 27, c) +
          box(451, 301, 51, 58, 7, mix(c, mix(C("rambutan-500"), C("persimmon-600"), 0.75), 0.5)) +
          [421, 433, 523, 535].map((x) => circle(x, 329, 4, "persimmon-700")).join(""),
      );
    case 6:
      return star(108, 303, 1, c) + star(65, 248, 0.52, c) + star(492, 303, 1, c) + star(535, 248, 0.52, c);
    case 7:
      return heart(482, 319, 1, c);
    default:
      return "";
  }
}
function part(state, name) {
  let q = state[name],
    y = name === "Hats" ? 70 : 300;
  return group(
    "translate(" +
      (300 + q.x) +
      " " +
      (y + q.y) +
      ") rotate(" +
      q.r +
      ") scale(" +
      q.s / 100 +
      ") translate(-300 -" +
      y +
      ")",
    { Face: face, Hats: hat, Extras: detail }[name](q.i, q.c),
  );
}
// An eraser masks only the lines drawn before it. Later marks remain visible.
function strokes(state) {
  let lines = "",
    defs = "",
    mask = "",
    count = 0;
  function applyMask() {
    if (!mask) return;
    const id = "erase-" + count++;
    defs += `<mask id="${id}" maskUnits="userSpaceOnUse" x="-600" y="-600" width="1800" height="1800">${box(-600, -600, 1800, 1800, 0, "white")}${mask}</mask>`;
    lines = `<g mask="url(#${id})">${lines}</g>`;
    mask = "";
  }
  for (const line of state.lines) {
    if (line.erase) mask += stroke(line.d, "black", line.w);
    else {
      applyMask();
      lines += stroke(line.d, line.c, line.w);
    }
  }
  applyMask();
  return defs ? `<defs>${defs}</defs>${lines}` : lines;
}
function photoLayer(state, photos, mode) {
  let q = state.Image;
  if (!q.id || q.mode !== mode) return "";
  let f = photos.get(q.id),
    [w, h] = dimensions(q, f);
  let content = group(
    "translate(" + (300 + q.x) + " " + (300 + q.y) + ") rotate(" + q.r + ")",
    '<image href="' +
      f.url +
      '" width="' +
      w +
      '" height="' +
      h +
      '" x="' +
      -w / 2 +
      '" y="' +
      -h / 2 +
      '" opacity="' +
      q.alpha / 100 +
      '"/>',
  );
  return mode === 1
    ? '<defs><clipPath id="round">' +
        od("white") +
        '</clipPath></defs><g clip-path="url(#round)">' +
        content +
        "</g>"
    : content;
}

// Only the avatar is exported. The preview background stays outside this group.
export function avatar(state, photos) {
  return (
    photoLayer(state, photos, 2) +
    od(state.color) +
    photoLayer(state, photos, 1) +
    part(state, "Face") +
    part(state, "Extras") +
    part(state, "Hats") +
    photoLayer(state, photos, 0) +
    strokes(state)
  );
}
export { svg, od, face, hat, detail };

export function landscape(w, scene) {
  const night = scene === 1;
  let l = 300 - w / 2,
    r = 300 + w / 2;
  if (scene === 3) return "";
  if (scene === 2)
    return (
      box(l, -200, w, 1000, 0, "longan-100") +
      '<defs><pattern id="dots" patternUnits="userSpaceOnUse" width="50" height="50">' +
      circle(25, 25, 3, "longan-300") +
      "</pattern></defs>" +
      box(l, -200, w, 1000, 0, "url(#dots)")
    );
  let sky = night ? "mangosteen-900" : "blueberry-100",
    far = night ? "mangosteen-800" : mix(C("blueberry-400"), C("pandan-300"), 0.75),
    near = night ? mix(C("bruh-eye"), C("mangosteen-800"), 0.75) : mix(C("blueberry-900"), C("pandan-300"), 0.75),
    grass = night
      ? mix(C("mangosteen-950"), C("mangosteen-800"), 0.25)
      : mix(C("pandan-300"), C("durian-500"), 0.25),
    bush = night ? C("mangosteen-950") : mix(C("blueberry-950"), C("pandan-400"), 0.75),
    leaf = night
      ? mix(C("mangosteen-900"), C("mangosteen-800"), 0.75)
      : mix(C("blueberry-600"), C("pandan-700"), 0.75),
    flower = night ? "mangosteen-400" : "durian-50";
  let v = box(l, -200, w, 1000, 0, sky);
  const cloud = (x, y, k) =>
    group(
      "translate(" + x + " " + y + ") scale(" + k + ")",
      path(
        "M-214 0C-204-46-170-75-113-69C-99-187 69-193 83-77C166-108 195-56 197-36Q233-33 249 0Z",
        night ? "mangosteen-800" : mix(C("durian-200"), C("durian-50"), 0.75),
      ),
    );
  v += cloud(l + 418, 113, 1.1) + cloud(r - 320, 191, 1.08) + cloud(r - 653, -25, 0.49);
  if (night) {
    v += circle(r - 410, -66, 69, "durian-300") + circle(r - 375, -93, 64, sky);
    for (let i = 0; i < 22; i++)
      v += star(l + ((i * 193) % w), -170 + ((i * 37) % 410), i % 3 ? 0.17 : 0.38, white);
  } else
    for (let [x, y, k] of [
      [r - 424, 36, 0.86],
      [r - 332, -9, 0.7],
      [l + 585, 194, 0.53],
    ])
      v += group(
        "translate(" + x + " " + y + ") scale(" + k + ")",
        stroke("M-35 0Q-11-3 0 19Q13-3 35 0", "blueberry-900", 8),
      );
  v += path(
    "M" + l + " 360 Q" + (l + 265) + " 162 36 420 Q" + (r - 380) + " 145 " + r + " 310V810H" + l + "Z",
    far,
  );
  v += path("M" + l + " 431 Q-355 302 377 480 Q" + (r - 185) + " 213 " + r + " 420V810H" + l + "Z", near);
  v += path("M" + l + " 522 Q300 457 " + r + " 507V810H" + l + "Z", grass);
  for (let i of [0, 1]) {
    let t = "translate(" + (i ? r : l) + " " + (i ? 0 : 12) + ") scale(" + (i ? -1 : 1) + " 1)",
      k = Math.min(1, w / 1980);
    let art =
      stroke("M4 468Q58 123 273-140", mix(C("persimmon-800"), C("longan-300"), 0.25), 64) +
      stroke("M71 205Q196 190 289 73", mix(C("persimmon-800"), C("longan-300"), 0.25), 33);
    art +=
      circle(3, -84, 340, leaf) +
      circle(194, -83, 230, leaf) +
      circle(341, -162, 157, bush) +
      circle(64, -142, 291, bush);
    for (let [x, y, a] of [
      [287, 109, 0.99],
      [85, 226, 0.82],
      [396, -9, 0.71],
      [182, -20, 0.59],
    ])
      art += group(
        "translate(" + x + " " + y + ") scale(" + a + ")",
        circle(0, 0, 55, night ? "lychee-500" : orange) +
          path("M-5-45Q-24-109-81-85Q-60-34-5-45", leaf) +
          path("M-5-45Q22-109 64-89Q41-34-5-45", night ? "mangosteen-500" : "pandan-400") +
          stroke("M-29-17Q-38-10-38 4", "persimmon-200", 10),
      );
    art +=
      circle(105, 443, 147, bush) +
      circle(242, 476, 95, bush) +
      circle(332, 500, 59, bush) +
      ell(153, 536, 243, 53, bush);
    v += group(t + " scale(" + k + " 1)", art);
    for (let [x, y, s] of [
      [99, 601, 1],
      [201, 632, 0.62],
      [298, 585, 0.66],
      [420, 646, 0.83],
      [505, 546, 0.54],
      [625, 738, 0.73],
      [786, 663, 0.41],
      [373, 742, 0.61],
    ]) {
      let petals = "";
      for (let j = 0; j < 5; j++) petals += group("rotate(" + j * 72 + ")", ell(0, -20, 13, 21, flower));
      v += group(
        t + " translate(" + x * k + " " + y + ") scale(" + s * k + ")",
        stroke("M0 0Q-2 26 5 57", bush, 6) +
          path("M2 48Q18 8 46 22Q31 51 2 48", bush) +
          petals +
          circle(0, 0, 12, orange),
      );
    }
  }
  return v;
}
