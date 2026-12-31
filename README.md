# bruhs

The bruhs monorepo contains the shared design system, apps and backend.

- [`apps/outside`](apps/outside/README.md): Outside, the Expo iPhone and Android step game.
- [`apps/outside-site`](apps/outside-site/README.md): Outside's landing page and waitlist at `outside.bruhs.app`.
- [`apps/api`](apps/api/README.md): `bruhs-api`, the shared Convex backend. Outside's private weekly races are its first domain.
- [`apps/accounts`](apps/accounts/README.md): `bruhs-accounts`, the Convex backend for signing in and what each product saves.
- [`apps/storage`](apps/storage/README.md): Pith, the Mac disk space app.
- [`apps/longidude`](apps/longidude/README.md): Longidude, the daily word game.
- [`apps/orchard`](apps/orchard/README.md) and [`apps/rollcall`](apps/rollcall/README.md) are the daily fruit puzzle and photo game on the [bruhs.io hub](apps/io/README.md).
- [`apps/create`](apps/create/README.md) hosts Create Bruh, the OG and pixel avatar editor at `create.bruhs.dev`.
- `apps/www`: the landing page at `bruhs.dev`.
- `apps/report`: the bug report form the apps link to.
- `apps/design`: the design system's site at `design.bruhs.dev`.
- [`packages/ui`](packages/ui/README.md): `@bruhs/theme`, the design system's tokens, classes, script and linter.
- `packages/swift`: the design system's Swift package for Mac apps.

Run these commands from the repository root. Keep `dev:api` running in one terminal. Follow [the API setup](apps/api/README.md) for signing keys and app configuration, then run `check:api` and `dev:outside` in another terminal:

```sh
pnpm install
CONVEX_AGENT_MODE=anonymous pnpm dev:api  # Start the local backend
pnpm check:api                          # Lint, types and in-memory API tests
pnpm dev:outside                          # Start Outside
```

Follow [the API setup](apps/api/README.md) to connect an app. Starting the backend does not change app environment files. Each app's README describes its checks and build requirements.
