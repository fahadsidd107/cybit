#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
export PATH="${NVM_DIR:-$HOME/.nvm}/versions/node/v$(cat .nvmrc)/bin:$PATH"
set -a
source .env
if [[ -f .env.local ]]; then source .env.local; fi
set +a
case "$DATABASE_URL" in
 *@127.0.0.1:5543[78]/cybit) ;;
 *) echo 'Only local CYBIT databases are allowed.' >&2; exit 1 ;;
esac
read -r -p 'Studio email: ' ADMIN_EMAIL
read -r -s -p 'New password (at least 16 characters): ' ADMIN_PASSWORD
printf '\n'
read -r -s -p 'Repeat password: ' confirmation
printf '\n'
[[ "$confirmation" == "$ADMIN_PASSWORD" ]] || { echo 'Passwords differ.' >&2; exit 1; }
export ADMIN_EMAIL ADMIN_PASSWORD
exec node --import tsx scripts/bootstrap.ts
