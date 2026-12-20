# Development progress

**Checkpoint 01 is runnable and paused for founder review.** Start with [CHECKPOINTS.md](CHECKPOINTS.md). All eight listed checks passed. The full platform is incomplete.

The earlier portal JSX, font import and build failures were resolved. The revised Core displays six layers, wireframe internals and additional control clearance. The ticker no longer overlaps chat and resumes while its play button retains focus. [TEST_RESULTS.md](TEST_RESULTS.md) records the verified scope and [MASTER_CHECKLIST.md](MASTER_CHECKLIST.md) tracks remaining tasks.

The site uses Next.js, Payload and the existing local PostgreSQL 17 cluster. See DEPLOYMENT.md for the Docker alternative. The current local preview uses .env.local. No production service is configured. Studio and client test users were temporary. First-time account onboarding, full publishing controls, CRM and proposal workflows, portal and hiring coverage, notifications, security remediation and deployment readiness remain open.

**Next action after review** — address feedback by checkpoint number, then start Checkpoint 02 with 02.007, secure first administrator bootstrap and a repeatable, isolated Studio and portal walkthrough. Stop at each runnable checkpoint for review. Do not mark an entire phase done from a single smoke test.
