#!/bin/sh
# Vercel build for bruhs.io. Production deploys apps/accounts first, then builds the hub + every game into dist/.
set -eu

if [ "${VERCEL_ENV:-}" = "production" ]; then
  case "${CONVEX_DEPLOY_KEY:-}" in
    "prod:rare-capybara-133|"*) ;;
    *)
      echo "CONVEX_DEPLOY_KEY for Production in the bruhs.io Vercel project is missing, or isn't for the accounts backend (rare-capybara-133)." >&2
      echo "apps/accounts/README.md says how to make one." >&2
      exit 1
      ;;
  esac
  pnpm --filter bruhs-accounts check
  pnpm --filter bruhs-accounts exec convex deploy
fi

pnpm run build:all
