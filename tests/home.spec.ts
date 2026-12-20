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
    await p.getByRole("button", { name: "回地圖" }).tap();
    await expect(p.locator(".island")).toBeVisible();
    await expect(p.locator(".card")).toHaveCount(0);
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

test("手機首頁的臺北市與馬祖不重疊且都能點選", async ({ browser }) => {
  const p = await browser.newPage({ hasTouch: true, reducedMotion: "reduce" });
  await p.goto("/");
  const taipei = p
    .locator(".pin")
    .filter({ hasText: "臺北市" })
    .locator(".plate");
  const matsu = p.getByRole("button", { name: "連江縣（馬祖）" });
  for (const [width, height] of [
    [320, 568],
    [360, 640],
    [360, 667],
    [371, 661],
    [375, 667],
    [390, 680],
    [390, 740],
    [390, 844],
    [414, 736],
    [430, 760],
    [568, 320],
    [667, 375],
  ]) {
    await p.setViewportSize({ width, height });
    await expect(taipei).toBeVisible();
    const a = (await taipei.boundingBox())!;
    const b = (await matsu.boundingBox())!;
    expect(
      a.x >= b.x + b.width || a.y >= b.y + b.height || a.y + a.height <= b.y,
      width + "×" + height,
    ).toBe(true);
    await p.touchscreen.tap(a.x + a.width / 2, a.y + a.height / 2);
    await expect(p.locator(".card h2")).toHaveText("臺北市");
    await p.locator(".close").tap();
    await matsu.tap();
    await expect(p.locator(".card h2")).toHaveText("連江縣");
    await p.locator(".close").tap();
  }
  await p.close();
});

test("手機導覽只標亮目前頁面，切換、關閉及返回皆同步", async ({ browser }) => {
  const p = await browser.newPage({ hasTouch: true, reducedMotion: "reduce" });
  p.setDefaultTimeout(6000);
  const nav = p.locator("nav:visible");
  const tab = (name: string) => nav.getByRole("button", { name, exact: true });
  const active = async (name: string) => {
    await expect(nav).toHaveCount(1);
    await expect(nav.locator('[aria-current="page"]')).toHaveText(name);
    await expect(tab(name)).toHaveCSS("background-color", "rgb(255, 175, 78)");
    await expect(nav.locator("button:not([aria-current])")).toHaveCount(2);
    for (const other of await nav.locator("button:not([aria-current])").all())
      await expect(other).not.toHaveCSS(
        "background-color",
        "rgb(255, 175, 78)",
      );
  };
  for (const [width, height] of [
    [375, 667],
    [667, 375],
  ]) {
    await p.setViewportSize({ width, height });
    await p.goto("/");
    await active("地圖");
    await tab("找縣市").tap();
    await active("找縣市");
    await tab("護照").tap();
    await active("護照");
    await p.locator(".bookTabs button").nth(1).tap();
    await active("護照");
    await tab("地圖").tap();
    await active("地圖");
    await tab("護照").tap();
    await p.locator("dialog header button").tap();
    await active("地圖");
    await tab("找縣市").tap();
    await active("找縣市");
    await p.goBack();
    await active("地圖");
  }
  await p.close();
});

test("瀏覽器返回首頁不重開縣市卡，重新點選仍可出發", async ({ page }) => {
  await page.locator(".train").click();
  await page.locator(".card .primary").click();
  await expect(page.locator(".sceneTop")).toBeVisible();
  await page.goBack();
  await expect(page.locator(".island")).toBeVisible();
  await expect(page.locator(".card")).toHaveCount(0);
  await page.locator(".train").click();
  await expect(page.locator(".card h2")).toHaveText("嘉義縣");
  await page.locator(".passport").click();
  await page.locator("dialog header button").click();
  await expect(page.locator("dialog")).toHaveCount(0);
  await expect(page.locator(".card")).toHaveCount(0);
});

test("桌機離島區避開熊寶，馬祖文字可點選", async ({ page }) => {
  const matsu = page.getByRole("button", { name: "連江縣（馬祖）" });
  await page
    .locator(".bear img")
    .evaluate((img: HTMLImageElement) => img.decode());
  for (const [width, height] of [
    [701, 550],
    [1024, 600],
    [1366, 640],
    [1280, 700],
    [1920, 701],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    const islands = (await page.locator("aside").boundingBox())!;
    const bear = (await page.locator(".bear").boundingBox())!;
    expect(
      bear.y - islands.y - islands.height,
      width + "×" + height,
    ).toBeGreaterThan(10);
    const box = (await matsu.boundingBox())!;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height - 16);
    await expect(page.locator(".card h2")).toHaveText("連江縣");
    await page.keyboard.press("Escape");
    await expect(page.locator(".card")).toHaveCount(0);
  }
});
