#!/usr/bin/env bash
# Regenerate all the maps of Appendix 12. Usage, from the repository root:  bash tools/maps/make.sh
# Needs node (18+). The chapter lists are searched in the Chinese text: set JING to the jing repository
# (default: ../jing beside this repository). PNGs are rendered with Playwright's Chromium if it is installed.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
cd "$HERE"
[ -d node_modules ] || npm install --silent
mkdir -p ne
for f in ne_10m_rivers_lake_centerlines ne_10m_lakes ne_10m_lakes_historic ne_10m_geography_regions_polys; do
  [ -f "ne/$f.geojson" ] || curl -sSfL -o "ne/$f.geojson" "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/$f.geojson"
done
node chap.js            # chapters each place appears in (from the Chinese text)
node build_svgs.js      # Figs 1–6 and 8
node city.js            # Fig 7, Chang'an
mkdir -p "$ROOT/maps"
node build_page.js "$ROOT/maps/Luminous_Atlas.html"   # interactive atlas
node gen_md.js "$HERE/out/Appendix12-draft.md"         # draft of the appendix text (does not overwrite text/101)

# Embed the styles and write stand-alone SVGs into images/ (used by the site) and maps/
python3 - "$HERE" "$ROOT" <<'PY'
import re, sys
here, root = sys.argv[1], sys.argv[2]
css = open(f"{here}/mapcss.css", encoding="utf-8").read()
names = {"m1":"Fig1-The-Whole-Book","m2":"Fig2-Book-One-Battlefields","m3":"Fig3-The-Road-to-the-Patriarchate","m3b":"Fig4-The-Sea-Route","m4a":"Fig5-Huichang-Exodus-I","m4b":"Fig6-Huichang-Exodus-II","m6":"Fig7-Changan","m5":"Fig8-The-Capital-Region"}
for k, v in names.items():
    s = open(f"{here}/out/{k}.svg", encoding="utf-8").read()
    s = re.sub(r"(<svg[^>]*>)", lambda m: m.group(1) + "<style>" + css + "</style>", s, count=1)
    open(f"{root}/images/Appendix12-{v}.svg", "w", encoding="utf-8").write('<?xml version="1.0" encoding="UTF-8"?>\n' + s)
PY
cp "$ROOT"/images/Appendix12-*.svg "$ROOT/maps/"

# PNGs at twice the resolution, into maps/
node -e "require('playwright')" 2>/dev/null && node png.js "$ROOT/maps" || echo "playwright not found: PNGs skipped"
echo "Done. Now run python3 tools/site/build_site.py to rebuild the site."
