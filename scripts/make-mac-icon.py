#!/usr/bin/env python3
"""Wrap the square BookletMaker artwork in the macOS icon grid (824×824 tile on 1024)."""
import sys

src_path, dst_path = sys.argv[1], sys.argv[2]
src = open(src_path).read()

cut = src.index("</defs>") + len("</defs>")
head, body = src[:cut], src[cut:src.rindex("</svg>")].strip()

tile_defs = """
    <clipPath id="tileClip">
      <rect x="100" y="100" width="824" height="824" rx="185"/>
    </clipPath>
    <filter id="tileShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="16" flood-color="#05070F" flood-opacity="0.45"/>
    </filter>
  """
head = head.replace("  </defs>", tile_defs + "  </defs>")

open(dst_path, "w").write(
    head
    + """
  <rect x="100" y="100" width="824" height="824" rx="185" fill="#05070F" opacity="0.55" filter="url(#tileShadow)"/>
  <g clip-path="url(#tileClip)">
    <g transform="translate(100 100) scale(0.8046875)">
"""
    + body
    + """
    </g>
    <rect x="100.5" y="100.5" width="823" height="823" rx="184.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="1.6"/>
  </g>
</svg>
"""
)
