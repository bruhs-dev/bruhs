import assert from "node:assert/strict";
import { test } from "node:test";
import { type ScanStage, scanNews } from "../src/lib/scan-news.ts";

const done = {
  status: "done",
  result: { summary: { files: 1234567, bytes: 5_000_000_000 } },
} as unknown as ScanStage;

test("a scan is announced when it starts, stops and finishes", () => {
  assert.equal(
    scanNews("idle", { status: "scanning", progress: null }),
    "Scanning your disk.",
  );
  assert.equal(scanNews("scanning", { status: "idle" }), "Scan canceled.");
  assert.match(
    scanNews("scanning", done),
    /^Scan finished: 1,234,567 files, .+B\.$/,
  );
});

test("a saved result that opens with the page isn't announced, and a failure has its own alert", () => {
  assert.equal(scanNews("idle", done), "");
  assert.equal(
    scanNews("scanning", { status: "error", message: "It failed." }),
    "",
  );
});
