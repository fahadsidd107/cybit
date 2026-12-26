# Verification log

## 15 December 2026

Initial audit found the contract only. The copy in Downloads and project file matched with cmp. The supplied attachment was Markdown. Docker Compose started PostgreSQL 17.12 and Payload applied the initial migration. Generated types and Studio import map succeeded. Vitest passed five unit tests. scripts/integration.ts passed staff login, public lead denial, direct client project denial and draft to published visibility. See LAB_RESULTS.md and SIGNATURE_RESULTS.md for limited development runs. Early homepage captures preceded hydration. A missing font import caused 500 responses and was corrected to index.css. First production build failed with ENOSPC and mismatched JSX on the portal. No launch.

## 16 December 2026

Docker socket did not respond within two seconds and pg_isready found no response on 55437. Preserved Docker data. Started a dedicated PostgreSQL 17.12 cluster on loopback 55438. Both migrations applied. Payload type generation passed. Repeated integration checks passed. Five Vitest tests passed. Typecheck and ESLint caught incomplete CoreScene syntax during editing. Portal closing tags were repaired. See subsequent runs below.

## Checkpoint 01 · local production build

- **01.1** — Ran npm run preview from a stopped database and server. Homebrew PostgreSQL 17 started, Payload migrations completed, Next 16.5.1 built and served 127.0.0.1:3117. Repeating preview detected the running app. npm run check and npm run lint passed. npm test passed 5/5. npm run integration passed three groups. Node 24.24.0 is selected from NVM. Warnings included the parent directory lockfile and unconfigured email.
- **01.2–01.3** — [Recorded Chrome run](evidence/signature/final/interaction.webm) and [counters](evidence/signature/final/checks.json) show 0 interactive currents at rest, 10 currents, 4 hot chips and 4 branches on activation, then 0 currents and 0 hot chips after exit. The board persisted on navigation. Both WebGL contexts were deliberately lost. The fallback retained interactions. Three reported a deprecated Clock and a context-loss extension warning. The recording predates the final Blueprint and clearance corrections. [Desktop](evidence/checkpoint/desktop.png), [Evolve](evidence/checkpoint/Evolve.png), [Blueprint](evidence/checkpoint/Blueprint.png) and [mobile](evidence/checkpoint/mobile.png) show the corrected build.
- **01.2** — [Visual audit](evidence/audit/results.json) covered all nine requested homepage widths without horizontal document overflow and detected moving currents on 16 additional public routes. Initial contrast measurement included empty space and neighboring content. Revised sampling used text ranges with transparent glyphs. Sampled minimum ratios in dark/light were 7.11/6.48 for the eyebrow, 4.40/5.85 for the large heading, 4.51/4.27 for the gradient and 7.55/6.62 for body text. Axe returned no violations in the tested homepage scope after fixing the browser context. This is sampled evidence only.
- **01.4** — scripts/public-smoke.mjs checked no initial audio context, explicit activation, independent controls and mute, all six quick replies, reset, close, reopen, typed repair request, keyboard escape, search, mobile menu and mobile pricing navigation. Reopening retains the previous answer, so the test now resets before selecting another topic. Duplicate tracks measured 11,175 px each. scripts/checkpoint.mjs passed immediate pause/resume and chat clearance at 1366 and 390. No console or page errors in that final run. Listening quality and multiple uninterrupted full cycles remain open.
- **01.5** — [Route check](evidence/checkpoint/routes.json) found 187/187 sitemap URLs with HTTP 200, h1 and no Next 404 fallback. The earlier stale ticker build returned 500 during catalogue updates. Rebuilding the aligned components resolved it.
- **01.6** — scripts/labs.mjs passed 24/24 integrated cases with no page exceptions. [Screenshots](evidence/labs) cover both widths. See LAB_RESULTS.md.
- **01.7–01.8** — npm run e2e passed 1/1 in 4.5 seconds. The initial PDF test lacked a same-origin header and followed a login redirect. The revised test supplies the site origin and disables redirects. A description locator was narrowed to the textarea. Verified the authenticated PDF parses, another tenant gets 404, and PostgreSQL stored leads, meeting requests and applications. Fixtures were deleted. Browser smoke returned 200 for services, Labs, contact, careers and both login pages.
- **Open** — Earlier npm audit reported 4 high and 6 moderate dependency findings. Resolve before release. SMTP, durable production file storage, live scheduled jobs, legal review and production deployment are unverified. No external delivery was attempted.

