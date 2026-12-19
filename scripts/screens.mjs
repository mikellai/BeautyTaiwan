import { chromium } from "playwright";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto("http://127.0.0.1:5173/", { waitUntil: "networkidle" });
  for (const [width, height] of [
    [1440, 900],
    [1024, 768],
    [768, 1024],
    [390, 844],
    [320, 568],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() =>
      Promise.all([...document.images].map((img) => img.decode())),
    );
    await page.screenshot({ path: "docs/screens/" + width + ".png" });
    await page.locator(".train").click();
    await page.locator(".card").waitFor();
    await page.mouse.move(0, 0);
    await page.screenshot({ path: "docs/screens/selected-" + width + ".png" });
    await page.keyboard.press("Escape");
  }
} finally {
  await browser.close();
}
