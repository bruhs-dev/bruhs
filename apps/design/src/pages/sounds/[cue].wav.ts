import type { APIRoute } from "astro";
import { feedbackCues, sampleRate, soundSamples, type FeedbackCue } from "@bruhs/theme/feedback";

export function getStaticPaths() {
  return feedbackCues.map((cue) => ({ params: { cue } }));
}

// Render once at build time. The same small, uncompressed files work in a browser or a native app.
export const GET: APIRoute = ({ params }) => {
  const samples = soundSamples(params.cue as FeedbackCue);
  const bytes = samples.length * 2;
  const file = Buffer.alloc(44 + bytes);
  file.write("RIFF", 0);
  file.writeUInt32LE(bytes + 36, 4);
  file.write("WAVEfmt ", 8);
  file.writeUInt32LE(16, 16);
  file.writeUInt16LE(1, 20); // PCM
  file.writeUInt16LE(1, 22); // Mono
  file.writeUInt32LE(sampleRate, 24);
  file.writeUInt32LE(sampleRate * 2, 28);
  file.writeUInt16LE(2, 32);
  file.writeUInt16LE(16, 34);
  file.write("data", 36);
  file.writeUInt32LE(bytes, 40);
  samples.forEach((sample, index) => file.writeInt16LE(Math.round(sample * 32767), 44 + index * 2));
  return new Response(new Uint8Array(file), { headers: { "Content-Type": "audio/wav" } });
};
