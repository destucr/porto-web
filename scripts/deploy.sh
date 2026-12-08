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

# A running `next dev` writes into .next while the build reads it, which ships
# a bundle with missing chunks (every page 500s). Refuse, and build from clean.
if pgrep -f "next dev" >/dev/null || pgrep -f "next-server" >/dev/null; then
  echo "Stop the dev server (next dev) before deploying." >&2
  exit 1
fi
rm -rf .next .open-next
npm run build:cloudflare

# Smoke test the built worker locally before anything is uploaded.
port=8799
npx wrangler dev --port "$port" >/tmp/porto-smoke.log 2>&1 &
smoke_pid=$!
trap 'kill $smoke_pid 2>/dev/null || true' EXIT
for _ in $(seq 1 60); do
  curl -s -o /dev/null "http://localhost:$port/" && break
  sleep 1
done
failed=0
for path in / /version.json /projects /projects/keypause /projects/linely /books /blog /contact; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:$port$path")
  echo "smoke $code $path"
  [ "$code" = "200" ] || failed=1
done
kill $smoke_pid 2>/dev/null || true
if [ "$failed" = "1" ]; then
  echo "Smoke test failed; nothing deployed. Log: /tmp/porto-smoke.log" >&2
  exit 1
fi

out=$(npx wrangler versions upload --tag "$commit" --message "$subject" 2>&1 | tee /dev/stderr)
version_id=$(printf '%s\n' "$out" | grep -oE 'Worker Version ID: [0-9a-f-]+' | awk '{print $4}')
if [ -z "$version_id" ]; then
  echo "Could not read the Worker Version ID from the upload output" >&2
  exit 1
fi

npx wrangler versions deploy "$version_id@100%" --message "$commit $subject" --yes

echo
echo "Deployed $commit. Check: curl -s https://destucikal.site/version.json"
