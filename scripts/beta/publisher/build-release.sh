#!/usr/bin/env bash
# Compiles the API at the commits runkay-platform points to and leaves a release ready to publish.
#
#   build-release.sh <runkay-backend clone> <release folder> [platform commit, default origin/main]
#
# Writes release.tar.gz and release.json in the release folder (a clone of the private repository
# runkay-releases). Committing and pushing them there is what publishes: see docs/operations/deployment.md.
# It works in a temporary folder and does not touch the checkouts. Needs no secret.
set -euo pipefail
ROOT="$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
BACKEND="${1:?runkay-backend clone missing}"
OUT="$(cd "${2:?release folder missing}" && pwd)"
PLATFORM="$(git -C "$ROOT" rev-parse --verify "${3:-origin/main}^{commit}")"
PIN="$(git -C "$ROOT" ls-tree "$PLATFORM" runkay-backend | awk '{print $3}')"
git -C "$BACKEND" cat-file -e "$PIN^{commit}" || { echo "Fetch runkay-backend first: $PIN is missing." >&2; exit 1; }

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
mkdir -p "$WORK/src/runkay-backend" "$WORK/release/compiled"
git -C "$ROOT" archive "$PLATFORM" | tar x -C "$WORK/src"
git -C "$BACKEND" archive "$PIN" | tar x -C "$WORK/src/runkay-backend"

cd "$WORK/src"
export TURBO_TELEMETRY_DISABLED=1
npm ci --no-audit --no-fund >/dev/null
npx turbo run build --filter=runkay-backend
npx turbo prune runkay-backend --docker >/dev/null

mkdir -p "$WORK/release/workspace/scripts"
cp -r out/json/. .npmrc "$WORK/release/workspace/"
cp scripts/build-shared-packages.mjs "$WORK/release/workspace/scripts/"
cp -r runkay-backend/dist "$WORK/release/compiled/backend"
cp -r packages/rules/dist "$WORK/release/compiled/rules"
# Images kept in the private release folder (logos and covers of brands, covers of events): the API
# loads them when it starts.
for images in brand-images event-covers; do
    if [[ -d "$OUT/$images" ]]; then
        cp -r "$OUT/$images" "$WORK/release/compiled/backend/$images"
    fi
done
cp "$ROOT/scripts/beta/publisher/Dockerfile" "$WORK/release/"

tar -C "$WORK/release" -czf "$OUT/release.tar.gz" .
printf '{"platform":"%s","backend":"%s","sha256":"%s"}\n' \
    "$PLATFORM" "$PIN" "$(sha256sum "$OUT/release.tar.gz" | cut -d' ' -f1)" > "$OUT/release.json"
echo "Release ready: platform ${PLATFORM:0:7}, backend ${PIN:0:7}, $(du -h "$OUT/release.tar.gz" | cut -f1)."
