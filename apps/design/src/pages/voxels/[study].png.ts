import type { APIRoute } from "astro";
import { expand } from "@/site/guide";
import { guide } from "@/site/load";
import { frames } from "@/site/turntable";
import { fenced } from "@/site/pixel-art";
import { block, bruh, orchard, persimmon, tree } from "@/site/voxel-models";
import { Model, render, type Point } from "@/site/voxels";

export const prerender = true;

// Read the recipe from the guide so changing a layer changes both examples.
const recipe = expand(["voxel-art/from-pixels-to-voxels"], guide.blocks)[0];
const widths = fenced(recipe.markdown, "text").split(/\s+/).map(Number);
const square = { width: 320, height: 320, scale: 17, yaw: 35, pitch: 25, center: [0, 6, 0] as Point };
const garden = { width: 1120, height: 960, scale: 16, center: [24, 14, 18] as Point };
const timber = { ...square, center: [6, 4.5, 4] as Point };
const treeView = { ...square, center: [11, 20, 11] as Point, scale: 10, yaw: 30, pitch: 20 };
const studies = {
  branches: () => render(tree(new Model(), "branches"), treeView),
  leaves: () => render(tree(new Model(), "leaves"), treeView),
  tree: () => render(tree(new Model(), "fruit"), treeView),
  orchard: () => render(orchard(), { ...garden, yaw: 30, pitch: 30 }),
  low: () => render(orchard(), { ...garden, yaw: 30, pitch: 10 }),
  isometric: () => render(orchard(), { ...garden, yaw: 45, pitch: Math.atan(1 / Math.SQRT2) * 180 / Math.PI }),
  fruit: () => render(persimmon(widths), square),
  cutout: () => render(persimmon(widths, true), square),
  bruh: () => render(bruh(new Model(), [0, 0, 0], 24), { width: 288, height: 288, scale: 11, center: [0, 12, 0], yaw: -180, pitch: 10 }, frames),
  wood: () => render(block("wood"), timber),
  iron: () => render(block("iron"), timber),
  gold: () => render(block("gold"), timber),
  "wood-flat": () => render(block("wood", true), timber),
  "iron-flat": () => render(block("iron", true), timber),
  "gold-flat": () => render(block("gold", true), timber),
};

export function getStaticPaths() {
  return Object.keys(studies).map((study) => ({ params: { study } }));
}

export const GET: APIRoute = ({ params }) => {
  const png = studies[params.study as keyof typeof studies]();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
