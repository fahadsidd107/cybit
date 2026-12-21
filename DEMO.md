# CYBIT friends preview

GitHub `main` is the production branch for the personal Vercel project `cybit-limited`. Every successful native production build updates the same project alias. Other branches get isolated previews. The remote repository was already public. A push adds public code, documentation, commit metadata and fictional screenshots to GitHub. The existing full app and history include personal links. The demo removes them from the served website only. Never publish the repository as a static directory.

## Run locally

From the repository root with Node 24.24.0 and the npm lockfile, run `npm ci` on a fresh checkout, then `npm run build:demo && npm run preview:demo`. Open http://127.0.0.1:3121 and use a second terminal for `npm run test:demo` with Chrome installed. The separate full application uses `npm run preview` at http://127.0.0.1:3117 with local PostgreSQL. Never use that command on Vercel.

## Publication boundary

Only .demo-build/out is hosted. The Next.js 16 webpack production export uses a generated source tree, fixed settings, empty CMS responses and five sample pages. No environment variables, functions, database, external AI, uploads, mail, payment or scheduling services are required. The host may log visits. Noindex is advisory. Anyone with the URL can view and copy the samples.

- Public routes include /, /services, /solutions, /industries, /technologies, /work and catalogue details, /labs and twelve /labs/cybit-* products, /about, /team, /process, /engagement-models, /pricing, /project-estimator, /solution-finder, /digital-assessment, /insights, /faq, /search, /status, /privacy-policy, /cookie-policy, /terms-of-service and /legal.
- /contact, /start-project, /careers, /book-meeting and /website-review use fixed fictional scenarios and a local acknowledgement. Sample prices are illustrative. Lab changes and preferences can use browser storage. Use invented details only.
- /admin, /portal, /api and /files are absent. No live CMS, real leads, applications, private PDFs or checkout. Recheck the allowlist and rendered output whenever updating source. The build stops on unmatched overrides or forbidden output.
- The stable URL is https://cybit-limited.vercel.app/. Preview URLs vary by branch. Use only the default project .vercel.app alias for friends. No domain registration, paid services or promotion.

## Native Git deployment

1. Push with `git push origin main`. Compare `git rev-parse main` with `git ls-remote origin refs/heads/main`. GitHub Actions checks code independently. No deploy job or Vercel token is needed.
2. In Vercel Hobby choose Add New → Project → Import Git Repository → fahadsidd107/cybit. Set Project Name to cybit-limited, Framework Preset Other, root ./, Node 24.x, install npm ci, build npm run build:demo and output .demo-build/out. Leave all environment scopes empty. Deploy only the updated main commit.
3. Check Settings → Environments → Production → Branch Tracking is main. Keep previews protected and allow anonymous access to the production alias. Stop if a paid upgrade is required.
4. Verify the deployment source SHA, static output and assigned .vercel.app alias. Run `DEMO_URL=https://ACTUAL-ALIAS.vercel.app npm run test:demo` in a fresh session. Check headers and rejection of sample submissions. Verify the next main push updates the same alias and PRs get separate URLs.

See [Vercel Git integration](https://vercel.com/docs/git).
