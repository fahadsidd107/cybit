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
