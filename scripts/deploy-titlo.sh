#!/usr/bin/env bash
# Server-side only. Run the reviewed script as root; never rebuild the live checkout.
set -Eeuo pipefail
umask 077
export PM2_HOME=/root/.pm2
export NODE_ENV=production
PROJECT=${TITLO_PROJECT:-/var/www/titlo_ru_usr/data/www/titlo.ru}
RELEASES=${TITLO_RELEASES:-/var/www/titlo-releases}
CHECK=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)/titlo-deploy-check.py
fail() { printf '%s\n' "$*" >&2; exit 1; }
[[ $(id -u) == 0 ]] || fail 'Only root may deploy titlo-site (PM2_HOME=/root/.pm2)'
[[ $# == 1 && $1 =~ ^[0-9a-f]{40}$ ]] || fail 'Usage: bash scripts/deploy-titlo.sh <verified full 40-character commit SHA>'
SHA=$1
for tool in flock git npm node pm2 python3 lsof; do command -v "$tool" >/dev/null || fail "Missing $tool"; done
exec 9>/run/lock/titlo-deploy.lock
flock -n 9 || fail 'Another titlo deployment is running'
[[ -f /root/.pm2/pm2.pid ]] || fail 'Existing root PM2 daemon required; do not bootstrap another daemon'
kill -0 "$(< /root/.pm2/pm2.pid)" || fail 'Root PM2 daemon is not running'
python3 "$CHECK" preflight
[[ -f "$PROJECT/.env.local" && -d "$PROJECT/public/media" ]] || fail 'Existing .env.local and shared public/media required'
# Fetch a specific commit only from the fixed production repository, without checkout/reset.
git -C "$PROJECT" fetch --no-tags https://github.com/bziksv/titlo.git "$SHA"
[[ $(git -C "$PROJECT" rev-parse --verify 'FETCH_HEAD^{commit}') == "$SHA" ]] || fail 'Fetched SHA mismatch'
mkdir -p "$RELEASES"
RELEASE=$(mktemp -d "$RELEASES/$SHA.XXXXXXXX")
chmod 755 "$RELEASES" "$RELEASE"
PROBE_PID=
PROMOTED=0
SUCCESS=0
ROLLBACK="$RELEASE/rollback.config.json"
cleanup() {
  code=$?
  trap - EXIT INT TERM
  if [[ -n "$PROBE_PID" ]]; then kill "$PROBE_PID" 2>/dev/null || true; wait "$PROBE_PID" 2>/dev/null || true; fi
  if [[ $PROMOTED == 1 && $SUCCESS != 1 ]]; then
    printf '%s\n' 'Restoring previous root PM2 configuration' >&2
    pm2 delete titlo-site || true
    if pm2 start "$ROLLBACK" --only titlo-site && wait_health 3003; then
      pm2 save || true
    else
      printf 'ROLLBACK FAILED. Inspect root PM2; snapshot: %s\n' "$ROLLBACK" >&2
    fi
    code=1
  fi
  # Retain releases and snapshot for diagnosis/rollback. No live path is removed.
  exit "$code"
}
wait_health() {
  local port=$1
  for ((attempt=0; attempt<30; attempt++)); do
    if python3 "$CHECK" health "$port" >"$RELEASE/health-$port.log" 2>&1; then return 0; fi
    sleep 1
  done
  cat "$RELEASE/health-$port.log" >&2
  return 1
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
git -C "$PROJECT" archive "$SHA" | tar -x -C "$RELEASE"
install -m 600 "$PROJECT/.env.local" "$RELEASE/.env.local"
# Versioned public assets belong to each release; only media stays shared with nginx.
# Merge no directories and copy no videos. Refuse tracked media rather than deleting it.
[[ ! -e "$RELEASE/public/media" && ! -L "$RELEASE/public/media" ]] || fail 'Release tracks public/media; resolve media ownership before deployment'
ln -s "$PROJECT/public/media" "$RELEASE/public/media"
(cd "$RELEASE" && npm ci --include=dev && npm run build && node scripts/prepare-standalone.mjs)
# Reserve an ephemeral loopback port. A bind race fails closed through probe/health checks.
PROBE_PORT=$(python3 -c 'import socket; s=socket.socket(); s.bind(("127.0.0.1",0)); print(s.getsockname()[1]); s.close()')
(cd "$RELEASE/.next/standalone" && exec env PORT="$PROBE_PORT" HOSTNAME=127.0.0.1 NODE_ENV=production node server.js) >"$RELEASE/probe.log" 2>&1 &
PROBE_PID=$!
wait_health "$PROBE_PORT"
kill -0 "$PROBE_PID" || fail 'Probe process exited'
[[ $(lsof -t -nP -iTCP:"$PROBE_PORT" -sTCP:LISTEN | sort -u) == "$PROBE_PID" ]] || fail 'Probe listener does not match the new release process'
kill "$PROBE_PID"
wait "$PROBE_PID" || true
PROBE_PID=
# Revalidate after the long build and snapshot the exact existing cwd/script/env.
python3 "$CHECK" preflight "$ROLLBACK"
PROMOTED=1
pm2 delete titlo-site
pm2 start "$RELEASE/ecosystem.config.cjs" --only titlo-site
wait_health 3003
python3 "$CHECK" preflight
pm2 save
SUCCESS=1
printf 'Deployed %s from %s (root PM2)\n' "$SHA" "$RELEASE"
