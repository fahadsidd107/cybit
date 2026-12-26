import { chromium, webkit, devices } from "playwright";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:3117";
const board = "[data-circuit]";
const chrome = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const fallback of [false, true]) {
    const page = await chrome.newPage({
      viewport: { width: 1440, height: 900 },
    });
    page.setDefaultTimeout(15000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript((fail) => {
      const stats = (window.boardTest = {
        frames: 0,
        programs: 0,
        textures: 0,
        shaders: 0,
        controllers: 0,
        detached: 0,
        failures: 0,
      });
      const original = HTMLCanvasElement.prototype.getContext;
      const seen = new WeakSet();
      HTMLCanvasElement.prototype.getContext = function (...args) {
        const ctx = original.apply(this, args);
        if (!ctx || seen.has(ctx)) return ctx;
        if (this.hasAttribute("data-circuit")) {
          seen.add(ctx);
          const clear = ctx.clearRect.bind(ctx);
          ctx.clearRect = (...args) => {
            stats.frames++;
            if (!this.isConnected) stats.detached++;
            return clear(...args);
          };
        }
        if (this.hasAttribute("data-reflections") && args[0] === "webgl2") {
          seen.add(ctx);
          for (const [kind, key] of [
            ["Program", "programs"],
            ["Texture", "textures"],
            ["Shader", "shaders"],
          ]) {
            const create = ctx["create" + kind].bind(ctx),
              del = ctx["delete" + kind].bind(ctx);
            ctx["create" + kind] = (...args) => {
              if (fail && kind === "Texture" && stats.textures === 1) {
                stats.failures++;
                return null;
              }
              const resource = create(...args);
              if (resource) stats[key]++;
              return resource;
            };
            ctx["delete" + kind] = (resource) => {
              if (resource) stats[key]--;
              return del(resource);
            };
          }
        }
        return ctx;
      };
      const listen = EventTarget.prototype.addEventListener;
      EventTarget.prototype.addEventListener = function (type, fn, opts) {
        if (
          type === "contextrestored" &&
          this instanceof HTMLCanvasElement &&
          this.hasAttribute("data-circuit")
        ) {
          stats.controllers++;
          opts.signal.addEventListener("abort", () => stats.controllers--, {
            once: true,
          });
        }
        return listen.call(this, type, fn, opts);
      };
    }, fallback);
    const stats = () => page.evaluate(() => ({ ...window.boardTest }));
    const active = async () => {
      await page.waitForFunction(() => window.boardTest.controllers === 1);
      await page.mouse.move(510, 310);
      await page.mouse.move(640, 350, { steps: 5 });
      await page.waitForFunction(
        () =>
          Number(document.querySelector("[data-circuit]")?.dataset.currents) >
          0,
      );
      const s = await stats();
      assert.equal(s.controllers, 1);
      assert.equal(s.programs, fallback ? 0 : 1);
      assert.equal(s.textures, fallback ? 0 : 2);
      assert.equal(s.shaders, 0);
      if (fallback) assert(s.failures > 0);
    };
    const idle = async () => {
      await page.waitForTimeout(150);
      const before = await stats();
      await page.waitForTimeout(320);
      const after = await stats();
      assert.equal(after.frames, before.frames);
      assert.equal(after.detached, 0);
    };
    const clean = async () => {
      await page.locator(board).waitFor({ state: "detached" });
      await page.waitForFunction(() => window.boardTest.controllers === 0);
      await idle();
      const s = await stats();
      assert.equal(s.programs + s.textures + s.shaders, 0);
      assert.equal(await page.locator("[data-reflections]").count(), 0);
    };
    await page.goto(base + "/services");
    await page.locator(board).waitFor({ state: "attached" });
    await active();
    await page.evaluate(() => window.dispatchEvent(new Event("blur")));
    await idle();
    await active();
    await page.evaluate(() => {
      window.originalBoard = document.querySelector("[data-circuit]");
    });
    await page.locator('footer a[href="/labs"]').click();
    await page.waitForURL("**/labs");
    assert(
      await page.evaluate(
        () =>
          !!window.originalBoard &&
          window.originalBoard === document.querySelector("[data-circuit]"),
      ),
    );
    for (let i = 0; i < 2; i++) {
      await page.locator('main a[href="/labs/cybit-erp"]').click();
      await page.locator('[data-product="ERP"]').waitFor();
      await clean();
      await page.locator('main a[href="/labs"]').first().click();
      await page.waitForURL("**/labs");
      await active();
    }
    for (let i = 0; i < 3; i++) {
      await page.setViewportSize({ width: 390, height: 844 });
      await clean();
      await page.setViewportSize({ width: 1440, height: 900 });
      await active();
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await clean();
    assert.deepEqual(errors, []);
    console.log(fallback ? "Injected texture failure" : "WebGL", await stats());
    await page.close();
  }
} finally {
  await chrome.close();
}
const safari = await webkit.launch();
try {
  const page = await safari.newPage(devices["iPhone 13"]);
  await page.goto(base);
  await page.locator(".chat").waitFor();
  await page.touchscreen.tap(345, 290);
  await page.evaluate(() => scrollBy(0, 200));
  await page.waitForTimeout(350);
  assert.equal(
    await page.locator("[data-circuit],[data-reflections]").count(),
    0,
  );
  console.log("WebKit touch layout has no circuit canvases");
} finally {
  await safari.close();
}
