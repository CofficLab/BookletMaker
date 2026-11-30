#!/usr/bin/env bash
# Render the README banners with headless Google Chrome.
#
#   1400 × 700 @2× → docs/readme-preview-en.png / docs/readme-preview-zh.png
set -euo pipefail
cd "$(dirname "$0")"

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
if [[ ! -x "$CHROME" ]]; then
  echo "Google Chrome not found at: $CHROME" >&2
  exit 1
fi

PROFILE="$(mktemp -d)"
trap 'rm -rf "$PROFILE"' EXIT

mkdir -p ../docs

for lang in en zh; do
  "$CHROME" \
    --headless=new --disable-gpu --hide-scrollbars \
    --user-data-dir="$PROFILE" --no-first-run --no-default-browser-check \
    --force-device-scale-factor=2 \
    --window-size=1400,700 \
    --virtual-time-budget=4000 \
    --screenshot="../docs/readme-preview-$lang.png" \
    "file://$PWD/../src/readme/$lang.html" >/dev/null 2>&1
  echo "  docs/readme-preview-$lang.png"
done

echo "Done."
