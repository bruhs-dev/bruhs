import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import vercel from "@astrojs/vercel";

export default defineConfig({
  // Where the site lives: canonical addresses and the cards of shared links are built from it.
  site: "https://design.bruhs.dev",
  // Astro 7 changed the default to 'jsx', which strips whitespace between
  // inline elements; keep the Astro 5 output.
  compressHTML: true,
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()],
    // Keep Three's core separate from the WebGL renderer. Only the clearing imports either.
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: { groups: [{ name: "three-core", test: /\/three\/build\/three\.core\.js$/ }] },
        },
      },
    },
  },
});