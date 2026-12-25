import { formatBytes } from "./format.ts";
import type { ProgressEvent, ResultEvent } from "./types.ts";

/** Where a scan can stand, as `useScan` tells it. */
export type ScanStage =
  | { status: "idle" }
  | { status: "scanning"; progress: ProgressEvent | null }
  | { status: "done"; result: Pick<ResultEvent, "summary"> }
  | { status: "error"; message: string };

/**
 * What to say aloud when a scan moves from one stage to the next: that it started, stopped or finished. The figures
 * on the page change several times a second, so nobody could listen to those. A failure says so in its own alert,
 * and a saved result that opens with the page isn't news.
 */
export function scanNews(from: ScanStage["status"], to: ScanStage): string {
  if (to.status === "scanning") return "Scanning your disk.";
  if (from !== "scanning") return "";
  if (to.status === "idle") return "Scan canceled.";
  if (to.status === "error") return "";
  const { files, bytes } = to.result.summary;
  return `Scan finished: ${files.toLocaleString("en")} files, ${formatBytes(bytes)}.`;
}
