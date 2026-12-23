#!/usr/bin/env bash
# Builds the two library files the 3D games load, so nothing comes from a CDN.
# Usage: bash build-vendor.sh <output-folder>     e.g. public/reviews/_3d/vendor
# three's npm package has no minified build (checked on 0.188.0), so this makes one.
set -euo pipefail
out=$(mkdir -p "$1" && cd "$1" && pwd)
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
cd "$tmp"
npm init -y >/dev/null
npm install --silent three@0.188.0 cannon-es@0.20.0 esbuild@0.25
cat > three-entry.js <<'JS'
export * from "three";
export { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
export { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export { clone as cloneSkinned } from "three/addons/utils/SkeletonUtils.js";
JS
npx esbuild three-entry.js --bundle --minify --format=esm --legal-comments=inline --outfile="$out/three.js"
npx esbuild node_modules/cannon-es/dist/cannon-es.js --bundle --minify --format=esm --outfile="$out/cannon.js"
{ echo "three.js 0.188.0"; cat node_modules/three/LICENSE; echo; echo "cannon-es 0.20.0"; cat node_modules/cannon-es/LICENSE; } > "$out/LICENSES.txt"
ls -l "$out"
