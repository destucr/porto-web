#!/usr/bin/env bash
# Build and deploy to Cloudflare from the terminal, tagging the Worker version
# with the git commit so `npx wrangler deployments list` shows what went out.
set -euo pipefail
cd "$(dirname "$0")/.."

commit=$(git rev-parse --short HEAD)
subject=$(git log -1 --format=%s | cut -c1-100)
if [ -n "$(git status --porcelain)" ]; then
  commit="$commit-dirty"
  echo "Warning: uncommitted changes; deploying as $commit"
fi

npm run build:cloudflare

out=$(npx wrangler versions upload --tag "$commit" --message "$subject" 2>&1 | tee /dev/stderr)
version_id=$(printf '%s\n' "$out" | grep -oE 'Worker Version ID: [0-9a-f-]+' | awk '{print $4}')
if [ -z "$version_id" ]; then
  echo "Could not read the Worker Version ID from the upload output" >&2
  exit 1
fi

npx wrangler versions deploy "$version_id@100%" --message "$commit $subject" --yes

echo
echo "Deployed $commit. Check: curl -s https://destucikal.site/version.json"
