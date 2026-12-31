import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { CORE, FILL } from "../scripts/icons/core.ts";
import { FACES } from "../scripts/icons/faces.ts";
import { FRUITS } from "../scripts/icons/fruits.ts";
import { type Draw, pathOf, pen, type Size } from "../scripts/icons/pen.ts";
import { emitOwnIcons } from "../scripts/lib/emit-own-icons.ts";
import { loadTables } from "../src/lib/icons/load.mjs";
import { dataUrl, drawingOf, fillNamesOf, svgOf } from "../src/lib/icons/table.mjs";
import { compile } from "./compile.ts";
import { apart, areaOf, inked, outline, shapeOf, smears, winding } from "./raster.ts";

const SIZES: readonly Size[] = [16, 20, 24];
const tables = loadTables();
const written: Record<string, Record<string, string[]>> = JSON.parse(readFileSync(new URL("../src/lib/icons/bruhs.json", import.meta.url), "utf8"));

/** Every drawing there is, at every size it is drawn at: a core icon, and a fill cut under its name with -fill. */
const all = (): [name: string, size: Size, d: string][] => {
  const each = (set: Record<string, Draw>, suffix: string, sizes = SIZES) =>
    Object.entries(set).flatMap(([name, draw]) => sizes.map((size): [string, Size, string] => [`${name}${suffix}`, size, pathOf(draw, size)]));
  return [...each(CORE, ""), ...each(FILL, "-fill"), ...each(FACES, ""), ...each(FRUITS, "", [...SIZES, 40])];
};

/** The twelve the trial drew, under the names the core list has for them. */
const TRIAL = ["check", "x", "caret-down", "arrow-right", "magnifying-glass", "copy", "link-simple", "file-text", "trash", "gear", "warning", "lock"];

describe("the pen", () => {
  test("puts a place on the nearest half pixel at the size it draws", () => {
    // Scaled plainly, line 3 of the 16 grid is 3.75 at 20, between pixels, where a standard screen draws grey.
    assert.equal(pen(16).c(3), 3);
    assert.equal(pen(20).c(3), 4);
    assert.equal(pen(24).c(2.5), 4);
    assert.equal(pen(24).c(3), 4.5);
    for (const size of SIZES) for (let n = 0; n <= 16; n += 0.25) assert.equal((pen(size).c(n) * 2) % 1, 0, `${n} at ${size}`);
  });

  test("keeps the stroke at 1.5px whatever the size, with both its edges on the grid", () => {
    for (const size of SIZES) {
      const p = pen(size);
      assert.equal(p.w, 1.5);
      for (const n of [1, 2.5, 6, 13]) {
        assert.equal(((p.l(n) - 0.75) * 2) % 1, 0);
        assert.equal(((p.r(n) + 0.75) * 2) % 1, 0);
      }
      // A stroke down the middle: its two edges are on the grid, and it is within half a pixel of the true middle.
      assert.equal(((p.axis - 0.75) * 2) % 1, 0, `the axis at ${size} is ${p.axis}`);
      assert.ok(Math.abs(p.axis - 8.25 * (size / 16)) <= 0.25);
      // And a part set a distance either side of it lands on the grid too.
      for (const n of [2, 3.25, 5.75]) assert.equal(((p.axis - p.o(n)) * 2) % 1, 0, `${n} from the axis at ${size}`);
    }
  });

  test("leaves a length alone when asked: a radius is not a place", () => {
    assert.equal(pen(20).u(3), 3.75);
  });
});

