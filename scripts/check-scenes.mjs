import { chromium } from "playwright";
import { build } from "vite";
import { mkdtemp, readFile, rm, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer } from "node:http";
import assert from "node:assert/strict";
import { trips } from "../src/content/trips.ts";
import { checkDist } from "./check-dist.mjs";
const types = {
  js: "text/javascript",
  html: "text/html",
  css: "text/css",
  webp: "image/webp",
  svg: "image/svg+xml",
  txt: "text/plain",
};
async function exercise(browser, basePath) {
  const root = await mkdtemp(join(tmpdir(), "playground-"));
  const files = new Set();
  const server = createServer(async (req, res) => {
    try {
      const path = new URL(req.url, "http://localhost").pathname;
      const name = path.slice(basePath.length) || "index.html";
      if (!path.startsWith(basePath) || !files.has(name)) throw Error();
      const data = await readFile(join(root, name));
      res.setHeader(
        "Content-Type",
        types[name.split(".").pop()] || "application/octet-stream",
      );
      res.end(data);
    } catch {
      res.writeHead(404).end();
    }
  });
  try {
    await build({
      base: basePath,
      logLevel: "warn",
      build: { outDir: root, emptyOutDir: true },
    });
    checkDist(root, basePath);
    for (const file of await readdir(root, { recursive: true }))
      files.add(file.replaceAll("\\", "/"));
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const base = "http://127.0.0.1:" + server.address().port + basePath;
    assert.equal((await fetch(base + "missing.html")).status, 404);
    const p = await browser.newPage({ reducedMotion: "reduce" });
    p.setDefaultTimeout(12000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(String(e)));
    p.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    p.on("response", (r) => {
      if (!r.ok() && r.status() !== 304) errors.push(r.url());
    });
    p.on("requestfailed", (r) => errors.push(r.url()));
    await p.goto(base, { waitUntil: "networkidle" });
    await p.locator(".logo").waitFor();
    await p.locator(".logo").evaluate((img) => img.decode());
    const home = await p.evaluate(() =>
      performance.getEntriesByType("resource").map((r) => r.name),
    );
    assert.ok(
      !home.some((url) => /\/media\/(scenes|games|stamps)\//.test(url)),
    );
    async function deep(path, selector) {
      await p.evaluate(
        (path) => history.replaceState(null, "", "#/" + path),
        path,
      );
      await p.reload();
      await p.locator(selector).first().waitFor();
      await p.evaluate(async () => {
        await Promise.all([...document.images].map((img) => img.decode()));
        await new Promise((done) =>
          requestAnimationFrame(() => requestAnimationFrame(done)),
        );
      });
      assert.deepEqual(errors, []);
    }
    for (const [id, trip] of Object.entries(trips)) {
      const prefix = "county/" + id + "/";
      await deep(prefix + "place/" + trip.places[0], ".story ruby");
      await deep(prefix + "food/" + trip.foods[0], ".story img");
      await deep(prefix + "game", ".mission");
    }
    for (const [path, sel] of [
      ["passport", ".stamps"],
      ["passport?tab=album", ".memories"],
      ["passport?tab=badges", ".awards"],
      ["settings", ".settings"],
    ])
      await deep(path, sel);
    await p.goto(base + "sources.html");
    assert.equal(
      await p.locator("li").count(),
      Object.values(trips).reduce(
        (n, t) => n + t.places.length + t.foods.length,
        0,
      ),
    );
    assert.deepEqual(errors, []);
    await p.close();
    console.log("靜態深連結重整通過", basePath);
  } finally {
    server.close();
    await rm(root, { recursive: true, force: true });
  }
}
const browser = await chromium.launch();
try {
  for (const base of ["/", "/demo-repo/"]) await exercise(browser, base);
} finally {
  await browser.close();
}
