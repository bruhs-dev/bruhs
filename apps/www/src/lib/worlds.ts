import type { ImageMetadata } from "astro";
import aiDay from "@/assets/worlds/ai-day.webp";
import aiNight from "@/assets/worlds/ai-night.webp";
import create from "@/assets/worlds/create.svg";
import games from "@/assets/worlds/io.png";
import outside from "@/assets/worlds/outside.png";

/** A product's own scene, and where the Bruh's face is in it, in the picture's pixels. */
export interface Scene {
	/** Pixel art, a pixel to each of the scene's own. It's never compressed again. */
	readonly picture: ImageMetadata;
	/** The same scene after dark, at the same size and with the face in the same place. */
	readonly night?: ImageMetadata;
	readonly face: { readonly x: number; readonly y: number; readonly d: number };
	/** Scaled up in squares. Art with pixels finer than the screen's would lose its thinnest lines that way. */
	readonly pixelated: boolean;
}

export interface Product {
	readonly id: "ai" | "io" | "outside" | "create" | "design" | "skills";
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
		about: "Agents for your code and everything else.",
		scene: { picture: aiDay, night: aiNight, face: { x: 1160, y: 756, d: 360 }, pixelated: false },
	},
	{
		id: "io",
		name: "bruhs.io",
		href: "https://bruhs.io",
		about: "Three games with new puzzles every day.",
		scene: { picture: games, face: { x: 72, y: 59, d: 25 }, pixelated: true },
	},
	{
		id: "outside",
		name: "Outside",
		href: "https://outside.bruhs.app",
		about: "A pixel adventure that runs on your steps.",
		scene: { picture: outside, face: { x: 48, y: 31.4, d: 15 }, pixelated: true },
	},
	{
		id: "create",
		name: "Create Bruh",
		href: "https://create.bruhs.dev",
		about: "Make your own Bruh in OG or pixel style.",
		scene: { picture: create, face: { x: 1920, y: 1300, d: 600 }, pixelated: false },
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
