#!/usr/bin/env bash
set -euo pipefail

# Keep original artwork intact; publish smaller local WebP derivatives.
# 1600px is sufficient for full-width desktop/mobile hero rendering.
cwebp -quiet -q 84 -m 6 -resize 1600 0 assets/santshreshtha-hero.webp -o assets/santshreshtha-hero-fast.webp
cwebp -quiet -q 84 -m 6 -resize 1600 0 assets/tukaramgatha-hero.png -o assets/tukaramgatha-hero-fast.webp

echo "Optimized local hero assets:"
du -h assets/santshreshtha-hero.webp assets/santshreshtha-hero-fast.webp assets/tukaramgatha-hero.png assets/tukaramgatha-hero-fast.webp
