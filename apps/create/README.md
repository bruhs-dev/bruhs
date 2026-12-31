# Create Bruh

The static avatar editor at [create.bruhs.dev](https://create.bruhs.dev). OG and Pixel share one round Bruh, its accessories, uploaded image, drawing and undo history. The background is only for preview. Both modes export transparent PNG, and OG also exports SVG.

From the repository root, run `pnpm dev:create` for development or `pnpm check:create` to run the theme checks, Astro diagnostics, light and dark theme lint, brand verification, build and tests. To regenerate the checked-in icons and manifest, run `pnpm --dir apps/create brand`.

## Workspace

On desktop the library is on the left and the selected layer’s settings are on the right. Below 60rem, the panel switcher sits next to zoom. Customize (Edit on small screens) opens the library and Adjust opens the layer settings. In portrait, the category tabs stay in place as you scroll the choices. Tap the active button again or press Escape to close the panel. Short landscape layouts put the open panel beside the canvas.

Preview background offers None, Day, Night and Grid. None shows a checkerboard for transparency. Zoom changes only the preview. Select the percentage to reset it. To reposition a layer, drag it on the canvas, use arrow keys on the focused preview or enter X and Y offsets in Adjust. Center resets both offsets.

## How it works

- `src/pages/index.astro` uses the components and tab behavior from `@bruhs/theme`. Only editor-specific layout and artwork controls belong in `src/styles/studio.css`.
- `src/lib/model.js` holds the shared choices and reads the theme palette. `vector.js` and `pixel.js` use the shared logo geometry. `editor.js` connects both renderers to the controls.
- The browser decodes images locally. In the AI guide, describe a look, copy the prompt into your AI chat, then paste its JSON reply to preview it. Quick looks work without an AI chat. Apply saves a preview to undo history and Discard restores the previous look. Images and drawing data stay out of the prompt. There is no account, storage service or AI key.
- `test/studio.test.js` covers the logo, styles, prompt, suggestions and static build. Check both modes in a browser when changing the editor. Try image placement, drawing, undo, keyboard tab switching, preview backgrounds and downloads. Check both panels on a phone-sized viewport and verify that zoom leaves the downloaded image unchanged.

## Hosting

The Vercel project `bruhs-create` automatically deploys changes affecting this app from `bruhs-dev/bruhs` on `main`. Its root is `apps/create`, with files outside the root available so pnpm can resolve `packages/ui`. Vercel runs `pnpm run build` and serves `dist` with the response headers from `vercel.json`. The app needs no runtime environment variables.
