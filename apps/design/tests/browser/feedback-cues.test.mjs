import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { feedbackCues, vibrationPattern } from "../../../../packages/ui/src/lib/feedback.ts";
import { findChrome, launch } from "./drive.mjs";

describe("sound and haptics", { skip: !findChrome() }, () => {
  let desk;
  before(async () => { desk = await launch({ args: ["--mute-audio"] }); });
  after(() => desk?.close());

  const route = "/feedback#sound-and-haptics";
  const boot = `
    window.sounds = [];
    window.pulses = [];
    const AudioElement = window.Audio;
    window.Audio = function() {
      const audio = new AudioElement();
      audio.addEventListener("playing", () => sounds.push(new URL(audio.currentSrc).pathname));
      return audio;
    };
    navigator.vibrate = pattern => (pulses.push(pattern), true);
  `;

  test("keyboard previews work in silence, then play only the requested channels", async () => {
    await desk.open(route, { boot });
    await desk.run('document.querySelector("[data-cue=select]").focus()');
    await desk.key("Tab");
    assert.ok(await desk.run('document.activeElement.matches("[data-cue=confirm]:focus-visible")'));
    await desk.key("Enter");
    assert.ok(await desk.run('document.querySelector("[data-result=confirm]").checkVisibility({visibilityProperty:true})'));
    assert.deepEqual(await desk.run("[sounds, pulses]"), [[], []]);
    await desk.click("#cue-sound");
    await desk.click("[data-cue=select]");
    await desk.until("sounds.length === 1");
    assert.deepEqual(await desk.run("pulses"), []);
    await desk.click("#cue-haptics");
    for (const cue of feedbackCues) {
      await desk.click(`[data-cue=${cue}]`);
      assert.deepEqual(await desk.run('[...document.querySelectorAll("[data-result]:not(.invisible)")].map(r => r.dataset.result)'), [cue]);
      await desk.until(`sounds.length === ${feedbackCues.indexOf(cue) + 2}`);
      assert.equal(await desk.run("sounds.at(-1)"), `/sounds/${cue}.wav`);
      assert.equal(await desk.run('document.querySelector("[data-result]:not(.invisible) [download]").pathname'), `/sounds/${cue}.wav`);
      assert.deepEqual(await desk.run("pulses.at(-1)"), vibrationPattern(cue));
    }
    await desk.click("#cue-sound");
    await desk.click("[data-cue=undo]");
    assert.equal(await desk.run("sounds.length"), 7);
    assert.deepEqual(await desk.run("pulses.at(-1)"), vibrationPattern("undo"));
    await desk.click("#cue-haptics");
    assert.equal(await desk.run("pulses.at(-1)"), 0);
  });

  test("a narrow touch screen keeps the result with reduced motion and without device APIs", async () => {
    await desk.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    await desk.open("/feedback", { width: 320, height: 740, touch: true, boot: "window.Audio = undefined; navigator.vibrate = undefined;" });
    assert.equal(await desk.run('document.querySelectorAll("[data-feedback-cues] input:disabled").length'), 2);
    await desk.click("[data-cue=error]", { touch: true });
    assert.match(await desk.run('document.querySelector("[data-result]:not(.invisible)").innerText'), /Choose a photo/);
    await desk.click("[data-cue=celebrate]", { touch: true });
    assert.equal(await desk.run('document.querySelector("[data-result=celebrate]").getAnimations({subtree:true}).length'), 0);
    await desk.run('document.documentElement.style.fontSize = "200%"');
    assert.ok(await desk.run('document.documentElement.scrollWidth <= innerWidth'));
  });
});
