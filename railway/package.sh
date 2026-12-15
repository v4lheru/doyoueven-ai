#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
npm run build
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
cp railway/Caddyfile railway/Dockerfile railway/railway.json "$stage/"
cp -R dist "$stage/"
out="$PWD/../DYE-Railway.zip"
(cd "$stage" && zip -qr site.zip Caddyfile Dockerfile railway.json dist -x '*/.*' '*.env*' '*.map')
mv "$stage/site.zip" "$out"
