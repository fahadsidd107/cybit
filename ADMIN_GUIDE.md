# Checkpoint 02 · Local Studio and portal walkthrough

Run `npm run preview` in the project directory. Keep it running. In another terminal run the following once for a fresh local database.

```sh
cd ~/Desktop/personalWork/cybit
npm run studio:setup
```

Choose your own email and a unique password of at least 16 characters. Password input is hidden. The command refuses to overwrite an existing account. It uses .env.local when present. Credentials are not added to project files.

1. Sign in to [Studio](http://127.0.0.1:3117/admin/login). Open [Pages](http://127.0.0.1:3117/admin/collections/pages), create a draft with a title, description and slug `review-example`. Visit [the public URL](http://127.0.0.1:3117/review-example) in a private window. The draft must be unavailable. Publish and reload. Expect the title and description. Unpublish or remove your test page afterward.
2. In [Organizations](http://127.0.0.1:3117/admin/collections/organizations) create a fictional test organization. Under [Clients](http://127.0.0.1:3117/admin/collections/clients) create an account with a different email and password and assign the organization. No invitation email is sent.
3. Create a [client project](http://127.0.0.1:3117/admin/collections/client-projects) for that organization. Enter a recognizable project title, scope and a private note. Use a separate private browser window for [client login](http://127.0.0.1:3117/portal/login) to keep Studio's cookie separate. Open Projects. The title and scope should appear and the internal note must remain private.
4. Sign out. Delete temporary test records in reverse order when finished. Keep the administrator account.

Use fictional details only. Local email delivery and production storage are unconfigured. Automated checks create and delete their own records. The bootstrap test requires an empty verification cluster and must not run against active accounts.

## Checkpoint 07 · Studio collections

Sign in with your own local Studio administrator. Use the menu at the top left to browse the following groups. Your permissions determine which collections appear.

| Group | Collections | Example to inspect |
|---|---:|---|
| Publishing | 22 | [Pages](http://127.0.0.1:3117/admin/collections/pages) |
| CRM | 6 | [Organizations](http://127.0.0.1:3117/admin/collections/organizations) |
| Commercial | 4 | [Quotations](http://127.0.0.1:3117/admin/collections/quotations) |
| Delivery | 8 | [Client documents](http://127.0.0.1:3117/admin/collections/client-documents) |
| Operations | 4 | [Notifications](http://127.0.0.1:3117/admin/collections/notifications) |
| Recruitment | 5 | [Job applications](http://127.0.0.1:3117/admin/collections/job-applications) |
| Accounts | 2 | [Client users](http://127.0.0.1:3117/admin/collections/clients) |

Check that Organizations shows title and last update. Collections with workflow states such as Leads also show status. Private uploads have separate permissions from public Media. Testimonials remain restricted to the Super Admin pending a publication consent workflow.

For repeatable local testing, leave `npm run preview` running, then run `npm run test:collections` in another terminal. It requires Chrome and the local preview database on port 55438. It creates a temporary administrator and fictional records, reads them back, checks draft and private visibility, opens Studio and deletes the fixtures. Do not edit the temporary records while it runs.

## Checkpoint 08 · Global settings

Use the full local preview with PostgreSQL. The static friends build always uses fixed defaults. It never imports live Studio records.

| Studio screen | Who can change it | What to check |
|---|---|---|
| [Experience](http://127.0.0.1:3117/admin/globals/experience) | Content Manager or Super Admin | Hero headline and intro, guide greeting, founder link, board radius, audio availability, marquee speed and direction. Clear headline for the original dimensional line breaks. |
| [Site settings](http://127.0.0.1:3117/admin/globals/site-settings) | Super Admin | Identity and media logo, approved font and orange accent presets, initial theme, English locale, public metadata origin, navigation, contact links, legal copy, SEO, visibility and maintenance. All values here are public. |
| [Site operations](http://127.0.0.1:3117/admin/globals/site-operations) | Super Admin only | Internal notification destination, lead and application preferences, analytics planning. No sending or tracking provider is activated. Keep keys out of Studio. |

1. In Navigation, set the announcement to a short sample message and choose Labs for the CTA. Save and reload the homepage. Check both header and hero buttons. Clear the announcement and restore the target afterward.
2. Features controls the assistant, desktop board, marquee and maintenance page. The board remains disabled on touch. Insights visibility changes navigation and homepage placement only. Direct URLs and search remain available.
3. Try initial theme in a fresh browser session. Saved visitor preferences take priority. Locale changes the English language tag, without translating content. Public origin affects home metadata and structured data, leaving DNS, trusted form origin and credentials separate.
4. Maintenance replaces the public layout and pauses the shared intake action. Studio and the authenticated portal remain reachable. This presentation control does not restrict access to already published API content. Turn it off when finished.

Run `npm run test:globals` against the local preview when nobody is editing settings. It temporarily changes local settings, checks access with disposable users and restores the tested values. Never run this against a business database.
