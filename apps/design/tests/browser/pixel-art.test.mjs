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
