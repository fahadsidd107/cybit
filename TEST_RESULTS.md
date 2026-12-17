# Verification log

## 15 December 2026

Initial audit found the contract only. The copy in Downloads and project file matched with cmp. The supplied attachment was Markdown. Docker Compose started PostgreSQL 17.12 and Payload applied the initial migration. Generated types and Studio import map succeeded. Vitest passed five unit tests. scripts/integration.ts passed staff login, public lead denial, direct client project denial and draft to published visibility. See LAB_RESULTS.md and SIGNATURE_RESULTS.md for limited development runs. Early homepage captures preceded hydration. A missing font import caused 500 responses and was corrected to index.css. First production build failed with ENOSPC and mismatched JSX on the portal. No launch.

## 16 December 2026

Docker socket did not respond within two seconds and pg_isready found no response on 55437. Preserved Docker data. Started a dedicated PostgreSQL 17.12 cluster on loopback 55438. Both migrations applied. Payload type generation passed. Repeated integration checks passed. Five Vitest tests passed. Typecheck and ESLint caught incomplete CoreScene syntax during editing. Portal closing tags were repaired. See subsequent runs below.
