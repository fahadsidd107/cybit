# CYBIT · Checkpoint 01 — runnable local preview

**Ready for your review.** Each tick means the named check passed. The full phase requirements remain in [MASTER_CHECKLIST.md](MASTER_CHECKLIST.md). Each future checkpoint ends with a runnable build and a pause for review.

## Start on this Mac

```sh
cd /Users/muhammadfahadsiddiqui/Desktop/personalWork/cybit
npm run preview
```

Open [the homepage](http://127.0.0.1:3117/) when Ready appears. If it reports that CYBIT is already running, open the link directly. Keep the terminal open when it starts a server. Ctrl+C in that terminal stops the website. PostgreSQL stays available. This is a local preview only.

## Test in order

- [x] **01.1 — Startup.** The command starts the existing local PostgreSQL 17 cluster on port 55438, checks migrations, builds Next.js and serves port 3117. A second run detects the running app.
- [x] **01.2 — Living motherboard.** On [Home](http://127.0.0.1:3117/) move over empty space and then leave the window. Purple and orange currents branch, light chips and fade. Repeat on [Services](http://127.0.0.1:3117/services). Try light mode and a narrow window.
- [x] **01.3 — Engineering Core.** On Home hover the processor. Select Create, Repair, Evolve and Blueprint in turn. Look for assembly, reconnection, expanded modules and exposed internal wiring. Clicking the selected mode returns to standby.
- [x] **01.4 — Sound, ticker and guide.** Enable ticks and ambient music separately under the speaker icon. Mute them. Pause and resume the technology row. Open the guide, select Estimate costs, reset, then select View prices and follow the link.
- [x] **01.5 — Public navigation.** Browse [24 services](http://127.0.0.1:3117/services), [solutions](http://127.0.0.1:3117/solutions), [industries](http://127.0.0.1:3117/industries) and [technologies](http://127.0.0.1:3117/technologies). The 187 sitemap URLs returned HTML with a main heading. Content depth is still under review.
- [x] **01.6 — All twelve [Labs](http://127.0.0.1:3117/labs).** Try Commerce checkout, Reserve booking or Desk replies and press Reset. See [the individual exercises](LAB_RESULTS.md) for all twelve. Each selected flow and reset passed at 1280 and 375 pixels. Data is fictional.
- [x] **01.7 — Public forms.** Use fictional details on [Contact](http://127.0.0.1:3117/contact) or [Request a meeting](http://127.0.0.1:3117/book-meeting). Review and confirm. Expect a saved reference. A meeting still needs confirmation. Manual entries persist locally. [Careers](http://127.0.0.1:3117/careers) shows no openings when empty. An automated test created a temporary job, applied with a PDF and removed its fixtures.
- [x] **01.8 — Protected entry points.** Open [Payload Studio](http://127.0.0.1:3117/admin/login) and the [client portal](http://127.0.0.1:3117/portal/login). Staff login and draft visibility were tested through Payload. A temporary client could view its project and download its quotation. A different organization's quotation returned 404. Test accounts were removed. There is no shared password.

## Review gate

- [ ] **Your review of Checkpoint 01.** Report the step number and what you want changed, or approve moving on.
- [x] **Checkpoint 02 — guided Studio and client testing.** See below.

See [test evidence](TEST_RESULTS.md) and [remaining work](DEVELOPMENT_PROGRESS.md). No emails are delivered, no payment is taken and only the static friends preview is public.

## Checkpoint 02 · Ready for review

- [x] **02.1** Move slowly and quickly across the [homepage](http://127.0.0.1:3117/) and [Services](http://127.0.0.1:3117/services). Look for illuminated pins, branching currents and fading trails. Compare [rest](evidence/motherboard/rest.png) with [activation](evidence/motherboard/activated.png).
- [x] **02.2** Check both themes, mobile scrolling, reduced motion and opt-in sound. See [measurements](TEST_RESULTS.md).
- [x] **02.3** Set up Studio with `npm run studio:setup`. Follow [the walkthrough](ADMIN_GUIDE.md) to check publication and client project visibility. Test accounts have been removed.
- [ ] Founder sign-off for Checkpoint 02. Engineering review and permission checks completed separately.

- [x] 03 Standalone Lab products. Open /labs, enter any of 12 simulations, switch views and reset. Preview tiles and responsive checks recorded in TEST_RESULTS.md.

- [x] 04 Local friends demo. See DEMO.md, SERVICE_AUDIT.md and TEST_RESULTS.md for publication scope, provider options and browser evidence.
- [x] 05 Verified automatic deployment from main to https://cybit-limited.vercel.app/ at 9390f7b. Signed-out desktop and mobile passed.

- [x] 06 Local mobile hero and 02.008 permissions. See [before](evidence/hero/before.png), [after](evidence/hero/after.png) and TEST_RESULTS.md. Run npm run test:access against the local full app. No push or deployment.

- [x] 07 Local Studio collections. All 51 lists passed on desktop and mobile. See [Studio walkthrough](ADMIN_GUIDE.md) and [results](TEST_RESULTS.md). Next is 02.004 globals.

- [x] 08 Studio globals. Run npm run preview and open [Site settings](http://127.0.0.1:3117/admin/globals/site-settings). See [walkthrough](ADMIN_GUIDE.md) and [test results](TEST_RESULTS.md). The static friends site remains independent. Next is 03.002 logo variants.

- [x] 09 Phase 03 logo variants, cards and buttons. Open [Home](http://127.0.0.1:3117/), hover the logo, follow Explore capabilities and activate a service card in both themes. See [visual evidence](evidence/design/) and TEST_RESULTS.md. Next is 04.008 Board cleanup.

- [x] 10 Circuit cleanup. Open [Labs](http://127.0.0.1:3117/labs), enter ERP, return with All Labs and move the pointer. Verify that only the index responds. Run npm run test:board for resource checks. Next is audio verification.

- [x] 11 Audio. In [Home](http://127.0.0.1:3117/) open Sound settings, enable the soundtrack, adjust volume and reload. Confirm silence until Resume audio. On desktop check electrical ticks over active traces. Run npm run test:audio. Next is navigation CTA and keyboard verification.
