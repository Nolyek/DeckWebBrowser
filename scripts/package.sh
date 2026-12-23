#!/usr/bin/env bash
# Packs a finished build into out/WebBrowserPlus.zip, laid out the way Decky installs it.
# The zip has to share the plugin's name, or Decky won't notice it's replacing an older copy.
set -euo pipefail
cd "$(dirname "$0")/.."
name=$(node -p 'require("./plugin.json").name')
test -f dist/index.js || { echo "dist/index.js is missing: run the build first" >&2; exit 1; }
rm -rf out && mkdir -p "out/$name/dist"
cp dist/index.js "out/$name/dist/"
find dist -mindepth 1 -maxdepth 1 ! -name index.js -exec cp -r {} "out/$name/dist/" \;
cp main.py plugin.json package.json README.md CHANGELOG.md LICENSE decky_plugin.pyi "out/$name/"
cp defaults/client.js "out/$name/"
cp -r LICENSES "out/$name/"
(cd out && zip -qr "$name.zip" "$name")
echo "out/$name.zip"
