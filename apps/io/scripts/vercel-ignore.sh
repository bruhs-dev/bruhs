#!/bin/sh
# Skip deploy only when neither the hub, any game, accounts, theme, nor root workspace config changed.
prev=${VERCEL_GIT_PREVIOUS_SHA:-}
if [ -z "$prev" ] || ! git cat-file -e "$prev^{commit}" 2>/dev/null; then
  echo "The last deployed commit isn't in this clone; building."
  exit 1
fi
if [ "$(git rev-parse "$prev")" = "$(git rev-parse HEAD)" ]; then
  echo "This commit is already live; building."
  exit 1
fi
git diff --quiet "$prev" HEAD -- . ../longidude ../orchard ../rollcall ../accounts ../../packages/ui ../../patches \
  ../../pnpm-lock.yaml ../../package.json ../../pnpm-workspace.yaml ../../turbo.json
status=$?
[ "$status" -le 1 ] && exit "$status"
echo "git diff failed ($status); building."
exit 1
