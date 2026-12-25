import { useState } from "react";
import { type ScanStage, scanNews } from "~/lib/scan-news";

/** Tells a screen reader when a scan starts, stops and finishes. It is always in the page, since one that arrives with its words may go unread. */
export function ScanStatus({ state }: { state: ScanStage }) {
  const [last, setLast] = useState(state.status);
  const [news, setNews] = useState("");
  if (state.status !== last) {
    setLast(state.status);
    setNews(scanNews(last, state));
  }
  return (
    <p role="status" className="sr-only">
      {news}
    </p>
  );
}
