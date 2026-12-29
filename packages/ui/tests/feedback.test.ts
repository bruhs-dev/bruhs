import assert from "node:assert/strict";
import { test } from "node:test";
import { feedbackCues, sampleRate, soundSamples, vibrationPattern } from "../src/lib/feedback.ts";

test("each feedback sound is distinct, short and leaves headroom", () => {
  const sounds = new Set<string>();
  for (const cue of feedbackCues) {
    const samples = soundSamples(cue);
    assert.ok(samples.length < sampleRate / 2);
    assert.ok(samples.every((n) => Math.abs(n) < 0.5));
    assert.ok(samples.some((n) => Math.abs(n) > 0.1));
    assert.ok(Math.abs(samples[0]) < 0.001 && Math.abs(samples.at(-1)!) < 0.001);
    sounds.add(Buffer.from(samples.buffer).toString("base64"));
  }
  assert.equal(sounds.size, feedbackCues.length);
});

test("each vibration starts and ends on a tap and stops before the sound ends", () => {
  for (const cue of feedbackCues) {
    const pattern = vibrationPattern(cue);
    assert.equal(pattern.length % 2, 1);
    assert.ok(pattern.every((n) => Number.isInteger(n) && n > 0));
    assert.ok(pattern.reduce((sum, n) => sum + n) <= soundSamples(cue).length * 1000 / sampleRate);
  }
});