## Checkpoint 02 · motherboard and Studio

- M01–M03, M05. Chrome 158, 1366×850 and 390×844, scripts/signature.cjs. [Rest](evidence/motherboard/rest.png), [activation](evidence/motherboard/activated.png), [motion](evidence/motherboard/interaction.webm), [telemetry](evidence/motherboard/checks.json). Idle had zero interactive segments. Activation produced 63 segments, 14 illuminated packages and 24 cumulative forks. Stationary had 19 segments. Exit returned to zero. Both WebGL contexts were deliberately lost. Canvas still showed six hot chips, mobile scrolling activated five, reduced motion stopped moving currents, and navigation to Services preserved the board. The prior Three Clock deprecation and forced context-loss warnings remain. No page exceptions observed.
- M04. [Audit](evidence/audit/results.json) found active currents on 16 further routes, zero page errors and no document overflow at nine widths. Sampled minimum contrast during pointer activity was 3.83 for large type and 6.45 for small/body copy. Axe flagged the ghost button and cards immediately during the theme transition. Rechecking after 650 ms in dark, light and dark yielded zero violations each time. The audit now waits for transitions. Transient contrast is still a limitation. scripts/public-smoke.mjs passed audio opt-in, toggles, mute, guide branches and mobile navigation. Sound amplitude was unchanged.
- M06, 02.007. scripts/studio-check.ts verified first admin setup, duplicate refusal, real browser Studio login and Pages creation access. Temporary administrator removed. VERIFY_PREVIEW=1 npm run integration verified draft exclusion and live publication via the Payload Local API. npm run e2e passed client project isolation, PDF access and denial, contact, meeting and applicant persistence. npm run preview built and started successfully. TypeScript, lint and five unit tests passed.

## 03 Standalone Lab products
Full preview production build, check, lint and Vitest (5/5) passed. Chrome scripts/labs.mjs exercised 12 simulations and reset at two widths. scripts/lab-views.mjs passed all 24 second-view transitions after narrowing an ambiguous Compare selector. scripts/lab-review.mjs checked 1280, 375 and 320 px with no overflow or page/console errors. Inspected both contact sheets in evidence/products. Product interiors suppress Board and assistant.

## 04 Friends demo, local only

- Node 24.24.0, npm ci dry run, lint, check, 5/5 Vitest and npm run build:demo passed. Next reported 192 static generation steps. Outside-repository lockfile warning, repository lockfile used. All 347 distinct exported href values checked, no missing local targets. Output scan passed.
- Initial smoke selected Reserve and hidden Work ERP links, then timed out. Narrowed selectors to visible Labs navigation. An earlier Python preview also timed out during canvas startup. Replaced with read-only Node preview enforcing the planned response headers.
- Final npm run test:demo passed in Chrome at 1280 and 375. Inspected both renders. Active canvas reported 10 and 23 currents. Guide topic, Labs → ERP and all five simulated acknowledgements worked at both sizes. One mobile Labs prefetch was cancelled during navigation. No page exceptions, HTTP failures during UI actions, external requests or browser writes to a server observed.
- Local GET for admin, portal, files and representative APIs returned 404. Seven multipart sample POST probes rejected by GET/HEAD-only server. Verified noindex and CSP response headers. Export has no server handlers or database credentials. This does not establish Vercel HTTP behavior.
- npm audit previously reported 4 high and 6 moderate findings. Review separately before business launch. GitHub CI, Vercel connection, public access, deployed SHA and repeat deployment remain unverified pending approval.

