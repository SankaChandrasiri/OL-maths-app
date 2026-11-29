#!/bin/sh
# Rebuild the 3D library bundle after updating three.js
npx esbuild tools/three-entry.js --bundle --format=esm --minify --target=es2019 --outfile=vendor/three/three.bundle.mjs
cp node_modules/three/LICENSE vendor/three/LICENSE.txt
