#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
version=$(cat .nvmrc)
export PATH="${NVM_DIR:-$HOME/.nvm}/versions/node/v$version/bin:/opt/homebrew/opt/postgresql@17/bin:$PATH"
if [ ! -f .env ]; then echo "Missing .env. See README.md for first-time setup." >&2; exit 1; fi
set -a
. ./.env
if [ -f .env.local ]; then . ./.env.local; fi
set +a
case "$DATABASE_URL" in
 *@127.0.0.1:55438/cybit)
   if ! pg_isready -q -h 127.0.0.1 -p 55438; then
     test -f private/pg17/PG_VERSION || { echo "Local cluster missing. See DEPLOYMENT.md." >&2; exit 1; }
     pg_ctl -D "$PWD/private/pg17" -o "-h 127.0.0.1 -p 55438 -k $PWD/private" -l "$PWD/private/pg17.log" -w start
   fi ;;
 *@127.0.0.1:55437/cybit) docker compose up -d --wait db ;;
 *) echo "Preview requires a local CYBIT database." >&2; exit 1 ;;
esac
if curl -fs --max-time 8 http://127.0.0.1:3117/ | grep -q 'CYBIT'; then
 echo "CYBIT is already running at http://127.0.0.1:3117/"
 exit 0
fi
if [ ! -x node_modules/.bin/next ]; then npm ci; fi
npm run payload migrate
npm run build
echo "Open http://127.0.0.1:3117/ after Next reports Ready. Press Ctrl+C here to stop the website."
exec node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3117
