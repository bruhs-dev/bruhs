import type { ImageMetadata } from "astro";
import ai from "@/assets/worlds/ai.webp";
import longidude from "@/assets/worlds/longidude.png";
import outside from "@/assets/worlds/outside.png";

/** A product's own scene, and where the Bruh's face is in it, in the picture's pixels. */
export interface Scene {
	readonly picture: ImageMetadata;
	readonly face: { readonly x: number; readonly y: number; readonly d: number };
	/** Pixel art, a pixel to each of its own: scaled up in squares and never compressed again. */
	readonly pixels: boolean;
}

export interface Product {
	readonly id: "ai" | "longidude" | "outside" | "design" | "skills";
	readonly name: string;
	readonly href: string;
	readonly about: string;
	/** Left out for the two worlds the page draws itself. */
	readonly scene?: Scene;
}

// The pictures come from scripts/worlds.mjs. Measure the face again when one is drawn again.
export const products: readonly Product[] = [
	{
		id: "ai",
		name: "bruhs.ai",
		href: "https://bruhs.ai",
		about: "Search your notes, meetings and AI chats.",
		scene: { picture: ai, face: { x: 1876, y: 1252, d: 568 }, pixels: false },
	},
	{
		id: "longidude",
		name: "Longidude",
		href: "https://bruhs.io/longidude",
		about: "A word game with a new voyage every day.",
		scene: { picture: longidude, face: { x: 83.7, y: 66.7, d: 19.3 }, pixels: true },
	},
	{
		id: "outside",
		name: "Outside",
		href: "https://outside.bruhs.app",
		about: "A pixel adventure that runs on your steps.",
		scene: { picture: outside, face: { x: 48, y: 31.4, d: 15 }, pixels: true },
	},
	{
		id: "design",
		name: "Design system",
		href: "https://design.bruhs.dev",
		about: "The colors, type and parts they all share.",
	},
	{
		id: "skills",
		name: "Skills",
		href: "https://github.com/bruhs-dev/bruhs-skills#installation",
		about: "Commands that help coding agents ship.",
	},
];
