#!/bin/sh
# Vercel's ignored build step: exit 0 skips the deploy, 1 builds it, and anything else fails it.
# Skip only when nothing the game is built from changed since the last deploy. When in doubt, build:
# Vercel's shallow clone can miss the last deployed commit, and git diff on a missing one exits 128.
prev=${VERCEL_GIT_PREVIOUS_SHA:-}
if [ -z "$prev" ] || ! git cat-file -e "$prev^{commit}" 2>/dev/null; then
  echo "The last deployed commit isn't in this clone; building."
  exit 1
fi
if [ "$(git rev-parse "$prev")" = "$(git rev-parse HEAD)" ]; then
  echo "This commit is already live, so somebody has asked for it again, such as after changing a setting; building."
  exit 1
fi
git diff --quiet "$prev" HEAD -- . ../accounts ../../packages/ui ../../patches \
  ../../pnpm-lock.yaml ../../package.json ../../pnpm-workspace.yaml ../../turbo.json
status=$?
[ "$status" -le 1 ] && exit "$status"
echo "git diff failed ($status); building."
exit 1
