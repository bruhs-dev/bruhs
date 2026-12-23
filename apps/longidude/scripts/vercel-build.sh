#!/bin/sh
# Vercel build. Production deploys the accounts backend (apps/accounts) first, so it understands whatever
# the page is about to send it. Previews only build the page.
set -eu

if [ "${VERCEL_ENV:-}" = "production" ]; then
  if [ -z "${CONVEX_DEPLOY_KEY:-}" ]; then
    echo "CONVEX_DEPLOY_KEY is not set for Production in the bruhs-longidude Vercel project, so the accounts backend can't deploy." >&2
    echo "apps/accounts/README.md says how to make one." >&2
    exit 1
  fi
  # Vercel doesn't wait for GitHub CI, so the backend's own checks run here: a failing test must
  # never reach production.
  pnpm --filter bruhs-accounts check
  pnpm --filter bruhs-accounts exec convex deploy
fi

pnpm run build
