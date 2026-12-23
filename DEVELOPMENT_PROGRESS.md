# Development progress

Checkpoint 02 engineering checks passed. Founder sign-off is pending. Run `npm run preview` and see [CHECKPOINTS.md](CHECKPOINTS.md) and [ADMIN_GUIDE.md](ADMIN_GUIDE.md). The shared motherboard now uses denser routing, miniature packages, multiple emitters and finer trails. The existing Core, navigation, sound controls and backend remain in place. Studio bootstrap, draft publication and client isolation were exercised with disposable fixtures. See [TEST_RESULTS.md](TEST_RESULTS.md) for measurements and limitations.

Next engineering task is 03.002, verify logo variants, then 03.006 cards and 03.007 buttons. Remaining work includes the full CMS, CRM workflows, proposals, portal and recruitment coverage, notification delivery, dependency remediation and deployment. The local cluster uses port 55438. No production service has been configured.

- [x] 03 Standalone Lab products. Open /labs, enter any of 12 simulations, switch views and reset. Preview tiles and responsive checks recorded in TEST_RESULTS.md.

- [x] 04 Local friends demo. See DEMO.md, SERVICE_AUDIT.md and TEST_RESULTS.md for publication scope, provider options and browser evidence.
- [x] 05 Verified automatic deployment from main to https://cybit-limited.vercel.app/ at 9390f7b. Signed-out desktop and mobile passed.

- [x] 06 Local mobile hero and 02.008 permissions. See [before](evidence/hero/before.png), [after](evidence/hero/after.png) and TEST_RESULTS.md. Run npm run test:access against the local full app. No push or deployment.

- [x] 07 Local Studio collections. All 51 lists passed on desktop and mobile. See [Studio walkthrough](ADMIN_GUIDE.md) and [results](TEST_RESULTS.md). Next is 02.004 globals.

- [x] 08 Studio globals. Run npm run preview and open [Site settings](http://127.0.0.1:3117/admin/globals/site-settings). See [walkthrough](ADMIN_GUIDE.md) and [test results](TEST_RESULTS.md). The static friends site remains independent. Next is 03.002 logo variants.