## 05 Vercel Hobby
GitHub Actions passed for main 35c4b74. Vercel reported successful deployment for the same SHA. Anonymous GET https://cybit-limited.vercel.app/ returned 200 with noindex and CSP. Sample POST to contact and careers returned 405. Leads and payments API probes returned 404.

Main 9390f7b triggered a second successful native deployment to the same URL. GitHub Actions passed. Full and static builds, check, 5 unit tests and local smoke passed. Signed-out Chrome on the public alias passed at 1280 and 375 px with 16 and 19 active currents, guide, Labs navigation, ERP, five simulations and restricted routes. Inspected both renders. Top banner absent, footer label present. Some requests cancelled on navigation. No PR preview tested.

## Local hero and Checkpoint 02 verification

- Playwright WebKit 27.2 with iPhone 13 emulation at 390 × 844, not physical Safari. Captured evidence/hero/before.png and after.png with the same tap. After the change the page surface measured rgb(0, 0, 0). No circuit or reflection canvas after tap or scroll. Core visible. Checked light.png separately. The baseline emulation showed subtler lines than the reported iPhone symptom.
- Chrome 1440 × 900. Inspected desktop-rest, desktop-active and desktop-outside captures. Local violet and orange paths, active currents, hidden on header exit, detach and remount on breakpoint changes. One early test timed out while the export was being rebuilt. Repeated successfully after completion. Reproduce with node scripts/hero-check.mjs against the static preview on 3121.
- Full production and static builds passed. Local static smoke passed at 1280 and 375. Type check initially flagged a null anonymous user in the expanded test. Corrected to undefined. Check, lint and Vitest 5/5 passed. Local integration verified publication and draft isolation. Playwright e2e 1/1 passed with disposable requests, recruitment and quotation downloads (own 200, other 404).
- npm run test:access passed with disposable fixtures on local PostgreSQL 55438. Eight staff roles plus anonymous and client identities, 330 create/update/delete policy assertions across 11 collections, actual document updates and reads, direct PDF endpoints for sales, recruitment and delivery, tenant and unshared denials, exact shared bytes, no-store, revocation and cleanup. Inspected client documents in Chrome at 1280 and 375. This covers the named checks, not a full security audit.

## 07 · 02.003 Studio collection verification

The first inventory assertion expected 50 and stopped before writes. Parsing the master list identified 51 distinct collections, including Admin Users → admins and Client Users → clients. Corrected the expected count and checked configured list columns against the actual fields.

Local PostgreSQL 55438 and Next production preview 3117. npm run test:collections authenticated a temporary Super Admin and exercised 50 other collection records. Verified persisted reads, editable titles/names/alt text, draft state where applicable, upload sizes and anonymous denial or filtering for non-media records. Chrome loaded each of 51 Studio lists at 1440 and 390 CSS pixels (102 checks). The corresponding fixture link appeared on each list, without page exceptions or public board canvases. Manually inspected both Organizations screenshots. Cleanup removed all 51 fixtures.

npm run check, npm run lint, npm test (5/5), npm run build via preview, and npm run e2e (1/1) passed. Local email adapter absent as expected. Scope is collection availability, persisted records and Studio list access. Full editorial workflows, field completeness, testimonial approval and global controls remain separate.

## 08 · 02.004 Studio globals

Applied the additive site_settings migration to local PostgreSQL 55438. Generated Payload types. Verified owner updates and denied anonymous and Content Manager writes to Site settings and Site operations. Both restricted identities were denied private reads. No test inbox value appeared in public HTML. Temporary changes were restored and test administrators deleted.

