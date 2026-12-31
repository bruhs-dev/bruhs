import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";
import { decode } from "./png.mjs";

const skip = findChrome() ? false : "Requires Chrome for the scene tests";

describe("pixel art exercises", { skip }, () => {
  let desk;
  before(async () => { desk = await launch(); });
  after(() => desk?.close());

  const image = 'document.querySelector("[data-lantern] svg")';
  const count = 'document.querySelector("[data-count]").textContent';
  const bounds = () => desk.run(`(() => {
    const r = ${image}.getBoundingClientRect();
    return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height, scale: 1 };
  })()`);

  test("shop lights change the glass and pavement independently of the sign", async () => {
    await desk.open("/pixel-art");
    const colors = () => desk.run(`Array.from(document.querySelectorAll("[data-storefront] path"),
      path => ({ lit: path.dataset.lit, fill: getComputedStyle(path).fill }))`);
    const lit = await colors();
    await desk.run('document.querySelector("[data-shop-light]").focus()');
    await desk.key(" ");
    const dark = await colors();
    assert.deepEqual(lit.filter((p, i) => p.fill !== dark[i].fill).map(p => p.lit).sort(), ["H", "L", "P", "R", "T"]);
    await desk.key(" ");
    assert.deepEqual(await colors(), lit);
  });

  test("pin a feather, trace the layer underneath and step the robin out of the way", async () => {
    await desk.open("/pixel-art");
    const inspector = '[data-pixel-inspector=robin]';
    const button = inspector + " button";
    const reading = () => desk.run(`document.querySelector('${inspector} [data-reading]').innerText`);
    await desk.run(`document.querySelector('${button}').focus()`);
    await desk.key("Enter");
    assert.match(await reading(), /Pinned at \(56, 28\).*persimmon-500.*Robin, Rest.*Feathers.*"o" at \(17, 13\)/s);
    await desk.click("[data-block]");
    assert.match(await reading(), /bruh-eye/);
    await desk.click("[data-show=Robin]");
    assert.match(await reading(), /Valley/);
    await desk.click("[data-show=Valley]");
    assert.match(await reading(), /Transparent/);
    await desk.click("[data-show=Robin]");
    await desk.click("[data-next]");
    assert.match(await reading(), /Robin, Crouch/);
    await desk.click("[data-next]");
    await desk.click("[data-next]");
    assert.match(await reading(), /Transparent/);
    assert.deepEqual(desk.logs, []);
  });

  test("hover, pin and move by one source pixel on the guide drawing", async () => {
    await desk.open("/pixel-art");
    const root = 'document.querySelector("[data-pixel-inspector=persimmon]")';
    const read = () => desk.run(`${root}.querySelector("[data-reading]").innerText`);
    const at = await desk.run(`(() => {
      const b = ${root}.querySelector('button');
      b.scrollIntoView({ block: "center" });
      const r = b.getBoundingClientRect();
      return { x: r.left + r.width / 32, y: r.top + r.height / 32 };
    })()`);
    await desk.send("Input.dispatchMouseEvent", {type: "mouseMoved", ...at});
    assert.match(await read(), /Transparent/);
    await desk.click("[data-pixel-inspector=persimmon] button");
    const pinned = await read();
    assert.match(pinned, /Pinned.*pandan.*Leaves/s);
    await desk.send("Input.dispatchMouseEvent", {type: "mouseMoved", ...at});
    assert.equal(await read(), pinned);
    await desk.key("ArrowLeft");
    assert.notEqual(await read(), pinned);
    await desk.key("Enter");
    assert.match(await read(), /^Pixel/);
  });

  test("the light moves the glint and returns to the authored drawing", async () => {
    await desk.open("/pixel-art");
    const gold = () => desk.run('document.querySelectorAll("[data-materials] svg")[2].innerHTML');
    const left = await gold();
    await desk.run('document.querySelector("[data-bead-light]").focus()');
    await desk.key("End");
    // The first input loads the drawing code on demand.
    await desk.until('document.querySelector("[data-direction]").textContent === "Right"');
    assert.notEqual(await gold(), left);
    await desk.key("Home");
    await desk.until('document.querySelector("[data-direction]").textContent === "Left"');
    assert.equal(await gold(), left);
  });

  test("the art scales in whole pixels, including at 320px", async () => {
    for (const width of [320, 390, 768, 1440]) {
      await desk.open("/pixel-art", { width });
      const box = await bounds();
      assert.equal(box.width % 144, 0);
      assert.ok(box.width >= 288 && box.width === box.height * 2);
      assert.ok(box.x >= 0 && box.x + box.width <= width);
      assert.ok(await desk.run("document.documentElement.scrollWidth <= innerWidth"));
    }
  });

  test("the palette switches without redrawing the scene or changing the pose", async () => {
    await desk.open("/pixel-art");
    const art = await desk.run(`${image}.innerHTML`);
    const inks = new Set();
    for (const [i, name] of ["Dusk", "Night", "Values"].entries()) {
      await desk.click(`[data-paints]:nth-child(${i + 1})`);
      assert.deepEqual(await desk.run(`Array.from(document.querySelectorAll('[data-paints][aria-pressed=true]'), b => b.textContent)`), [name]);
      const fills = await desk.run(`Array.from(${image}.querySelectorAll('path'), p => getComputedStyle(p).fill)`);
      inks.add(fills.join());
      if (name === "Values") assert.equal(new Set(fills).size, 4);
      assert.equal(await desk.run(`${image}.innerHTML`), art);
    }
    assert.equal(inks.size, 3);
  });

  test("only the water changes over six frames, then the picture returns exactly to the start", async () => {
    await desk.open("/pixel-art", { width: 390, height: 1000 });
    const clip = await bounds();
    const capture = async () => decode(Buffer.from((await desk.send("Page.captureScreenshot", { format: "png", clip })).data, "base64"));
    const first = await capture();
    const unit = first.width / 144;
    for (let i = 1; i <= 6; i++) {
      await desk.run('document.querySelector("[data-step]").click()');
      assert.equal(await desk.run(count), `${i % 6 + 1} of 6`);
      const next = await capture();
      if (i === 6) assert.deepEqual(next.data, first.data);
      else assert.ok(!next.data.equals(first.data), `pose ${i + 1} is the first again`);
      for (let byte = 0; byte < next.data.length; byte++) {
        if (next.data[byte] === first.data[byte]) continue;
        const pixel = Math.floor(byte / next.channels);
        const x = Math.floor((pixel % next.width) / unit);
        const y = Math.floor(pixel / next.width / unit);
        assert.ok(x >= 33 && x < 45 && y >= 49 && y < 65, `change outside the reflection at ${x}, ${y}`);
      }
    }
  });

  test("three resolutions compare at the same width and at native size on phones and desktops", async () => {
    for (const width of [320, 390, 768, 1440]) {
      await desk.open("/pixel-art", { width });
      const sizes = () => desk.run(`Array.from(document.querySelectorAll('[data-study=grid] svg'), svg => svg.getBoundingClientRect().width)`);
      assert.deepEqual(await sizes(), [96, 96, 96]);
      await desk.click("[data-study=grid] button:last-child");
      assert.deepEqual(await sizes(), [16, 24, 32]);
      assert.equal(await desk.run('document.querySelector("[data-hop] svg").getBoundingClientRect().width % 112'), 0);
    }
  });

  test("keyboard changes the cleanup sketch and its caption while the finished fruit stays fixed", async () => {
    await desk.open("/pixel-art");
    const root = 'document.querySelector("[data-study=cleanup]")';
    await desk.run(`${root}.querySelector("button").focus()`);
    const sketches = new Set();
    const finished = new Set();
    for (const mode of ["Clusters", "Curves", "Banding"]) {
      if (mode !== "Clusters") await desk.key("Tab");
      await desk.key("Enter");
      assert.equal(await desk.run(`${root}.querySelector("[aria-pressed=true]").textContent`), mode);
      assert.deepEqual(await desk.run(`Array.from(${root}.querySelectorAll("[data-example]:not([hidden])"), e => e.dataset.example)`), [mode, mode]);
      const pair = await desk.run(`Array.from(${root}.querySelectorAll("svg")).filter(s => s.getBoundingClientRect().width).map(s => s.innerHTML)`);
      assert.equal(pair.length, 2);
      sketches.add(pair[0]);
      finished.add(pair[1]);
    }
    assert.equal(sketches.size, 3);
    assert.equal(finished.size, 1);
  });

  test("larger labels never overlap a neighboring fruit", async () => {
    for (const [width, size] of [[320, 150], [390, 200], [1280, 200]]) {
      await desk.open("/pixel-art", { width });
      const separated = await desk.run(`(() => {
        document.documentElement.style.fontSize = "${size}%";
        const labels = Array.from(document.querySelectorAll("[data-study=fruit] .grid span"), e => e.getBoundingClientRect());
        return labels.length === 3 && labels.every((label, i) =>
          label.left >= 0 && label.right <= innerWidth &&
          (!i || labels[i-1].right <= label.left || labels[i-1].bottom <= label.top));
      })()`);
      assert.ok(separated, `${width}px with text at ${size}%`);
    }
  });

  test("the fruit silhouettes use one ink and featuring the persimmon only changes its neighbors", async () => {
    await desk.open("/pixel-art", { width: 390 });
    const fills = () => desk.run(`Array.from(document.querySelectorAll('[data-study=fruit] svg'),
      svg => Array.from(svg.querySelectorAll('path'), p => getComputedStyle(p).fill))`);
    const first = await fills();
    await desk.click("[data-study=fruit] button:nth-child(2)");
    assert.equal(new Set((await fills()).flat()).size, 1);
    await desk.click("[data-study=fruit] button:last-child");
    const featured = await fills();
    assert.deepEqual(featured[1], first[1]);
    for (const i of [0, 2]) assert.notDeepEqual(featured[i], first[i]);
    await desk.click("[data-study=fruit] input");
    assert.deepEqual(await desk.run(`Array.from(document.querySelectorAll('[data-study=fruit] svg'), e => e.getBoundingClientRect().width)`), [16, 16, 16]);
  });

  test("each layer can be hidden independently and the seven steps return to rest", async () => {
    await desk.open("/pixel-art", { width: 320 });
    for (const name of ["Valley", "Perch", "Robin", "Flowers"]) {
      const selector = `[data-show="${name}"]`;
      await desk.click(selector);
      assert.deepEqual(await desk.run(`Array.from(document.querySelectorAll("[data-layer]")).filter(e => getComputedStyle(e).display === "none").map(e => e.dataset.layer)`), [name]);
      await desk.click(selector);
    }
    const poses = [];
    for (let i = 0; i < 8; i++) {
      poses.push(await desk.run(`document.querySelector('[data-pose][display=inline]').dataset.pose`));
      await desk.run('document.querySelector("[data-next]").click()');
    }
    assert.deepEqual(poses, ["Rest", "Crouch", "Lift", "Peak", "Fall", "Land", "Settle", "Rest"]);
    await desk.click("[data-block]");
    assert.equal(await desk.run(`new Set(Array.from(document.querySelectorAll('[data-pose] path'), p => getComputedStyle(p).fill)).size`), 1);
  });

  test("even timing redistributes the holds without changing the length of the hop", async () => {
    await desk.open("/pixel-art");
    const [holds, even] = await desk.run(`(() => {
      const original = window.setTimeout;
      let advance;
      const delays = [];
      const play = document.querySelector("[data-run]");
      const cycle = () => {
        play.click();
        for (let i = 1; i < document.querySelectorAll("[data-pose]").length; i++) advance();
        play.click();
        return delays.splice(0);
      };
      try {
        window.setTimeout = (step, delay) => { advance = step; delays.push(delay); return -1; };
        const holds = cycle();
        document.querySelector("[data-even]").click();
        return [holds, cycle()];
      } finally {
        window.setTimeout = original;
      }
    })()`);
    assert.ok(holds[0] > holds[1] && holds[1] > holds[2]);
    assert.equal(new Set(even).size, 1);
    const duration = delays => delays.reduce((sum, delay) => sum + delay, 0);
    assert.equal(duration(holds), duration(even));
  });

  test("the hop waits for keyboard input, and hiding the bird stops playback", async () => {
    await desk.send("Emulation.setEmulatedMedia", { media: "", features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    await desk.open("/pixel-art");
    const current = 'document.querySelector("[data-phase]").textContent';
    await desk.click("[data-even]");
    await desk.run('document.querySelector("[data-run]").focus()');
    assert.equal(await desk.run(current), "1 of 7, Rest");
    await desk.key("Enter");
    await desk.until(`${current} !== "1 of 7, Rest"`);
    await desk.click("[data-show=Robin]");
    const paused = await desk.run(current);
    assert.ok(await desk.run('document.querySelector("[data-run]").disabled'));
    await desk.sleep(350);
    assert.equal(await desk.run(current), paused);
    await desk.click("[data-show=Robin]");
    assert.equal(await desk.run('document.querySelector("[data-run]").textContent'), "Play hop");
  });

  test("reduced motion starts still, and Play, Pause and single steps work by keyboard", async () => {
    await desk.send("Emulation.setEmulatedMedia", { media: "", features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    await desk.open("/pixel-art");
    assert.equal(await desk.run(count), "1 of 6");
    await desk.run('document.querySelector("[data-play]").focus()');
    await desk.key("Enter");
    await desk.until(`${count} !== '1 of 6'`);
    await desk.key("Enter");
    const stopped = await desk.run(count);
    await desk.run("new Promise(resolve => setTimeout(resolve, 350))");
    assert.equal(await desk.run(count), stopped);
    await desk.key("Tab");
    await desk.key("Enter");
    assert.notEqual(await desk.run(count), stopped);
  });
});

describe("material, light and wind studies on a touch screen", { skip }, () => {
  let phone;
  before(async () => { phone = await launch(); });
  after(() => phone?.close());
  const tap = selector => phone.click(selector, { touch: true });

  test("cleanup keeps both drawings at actual size when changing sketches by touch", async () => {
    await phone.open("/pixel-art", { width: 320, touch: true });
    const widths = study => phone.run(`Array.from(document.querySelectorAll('[data-study=${study}] svg'),
      svg => svg.getBoundingClientRect().width).filter(Boolean)`);
    const large = await widths("cleanup");
    assert.equal(large.length, 2);
    assert.ok(large.every(w => w > 16 && w % 16 === 0));
    await tap("[data-study=cleanup] input");
    await tap('[data-mode="Banding"]');
    assert.deepEqual(await widths("cleanup"), [16, 16]);
    assert.equal(await phone.run('document.querySelector("[data-study=cleanup] [aria-pressed=true]").textContent'), "Banding");
    await tap("[data-study=cleanup] input");
    assert.deepEqual(await widths("cleanup"), large);
    const stages = await widths("shading");
    assert.equal(stages.length, 3);
    assert.ok(stages.every(w => w > 16 && w % 16 === 0));
  });

  test("the two fruit outlines stay apart at 200% text on a narrow phone", async () => {
    await phone.open("/pixel-art", { width: 320, touch: true });
    const gap = await phone.run(`(() => {
      document.documentElement.style.fontSize = "200%";
      const [left, right] = Array.from(document.querySelectorAll("[data-study=cleanup] svg"),
        svg => svg.getBoundingClientRect()).filter(rect => rect.width);
      return right.left - left.right;
    })()`);
    assert.ok(gap > 0, "the fruits touch");
  });

  test("inspect by touch and move the light on a narrow screen", async () => {
    await phone.open("/pixel-art", { width: 320, touch: true });
    await tap("[data-pixel-inspector=persimmon] button");
    assert.match(await phone.run('document.querySelector("[data-pixel-inspector=persimmon] [data-reading]").innerText'), /Pinned.*Leaves/s);
    await tap("[data-bead-light]");
    assert.equal(await phone.run('document.querySelector("[data-direction]").textContent'), "Center");
    await phone.run('document.documentElement.style.fontSize = "200%"');
    assert.ok(await phone.run('document.querySelector("[data-bead-light]").getBoundingClientRect().width >= 120'));
    assert.ok(await phone.run("document.documentElement.scrollWidth <= innerWidth"));
  });

  test("the same five drawings can share one palette at native size", async () => {
    await phone.open("/pixel-art", { width: 390, touch: true });
    const fills = () => phone.run(`Array.from(document.querySelectorAll('[data-materials] svg'),
      svg => Array.from(svg.querySelectorAll("path"), path => getComputedStyle(path).fill).join())`);
    assert.equal(new Set(await fills()).size, 5);
    await tap("[data-tones]");
    assert.equal(new Set(await fills()).size, 1);
    await tap("[data-size]");
    assert.deepEqual(await phone.run(`Array.from(document.querySelectorAll('[data-materials] svg'), svg => svg.getBoundingClientRect().width)`), [16,16,16,16,16]);
  });

  test("the storefront layers toggle independently at native size without moving the controls", async () => {
    await phone.open("/pixel-art", { width: 320, touch: true });
    const size = () => phone.run('document.querySelector("[data-storefront] svg").getBoundingClientRect().width');
    const visible = () => phone.run(`Array.from(document.querySelectorAll("[data-storefront] g"))
      .filter(g => getComputedStyle(g).display !== "none").map(g => g.dataset.part)`);
    const full = await size();
    assert.equal(full, 288);
    const position = () => phone.run(`document.querySelector("[data-actual]").getBoundingClientRect().top -
      document.querySelector("[data-storefront]").getBoundingClientRect().top`);
    const before = await position();
    await tap("[data-actual]");
    assert.equal(await size(), 96);
    assert.equal(await position(), before);
    await tap("[data-awning]");
    assert.deepEqual(await visible(), ["shop", "stock"]);
    await tap("[data-stock]");
    assert.deepEqual(await visible(), ["shop"]);
    await tap("[data-awning]");
    assert.deepEqual(await visible(), ["shop", "awning"]);
    await tap("[data-storefront] [data-grayscale]");
    assert.equal(await phone.run('getComputedStyle(document.querySelector("[data-storefront] svg")).filter'), "grayscale(1)");
    await tap("[data-actual]");
    assert.equal(await size(), full);
    assert.ok(await phone.run(`document.documentElement.style.fontSize="200%";
      [...document.querySelectorAll("[data-storefront] :is(svg, label)")].every(el => {
        const box = el.getBoundingClientRect();
        return box.left >= 0 && box.right <= 320 && box.height >= 44;
      })`));
  });

  test("the lamp changes the branch, pier and reflection but leaves the moon alone", async () => {
    await phone.open("/pixel-art", { width: 390, touch: true });
    const colors = () => phone.run(`Object.fromEntries(Array.from(document.querySelectorAll("[data-lantern] svg > path"),
      path => [path.getAttribute("fill").slice(-2, -1), getComputedStyle(path).fill]))`);
    const lit = await colors();
    await tap("[data-play]");
    await tap("[data-lamp]");
    const dark = await colors();
    assert.equal(dark.L, lit.L);
    for (const letter of ["J", "S", "P", "R"]) assert.notEqual(dark[letter], lit[letter]);
    assert.equal(dark.S, dark.J);
    assert.ok(await phone.run(`document.querySelector('[data-play]').disabled && document.querySelector('[data-step]').disabled &&
      [...document.querySelectorAll('[data-reflection]')].every(g => getComputedStyle(g).display === "none")`));
    await tap("[data-lamp]");
    assert.deepEqual(await colors(), lit);
    assert.equal(await phone.run('document.querySelector("[data-play]").textContent'), "Play");
  });

  test("wind starts still, compares the seam and keeps the frame when timing or contrast changes", async () => {
    await phone.send("Emulation.setEmulatedMedia", { media: "", features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    await phone.open("/pixel-art", { width: 320, touch: true });
    const count = 'document.querySelector("[data-frame]").textContent';
    const scene = 'document.querySelector("[data-wind] > svg")';
    const art = () => phone.run(`${scene}.innerHTML`);
    assert.equal(await phone.run(count), "1 of 16");
    const first = await art();
    await tap("[data-compare]");
    const captions = () => phone.run('Array.from(document.querySelectorAll("[data-caption]"), el => el.textContent)');
    const seam = await captions();
    assert.deepEqual(seam.slice(0, 2), ["Frame 16", "Frame 1"]);
    assert.match(seam[2], /^[1-9]\d* changed pixels$/);
    await tap("[data-advance]");
    assert.deepEqual((await captions()).slice(0, 2), ["Frame 1", "Frame 2"]);
    const second = await art();
    assert.notEqual(second, first);
    await tap("[data-mode=separate]");
    assert.notEqual(await art(), second);
    await tap("[data-mode=shared]");
    assert.equal(await art(), second);
    const fills = () => phone.run(`Array.from(${scene}.querySelectorAll('path'), p => getComputedStyle(p).fill)`);
    const soft = await fills();
    await tap("[data-distance]");
    const dark = await fills();
    assert.equal(dark.filter((fill, i) => soft[i] !== fill).length, 3);
    assert.equal(await phone.run(count), "2 of 16");
    await phone.run('for (let i = 0; i < 15; i++) document.querySelector("[data-advance]").click()');
    assert.equal(await art(), first);
    assert.deepEqual(await captions(), seam);
    await phone.run('document.querySelector("[data-start]").focus()');
    await phone.key("Enter");
    await phone.until(`${count} !== "1 of 16"`);
    await phone.key("Enter");
    const paused = await phone.run(count);
    await phone.sleep(350);
    assert.equal(await phone.run(count), paused);
    assert.ok(await phone.run('document.documentElement.style.fontSize="200%"; document.documentElement.scrollWidth <= 320'));
    assert.deepEqual(phone.logs, []);
  });
});

test("forced colors keep a light ground behind the ink while the controls use system colors", { skip }, async () => {
  const contrast = await launch({ args: ["--force-high-contrast"] });
  try {
    await contrast.open("/pixel-art", { width: 390, touch: true });
    const art = await contrast.run(`Array.from(document.querySelectorAll('[data-study] [data-theme=light], [data-materials] [data-theme=light]'),
      panel => getComputedStyle(panel).forcedColorAdjust)`);
    assert.deepEqual(art, Array(5).fill("none"));
    assert.equal(await contrast.run('getComputedStyle(document.querySelector("[data-study=cleanup] button")).forcedColorAdjust'), "auto");
  } finally {
    await contrast.close();
  }
});
