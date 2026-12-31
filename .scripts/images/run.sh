#!/bin/sh
# Redraws every diagram (diagrams.mjs) and the home banner and share card (cards.mjs) in the style of phala.com.
# Needs Docker. From the repo root:
#   sh .scripts/images/run.sh
# helix.png and logo.svg are copies of src/assets/og/helix.png and public/home/logo.svg in the website repo;
# helix-dark.png is the same frame on the dark page (its scripts/engineered/hero-poster/capture.mjs, `og` with DARK).
set -e
W=$(mktemp -d)
cp .scripts/images/*.mjs "$W/"
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$W":/w -v "$PWD":/docs:ro -w /w \
  mcr.microsoft.com/playwright:v1.66.1-noble \
  sh -c 'npm install --silent --no-save playwright-core@1.66.1 && node render.mjs && node cards.mjs'
mv "$W/out/phala-docs-og.png" "$W"/out/docs-home-*.png images/
mv "$W"/out/*.png images/diagrams/
rm -rf "$W"
