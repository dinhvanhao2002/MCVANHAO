import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome" });
try {
  const t = await b.newPage({
    reducedMotion: "reduce",
    deviceScaleFactor: 0.55,
  });
  t.on("pageerror", console.log);
  for (const width of [1440, 390]) {
    await t.setViewportSize({ width, height: 850 });
    await t.goto("http://localhost:4173");
    await t.waitForTimeout(1100);
    await t.screenshot({ path: width + ".png" });
    console.log(await t.evaluate(() => document.body.scrollWidth));
    const portfolio = t.locator("#portfolio");
    assert.deepEqual(await portfolio.locator(".gallery-label").allTextContents(), [
      "Tất cả",
    ]);
    await portfolio.locator(".group").first().click();
    await t.keyboard.press("ArrowRight");
    console.log(await t.locator("dialog img").getAttribute("src"));
    await t.keyboard.press("Escape");
    await t.locator("#journey a").first().click();
    await t.reload();
    await t.waitForTimeout(400);
    console.log(await t.locator("h2").first().textContent());
  }
} finally {
  await b.close();
}
