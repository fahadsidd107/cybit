#!/bin/sh
set -eu
set -a
. ./.env
if [ -f .env.local ]; then . ./.env.local; fi
set +a
npm run check
npm run lint
npm test
npm run integration
npm run e2e
node scripts/signature.cjs
node scripts/public-smoke.mjs
node scripts/visual-audit.mjs
node scripts/labs.mjs
