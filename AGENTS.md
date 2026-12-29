# Working in Bruhs

Follow the instructions for the app or package you change. For UI work, check the target workspace and the theme version it uses. Keep app-specific behavior in that app.

## Design system

For a screen using `@bruhs/theme`, start with the [short agent guide](https://design.bruhs.dev/agents.md). Read only the linked topics needed for the task. For pixel art, use the [pixel art guide](packages/ui/guide/pixel-art.md). For voxel art, use the [voxel art guide](packages/ui/guide/voxel-art.md). For painterly 3D pixel art, use the [painterly 3D pixel art guide](packages/ui/guide/painterly-3d-pixel-art.md) when requested. For native UI, use the [native guide](packages/ui/guide/native-apps.md). For authoring or auditing Bruhs icons, follow the [icon philosophy & benchmark spec](packages/ui/docs/fonts-and-icons/icon-philosophy.md).

The [package guide](packages/ui/AGENTS.md) is the source for the website. When working in this checkout, use the local sections “Core philosophy” and “Verify the interface” if the site differs or is unavailable. Look up specific patterns by heading. Edit the source guide and examples together. Keep design website navigation choices specific to the website.

## Verification

Run the target workspace's `check` script when available. For design system changes use `pnpm --filter @bruhs/theme check` and `pnpm --dir apps/design check`. Inspect the rendered UI and exercise the changed flow as described in “Verify the interface”. Report what passed and what you could not verify.
