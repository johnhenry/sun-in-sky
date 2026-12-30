#!/usr/bin/env bash
# Build here and publish dist/ to the Cellar Pages project "sun-in-sky" (https://sun-in-sky.johnhenry.me).
# The deploy tool and its key live on trycooy, which serves production: build locally, upload only.
# Override the SSH target with DEPLOY_HOST.
set -euo pipefail
cd "$(dirname "$0")"
[[ -z $(git status --porcelain) ]] || { echo "deploy.sh: commit your changes first" >&2; exit 1; }
host=${DEPLOY_HOST:-christopher@trycooy.local}
sha=$(git rev-parse HEAD)
npm ci
npm run build
remote=$(ssh "$host" 'mktemp -d')
trap 'ssh "$host" "rm -rf $(printf %q "$remote")"' EXIT
COPYFILE_DISABLE=1 tar --no-xattrs -C dist -cf - . | ssh "$host" "tar -C $(printf %q "$remote") -xf -"
ssh "$host" "~/.local/bin/cellar-pages-deploy sun-in-sky $(printf %q "$remote") --commit $sha"
