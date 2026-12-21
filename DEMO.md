# CYBIT friends preview

Local branch `demo` is based on the verified Labs commit on main. The remote repository was already public. A push adds public code, documentation, commit metadata and fictional screenshots to GitHub. The existing full app and history include personal links. The demo removes them from the served website only. Never publish the repository as a static directory.

## Run locally

From the repository root with Node 24.24.0 and the npm lockfile, run `npm ci` on a fresh checkout, then `npm run build:demo && npm run preview:demo`. Open http://127.0.0.1:3121 and use a second terminal for `npm run test:demo` with Chrome installed. The separate full application uses `npm run preview` at http://127.0.0.1:3117 with local PostgreSQL. Never use that command on Vercel.

## Publication boundary

Only .demo-build/out is hosted. The Next.js 16 webpack production export uses a generated source tree, fixed settings, empty CMS responses and five sample pages. No environment variables, functions, database, external AI, uploads, mail, payment or scheduling services are required. The host may log visits. Noindex is advisory. Anyone with the URL can view and copy the samples.

- Public routes include /, /services, /solutions, /industries, /technologies, /work and catalogue details, /labs and twelve /labs/cybit-* products, /about, /team, /process, /engagement-models, /pricing, /project-estimator, /solution-finder, /digital-assessment, /insights, /faq, /search, /status, /privacy-policy, /cookie-policy, /terms-of-service and /legal.
- /contact, /start-project, /careers, /book-meeting and /website-review use fixed fictional scenarios and a local acknowledgement. Sample prices are illustrative. Lab changes and preferences can use browser storage. Use invented details only.
- /admin, /portal, /api and /files are absent. No live CMS, real leads, applications, private PDFs or checkout. Recheck the allowlist and rendered output whenever updating source. The build stops on unmatched overrides or forbidden output.
- Stable and preview URLs are unassigned. Use only the default project .vercel.app alias for friends. No domain registration, paid services or promotion.

## After explicit approval only

1. Push only demo with `git push -u origin demo`. Compare `git rev-parse demo` with `git ls-remote origin refs/heads/demo` even after a timeout. Wait for GitHub CYBIT checks. The workflow validates code without deploying. Native deployments are independent of Actions.
2. In your personal Hobby scope create an empty project using `npx vercel project add cybit-friends-demo` after signing in. Use an available project name. Do not import main with automatic Next.js defaults. In Settings → Build and Deployment set root to repository root, Framework Preset Other, Node 24.x, install npm ci, build npm run build:demo and output .demo-build/out. Leave all environment scopes empty. No add-ons.
3. In Settings → Git connect GitHub, authorize only fahadsidd107/cybit and select it. Under Settings → Environments → Production → Branch Tracking select demo and save. Verify settings before deploying. If main builds first it must fail because it lacks build:demo. Never substitute npm run build. In Deployments → Create Deployment select demo if the branch needs an initial deployment. Keep other branches on Preview. Branches need the demo configuration to build safe previews. Base demo PRs on demo. Do not merge this project's hosting settings into business main.
4. Under Settings → Deployment Protection keep previews protected and allow anonymous access only to the stable production domain using standard protection where available. Stop if a paid upgrade is required. Copy the assigned .vercel.app domain from the production deployment. Compare Source SHA with GitHub and local demo, inspect static output and confirm no Functions.
5. In a signed-out browser check the exact alias without a login or bypass token. Run `DEMO_URL=https://ACTUAL-ALIAS.vercel.app npm run test:demo` without a trailing slash. Check robots and CSP headers, direct POST behavior using dummy data and no writes. On the next approved demo push verify a new SHA on that same alias and a separate preview for a PR. Record both before claiming automatic updates work.

See [Vercel Git integration](https://vercel.com/docs/git), [Hobby limits](https://vercel.com/docs/plans/hobby), [deployment protection](https://vercel.com/docs/deployment-protection) and SERVICE_AUDIT.md.
