# CYBIT Labs • verification log

The implementation lives in `app/(public)/labs`. Each concept uses a scoped sessionStorage prefix and local fictional data. The applications do not send transactions, enquiries, messages or CRM records. The project enquiry CTA opens the separate public form.

## Browser checks, 15 December 2026

A temporary esbuild harness mounted the actual React Simulator and CSS module in Google Chrome on macOS, with a separate document per Lab. At 1280, 375 and 320 CSS pixels, all twelve simulations accepted the listed interactions and Reset, with no page exceptions or document overflow detected in the exercised states. The harness excluded the Next layout, typography and database configuration. Visual spot checks included desktop CRM and mobile Analytics. An initial Property test matched Favorites instead of Favorite. Exact button matching corrected the test.

| Simulation | Interaction exercised |
| --- | --- |
| Commerce | Add product, open cart, simulate checkout, move to Packed |
| Reserve | Book a slot and cancel it |
| ERP | Request ten units and approve receipt |
| CRM | Expand the activity history |
| Property | Favorite, filter to favorites and simulate an enquiry |
| Analytics | Switch from revenue to expenses and growth |
| Flow | Connect the last node, run and confirm completion |
| Mobile | Browse, book, read alerts, enter and exit fullscreen |
| Chain | Select the genesis block |
| Dine | Add dish, open cart, simulate order, move to Cooking |
| Logistics | Create a shipment and advance to Collected |
| Desk | Create a ticket, simulate reply, verify reply and assign |

## Integrated test

With the app running on port 3117 and Chrome installed, run `LAB_EVIDENCE=/tmp/cybit-labs node scripts/labs.mjs`. Override LAB_BASE, LAB_WIDTHS (comma-separated widths) or LAB_BROWSER (Playwright channel) when needed. The script checks real route responses, uses the controls above and verifies the reset announcement and page width. The test stops on first failure.

The initial integrated request returned HTTP 500 because a shared font import could not resolve. After the shared layout was fixed the Commerce route passed at 1280 and its screenshot showed the packed order, header, concept indicator and circuit background. The subsequent Reserve request exceeded a 15-second hydration wait while the development server recompiled. The retry uses a 60-second hydration timeout.

## Remaining coverage

Exercise each individual form field, alternate branches, persisted state after refresh, denied browser storage, light theme, assistive technology and browser engines beyond Chrome. A reset announcement alone does not establish that every nested state value was restored. The property gallery uses schematic plans and elevations. Workflow connections use a constrained three-step sequence. No Labs metadata changes through Studio have been verified.

The longer integrated retry was stopped to reduce CPU contention while other app verification ran. No full integrated pass is claimed. Next, run the script against the stable production server. The isolated checks preceded the final Chain network illustration and filtered-selection fix, which still need a browser retest.

## Checkpoint 01 · integrated rerun

The production server completed all twelve exercises above at 1280 and 375 pixels, including reset, no horizontal document overflow and zero uncaught page exceptions. This supersedes the earlier development timeout. See [screenshots](evidence/labs). Other per-feature checks in the master ledger remain open.
