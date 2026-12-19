import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--disable-gpu"],
});
try {
  const p = await browser.newPage({ viewport: { width: 1366, height: 850 } });
  p.setDefaultTimeout(45000);
  p.on("pageerror", (err) => console.log("ERROR", err.message.slice(0, 200)));
  await p.addInitScript(() => {
    window.contexts = [];
    window.AudioContext = class extends AudioContext {
      constructor() {
        super();
        window.contexts.push(this);
      }
    };
  });
  const site = process.env.SITE_URL || "http://127.0.0.1:3117";
  await p.goto(site, { waitUntil: "domcontentloaded", timeout: 90000 });
  await p.waitForFunction(
    () =>
      document.documentElement.dataset.theme === "dark" &&
      document.querySelector(".chat") &&
      localStorage.getItem("theme"),
  );
  const btn = (name) => p.getByRole("button", { name, exact: true });
  await p.screenshot({ path: "/tmp/cybit-public-home.png" });
  console.log(
    "Home",
    await p.title(),
    await p.evaluate(() => document.documentElement.scrollWidth),
  );
  assert.equal(await p.evaluate(() => window.contexts.length), 0);
  await btn("Sound settings").click();
  await p.getByLabel("Electrical ticks").check();
  await p.getByLabel("Ambient soundtrack").check();
  await p.mouse.move(400, 370);
  await p.mouse.move(445, 410);
  await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => window.contexts[0].state), "running");
  await p.getByLabel("Mute all").check();
  await p.getByLabel("Electrical ticks").uncheck();
  await p.getByLabel("Ambient soundtrack").uncheck();
  console.log(
    "Audio",
    await p.evaluate(() => localStorage.getItem("cybit-audio")),
  );
  await p.keyboard.press("Escape");
  await btn("Open assistant").click();
  for (const x of [
    "Build a product",
    "Fix an issue",
    "Estimate costs",
    "View prices",
    "Explore demos",
    "Talk to CYBIT",
  ]) {
    await btn(x).click();
    console.log(x, await p.locator(".assistant a").getAttribute("href"));
    await btn("Reset").click();
  }
  await btn("Close assistant").click();
  await btn("Open assistant").click();
  await p.getByLabel("Ask the guide").fill("repair");
  await p.getByLabel("Ask the guide").press("Enter");
  await p.locator(".assistant a").waitFor();
  await p.keyboard.press("Escape");
  await btn("Open assistant").waitFor();
  await btn("Pause marquee").click();
  assert.equal(
    await p
      .locator(".rail>div")
      .evaluate((e) => getComputedStyle(e).animationPlayState),
    "paused",
  );
  await btn("Play marquee").click();
  await p.mouse.move(100, 100);
  await p.keyboard.press("Tab");
  console.log(
    "Ticker",
    await p
      .locator(".rail>div")
      .evaluate((e) => [
        getComputedStyle(e).animationPlayState,
        e.children[0].offsetWidth,
        e.children[1].offsetWidth,
      ]),
  );
  await p.keyboard.press("Control+k");
  await p.getByRole("dialog").waitFor();
  await p.keyboard.press("Escape");
  await btn("Services").click();
  await p.locator(".mega a").first().click();
  await p.waitForURL("**/services");
  await p.locator(".tiles a").first().waitFor();
  console.log("Services", await p.locator(".tiles a").count());
  await p.setViewportSize({ width: 390, height: 844 });
  await btn("Menu").click();
  await btn("Company").click();
  await p.locator(".mega a").first().waitFor();
  await p.keyboard.press("Escape");
  await btn("Toggle theme").click();
  await p.waitForFunction(
    () => document.documentElement.dataset.theme === "light",
  );
  await p.screenshot({ path: "/tmp/cybit-public-mobile.png" });
  console.log(
    "Mobile light width",
    await p.evaluate(() => document.documentElement.scrollWidth),
  );
  await btn("Open assistant").click();
  await btn("Reset").click();
  await btn("View prices").click();
  await p.locator(".assistant a").click();
  await p.waitForURL("**/pricing");
  console.log("Pricing", await p.title());
} finally {
  await browser.close();
}
