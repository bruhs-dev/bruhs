import type { APIRoute } from 'astro';
import { GROUND } from '../lib/app-icon';

const icon = (size: number, purpose: string) => ({
  src: `/icon-${size}.png`,
  sizes: `${size}x${size}`,
  type: 'image/png',
  purpose,
});

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: 'bruhs / outside',
      short_name: 'outside',
      icons: [icon(192, 'any'), icon(512, 'any'), icon(512, 'maskable')],
      theme_color: GROUND,
      background_color: GROUND,
    }),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
