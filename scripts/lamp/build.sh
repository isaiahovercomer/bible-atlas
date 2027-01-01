#!/usr/bin/env bash
# 打包立體街景：site/lamp/scene3d.min.js。會所模型取自 site/lampstand/models18.js、atlas18.js、donghai.js（另一版的原始檔，不改它）
set -euo pipefail
R="$(cd "$(dirname "$0")/../.." && pwd)"; W="${1:-/tmp/lamp-build}"; mkdir -p "$W"; cd "$W"; [ -d node_modules/three ] || { npm init -y >/dev/null; npm i --silent three@0.180.0 earcut pbf @mapbox/vector-tile esbuild; }
cp "$R"/scripts/lamp/{index,city,lampstand,foes,plot}.js .; for f in models18 atlas18 donghai taipei-three xinji zhongyi yonghe-audit taipei-one zhongxing-audit lequn-audit gancheng-audit fuxing-audit rende-audit taiping-audit wufeng-audit jifeng-audit dali-audit renhua-audit jungong-audit tanzi-audit fengyuan-audit dongshi-audit houli-audit shigang-audit daya-audit qingquangang-audit shengang-audit keyuan-audit shalu-audit dadu-audit wuqi-audit qingshui-audit dajia-audit yuying-audit changan-audit xingjin-audit sanguang-audit fengjia-audit; do sed -E "s#\.\./vendor/three/three\.module\.min\.js#three#; s#(\.js)\?v=[0-9]+#\1#g; s#(['\"\`])(\./)?(kai[01]\.png)#\1/lampstand/\3#g" "$R/site/lampstand/$f.js" > $f.js; done
npx esbuild index.js --bundle --minify --format=iife --global-name=LAMP3D --outfile="$R/site/lamp/scene3d.min.js"
