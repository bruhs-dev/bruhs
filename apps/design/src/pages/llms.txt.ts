import type { APIRoute } from "astro";
import agentsMarkdown from "@bruhs/theme/AGENTS.md?raw";
import { relink } from "@/site/guide";
import { tokenFile } from "@/site/load";
import { unpublished } from "@/site/published";

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  // It is read far from the package, so what it links to is on this site, as plain text.
  const linked = relink(agentsMarkdown, (page) => new URL(`${page}.md`, site).href);
  const behind = unpublished(tokenFile.version);
  // Said under the title, before an agent installs what npm lacks.
  return new Response(behind ? linked.replace("\n", `\n\n> ${behind}\n`) : linked, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  });
};
