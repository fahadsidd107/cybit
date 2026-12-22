import { chromium } from "playwright";
import assert from "node:assert/strict";
const base = process.env.DEMO_URL || "http://127.0.0.1:3121";
const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
try {
  for (const width of [1280, 375]) {
    const p = await browser.newPage({
      viewport: { width, height: 850 },
      isMobile: width < 500,
      hasTouch: width < 500,
    });
    p.setDefaultTimeout(30000);
    p.on("pageerror", (e) => {
      console.log(e.message);
      errors.push(e.message);
    });
    p.on("request", (r) => {
      if (
        !["GET", "HEAD"].includes(r.method()) ||
        (!r.url().startsWith(base + "/") && !/^(data|blob):/.test(r.url()))
      )
        errors.push(r.method() + " " + r.url().split("?")[0]);
    });
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 200));
    });
    p.on("requestfailed", (r) =>
      console.log(r.failure(), r.url().slice(0, 80)),
    );
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.status() + " " + r.url());
    });
    await p.goto(base + "/");
    await p.locator("footer").getByText("Interactive demo").waitFor();
    assert.equal(await p.getByText(/Personal demo/).count(), 0);
    if (width < 801) {
      await p.locator(".hero h1").waitFor();
      assert.equal(
        await p.locator("[data-circuit],[data-reflections]").count(),
        0,
      );
    } else {
      await p.locator("[data-circuit]").waitFor({ state: "attached" });
      await p.mouse.move(10, 300);
      await p.mouse.move(width - 160, 440, { steps: 15 });
      await p.waitForFunction(
        () =>
          Number(document.querySelector("[data-circuit]").dataset.currents) > 0,
      );
      console.log(
        width,
        "active",
        await p.locator("[data-circuit]").getAttribute("data-currents"),
      );
    }
    await p.screenshot({ path: "/tmp/cybit-demo-" + width + ".png" });
    await p.locator(".chat").click();
    await p.locator(".fly button").first().click();
    await p.locator(".fly a").waitFor();
    await p.locator(".chat").click();
    await p
      .locator('main a:is([href="/labs"],[href="/labs/"])')
      .first()
      .click();
    await p.locator("main h1").filter({ hasText: "CYBIT Labs" }).waitFor();
    await p.locator('main a[href*="/labs/cybit-erp"]').first().click();
    await p.locator('[data-product="ERP"]').waitFor();
    for (const path of [
      "contact",
      "careers",
      "start-project",
      "book-meeting",
      "website-review",
    ]) {
      await p.goto(base + "/" + path + "/");
      assert.equal(
        await p.locator("main input, main form, input[type=file]").count(),
        0,
      );
      await p.getByText("Simulate submission").click();
      await p.getByText("Demo only. Nothing was sent.").waitFor();
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    }
    console.log(width, "navigation, guide, ERP, five simulations passed");
    await p.close();
  }
  for (const path of [
    "admin",
    "api/leads",
    "portal",
    "files/documents/1",
    "api/payments",
  ]) {
    assert.equal((await fetch(base + "/" + path + "/")).status, 404);
  }
  if (!process.env.DEMO_URL)
    for (const path of [
      "contact",
      "careers",
      "start-project",
      "book-meeting",
      "website-review",
      "api/payments",
      "api/leads",
    ]) {
      const body = new FormData();
      body.append("cv", new Blob(["sample"]), "sample.pdf");
      assert(
        (await fetch(base + "/" + path + "/", { method: "POST", body }))
          .status >= 400,
      );
    }
  assert.deepEqual([...new Set(errors)].slice(0, 5), []);
  console.log("Restricted routes and network checks passed");
} finally {
  await browser.close();
}
