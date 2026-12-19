import { test, expect } from "@playwright/test";
import { land } from "../src/content/counties";
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".logo")).toBeVisible();
});
test("依分區逐一選取，鍵盤關閉", async ({ page }) => {
  for (const a of land) {
    await page.locator(".search").click();
    await page
      .locator(".list button:first-child")
      .filter({ hasText: a.name })
      .click();
    await expect(page.locator(".card h2")).toHaveText(a.name);
    await expect(page.locator(".card .primary")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.locator(".card")).toHaveCount(0);
  }
});
test("地圖幾何、內洞與離島", async ({ page }) => {
  const ids = await page.locator(".island").evaluate((node) => {
    const geo = Array.from(node.querySelectorAll<SVGPathElement>(".county"));
    return [
      [311, 49],
      [375, 65],
      [88, 397],
      [60, 406],
      [74, 645],
      [298, 577],
      [310, 710],
    ].map(([x, y]) =>
      geo.filter((p) => p.isPointInFill(new DOMPoint(x, y))).map((p) => p.id),
    );
  });
  expect(ids).toEqual(
    [
      "taipei",
      "new-taipei",
      "chiayi-city",
      "chiayi-county",
      "pingtung",
      "taitung",
      "taitung",
    ].map((id) => [id]),
  );
  for (const [i, name] of ["臺北市", "基隆市", "新竹市", "嘉義市"].entries()) {
    await page.locator(".pin text").nth(i).click();
    await expect(page.locator(".card h2")).toHaveText(name);
    await page.keyboard.press("Escape");
  }
  for (const a of land.slice(0, 19)) {
    await page.locator("#" + a.id).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(".card h2")).toHaveText(a.name);
    await page.keyboard.press("Escape");
  }
});
test("觸控地標、場景、護照與設定", async ({ browser }) => {
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  await p.goto("/");
  for (const [src, name] of [
    ["tower", "臺北市"],
    ["train", "嘉義縣"],
    ["turtle", "屏東縣"],
  ]) {
    await p.locator("." + src).tap();
    await expect(p.locator(".card h2")).toHaveText(name);
    await p.locator(".card .primary").tap();
    await expect(p.locator(".sceneTop h1")).toContainText(name);
    await p.locator(".sceneTop button").first().tap();
    await p.locator(".close").tap();
  }
  await p.locator("aside button").last().tap();
  await expect(p.locator(".card h2")).toHaveText("連江縣");
  await p.locator(".close").tap();
  await p.locator("nav button").last().tap();
  await expect(p.locator(".stamps button")).toHaveCount(22);
  await p.locator("header button").tap();
  await p.locator(".tools button").last().tap();
  await p.locator(".option").last().tap();
  await expect(p.locator("main")).toHaveClass("still");
  await p.close();
});
test("縮放與五種尺寸", async ({ page }) => {
  for (const [width, height] of [
    [1440, 900],
    [1024, 768],
    [768, 1024],
    [390, 844],
    [320, 568],
  ]) {
    await page.setViewportSize({ width, height });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.locator(".scale button").first().click();
    await expect(page.locator(".zoom")).toBeVisible();
    await page.locator(".scale button").last().click();
    await page.locator(".train").click();
    await expect(page.locator(".card .primary")).toBeInViewport();
    await page.locator(".close").click();
  }
});
test("放大地名與離島入口", async ({ page }) => {
  await page.getByRole("button", { name: "放大", exact: true }).click();
  await expect(page.locator(".place")).toHaveCount(15);
  await page.locator(".place").filter({ hasText: "南投縣" }).click();
  await expect(page.locator(".card h2")).toHaveText("南投縣");
  await page.keyboard.press("Escape");
  for (const a of land.slice(19)) {
    await page
      .locator("aside button")
      .filter({ has: page.locator("#" + a.id) })
      .click();
    await expect(page.locator(".card h2")).toHaveText(a.name);
    await page.keyboard.press("Escape");
  }
});
