import type { APIRoute, GetStaticPaths } from 'astro';
import { GROUND, ICONS, iconPng } from '../lib/app-icon';

export const getStaticPaths = (() =>
  Object.entries(ICONS).map(([icon, props]) => ({ params: { icon }, props }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ size: number; scale: number }> = ({ props }) =>
  new Response(iconPng(props.size, props.scale, GROUND), { headers: { 'Content-Type': 'image/png' } });
