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

## When the sign-in library is updated

`@convex-dev/auth` is pinned to an exact version. Before raising it:

1. Read what changed about `users`, sessions and Google. The version is in `apps/longidude/package.json` too, and both have to be the same.
2. Run `pnpm check:accounts` and `pnpm check:longidude`. One of the game's tests fails if the library has moved where a browser keeps its session.
3. Sign in on a computer and a phone.
