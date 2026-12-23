# bruhs-accounts

The Convex backend for Bruhs accounts. It signs people in with Google and keeps what each Bruhs product saves for them. Today that is [Longidude](../longidude/README.md)'s voyages. Outside's guests are in [`apps/api`](../api/README.md) and have nothing to do with it.

The rules and the reasons are in [`docs/design.md`](docs/design.md). `https://bruhs.dev/privacy` (`apps/www/src/pages/privacy.astro`) tells people what is kept, so it has to change whenever that does.

## Where things are

| File | What it does |
|---|---|
| `convex/auth.ts` | Google sign-in, how long a session lasts, and the sites people may come back to |
| `convex/users.ts` | Who is asking (`me`), what is kept about a person, and deleting an account |
| `convex/longidude.ts` | Reading and saving a player's voyages |
| `convex/limits.ts` | How often things can be done |
| `src/longidude.ts` | How two copies of a player's voyages are joined, and what a day can hold. The game uses it too |

Only `auth.ts` and `users.ts` know about the sign-in library. Everything else asks `me` for the Bruhs ID, so how people sign in can change without the rest changing.

**A new product** gets its own table and its own file here, or keeps its data in its own backend. If it's here, `remove` in `users.ts` has to delete its rows too, and there should be a test that it does.

## Run it

```bash
pnpm check:accounts                            # lint, types and tests, with no backend
CONVEX_AGENT_MODE=anonymous pnpm dev:accounts  # a backend on this computer
```

The first run stops until it has a value for each Google setting. Any value will do unless you want to sign in:

```bash
cd apps/accounts
npx convex env set AUTH_GOOGLE_CLIENT_ID unset
npx convex env set AUTH_GOOGLE_CLIENT_SECRET unset
npx convex env set ALLOWED_ORIGINS https://longidude-bruhs.localhost
```

`convex dev` may write an `AGENTS.md` and a `CLAUDE.md` here. Delete them.

To sign in for real on this computer, use the development client's ID and secret from the Bruhs project in Google Cloud. That client has to list `http://127.0.0.1:PORT/oauth/google/callback`, where `PORT` is the one in `CONVEX_SITE_URL` in `.env.local`.

## Where it's live

The live backend is [`rare-capybara-133`](https://dashboard.convex.dev/t/left/bruhs-api/rare-capybara-133), the deployment called `accounts` in the Convex project `bruhs-api`. Outside's backend is in the same project and is its default.

**Never run `convex deploy` here by hand.** Without a deploy key it goes to the project's default, whatever `CONVEX_DEPLOYMENT` says, and would put this code over Outside's live backend. `apps/longidude/scripts/vercel-build.sh` does the deploying, on a push to `main`, and stops if its key is for any other backend.

That key is `CONVEX_DEPLOY_KEY` in the Vercel project `bruhs-longidude`, for Production only. To make a new one, run this here and paste what it prints into Vercel:

```bash
npx convex deployment token create longidude-vercel --deployment left:bruhs-api:accounts
```

Settings and data need the deployment named every time:

```bash
npx convex env list --names-only --deployment left:bruhs-api:accounts
npx convex data users --deployment left:bruhs-api:accounts
```

It needs `AUTH_GOOGLE_CLIENT_ID` and `AUTH_GOOGLE_CLIENT_SECRET`, from the live client in Google Cloud. `ALLOWED_ORIGINS` isn't set there, so only `https://bruhs.io` can be signed in from.

## accounts.bruhs.dev

Google sends people back to `https://accounts.bruhs.dev/oauth/google/callback`, because Google shows our name only for addresses we own. Two things make that work, and `tests/address.test.ts` checks that they name the same backend:

- `domain/vercel.json` passes that one path on to the live backend, and sends `/` to the privacy page. It is the Vercel project `bruhs-accounts`, which isn't connected to Git. After a change, run `npx vercel deploy --prod --project bruhs-accounts --scope bnle` in `domain/`.
- `patches/@convex-dev__auth@2.1.0.patch`, at the top of the repo, has the library give Google that address when it runs on the live backend.

## When the sign-in library is updated

`@convex-dev/auth` is pinned to an exact version. Before raising it:

1. Read what changed about `users`, sessions and Google. The version is in `apps/longidude/package.json` too, and both have to be the same.
2. Make the patch again for the new version: `pnpm patch @convex-dev/auth@VERSION`, change the `callbackUrl` line in `dist/lib/oauth/dbHelpers.js` the same way, then `pnpm patch-commit`. If the library can be told the address by then, drop the patch.
3. Run `pnpm check:accounts` and `pnpm check:longidude`. One of the game's tests fails if the library has moved where a browser keeps its session.
4. Sign in on a computer and a phone.
