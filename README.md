# CYBIT

**On this Mac run `npm run preview` from the repository.** Open [the local app](http://127.0.0.1:3117/) and use [the numbered review checklist](CHECKPOINTS.md).

The application is under development. The implementation contract is CYBIT_MASTER_PROMPT.md with visual amendments in VISUAL_CORRECTION.md. See TEST_RESULTS.md before relying on any workflow.

## Local setup

Use Node 24.24.0 and npm. Install with `npm ci`. On a new machine copy .env.example to .env, set a random hexadecimal POSTGRES_PASSWORD, substitute the same value in DATABASE_URL and generate a separate PAYLOAD_SECRET with `openssl rand -hex 40`. Keep SITE_URL at http://127.0.0.1:3117. Never overwrite an existing .env.

Run `docker compose up -d db`, wait for `docker compose exec db pg_isready -U cybit`, then run `npm run payload migrate` and `npm run dev`. For a production-mode local run, stop dev and run `npm run build && npm start`. Visit [CYBIT](http://127.0.0.1:3117), [Studio](http://127.0.0.1:3117/admin) or [client login](http://127.0.0.1:3117/portal/login). Read scripts/bootstrap.ts for the bootstrap prerequisites and DEPLOYMENT.md for the current host's local cluster override. No production credentials are included.

## Verification

Run `sh scripts/local-checks.sh` with the server running and Chrome installed. Run `npm run build` separately. On a fresh machine install Playwright's recorder with `npx playwright install ffmpeg`. Use a disposable verification database only. Never run fixtures against a customer database.
