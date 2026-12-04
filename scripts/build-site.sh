#!/usr/bin/env bash
# Arma el sitio estático en _site/ (lo usa GitHub Pages).
# Conserva las mismas rutas que index.html espera (node_modules/...),
# pero copia solo lo necesario: Reveal.js y las fuentes latinas.
set -euo pipefail

cd "$(dirname "$0")/.."
OUT=_site

rm -rf "$OUT"
mkdir -p "$OUT"

cp index.html slides.md "$OUT"/
cp -r css js assets "$OUT"/

# Reveal.js
mkdir -p "$OUT/node_modules/reveal.js"
cp -r node_modules/reveal.js/dist "$OUT/node_modules/reveal.js/"

# Fuentes: solo el subconjunto latino
for font in inter space-grotesk jetbrains-mono; do
  src="node_modules/@fontsource/$font"
  dst="$OUT/node_modules/@fontsource/$font"
  mkdir -p "$dst/files"
  cp "$src"/latin-*.css "$dst"/
  cp "$src"/files/*-latin-*.woff* "$dst/files/"
done

# Sin procesamiento Jekyll
touch "$OUT/.nojekyll"

echo "Sitio listo en $OUT/ ($(du -sh "$OUT" | cut -f1))"
