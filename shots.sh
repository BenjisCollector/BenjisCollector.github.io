#!/bin/bash
# Refreshes the preview images: each product's demo card on its own. Needs the pages served on localhost:8831.
cd "$(dirname "$0")"; T="${TMPDIR:-/tmp}"; C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
F="suyula khitm zahma countersign stopbuying golive"
for f in $F; do
  sed 's#</head>#<style>.first,section:not(.wide),.wide~.wide,.back,footer{display:none!important}main{padding:0;height:750px;display:grid;align-items:center}section{margin:0 auto!important}</style></head>#' $f.html > _shot-$f.html
  "$C" --headless=new --user-data-dir="$T/pp-$f" --hide-scrollbars --force-prefers-reduced-motion --window-size=1200,750 --virtual-time-budget=6000 --screenshot="$T/$f.png" "http://localhost:8831/_shot-$f.html" >/dev/null 2>&1 &
done
wait
for f in $F; do sips -s format jpeg -s formatOptions 82 "$T/$f.png" --out "img/$f.jpg" >/dev/null; rm _shot-$f.html; done
