import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
const p = await browser.newPage({ reducedMotion: "reduce" });
const base = process.env.LAB_BASE || "http://127.0.0.1:3117";
const views = {
  Dine: "Kitchen",
  Reserve: "My bookings",
  Property: "Compare",
  ERP: "Finance",
  Commerce: "Products",
  Mobile: "Browse",
  CRM: "Follow-ups",
  Desk: "Help center",
  Logistics: "Fleet routes",
  Analytics: "Monthly ledger",
  Flow: "Activity log",
  Chain: "Wallet",
};
try {
  await p.goto(base + "/labs");
  assert.equal(await p.locator('img[src*="lab-previews"]').count(), 12);
  for (const width of [1280, 375]) {
    await p.setViewportSize({ width, height: 900 });
    for (const [name, view] of Object.entries(views)) {
      await p.goto(base + "/labs/cybit-" + name.toLowerCase(), {
        waitUntil: "domcontentloaded",
      });
      const main = p.locator("main");
      const toggle = main
        .getByRole("button", { name: view, exact: true })
        .first();
      await toggle.waitFor({ timeout: 8000 });
      const before = await main.innerText();
      await toggle.click();
      assert.notEqual(await main.innerText(), before);
      assert.equal(
        await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
        0,
        name,
      );
      console.log(width, name, view);
    }
  }
} finally {
  await browser.close();
}
