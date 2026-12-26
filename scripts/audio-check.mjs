import { chromium, webkit, devices } from "playwright";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:3117";
for (const mobile of [false, true]) {
  const browser = mobile
    ? await webkit.launch()
    : await chromium.launch({ channel: "chrome" });
  try {
    const p = await browser.newPage(
      mobile
        ? devices["iPhone 13"]
        : { viewport: { width: 1440, height: 900 } },
    );
    p.setDefaultTimeout(10000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => {
      const probe = (window.probe = {
        contexts: 0,
        ticks: [],
        signals: 0,
        gains: [],
        latest: -1,
      });
      window.addEventListener("cybit-pulse", () => {
        probe.signals++;
        probe.latest = performance.now();
      });
      window.AudioContext = class extends AudioContext {
        constructor() {
          super();
          probe.ctx = this;
          probe.contexts++;
        }
        createGain() {
          const node = super.createGain();
          if (!probe.gains.length) {
            const analyser = this.createAnalyser();
            analyser.fftSize = 8192;
            node.connect(analyser);
            probe.level = () => {
              const samples = new Float32Array(analyser.fftSize);
              analyser.getFloatTimeDomainData(samples);
              return Math.sqrt(
                samples.reduce((sum, x) => sum + x * x, 0) / samples.length,
              );
            };
          }
          probe.gains.push(node.gain);
          return node;
        }
        createOscillator() {
          const node = super.createOscillator(),
            start = node.start.bind(node);
          node.start = (...args) => {
            if (node.type === "triangle")
              probe.ticks.push({
                time: this.currentTime,
                lag: performance.now() - probe.latest,
              });
            start(...args);
          };
          return node;
        }
      };
    });
    const open = () =>
      p.getByRole("button", { name: "Sound settings" }).click();
    const toggle = (name) => p.getByLabel(name, { exact: true }).click();
    const state = (value) =>
      p.waitForFunction((value) => window.probe.ctx?.state === value, value);
    const slider = (name, key) =>
      p.getByRole("slider", { name, exact: true }).press(key);
    const visibility = (hidden) =>
      p.evaluate((hidden) => {
        Object.defineProperty(document, "hidden", {
          value: hidden,
          configurable: true,
        });
        document.dispatchEvent(new Event("visibilitychange"));
      }, hidden);
    await p.goto(base);
    await p.locator(".chat").waitFor();
    await open();
    await slider("master", "End");
    assert.equal(await p.evaluate(() => window.probe.contexts), 0);
    await toggle("Ambient soundtrack");
    await state("running");
    await slider("music", "End");
    await p.waitForFunction(
      () => window.probe.gains[1].value > 0.98 && window.probe.level() > 0.001,
    );
    const rms = await p.evaluate(() => window.probe.level());
    assert(rms > 0 && rms < 0.25);
    await p.screenshot({
      path: "/tmp/cy-audio-" + (mobile ? 390 : 1440) + ".png",
      scale: "css",
    });
    await slider("master", "Home");
    await state("suspended");
    await slider("master", "End");
    await state("running");
    await visibility(true);
    await state("suspended");
    await visibility(false);
    await state("running");
    await toggle("Mute all");
    await state("suspended");
    await visibility(true);
    await visibility(false);
    await p.waitForTimeout(300);
    await state("suspended");
    await toggle("Mute all");
    await state("running");
    await slider("music", "Home");
    await state("suspended");
    await slider("music", "End");
    await state("running");
    console.log(
      mobile ? "WebKit" : "Chrome",
      "ambient RMS",
      rms,
      "suspend and volume passed",
    );
    if (!mobile) {
      await toggle("Electrical ticks");
      await toggle("Ambient soundtrack");
      await p.mouse.move(400, 370);
      await p.mouse.move(720, 460, { steps: 20 });
      await p.waitForFunction(() => window.probe.ticks.length >= 3);
      const { ticks, signals } = await p.evaluate(() => ({
        ticks: window.probe.ticks,
        signals: window.probe.signals,
      }));
      assert(ticks.length <= signals);
      for (const [i, t] of ticks.entries()) {
        assert(t.lag >= 0 && t.lag < 25);
        if (i) assert(t.time - ticks[i - 1].time >= 0.239);
      }
      console.log("Board signals", signals, "ticks", ticks);
      await slider("ticks", "Home");
      await state("suspended");
      await slider("ticks", "End");
      await state("running");
    }
    await p.reload();
    await p.locator(".chat").waitFor();
    await open();
    await slider("master", "ArrowLeft");
    await p.getByRole("button", { name: /resume audio/i }).waitFor();
    if (mobile)
      await p.screenshot({ path: "/tmp/cy-audio-resume.png", scale: "css" });
    assert.equal(await p.evaluate(() => window.probe.contexts), 0);
    await p.getByRole("button", { name: /resume audio/i }).click();
    await state("running");
    await toggle("Mute all");
    await state("suspended");
    assert.deepEqual(errors, []);
    console.log("Reload opt-in passed");
    if (!mobile) {
      await p.addInitScript(() => {
        window.AudioContext = class {
          constructor() {
            throw Error("Unavailable");
          }
        };
      });
      await p.reload();
      await p.locator(".chat").waitFor();
      await open();
      await p.getByRole("button", { name: /resume audio/i }).click();
      await p.getByText("Audio is unavailable in this browser.").waitFor();
      await p.mouse.move(480, 390);
      await p.waitForFunction(
        () =>
          Number(document.querySelector("[data-circuit]")?.dataset.currents) >
          0,
      );
      await p.locator(".hero .btn").first().click();
      await p.locator("input[name=email]").waitFor();
      assert.deepEqual(errors, []);
      console.log("Unavailable audio isolated");
    }
  } finally {
    await browser.close();
  }
}
