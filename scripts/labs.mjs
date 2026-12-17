import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
const base = process.env.LAB_BASE || "http://127.0.0.1:3117";
const evidence = process.env.LAB_EVIDENCE;
if (evidence) mkdirSync(evidence, { recursive: true });
async function main() {
  const browser = await chromium.launch({
    channel: process.env.LAB_BROWSER || "chrome",
  });
  const p = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  p.on("pageerror", (err) => errors.push(err));
  const tests = {
    Commerce: ["Add to cart", "Cart", "Simulate checkout", "Move to Packed"],
    Reserve: ["09:00", "Cancel"],
    ERP: ["Request 10", "Approve & receive"],
    CRM: ["Activity"],
    Property: ["Favorite", "Favorites", "Simulate enquiry"],
    Analytics: ["Expenses", "Growth"],
    Flow: ["＋ Connect", "Run simulation"],
    Mobile: ["Browse", "Book class", "Alerts", "Fullscreen", "Exit fullscreen"],
    Chain: ["Block 0"],
    Dine: ["Add to cart", "Cart", "Simulate checkout", "Move to Cooking"],
    Logistics: ["Create shipment", "→ Collected"],
    Desk: ["Create ticket", "Simulate reply", "→ Assigned"],
  };
  try {
    for (const width of (process.env.LAB_WIDTHS || "1280,375")
      .split(",")
      .map(Number)) {
      await p.setViewportSize({ width, height: 900 });
      for (const [name, steps] of Object.entries(tests)) {
        console.log("Navigating", name, width);
        const url = base + "/labs/cybit-" + name.toLowerCase();
        const response = await p.goto(url, {
          waitUntil: "domcontentloaded",
          timeout: 60000,
        });
        assert.equal(response.status(), 200, url);
        const area = p.getByRole("region", { name: name + " simulation" });
        await area
          .getByText("Loading simulation…")
          .waitFor({ state: "hidden", timeout: 60000 });
        await area
          .getByRole("button", { name: "Reset", exact: true })
          .waitFor();
        if (["Desk", "Logistics"].includes(name))
          await p.locator("[name=title]").fill("Demo");
        for (const action of steps) {
          const locator =
            action === "Activity"
              ? area.locator("summary")
              : area.getByRole("button", {
                  name: action,
                  exact: ["Cart", "Favorite", "Favorites"].includes(action),
                });
          await locator.first().click({ timeout: 50000 });
        }
        if (name === "Flow")
          await p.getByText(/Completed/).waitFor({ timeout: 5000 });
        if (name === "Desk")
          await p.getByText(/received your request/).waitFor({ timeout: 5000 });
        if (evidence)
          await p.screenshot({ path: evidence + "/" + name + width + ".png" });
        const overflow = await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        );
        assert.equal(overflow, 0, "Overflow on " + name + " " + width);
        await area.getByRole("button", { name: "Reset", exact: true }).click();
        await p
          .getByText("Reset simulation 1")
          .waitFor({ state: "attached", timeout: 5000 });
        console.log(name, width, "ok");
      }
    }
    assert.equal(errors.length, 0);
  } finally {
    console.log(errors);
    await browser.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
