#!/bin/bash
set -e
cd "$(dirname "$0")"
V=$(date +%s)
printf "export const BUILD = '%s';\n" "$V" > src/build-info.js
npx esbuild src/main.js --bundle --format=iife --target=es2020 --minify --sourcemap --outfile=game.js
npx esbuild src/modelpreview.js --bundle --format=iife --target=es2020 --outfile=preview.js
sed -i -E "s|src=\"game\.js(\?v=[0-9]+)?\"|src=\"game.js?v=$V\"|" index.html
sed -i -E "s|href=\"style\.css(\?v=[0-9]+)?\"|href=\"style.css?v=$V\"|" index.html
sed -i -E "s|src=\"preview\.js(\?v=[0-9]+)?\"|src=\"preview.js?v=$V\"|" models.html
echo "build $V"
