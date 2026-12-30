import type { APIRoute } from "astro";
import { own, symbols } from "@/site/icon-data";
import { drawnIcons, FACE_ICONS, FRUIT_ICONS } from "@/site/icons";

export const prerender = true;

/**
 * All 157 Bruhs icons at 16, 20 and 24px (plus matched fill cuts). The page draws them at 24px in HTML and fetches
 * this file when switching sizes, switching to Fill, or rendering icons in search results.
 */
export const GET: APIRoute = () =>
  new Response(JSON.stringify(drawnIcons(own, [...Object.keys(symbols), ...FACE_ICONS, ...FRUIT_ICONS])), {
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=300" },
  });
