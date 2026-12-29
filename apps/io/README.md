# bruhs.io

The hub for Bruhs daily browser games at `https://bruhs.io`.

- `/` — the hub index showing every game with its live daily status and streak read from shared `localStorage` (`bruhs:longidude`, `bruhs:orchard`, `bruhs:rollcall`).
- `/longidude` — composed from `apps/longidude/dist/longidude`.
- `/orchard` — composed from `apps/orchard/dist/orchard`.
- `/rollcall` — composed from `apps/rollcall/dist/rollcall`.

## Run it

```bash
pnpm dev:io                 # Hub page only (io-bruhs.localhost)
pnpm check:io               # Types, theme lint, unit tests, hub build
pnpm --filter io build:all  # Build Longidude + Orchard + Roll Call + hub into apps/io/dist/
```

## Deploying

Point the `bruhs.io` Vercel project's Root Directory to `apps/io` (carrying over `CONVEX_DEPLOY_KEY` and `PUBLIC_ACCOUNTS_URL`). `scripts/vercel-build.sh` checks and deploys `apps/accounts` first in Production, then runs `pnpm run build:all` so every game shares the `https://bruhs.io` origin.

Vercel checks [workspace dependencies](https://vercel.com/docs/monorepos#skipping-unaffected-projects) before running `scripts/vercel-ignore.sh`. When adding a game, declare it as a `workspace:*` dependency of `io`, update the lockfile and include its directory in the ignore script. Run `pnpm --filter ...orchard list --depth -1` with the game's package name to confirm that `io` appears among its dependents.