describe("Bruhs' own drawings", () => {
  test("are made of lines and arcs alone, so anything that fills a path draws them", () => {
    for (const [name, size, d] of all()) {
      assert.match(d, /^[MLAZ0-9 .e-]+$/, `${name} at ${size}`);
      assert.doesNotThrow(() => outline(d), `${name} at ${size}`);
    }
  });

  test("keep every level and upright edge that shows on the pixel grid, at every size", () => {
    const off: string[] = [];
    for (const [name, size, d] of all()) {
      const { runs, lines } = outline(d);
      for (const [[x1, y1], [x2, y2]] of lines) {
        const level = Math.abs(y1 - y2) < 1e-6;
        const upright = Math.abs(x1 - x2) < 1e-6;
        // A slant has no pixel edge to sit on, and an edge shorter than a pixel is a corner's own cut.
        if (level === upright || Math.hypot(x2 - x1, y2 - y1) < 1) continue;
        const [mx, my] = [(x1 + x2) / 2, (y1 + y2) / 2];
        // It shows when there is ink on one side of it and none on the other.
        const [a, b] = level ? [winding(runs, mx, my - 0.03), winding(runs, mx, my + 0.03)] : [winding(runs, mx - 0.03, my), winding(runs, mx + 0.03, my)];
        if ((a !== 0) === (b !== 0)) continue;
        const fixed = level ? y1 : x1;
        if (Math.abs(fixed * 2 - Math.round(fixed * 2)) > 1e-3) off.push(`${name} at ${size}: a${level ? " level" : "n upright"} edge at ${fixed}`);
      }
    }
    assert.deepEqual(off, []);
  });

  test("leave a pixel clear all round", () => {
    for (const [name, size, d] of all()) {
      const ink = inked(d, size, size, 4);
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const edge = x === 0 || y === 0 || x === size - 1 || y === size - 1;
          if (edge) assert.equal(ink.at(x, y), 0, `${name} at ${size} inks the pixel at ${x},${y}`);
        }
      }
    }
  });

  test("have no part wound the wrong way: whatever cuts has ink to cut, and nothing cancels", () => {
    for (const [name, size, d] of all()) {
      const { runs } = outline(d);
      const adds = runs.filter((run) => areaOf(run) > 0);
      for (const cut of runs.filter((run) => areaOf(run) < 0)) {
        // A cut's own middle is inside something that adds, or it is a part drawn backwards that will not show.
        const [cx, cy] = [cut.reduce((sum, point) => sum + point[0], 0) / cut.length, cut.reduce((sum, point) => sum + point[1], 0) / cut.length];
        const near = cut.some(([x, y]) => winding(adds, x + (cx - x) * 0.02, y + (cy - y) * 0.02) !== 0);
        assert.ok(near, `${name} at ${size} has a cut with nothing under it`);
      }
      // No place is cut deeper than it was inked: that would be a hole the picture did not ask for.
      const ink = inked(d, size, size, 4);
      const plain = inked(adds.map((run) => `M${run.map(([x, y]) => `${x} ${y}`).join("L")}Z`).join(""), size, size, 4);
      for (let i = 0; i < ink.cover.length; i++) assert.ok(ink.cover[i] <= plain.cover[i] + 1e-6, `${name} at ${size}`);
      assert.ok(ink.cover.reduce((sum, share) => sum + share, 0) > size, `${name} at ${size} has almost no ink`);
    }
  });

  test("leave a whole clear pixel in a gap between two parts, at every size", () => {
    // A 1px gap whose sides sit on half pixels is two grey rows on a standard screen, and the parts read as joined:
    // the stem and the dot of a warning's mark, the two ribs of a bin. The grid test passes such a gap, since both
    // of its edges are on the grid.
    const smeared: string[] = [];
    for (const [name, size, d] of all()) for (const gap of smears(d, size)) smeared.push(`${name} at ${size}: ${gap}`);
    assert.deepEqual(smeared, []);
  });

  test("have the pieces and the hollows they are drawn with, at every size", () => {
    // Each drawing's separate pieces of ink and the hollows its ink closes off. A hollow that fills, a cut wound as
    // ink, two parts that touch at one size and not at another: each changes a count here.
    const SHAPES: Record<string, [pieces: number, hollows: number]> = {
      check: [1, 0], x: [1, 0], "caret-down": [1, 0], "caret-up": [1, 0], "caret-right": [1, 0], "caret-left": [1, 0], "caret-up-down": [2, 0],
      "arrow-right": [1, 0], "arrow-left": [1, 0], "arrow-down": [1, 0], "arrow-up": [1, 0], "arrow-up-right": [1, 0],
      "magnifying-glass": [1, 1], copy: [2, 1], "link-simple": [3, 0], "file-text": [3, 1], trash: [3, 2], gear: [2, 2],
      warning: [3, 1], lock: [2, 2], archive: [2, 2], binary: [4, 2], camera: [2, 3], code: [3, 0], "film-strip": [1, 7], image: [2, 2],
      images: [2, 2], "music-notes": [1, 0], question: [3, 1], "hard-drive": [2, 2], hash: [1, 1], "arrow-elbow-left-up": [1, 0],
      "arrow-u-up-left": [1, 0], "arrow-u-up-right": [1, 0], "arrows-clockwise": [2, 0], "calendar-blank": [1, 2], dice: [6, 1], "download-simple": [2, 0], eraser: [1, 2],
      "funnel-simple": [3, 0], list: [3, 0], "dots-three": [3, 0], "dots-six-vertical": [6, 0], keyboard: [10, 1], share: [2, 0], terminal: [3, 1], "text-aa": [2, 2],
      timer: [3, 1], play: [1, 1], pause: [2, 2], "clock-counter-clockwise": [2, 0], pulse: [1, 0], leaf: [1, 1], key: [1, 1],
      plus: [1, 0], minus: [1, 0], pencil: [1, 2], "check-circle": [2, 1], "x-circle": [2, 1], "plus-circle": [2, 1], "minus-circle": [2, 1],
      "floppy-disk": [1, 3], scissors: [1, 2], clipboard: [1, 2], "upload-simple": [2, 0], "paper-plane": [1, 2], "sliders-horizontal": [2, 2],
      "chat-width-comfortable": [5, 0], "chat-width-wide": [5, 0], "chat-width-full": [1, 2],
      house: [1, 2], "sidebar-simple": [1, 2], "squares-four": [4, 4], rows: [2, 2], "arrows-out": [2, 0], "arrows-in": [2, 0],
      "arrows-left-right": [2, 0], "sort-ascending": [4, 0], "sort-descending": [4, 0], "dots-three-vertical": [3, 0], "sign-in": [2, 0], "sign-out": [2, 0],
      folder: [1, 1], "folder-open": [1, 2], "folder-plus": [2, 1], file: [1, 1], "file-plus": [2, 1], "file-code": [3, 1],
      "file-png": [2, 2], "file-svg": [1, 2],
      paperclip: [1, 0], cloud: [1, 1], "cloud-arrow-up": [2, 0], database: [1, 3], "chart-bar": [4, 0], "chart-line": [2, 0], "trend-up": [1, 0], "trend-down": [1, 0],
      user: [2, 2], users: [4, 2], envelope: [1, 2], "chat-circle": [1, 1], at: [1, 1], globe: [1, 6], bookmark: [1, 1], heart: [1, 1], "push-pin": [1, 1], flag: [1, 1], tag: [2, 1],
      eye: [2, 2], "eye-slash": [1, 4], "shield-check": [2, 1], power: [2, 0], "wifi-high": [4, 0], "wifi-slash": [2, 0],
      microphone: [2, 1], "microphone-slash": [1, 1], stop: [1, 1], "skip-back": [2, 1], "skip-forward": [2, 1], clock: [2, 1], "credit-card": [2, 2], sparkle: [1, 1], wrench: [1, 2],
      bell: [2, 1], info: [3, 1], lightbulb: [2, 1], "warning-circle": [3, 1], "shield-warning": [3, 1], "lock-open": [2, 1],
      "circle-half": [1, 1], monitor: [2, 1], moon: [1, 1], "speaker-high": [3, 1], "speaker-slash": [2, 1], star: [1, 1], sun: [9, 1],
      "device-mobile": [2, 1], plug: [1, 1], "book-open": [1, 2], "git-branch": [1, 3], "git-pull-request": [2, 3],
      "file-diff": [3, 1], command: [1, 5], "folder-tree": [1, 2], brain: [1, 2], "user-plus": [3, 2],
      "device-mobile-fill": [1, 1], "plug-fill": [1, 0], "book-open-fill": [2, 0],
      "bell-fill": [2, 0], "bookmark-fill": [1, 0], "chat-circle-fill": [1, 0], "check-circle-fill": [1, 1], "clock-fill": [1, 1], "cloud-fill": [1, 0], "copy-fill": [2, 0],
      "database-fill": [3, 0], "envelope-fill": [1, 1], "eye-fill": [1, 1], "flag-fill": [1, 0], "folder-fill": [1, 0], "folder-open-fill": [2, 0], "gear-fill": [1, 1], "heart-fill": [1, 0], "house-fill": [1, 0], "info-fill": [1, 2], "lightbulb-fill": [2, 0], "lock-fill": [1, 2],
      "microphone-fill": [2, 0], "minus-circle-fill": [1, 1], "moon-fill": [1, 0], "paper-plane-fill": [1, 0], "play-fill": [1, 0], "plus-circle-fill": [1, 1], "push-pin-fill": [1, 0], "shield-check-fill": [1, 1], "shield-warning-fill": [1, 2], "sidebar-simple-fill": [1, 1],
      "skip-back-fill": [2, 0], "skip-forward-fill": [2, 0], "sparkle-fill": [1, 0], "speaker-high-fill": [3, 0], "squares-four-fill": [4, 0], "star-fill": [1, 0], "stop-fill": [1, 0],
      "sun-fill": [9, 0], "tag-fill": [1, 1], "trash-fill": [1, 3], "user-fill": [2, 0], "warning-fill": [1, 2], "warning-circle-fill": [1, 2], "x-circle-fill": [1, 1],
      bruh: [1, 3], "bruh-happy": [1, 3], "bruh-sad": [1, 3], "bruh-surprised": [1, 3], "bruh-wink": [1, 3], "bruh-asleep": [1, 3], "bruh-dead": [1, 3],
      lychee: [6, 1], persimmon: [1, 1], durian: [4, 1], pandan: [2, 1], blueberry: [4, 1], mangosteen: [6, 1], dragonfruit: [5, 1], rambutan: [3, 1], longan: [2, 3],
    };
    // Additional seeds, thorns and highlights belong only to the palette headings.
    const DISPLAY: typeof SHAPES = {
      lychee: [10, 1], persimmon: [2, 1], durian: [11, 1], pandan: [2, 1], blueberry: [5, 2],
      mangosteen: [6, 1], dragonfruit: [13, 1], rambutan: [5, 1], longan: [2, 3],
    };
    const drawn = new Set<string>();
    for (const [name, size, d] of all()) {
      drawn.add(name);
      assert.ok(name in SHAPES, `${name} has no shape to hold it to`);
      assert.deepEqual(shapeOf(d, size), size === 40 ? DISPLAY[name] : SHAPES[name], `${name} at ${size}: its pieces and hollows`);
    }
    assert.deepEqual([...drawn].sort(), Object.keys(SHAPES).sort());
    // A cut wound as ink fills its hollow, and the count sees it: the glass of a magnifying glass, wound the wrong way.
    const glass = pathOf(CORE["magnifying-glass"], 16);
    const filled = glass.replace(/A([\d.]+) ([\d.]+) 0 1 0 /g, "A$1 $2 0 1 1 ");
    assert.notEqual(filled, glass);
    assert.deepEqual(shapeOf(filled, 16), [1, 0]);
  });

  test("have no zero-length line segments and exact directional symmetry on carets and arrows", () => {
    for (const [name, size, d] of all()) {
      const { lines } = outline(d);
      for (const [[x1, y1], [x2, y2]] of lines) {
        assert.ok(Math.hypot(x2 - x1, y2 - y1) > 1e-5, `${name} at ${size} has a zero-length segment at ${x1},${y1}`);
      }
    }
    for (const size of SIZES) {
      const r = (n: string) => inked(pathOf(CORE[n], size), size, size, 4);
      const [cu, cd, cl, cr] = ["caret-up", "caret-down", "caret-left", "caret-right"].map(r);
      const [au, ad, al, ar] = ["arrow-up", "arrow-down", "arrow-left", "arrow-right"].map(r);
      const [ul, ur] = ["arrow-u-up-left", "arrow-u-up-right"].map(r);
      const [d3h, d3v] = ["dots-three", "dots-three-vertical"].map(r);
      const [aout, ain, alr] = ["arrows-out", "arrows-in", "arrows-left-right"].map(r);
      const [tu, td] = ["trend-up", "trend-down"].map(r);
      const [sb, sf] = ["skip-back", "skip-forward"].map(r);
      const sp = r("sparkle");
      const die = r("dice");
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          assert.equal(die.at(x, y), die.at(size - 1 - y, x), `dice quarter-turn symmetry at ${size}`);
          assert.ok(Math.abs(cd.at(x, y) - cu.at(x, size - 1 - y)) < 1e-4, `caret-up/down mirror at ${size}`);
          assert.ok(Math.abs(cr.at(x, y) - cl.at(size - 1 - x, y)) < 1e-4, `caret-left/right mirror at ${size}`);
          assert.ok(Math.abs(cd.at(x, y) - cr.at(y, x)) < 1e-4, `caret 90-degree rotation at ${size}`);
          assert.ok(Math.abs(ar.at(x, y) - al.at(size - 1 - x, y)) < 1e-4, `arrow-left/right mirror at ${size}`);
          assert.ok(Math.abs(ad.at(x, y) - au.at(x, size - 1 - y)) < 1e-4, `arrow-up/down mirror at ${size}`);
          assert.ok(Math.abs(ar.at(x, y) - ad.at(y, x)) < 1e-4, `arrow transpose symmetry at ${size}`);
          assert.ok(Math.abs(ur.at(x, y) - ul.at(size - 1 - x, y)) < 1e-4, `u-turn arrow mirror at ${size}`);
          assert.ok(Math.abs(d3h.at(x, y) - d3v.at(y, x)) < 1e-4, `dots-three transpose symmetry at ${size}`);
          assert.ok(Math.abs(aout.at(x, y) - aout.at(size - 1 - x, size - 1 - y)) < 1e-4, `arrows-out 180-degree symmetry at ${size}`);
          assert.ok(Math.abs(ain.at(x, y) - ain.at(size - 1 - x, size - 1 - y)) < 1e-4, `arrows-in 180-degree symmetry at ${size}`);
          assert.ok(Math.abs(alr.at(x, y) - alr.at(size - 1 - x, size - 1 - y)) < 1e-4, `arrows-left-right 180-degree symmetry at ${size}`);
          assert.ok(Math.abs(tu.at(x, y) - td.at(x, size - 1 - y)) < 1e-4, `trend-up/down mirror at ${size}`);
          assert.ok(Math.abs(sb.at(x, y) - sf.at(size - 1 - x, y)) < 1e-4, `skip-back/forward mirror at ${size}`);
          assert.ok(Math.abs(sp.at(x, y) - sp.at(y, x)) < 1e-4, `sparkle 90-degree symmetry at ${size}`);
        }
      }
    }
  });

  test("chat widths expand three centered lines between fixed margins", () => {
    for (const size of SIZES) {
      const [comfortable, wide, full] = ["comfortable", "wide", "full"].map((mode) =>
        outline(pathOf(CORE[`chat-width-${mode}`], size)).runs,
      );
      for (const runs of [wide, full]) assert.deepEqual(runs.slice(0, 2), comfortable.slice(0, 2));
      let previous = 0;
      for (const runs of [comfortable, wide, full]) {
        const lines = runs.slice(2).map((run) => run.map(([x]) => x));
        const left = Math.min(...lines[0]);
        const right = Math.max(...lines[0]);
        assert.equal(left + right, size);
        assert.ok(right - left > previous);
        for (const xs of lines) assert.deepEqual(xs, lines[0]);
        previous = right - left;
      }
    }
  });

  test("the clock that runs back has its arrow's head where the ring opens, on the left", () => {
    // Phosphor's reads as an arrow turning back: the ring opens on its left, and the head is at the top of the
    // opening. With the ring closed on the left and open above the head, it read as a clock with a bar across it.
    for (const size of SIZES) {
      const { axis, o } = pen(size);
      const { runs } = outline(pathOf(CORE["clock-counter-clockwise"], size));
      const on = (degrees: number): boolean => winding(runs, axis + o(5.5) * Math.cos((degrees * Math.PI) / 180), axis + o(5.5) * Math.sin((degrees * Math.PI) / 180)) !== 0;
      // Clockwise from three o'clock: the ring runs over the top, down the right and under, and stops short of the left.
      for (const degrees of [240, 270, 0, 90, 120]) assert.ok(on(degrees), `at ${size} the ring has no ink at ${degrees} degrees`);
      // Below the head, which sits at the top of the opening and takes the ring's place there.
      for (const degrees of [150, 165, 180]) assert.ok(!on(degrees), `at ${size} the ring is closed at ${degrees} degrees, where it opens`);
    }
  });

  test("are written to bruhs.json, which is what the table's readers take", () => {
    assert.equal(readFileSync(new URL("../src/lib/icons/bruhs.json", import.meta.url), "utf8"), emitOwnIcons());
    for (const [name, size, d] of all()) {
      const [plain, fill] = name.endsWith("-fill") ? [name.slice(0, -5), true] : [name, false];
      assert.deepEqual(written[plain]?.[`${fill ? "fill-" : ""}${size}`], [d], `${name} at ${size}`);
      assert.deepEqual(drawingOf(tables, plain, size, fill), { box: size, paths: [d] });
    }
  });
});

