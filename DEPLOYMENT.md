# Local operations

The usual database uses the Compose volume and 127.0.0.1 port 55437. Docker stopped responding on December 16. The verification cluster is isolated under private/pg17, served by Homebrew PostgreSQL 17 on 55438. .env.local selects that cluster. No data was copied from Docker. Next loads .env.local automatically. Before running Payload CLI, integration, bootstrap or E2E on this host use this in the repository root.

```sh
export PATH="/opt/homebrew/opt/postgresql@17/bin:$PATH"
set -a
source .env.local
set +a
pg_isready -h 127.0.0.1 -p 55438
# If stopped
pg_ctl -D "$PWD/private/pg17" -o "-h 127.0.0.1 -p 55438 -k $PWD/private" -l "$PWD/private/pg17.log" start
```

This host used the Node 24.24.0 binary in /tmp/cybit-tools/node_modules/.bin during verification. Use a persistent version manager for normal development. To return to Docker after it recovers, stop the test server, stop the local cluster with pg_ctl, move .env.local aside and unset DATABASE_URL in the shell. Check the target database before migrating.

Run `npm run payload generate:types`, `npm run payload generate:importmap`, and `npm run payload migrate:create name` after schema changes. Review SQL before applying. For a database backup use `pg_dump -Fc "$DATABASE_URL" -f private/backup.dump`. Restore to a new empty isolated database with `pg_restore --exit-on-error -d "$RESTORE_DATABASE_URL" private/backup.dump`. Back up private PDFs and public media separately. Encrypt and restrict access to backups.

No provider has been chosen. Before any authorized release verify commercial terms, persistent private storage, email and job credentials, TLS termination, exact trusted origins, DNS ownership, restore drills, monitoring and reviewed disclosures. Do not expose the verification cluster.
