#!/usr/bin/env bash
# Render the App Store posters with headless Google Chrome.
#
#   mac     960 × 600  @3×  → 2880 × 1800   (Mac App Store)
#   iphone  645 × 1398 @2×  → 1290 × 2796   (iPhone 6.7")
#   vision 1920 × 1080 @2×  → 3840 × 2160   (Apple Vision Pro)
#
# Output folders (mac-<lang>/, iphone-<lang>/, vision-<lang>/) are gitignored.
set -euo pipefail
cd "$(dirname "$0")"

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
if [[ ! -x "$CHROME" ]]; then
  echo "Google Chrome not found at: $CHROME" >&2
  exit 1
fi

PROFILE="$(mktemp -d)"
trap 'rm -rf "$PROFILE"' EXIT

posters=(01-booklet 02-split 03-merge 04-themes 05-inspector)
langs=(en hans hant ja ko de fr es)

shoot() {
  local lang="$1" platform="$2" poster="$3" width="$4" height="$5" scale="$6"
  mkdir -p "$platform-$lang"
  "$CHROME" \
    --headless=new --disable-gpu --hide-scrollbars \
    --user-data-dir="$PROFILE" --no-first-run --no-default-browser-check \
    --force-device-scale-factor="$scale" \
    --window-size="$width,$height" \
    --virtual-time-budget=4000 \
    --screenshot="$platform-$lang/$poster.png" \
    "file://$PWD/../src/$lang/$platform/$poster.html" >/dev/null 2>&1
  echo "  $platform-$lang/$poster.png"
}

for lang in "${langs[@]}"; do
  echo "== $lang"
  for poster in "${posters[@]}"; do
    shoot "$lang" mac "$poster" 960 600 3
    shoot "$lang" iphone "$poster" 645 1398 2
    shoot "$lang" vision "$poster" 1920 1080 2
  done
done

echo "Done."
