import { test, expect } from "@playwright/test";
import { trips, type TripId } from "../src/content/trips";
import { win } from "./arcade";
test("從清單走遍全臺、收集物產和印章、解鎖環島紀念頁", async ({ page: p }) => {
  test.setTimeout(240000);
  p.setDefaultTimeout(8000);
  await p.setViewportSize({ width: 390, height: 844 });
  const click = (name: string) =>
    p.getByRole("button", { name, exact: true }).click({ timeout: 6000 });
  for (const id of Object.keys(trips) as TripId[])
    await test.step(id, async () => {
      const trip = trips[id];
      await p.goto("/");
      await click("找縣市");
      await p
        .locator(".list button:first-child")
        .filter({ hasText: trip.name })
        .click();
      await click("出發");
      await expect(p.locator(".postcard")).toHaveCount(trip.places.length);
      for (let i = 0; i < 2; i++) {
        await click("看清單");
        await p.locator(".localList button").nth(i).click();
        await expect(p.locator(".story ruby").first()).toBeVisible();
        await click(trip.places.length === i + 1 ? "回場景" : "再找一個");
      }
      await click("野餐籃");
      await p.locator(".basket button").first().click();
      await click("收藏");
      await click("關閉");
      await click(trip.game);
      await win(p, id);
      await expect(p.locator(".seal")).toHaveText(trip.name);
    });
  await click("看護照");
  await p.reload();
  await expect(p.locator(".stamps .stamped img")).toHaveCount(22);
  await click("徽章");
  await expect(p.locator(".award.won")).toHaveCount(4);
  await click("環島紀念頁");
  await expect(p.locator(".souvenir")).toBeVisible();
});

test("錯誤操作不計分，可提示及重來", async ({ page: p }) => {
  for (const [id, selector] of [
    ["miaoli", "button[aria-label^=空洞]"],
    ["pingtung", "[data-cell='0']"],
    ["taipei", ".aimBar button"],
    ["keelung", ".lanes button"],
  ]) {
    await p.goto("/#/county/" + id + "/game");
    const game = p.locator(".mission");
    await game.locator(selector).first().press("Enter");
    if (id === "pingtung")
      await game.locator("[data-cell='24']").press("Enter");
    if (id === "taipei" || id === "keelung")
      await game.locator(".aimBar button").press("Space");
    await expect(game.locator("progress")).toHaveAttribute("value", "0");
    await game.getByText("提示", { exact: true }).click();
    await game.getByText("重來", { exact: true }).click();
    await expect(game.locator("progress")).toHaveAttribute("value", "0");
    await expect(p.locator(".prize")).toHaveCount(0);
  }
});
