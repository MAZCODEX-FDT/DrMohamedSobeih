#!/usr/bin/env bash
# Build the static GitHub Pages preview of the public site.
# Requires a running Laravel app (default http://127.0.0.1:8000) with seeded content.
set -euo pipefail

APP_URL="${APP_URL_FOR_SNAPSHOT:-http://127.0.0.1:8000}"
OUT="dist-static"

npx vite build --config vite.static.config.ts

# Inertia asset version, needed to request JSON page data.
VERSION=$(curl -s "$APP_URL/en" | grep -o 'data-page="[^"]*"' | sed 's/&quot;/"/g' | grep -o '"version":"[^"]*"' | cut -d'"' -f4 || true)

URLS=$(curl -s "$APP_URL/sitemap.xml" | grep -o '<loc>[^<]*</loc>' | sed -e 's#<loc>##' -e 's#</loc>##' -e "s#^https\?://[^/]*##")

for path in $URLS; do
    mkdir -p "$OUT/data$(dirname "$path")" "$OUT$path"
    curl -sf -H 'X-Inertia: true' -H "X-Inertia-Version: $VERSION" -H 'X-Requested-With: XMLHttpRequest' \
        "$APP_URL$path" -o "$OUT/data$path.json"
    cp "$OUT/index.html" "$OUT$path/index.html"
    echo "snapshot $path"
done

cp -r public/images "$OUT/images"
cp "$OUT/index.html" "$OUT/404.html"
touch "$OUT/.nojekyll"
echo "Static preview ready in $OUT/"
