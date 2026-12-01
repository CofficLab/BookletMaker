#!/usr/bin/env bash
# Render the README banners with headless Google Chrome.
#
#   1400 × 700 @2× → docs/readme-preview-en.webp / docs/readme-preview-zh.webp
set -euo pipefail
cd "$(dirname "$0")"

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
if [[ ! -x "$CHROME" ]]; then
  echo "Google Chrome not found at: $CHROME" >&2
  exit 1
fi

PROFILE="$(mktemp -d)"
PNGDIR="$(mktemp -d)"
trap 'rm -rf "$PROFILE" "$PNGDIR"' EXIT

mkdir -p ../docs

# Chrome can only capture PNG; transcode to WebP for README embedding.
to_webp() {
  if command -v cwebp >/dev/null 2>&1; then
    cwebp -quiet -q 90 -m 6 -metadata none "$1" -o "$2"
  else
    sips -s format webp -s formatOptions 90 "$1" --out "$2" >/dev/null
  fi
}

for lang in en zh; do
  png="$PNGDIR/readme-preview-$lang.png"
  "$CHROME" \
    --headless=new --disable-gpu --hide-scrollbars \
    --user-data-dir="$PROFILE" --no-first-run --no-default-browser-check \
    --force-device-scale-factor=2 \
    --window-size=1400,700 \
    --virtual-time-budget=4000 \
    --screenshot="$png" \
    "file://$PWD/../src/readme/$lang.html" >/dev/null 2>&1
  to_webp "$png" "../docs/readme-preview-$lang.webp"
  echo "  docs/readme-preview-$lang.webp"
done

echo "Done."
