import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({
  base: "/",
  preview: { port: 4255, host: "127.0.0.1", strictPort: true },
});
try {
  const browser = await chromium.launch();
  try {
    for (const [width, height] of [
      [390, 844],
      [1440, 900],
    ]) {
      const p = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1,
        reducedMotion: "reduce",
      });
      await p.goto("http://127.0.0.1:4255/", { waitUntil: "networkidle" });
      await p.locator(".logo").waitFor();
      const result = await p.evaluate(() => {
        const requests = performance.getEntriesByType("resource");
        const sum = (items) => items.reduce((n, r) => n + r.encodedBodySize, 0);
        return {
          requests: requests.length,
          bytes: sum(requests),
          images: sum(requests.filter((r) => r.name.endsWith(".webp"))),
          unexpected: requests
            .filter((r) => /\/media\/(scenes|games|stamps)\//.test(r.name))
            .map((r) => r.name),
        };
      });
      console.log(width + "×" + height, result);
      assert.deepEqual(result.unexpected, []);
      await p.close();
    }
  } finally {
    await browser.close();
  }
} finally {
  server.httpServer.close();
}