Chrome at 1440 and 390 loaded all three global forms. Inspected Site settings and the rendered homepage in both sizes. Verified announcement, CTA destination, light default, English locale, SEO title, noindex, footer, hidden Insights navigation, disabled assistant, marquee and board. Maintenance replaced Services and blocked a pre-opened contact form without creating a lead. The first selector included the hidden search palette. Narrowed to primary navigation and retained the searchable page. Fixed missing validator types before final checks.

npm run check, lint, test (5/5), full production build, build:demo, test:demo and test:globals passed. Static WebKit 390 hero and Chrome 1440 cursor checks passed. Static defaults remain independent of live settings. Notification and analytics preferences have no external delivery or tracking implementation. Preset and contact options were not individually exercised in the browser.
After restoring settings, the default homepage returned dark mode and the approved eyebrow. npm run e2e passed 1/1 including intake, tenant isolation, quotation downloads and recruitment.

## 09 · Phase 03 design verification

Earlier webpack cache writes ran out of disk space. The initial browser test started before the app was ready. The next run exposed an axe setup error. Fixed the test to create an explicit browser context and ran against the rebuilt production preview after it became ready. The fresh build compiled successfully. Next ignored a lockfile outside the repository.

- npm run check, npm run lint, npm test (5/5), npm run build via preview, npm run test:design and npm run e2e (1/1) passed.
- Compared both approved paths with the favicon, six served SVG variants and inline header mark. Checked Apple icon (180 × 180), social graphic (1200 × 630), rendered variant sheet, Core readiness and the matching polygon coordinates in Core.tsx used by CoreScene extrusion. Verified staggered animation on hover and static reduced motion.
- Chrome 1440 and iPhone 13 WebKit emulation 390, both themes. Checked action height of at least 44 CSS pixels, horizontal fit, capabilities anchor, first card destination, project form navigation, desktop keyboard focus and mobile tap. Scoped axe link-name and color-contrast scans reported no violations. Inspected evidence/design screenshots. This was not a full accessibility audit or a physical phone test.

## 10 · 04.008 Circuit cleanup

Chrome at 1440 × 900 on local production preview. npm run test:board confirmed the same canvas persisted between Services and Labs. Blur stopped board draws and pointer motion restarted them. Ran two ERP entry/return cycles and three narrow/wide cycles plus final teardown in each of two modes. Normal WebGL and Canvas fallback after six deliberate second-texture allocation failures both finished with zero tracked programs, shaders, textures, active board listener controllers or detached canvas draws. Counts measure explicit release calls, not browser heap or driver memory. WebKit iPhone 13 emulation showed no board canvases after tapping and scrolling.

npm run check, lint, test (5/5), production build via preview, test:design and e2e (1/1) passed. Inspected desktop and mobile captures. No deployment.

## 11 · Phase 06 audio

The first two WebKit runs timed out on Resume audio. Saved preferences were present, but a mobile CSS selector also hid the nested audio button. Restricted the selector to direct toolbar CTAs. Final npm run test:audio passed in Chrome 1440 and iPhone 13 WebKit emulation 390. Inspected both panels in evidence/audio.

- A fresh page and a reload with saved enabled channels had zero audio contexts after a volume adjustment until explicit activation. Master and music zero suspended playback, and so did tick volume zero with only electrical enabled. Mute survived simulated hidden/visible events. Unmuted playback suspended and resumed. These tests use real AudioContexts with a simulated document visibility change.
- Measured ambient RMS approximately 0.042 in both engines at maximum settings using a Web Audio analyser. This is a digital signal measurement, not a listening test or physical loudness reading.
- Chrome recorded seven board events across the run and three triangle starts during enabled playback, each scheduled within 1 ms of its event, at least 240 ms apart. This measures scheduling, not speaker latency. A deliberately unavailable AudioContext left the board and project form functional.
- Full production build, type check, lint, five unit tests, board cleanup and e2e (1/1) passed. No external delivery or deployment.
- Final npm run test:design passed both themes at 1440 and 390 after narrowing the CTA selector.