describe("the core icons", () => {
  test("the twelve the trial drew are Bruhs' own, under the core list's names", () => {
    for (const name of TRIAL) {
      assert.ok(name in tables.core, `${name} is not a core icon`);
      assert.ok(name in CORE, `${name} has no drawing`);
      assert.equal(drawingOf(tables, name)?.box, 16, `${name} at 16 is not Bruhs' own`);
    }
    // The name the core list changed after the trial (`file` was later added as the blank page beside `file-text`).
    assert.ok(!("link" in CORE));
  });

  test("every core icon is Bruhs' own at 16, 20 and 24", () => {
    assert.deepEqual(Object.keys(CORE).toSorted(), Object.keys(tables.core).toSorted());
    for (const name of Object.keys(tables.core)) {
      for (const size of SIZES) assert.equal(drawingOf(tables, name, size)?.box, size, `${name} at ${size}`);
    }
  });

  test("the eight kinds the disk map tells files by each keep an outline of their own at 14px", () => {
    // The map draws a kind's glyph 14px across, from the 16 drawing, and it is the cue for someone who can't go by
    // color. Two are compared by the share of their inked pixels they do not have in common, on a standard screen's
    // pixels. Phosphor's fill cuts came as close as 0.19, and its bold cuts 0.24.
    const KINDS = ["code", "image", "film-strip", "music-notes", "file-text", "archive", "binary", "question"];
    const ink = KINDS.map((name) => inked(pathOf(CORE[name], 16), 16, 14));
    const pairs = KINDS.flatMap((a, i) => KINDS.slice(i + 1).map((b, j): [number, string] => [apart(ink[i], ink[i + 1 + j]), `${a} and ${b}`]));
    pairs.sort((a, b) => a[0] - b[0]);
    // Bruhs' own are 0.45 apart at their closest. The bar sits a little under that, so a drawing can still be tuned.
    assert.ok(pairs[0][0] >= 0.4, `${pairs[0][1]} are ${pairs[0][0].toFixed(2)} apart`);
  });

  test("hold balanced optical ink density, centered bounding boxes, and global 16px separation", () => {
    const measure = (d: string, size: Size) => {
      const ink = inked(d, size, size, 4);
      let sum = 0;
      let minX: number = size;
      let maxX = -1;
      let minY: number = size;
      let maxY = -1;
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const c = ink.at(x, y);
          sum += c;
          if (c > 0.05) {
            if (x < minX) minX = x;
            if (x + 1 > maxX) maxX = x + 1;
            if (y < minY) minY = y;
            if (y + 1 > maxY) maxY = y + 1;
          }
        }
      }
      const share = sum / (size * size);
      const dx = (minX + maxX) / 2 - size / 2;
      const dy = (minY + maxY) / 2 - size / 2;
      return { share, drift: Math.hypot(dx, dy), minX, maxX, minY, maxY, ink };
    };

    // 1. Optical ink density bands at 16px so toolbar icons feel evenly weighted.
    const checkBand = (set: Record<string, Draw>, min: number, max: number, label: string) => {
      for (const [name, draw] of Object.entries(set)) {
        const { share } = measure(pathOf(draw, 16), 16);
        assert.ok(share >= min && share <= max, `${label} ${name} inks ${(share * 100).toFixed(1)}% at 16px (expected ${min * 100}%–${max * 100}%)`);
      }
    };
    checkBand(CORE, 0.06, 0.4, "core");
    checkBand(FILL, 0.2, 0.55, "fill");
    checkBand(FACES, 0.48, 0.6, "face");
    checkBand(FRUITS, 0.16, 0.38, "fruit");

    // 2. Optical bounding-box centering across every size (prevents drifted silhouettes).
    for (const [name, size, d] of all()) {
      const { drift } = measure(d, size);
      const limit = Math.max(1.0, size * 0.06);
      assert.ok(drift <= limit + 1e-6, `${name} at ${size} has bounding-box drift ${drift.toFixed(2)}px (limit ${limit.toFixed(2)}px)`);
    }

    // 3. Fill cuts stay strictly heavier than their outlines and match outer bounds without shifting.
    for (const [name, draw] of Object.entries(FILL)) {
      const outline16 = measure(pathOf(CORE[name], 16), 16);
      const fill16 = measure(pathOf(draw, 16), 16);
      const outline24 = measure(pathOf(CORE[name], 24), 24);
      const fill24 = measure(pathOf(draw, 24), 24);
      assert.ok(fill16.share > outline16.share, `${name}-fill (${(fill16.share * 100).toFixed(1)}%) is not heavier than outline (${(outline16.share * 100).toFixed(1)}%) at 16px`);
      assert.ok(fill24.share > outline24.share * 1.2, `${name}-fill (${(fill24.share * 100).toFixed(1)}%) is not clearly heavier than outline (${(outline24.share * 100).toFixed(1)}%) at 24px`);
      for (const size of SIZES) {
        const o = measure(pathOf(CORE[name], size), size);
        const f = measure(pathOf(draw, size), size);
        assert.ok(
          Math.abs(f.minX - o.minX) <= 1 && Math.abs(f.maxX - o.maxX) <= 1 && Math.abs(f.minY - o.minY) <= 1 && Math.abs(f.maxY - o.maxY) <= 1,
          `${name}-fill at ${size} shifts outer bounds relative to its outline`,
        );
      }
    }

    // 4. Global pairwise 16px silhouette separation across all non-fill Bruhs icons.
    const CIRCLE_BADGES = new Set(["info", "warning-circle", "question", "check-circle", "x-circle", "plus-circle", "minus-circle"]);
    const FILE_BADGES = new Set(["file", "file-text", "file-plus", "file-code"]);
    const SIBLINGS = new Set(["chat-width-comfortable::chat-width-wide", "lock::lock-open", "download-simple::upload-simple", "folder::folder-plus", "shield-check::shield-warning", "clock::clock-counter-clockwise"]);
    const allIcons = Object.entries({ ...CORE, ...FACES, ...FRUITS }).map(([name, draw]) => ({
      name,
      ink: inked(pathOf(draw, 16), 16, 16, 4),
    }));
    for (let i = 0; i < allIcons.length; i++) {
      for (let j = i + 1; j < allIcons.length; j++) {
        const a = allIcons[i];
        const b = allIcons[j];
        if (a.name.startsWith("bruh") && b.name.startsWith("bruh")) continue;
        const key = [a.name, b.name].sort().join("::");
        const dist = apart(a.ink, b.ink);
        const isSibling = SIBLINGS.has(key) || (CIRCLE_BADGES.has(a.name) && CIRCLE_BADGES.has(b.name)) || (FILE_BADGES.has(a.name) && FILE_BADGES.has(b.name));
        const floor = isSibling ? 0.05 : 0.2;
        assert.ok(dist >= floor, `${a.name} and ${b.name} are only ${dist.toFixed(3)} apart at 16px (floor ${floor})`);
      }
    }
  });

  test("the matched fill cuts share their outlines' grid and ink more of their boxes", () => {
    const expected = [
      "bell", "book-open", "bookmark", "chat-circle", "check-circle", "clock", "cloud", "copy", "database", "device-mobile", "envelope", "eye",
      "flag", "folder", "folder-open", "gear", "heart", "house", "info", "lightbulb", "lock", "microphone",
      "minus-circle", "moon", "paper-plane", "play", "plug", "plus-circle", "push-pin", "shield-check", "shield-warning",
      "sidebar-simple", "skip-back", "skip-forward", "sparkle", "speaker-high", "squares-four", "star", "stop",
      "sun", "tag", "trash", "user", "warning", "warning-circle", "x-circle",
    ];
    assert.deepEqual(Object.keys(FILL).toSorted(), expected);
    const share = (d: string) => inked(d, 16).cover.reduce((sum, value) => sum + value, 0) / 256;
    for (const name of expected) {
      for (const size of SIZES) assert.equal(drawingOf(tables, name, size, true)?.box, size, `${name}-fill at ${size}`);
      // Solid fill cuts (except star where thin stroke envelope vs solid interior is closer) ink cleanly.
      assert.ok(share(pathOf(FILL[name], 16)) > 0.18, `${name}-fill has too little ink`);
    }
    assert.ok(share(pathOf(FILL.lock, 16)) > share(pathOf(CORE.lock, 16)) * 1.4);
  });

  test("a class for one masks with the drawing, on a grid of its own size", () => {
    const css = compile("icon-check icon-check/20 icon-check/24 icon-lock-fill");
    for (const size of SIZES) {
      const drawing = drawingOf(tables, "check", size);
      assert.ok(drawing);
      assert.equal(drawing.box, size);
      assert.ok(css.includes(`mask: ${dataUrl(svgOf(drawing))} center / 100% 100% no-repeat;`), `icon-check at ${size} is not masked with Bruhs' drawing`);
      assert.ok(css.includes(`viewBox='0 0 ${size} ${size}'`));
    }
    assert.ok(css.includes(dataUrl(svgOf({ box: 16, paths: written.lock["fill-16"] }))));
  });
});

