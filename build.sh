#!/bin/sh
# Builds the site into dist/. Needs Node.
set -e
cd "$(dirname "$0")"
[ -d build/node_modules ] || (cd build && npm ci --no-audit --no-fund)
rm -rf dist && cp -r site dist && touch dist/.nojekyll
(cd build && npx esbuild account.src.js --bundle --minify --format=iife --target=es2020 --outfile=../dist/account.js --log-level=warning)
for f in dist/*.js; do node --check "$f"; done
node -e "const fs=require('fs');for(const m of fs.readFileSync('dist/index.html','utf8').matchAll(/(?:src|href)=\"([\w.-]+\.(?:js|css|svg))\"/g))if(!fs.existsSync('dist/'+m[1]))throw Error('missing file: '+m[1])"
