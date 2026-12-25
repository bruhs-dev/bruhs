import type { APIRoute } from "astro";
import { pages } from "@/site/pages";

export const prerender = true;

/** Every page's address, for a search engine. The page list is the one source, so a new page is in it by itself. */
export const GET: APIRoute = ({ site }) => {
  const urls = pages.map((page) => `  <url><loc>${new URL(page.path, site).href}</loc></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
