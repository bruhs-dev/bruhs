#!/bin/sh
# Vercel build. Production deploys the accounts backend (apps/accounts) first, so it understands whatever
# the page is about to send it. Previews only build the page.
set -eu

if [ "${VERCEL_ENV:-}" = "production" ]; then
  # The backend shares its Convex project with Outside's (apps/api). Without a key of its own, or with the
  # wrong one, `convex deploy` would put this code over Outside's live backend.
  case "${CONVEX_DEPLOY_KEY:-}" in
    "prod:rare-capybara-133|"*) ;;
    *)
      echo "CONVEX_DEPLOY_KEY for Production in the bruhs-longidude Vercel project is missing, or isn't for the accounts backend (rare-capybara-133)." >&2
      echo "apps/accounts/README.md says how to make one." >&2
      exit 1
      ;;
  esac
  # Vercel doesn't wait for GitHub CI, so the backend's own checks run here: a failing test must
  # never reach production.
  pnpm --filter bruhs-accounts check
  pnpm --filter bruhs-accounts exec convex deploy
fi

pnpm run build