describe("the icons no library has", () => {
  const FACE_NAMES = ["bruh", "bruh-happy", "bruh-sad", "bruh-surprised", "bruh-wink", "bruh-asleep", "bruh-dead"];
  const FRUIT_NAMES = ["lychee", "persimmon", "durian", "pandan", "blueberry", "mangosteen", "dragonfruit", "rambutan", "longan"];
  /** How much of its box a drawing inks, from 0 to 1. */
  const share = (d: string, size: Size) => inked(d, size).cover.reduce((sum, value) => sum + value, 0) / (size * size);

  test("are the Bruh's seven faces and the nine fruits, at 16, 20 and 24", () => {
    assert.deepEqual(Object.keys(FACES), FACE_NAMES);
    assert.deepEqual(Object.keys(FRUITS), FRUIT_NAMES);
    for (const name of [...FACE_NAMES, ...FRUIT_NAMES]) {
      for (const size of SIZES) assert.equal(drawingOf(tables, name, size)?.box, size, `${name} at ${size}`);
      assert.ok(!(name in tables.core), `${name} is on the core list`);
    }
    // The fruits are the nine the palette is named for.
    const palette = readFileSync(new URL("../src/styles/base.css", import.meta.url), "utf8");
    for (const name of FRUIT_NAMES) assert.match(palette, new RegExp(`--color-${name}-500:`), `${name} is no color of the theme`);
  });

  test("a face is one solid with the face cut out of it, and no two faces are the same", () => {
    for (const size of SIZES) {
      const faces = FACE_NAMES.map((name) => inked(pathOf(FACES[name], size), size));
      const disc = share(pathOf((p) => p.circle(size / 2, size / 2, p.c(7)), size), size);
      for (const [at, name] of FACE_NAMES.entries()) {
        // What is cut from the disc is a face: more than a mark on it, and far from half of it.
        const cut = 1 - share(pathOf(FACES[name], size), size) / disc;
        assert.ok(cut > 0.04 && cut < 0.25, `${name} at ${size} cuts ${cut.toFixed(2)} of its disc`);
        for (let other = at + 1; other < FACE_NAMES.length; other++) {
          // How much ink two faces differ by, in pixels. An eye at 16 is under four of them, and a face that only
          // changed an eye would differ from the plain one by two. Each differs by more than an eye's worth.
          const differ = faces[at].cover.reduce((sum, value, i) => sum + Math.abs(value - faces[other].cover[i]), 0);
          assert.ok(differ >= size * size * 0.015, `${name} and ${FACE_NAMES[other]} differ by ${differ.toFixed(1)} pixels of ink at ${size}`);
        }
      }
    }
  });

  test("every fruit outline encloses a hollow, including the pandan knot", () => {
    // Keep the counters open even at toolbar scale.
    for (const name of FRUIT_NAMES) {
      for (const size of SIZES) {
        const [pieces, hollows] = shapeOf(pathOf(FRUITS[name], size), size);
        assert.ok(pieces >= 1);
        assert.ok(hollows >= 1, `${name} at ${size} closes ${hollows} hollows`);
      }
    }
  });

  test("each is a class like any icon, at each size", () => {
    const css = compile("icon-bruh icon-bruh-dead/24 icon-lychee icon-longan/20 icon-pandan/40");
    for (const [name, size] of [["bruh", 16], ["bruh-dead", 24], ["lychee", 16], ["longan", 20], ["pandan", 40]] as const) {
      const drawing = drawingOf(tables, name, size);
      assert.ok(drawing);
      assert.ok(css.includes(`mask: ${dataUrl(svgOf(drawing))} center / 100% 100% no-repeat;`), `icon-${name} at ${size}`);
    }
  });

  test("none has a fill cut, so its name with -fill is no class", () => {
    // A face is a solid already, and a fruit is an outline. Nothing of Phosphor's stands behind either name.
    assert.deepEqual(fillNamesOf(tables).filter((name) => FACE_NAMES.includes(name) || FRUIT_NAMES.includes(name)), []);
    assert.ok(fillNamesOf(tables).includes("lock") && !fillNamesOf(tables).includes("check"));
    const css = compile("icon-bruh-fill icon-lychee-fill/24 icon-bruh");
    assert.ok(!css.includes("icon-bruh-fill") && !css.includes("icon-lychee-fill"), "a fill class was written for a name with no fill cut");
    assert.ok(css.includes(".icon-bruh"));
  });

  test("the compiled stylesheet holds all sixteen at the three sizes, beside the core icons", () => {
    const bundle = readFileSync(new URL("../dist/bruhs.css", import.meta.url), "utf8");
    for (const name of [...FACE_NAMES, ...FRUIT_NAMES]) for (const suffix of ["", "\\/20", "\\/24"]) assert.ok(bundle.includes(`.icon-${name}${suffix}{`), `the bundle has no icon-${name}${suffix}`);
    for (const name of FRUIT_NAMES) assert.ok(bundle.includes(`.icon-${name}\\/40{`), `the bundle has no icon-${name}/40`);
    const classes = [...new Set(bundle.match(/\.icon-[a-z0-9-]+(?:\\\/\d+)?(?=\{)/g))];
    assert.equal(classes.length, 498);
  });
});
