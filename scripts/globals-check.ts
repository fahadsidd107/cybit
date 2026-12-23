import { getPayload } from "payload";
import config from "../payload.config";
import { randomUUID } from "node:crypto";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:3117";
assert(
  process.env.SITE_URL === base &&
    process.env.DATABASE_URL?.endsWith("@127.0.0.1:55438/cybit"),
);
const db = await getPayload({ config });
const site = "site-settings",
  ops = "site-operations";
const browser = await chromium.launch({ channel: "chrome" });
const cleanup: Array<() => Promise<unknown>> = [];
async function login(role: string) {
  const email = randomUUID() + "@example.invalid",
    password = randomUUID();
  const admin = await db.create({
    collection: "admins",
    context: { trustedBootstrap: true },
    data: { email, password, role },
  });
  cleanup.unshift(() => db.delete({ collection: "admins", id: admin.id }));
  const { user, token } = await db.login({
    collection: "admins",
    data: { email, password },
  });
  assert(token && user);
  return { user: { ...user, collection: "admins" }, token };
}
try {
  const owner = await login("Super Admin"),
    editor = await login("Content Manager");
  for (const user of [undefined, editor.user]) {
    await assert.rejects(
      db.findGlobal({ slug: ops, overrideAccess: false, user }),
      { status: 403 },
    );
    for (const slug of [site, ops])
      await assert.rejects(
        db.updateGlobal({ slug, user, overrideAccess: false, data: {} }),
        { status: 403 },
      );
  }
  console.log("Private global and restricted updates passed");
  const change = async (slug: string, data: Record<string, unknown>) => {
    const prior = await db.findGlobal({ slug, depth: 0 });
    const reset = Object.fromEntries(
      Object.keys(data).map((k) => [k, prior[k] ?? null]),
    );
    await db.updateGlobal({
      slug,
      data,
      user: owner.user,
      overrideAccess: false,
    });
    cleanup.unshift(() => db.updateGlobal({ slug, data: reset }));
  };
  await change(ops, { notificationInbox: "private-check@example.invalid" });
  await change(site, {
    announcement: "Studio QA",
    ctaLabel: "Browse Labs",
    ctaPath: "/labs",
    initialTheme: "light",
    locale: "en-GB",
    enableBoard: false,
    enableAssistant: false,
    enableMarquee: false,
    seoTitle: "Studio QA title",
    showInsights: false,
    footerNote: "Studio footer",
    noIndex: true,
  });
  for (const width of [1440, 390]) {
    const p = await browser.newPage({ viewport: { width, height: 850 } });
    p.setDefaultTimeout(10000);
    await p.goto(base);
    await p.locator(".siteNotice").waitFor();
    await p.getByLabel("Toggle theme").waitFor();
    assert.equal(await p.title(), "Studio QA title");
    assert.equal(await p.locator("html").getAttribute("lang"), "en-GB");
    assert.equal(await p.locator("html").getAttribute("data-theme"), "light");
    assert.equal(
      await p.locator(".hero .btn").first().getAttribute("href"),
      "/labs",
    );
    assert.equal(
      await p
        .locator(".chat,.ticker,[data-circuit],header nav a[href='/insights']")
        .count(),
      0,
    );
    assert((await p.locator("footer").innerText()).includes("Studio footer"));
    assert(!(await p.content()).includes("private-check@example.invalid"));
    assert.match(
      (await p.locator("meta[name=robots]").first().getAttribute("content")) ||
        "",
      /noindex/,
    );
    await p.screenshot({ path: "/tmp/globals-home-" + width + ".png" });
    await p.context().addCookies([
      {
        url: base,
        name: "payload-token",
        value: owner.token,
        httpOnly: true,
      },
    ]);
    for (const slug of [site, ops, "experience"]) {
      await p.goto(base + "/admin/globals/" + slug);
      await p.locator("form input").first().waitFor({ state: "attached" });
      assert(!p.url().includes("login"));
      if (slug === site)
        await p.screenshot({ path: "/tmp/globals-admin-" + width + ".png" });
    }
    console.log(width, "global forms and public changes passed");
    await p.close();
  }
  // Keep the form mounted before switching modes to exercise server enforcement.
  const stale = await browser.newPage();
  stale.setDefaultTimeout(12000);
  const email = randomUUID() + "@example.invalid";
  await stale.goto(base + "/contact");
  await stale.locator("[name=name]").fill("Local QA");
  await stale.locator("[name=email]").fill(email);
  await stale
    .locator("textarea[name=description]")
    .fill("Local maintenance test");
  await stale.locator("[name=consent]").check();
  await stale.getByText("Review details").click();
  await change(site, { maintenance: true, maintenanceMessage: "QA pause" });
  const res = await fetch(base + "/services");
  assert((await res.text()).includes("QA pause"));
  await stale.getByText("Confirm and submit").click();
  await stale
    .getByText(/Submissions are paused|QA pause/)
    .first()
    .waitFor();
  const rows = await db.find({
    collection: "leads",
    where: { email: { equals: email } },
  });
  for (const row of rows.docs)
    await db.delete({ collection: "leads", id: row.id });
  assert.equal(rows.totalDocs, 0);
  console.log("Maintenance and stale form denial passed");
} finally {
  await browser.close();
  const failures = [];
  for (const fn of cleanup)
    try {
      await fn();
    } catch (e) {
      failures.push(e);
    }
  await db.destroy();
  assert.equal(failures.length, 0, "Check cleanup");
  console.log("Settings restored and test users removed");
}
