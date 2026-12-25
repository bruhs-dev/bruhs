// For browsers and feed readers that take no SVG.
import { icoOf } from '@bruhs/theme/brand';
import type { APIRoute } from 'astro';
import { iconPng } from '../lib/app-icon';

export const GET: APIRoute = () =>
  new Response(new Uint8Array(icoOf([{ size: 32, data: iconPng(32, 2) }])), {
    headers: { 'Content-Type': 'image/x-icon' },
  });
