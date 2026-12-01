#!/usr/bin/env bash
# Regenerate every BookletMaker icon asset from the vector source.
#
#   marketing/src/assets/bookletmaker-icon.svg  full-bleed square (iOS / iPadOS / App Store)
# The rounded macOS tile is derived from it by scripts/make-mac-icon.py.
#
# Outputs: AppIcon.appiconset PNGs, BookletMaker.icns, marketing brand PNG.
# Requires: rsvg-convert (librsvg), magick (ImageMagick), iconutil (Xcode CLT).
set -euo pipefail
cd "$(dirname "$0")/.."

SRC="marketing/src/assets"
ICONSET="BookletMakerApp/Assets.xcassets/AppIcon.appiconset"
ICNS="BookletMakerApp/BookletMaker.icns"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

for tool in rsvg-convert magick iconutil; do
  command -v "$tool" >/dev/null || { echo "missing: $tool" >&2; exit 1; }
done

rsvg-convert -w 2048 -h 2048 "$SRC/bookletmaker-icon.svg" -o "$WORK/ios-master.png"
python3 scripts/make-mac-icon.py "$SRC/bookletmaker-icon.svg" "$WORK/mac.svg"
rsvg-convert -w 2048 -h 2048 "$WORK/mac.svg" -o "$WORK/mac-master.png"

emit() { # emit <master> <px> <file> <alpha:24|32>
  magick "$1" -filter Lanczos -resize "${2}x${2}" -strip "png$4:$3"
}

# iPad / iPhone / App Store (full-bleed)
while read -r px name; do
  emit "$WORK/ios-master.png" "$px" "$ICONSET/$name" 24
done <<'SIZES'
20 icon_20x20@1x.png
40 icon_20x20@2x.png
60 icon_20x20@3x.png
29 icon_29x29@1x.png
58 icon_29x29@2x.png
87 icon_29x29@3x.png
40 icon_40x40@1x.png
80 icon_40x40@2x.png
120 icon_40x40@3x.png
120 icon_60x60@2x.png
180 icon_60x60@3x.png
76 icon_76x76@1x.png
152 icon_76x76@2x.png
167 icon_83.5x83.5@2x.png
1024 icon_ios-marketing-1024x1024@1x.png
SIZES

# macOS (rounded tile)
while read -r px name; do
  emit "$WORK/mac-master.png" "$px" "$ICONSET/$name" 32
done <<'SIZES'
16 icon_16x16@1x.png
32 icon_16x16@2x.png
32 icon_32x32@1x.png
64 icon_32x32@2x.png
128 icon_128x128@1x.png
256 icon_128x128@2x.png
256 icon_256x256@1x.png
512 icon_256x256@2x.png
512 icon_512x512@1x.png
1024 icon_512x512@2x.png
SIZES

# Bundle icon for CFBundleIconFile
mkdir "$WORK/AppIcon.iconset"
while read -r px name; do
  emit "$WORK/mac-master.png" "$px" "$WORK/AppIcon.iconset/$name" 32
done <<'SIZES'
16 icon_16x16.png
32 icon_16x16@2x.png
32 icon_32x32.png
64 icon_32x32@2x.png
128 icon_128x128.png
256 icon_128x128@2x.png
256 icon_256x256.png
512 icon_256x256@2x.png
512 icon_512x512.png
1024 icon_512x512@2x.png
SIZES
iconutil -c icns "$WORK/AppIcon.iconset" -o "$ICNS"

# Brand mark used by the marketing banners and App Store posters
emit "$WORK/ios-master.png" 1024 "$SRC/bookletmaker-icon.png" 24

echo "icons written: $ICONSET, $ICNS, $SRC/bookletmaker-icon.png"
