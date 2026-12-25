import type { APIRoute } from "astro";
import agentsMarkdown from "@bruhs/theme/AGENTS.md?raw";
import { relink } from "@/site/guide";

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  // It is read far from the package, so what it links to is on this site, as plain text.
  return new Response(relink(agentsMarkdown, (page) => new URL(`${page}.md`, site).href), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  });
};
