import { webkit, chromium, devices } from "playwright";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:3121/";
const before = process.argv.includes("--before");
const shot = (p, name) =>
  p.screenshot({ path: "evidence/hero/" + name + ".png", scale: "css" });
const board = "[data-circuit],[data-reflections]";
const browser = await webkit.launch();
try {
  const p = await browser.newPage({
    ...devices["iPhone 13"],
    viewport: { width: 390, height: 844 },
  });
  p.on("pageerror", (e) => console.log(e.message));
  await p.goto(base);
  await p.locator(".hero h1").waitFor();
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(1700);
  console.log(
    browser.version(),
    await p.evaluate(() => [
      innerWidth,
      matchMedia("(pointer:coarse)").matches,
      getComputedStyle(document.body).backgroundColor,
    ]),
  );
  await p.touchscreen.tap(345, 290);
  await p.waitForTimeout(240);
  await shot(p, before ? "before" : "after");
  if (!before) {
    assert.equal(
      await p.evaluate(() => getComputedStyle(document.body).backgroundColor),
      "rgb(0, 0, 0)",
    );
    assert(await p.locator(".processor").isVisible());
    assert.equal(await p.locator(board).count(), 0);
    await p.evaluate(() => scrollBy(0, 240));
    await p.waitForTimeout(300);
    assert.equal(await p.locator(board).count(), 0);
    await p.evaluate(() => scrollTo(0, 0));
    await p.getByLabel("Toggle theme").click({ timeout: 4000 });
    await p.waitForSelector("html[data-theme=light]");
    await p.waitForTimeout(600);
    await shot(p, "light");
  }
} finally {
  await browser.close();
}
if (before) process.exit(0);
const chrome = await chromium.launch({ channel: "chrome" });
try {
  const p = await chrome.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(base);
  const layer = p.locator("[data-circuit]");
  await layer.waitFor({ state: "attached" });
  await p.waitForSelector("[data-ready=true]", { timeout: 20000 });
  assert(!(await layer.isVisible()));
  await shot(p, "desktop-rest");
  await p.mouse.move(595, 325);
  await p.waitForFunction(
    () => Number(document.querySelector("[data-circuit]").dataset.currents) > 0,
  );
  assert(await layer.isVisible());
  await p.waitForTimeout(500);
  await shot(p, "desktop-active");
  await p.mouse.move(735, 25);
  assert(!(await layer.isVisible()));
  await shot(p, "desktop-outside");
  await p.setViewportSize({ width: 390, height: 844 });
  await layer.waitFor({ state: "detached" });
  await p.setViewportSize({ width: 1440, height: 900 });
  await layer.waitFor({ state: "attached" });
  assert.deepEqual(errors, []);
  console.log("Desktop idle, active, outside, resize passed");
} finally {
  await chrome.close();
}
