/**
 * Stops a publish that pnpm isn't running. In this repository the package's exports are its TypeScript sources, so an
 * app here needs nothing built. The exports a published copy needs, which are compiled, are in publishConfig.exports.
 * pnpm puts those in the manifest it packs. npm leaves them where they are, and what it published would not load.
 */
if (!process.env.npm_config_user_agent?.startsWith("pnpm/")) {
  console.error("Publish @bruhs/theme with `pnpm publish`. Another tool ignores publishConfig.exports, and the package it makes can't be loaded by Node.");
  process.exit(1);
}
