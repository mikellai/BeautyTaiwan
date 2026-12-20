import { test, expect, type Page } from "@playwright/test";
import { trips } from "../src/content/trips";
const demo = ["chiayi-county", "taipei", "pingtung"] as const;
type TripId = (typeof demo)[number];
const button = (p: Page, name: string) =>
  p.getByRole("button", { name, exact: true });
async function win(p: Page, id: TripId) {
  const sequence = {
    "chiayi-county": [
      "直立軌",
      "缺口1",
      "重來",
      "直軌",
      "缺口1",
      "彎軌",
      "缺口2",
      "發車",
    ],
    taipei: ["台北 101", "重來", "矮樓", "高樓", "台北 101"],
    pingtung: ["拍下螃蟹", "重來", "拍下海龜", "拍下小丑魚", "拍下螃蟹"],
  };
  for (const name of sequence[id]) await button(p, name).click();
  await expect(p.locator(".prize")).toBeVisible();
}
for (const id of demo) {
  test(id + " 探索、收藏、遊戲與護照", async ({ page: p }) => {
    await p.goto("/#/county/" + id);
    await expect(p.locator(".flag")).toHaveCount(5);
    for (const i of [0, 0, 1]) {
      await button(p, "看清單").click();
      await p.locator(".localList button").nth(i).click();
      await expect(p.locator("ruby")).not.toHaveCount(0);
      await button(p, "再找一個").click();
      await expect(p.locator(".counter")).toHaveText(
        "景點 " + (i + 1) + " / 5",
      );
    }
    await button(p, "野餐籃").click();
    await p.locator(".basket button").first().click();
    await button(p, "收藏").click();
    await button(p, "關閉").click();
    await button(p, trips[id].game).click();
    await win(p, id);
    await expect(p.locator(".seal")).toHaveText(trips[id].name);
    await button(p, "看護照").click();
    await p.reload();
    await expect(p.locator(".stamps .stamped img")).toHaveCount(1);
    await p
      .locator(".stamps button")
      .filter({ hasText: trips[id].name })
      .click();
    await button(p, "出發").click();
    await button(p, "野餐籃").click();
    await p.locator(".basket button").first().click();
    await expect(button(p, "已收藏")).toBeDisabled();
    await button(p, "關閉").click();
    await button(p, trips[id].game).click();
    await win(p, id);
    await expect(p.locator("dialog h2")).toHaveText("又成功了！");
    await expect(p.locator(".prize")).toContainText("1 / 22");
  });
}
test("手機先玩，無效景點不計，第二個景點才蓋章", async ({ page: p }) => {
  await p.setViewportSize({ width: 320, height: 568 });
  await p.goto("/#/county/chiayi-county/place/nope");
  await expect(p.locator("dialog h2")).toContainText("找不到");
  await button(p, "回場景").click();
  await expect(p.locator(".counter")).toContainText("0 / 5");
  await button(p, "接鐵軌").click();
  await win(p, "chiayi-county");
  await expect(p.locator(".seal")).toHaveCount(0);
  await button(p, "找景點").click();
  await p.locator(".localList button").first().click();
  await button(p, "再找一個").click();
  await button(p, "下一個景點").click();
  await p.locator(".postcard").nth(1).click();
  await button(p, "去蓋章").click();
  await expect(p.locator(".seal")).toBeVisible();
  await button(p, "去下一站").click();
  await expect(p.locator(".sceneTop h1")).toContainText("臺北市");
});
test("拖放軌道，發車前不發獎", async ({ page: p }) => {
  await p.goto("/#/county/chiayi-county/game");
  await expect(button(p, "發車")).toBeDisabled();
  await button(p, "直軌").dragTo(button(p, "缺口1"));
  await expect(button(p, "發車")).toBeDisabled();
  await button(p, "彎軌").dragTo(button(p, "缺口2"));
  await expect(button(p, "發車")).toBeEnabled();
  await button(p, "發車").click();
  await expect(p.locator(".prize")).toBeVisible();
});
test("無語音、停用儲存仍可閱讀", async ({ page: p }) => {
  await p.addInitScript(() => {
    Object.defineProperty(window, "speechSynthesis", { value: undefined });
    Object.defineProperty(window, "localStorage", {
      get: () => {
        throw Error("private");
      },
    });
  });
  await p.goto("/#/county/taipei/place/tower");
  await p.locator(".storyTools .round").click();
  await expect(p.locator("dialog .notice")).toContainText("國語語音");
  await expect(p.locator(".storage")).toContainText("存不住");
  await button(p, "注音開").click();
  await expect(p.locator("ruby")).toHaveCount(0);
  await button(p, "再找一個").click();
  await expect(p.locator(".counter")).toContainText("1 / 5");
});
test("鍵盤選擇與重試，三地的卡片可直連", async ({ page: p }) => {
  for (const id of demo) {
    const trip = trips[id];
    for (const item of [...trip.places, ...trip.foods]) {
      const type = (trip.places as readonly string[]).includes(item)
        ? "place"
        : "food";
      await p.goto("/#/county/" + id + "/" + type + "/" + item);
      await expect(p.locator(".story p")).toBeVisible();
      await expect(p.locator(".story rt").first()).toBeVisible();
      await p.keyboard.press("Escape");
      await expect(p.locator("dialog")).toHaveCount(0);
    }
    await button(p, trip.game).focus();
    await p.keyboard.press("Enter");
    const names =
      id === "taipei"
        ? ["高樓", "重來", "矮樓", "高樓", "台北 101"]
        : id === "pingtung"
          ? ["拍下海龜", "拍下小丑魚", "拍下螃蟹"]
          : ["直軌", "缺口1", "彎軌", "缺口2", "發車"];
    for (const name of names) {
      await button(p, name).focus();
      await p.keyboard.press("Space");
    }
    await expect(p.locator(".seal")).toBeVisible();
    await p.keyboard.press("Escape");
  }
  await p.goto("/#/passport");
  await expect(p.locator(".stamps .stamped img")).toHaveCount(3);
});

test("手機景點卡一次一張，翻頁不計進度，清單與全景保留目前景點", async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 390, height: 844 });
  await p.goto("/#/county/new-taipei");
  const cards = p.locator(".postcard");
  const pager = p.locator(".cardPager");
  async function at(index: number) {
    await expect(pager).toContainText(index + 1 + " / 5");
    await expect(cards.nth(index)).toBeInViewport({ ratio: 0.98 });
    await expect(cards.nth((index + 1) % 5)).not.toBeInViewport();
  }
  await at(0);
  await button(p, "上一個景點").click();
  await at(4);
  await button(p, "下一個景點").click();
  await at(0);
  await button(p, "下一個景點").click();
  await at(1);
  await expect(p.locator(".counter")).toContainText("0 / 5");
  await cards.nth(1).click();
  await expect(p.locator("dialog h2")).toHaveText("十分老街");
  await button(p, "再找一個").click();
  await expect(p.locator(".counter")).toContainText("1 / 5");
  await button(p, "看清單").click();
  await p.locator(".localList button").nth(3).click();
  await button(p, "再找一個").click();
  await at(3);
  await p.locator(".overviewButton").click();
  await button(p, "關閉").click();
  await at(3);
  await p.setViewportSize({ width: 844, height: 390 });
  await at(3);
  await p.setViewportSize({ width: 1024, height: 768 });
  await expect(p.locator(".spotCards")).toBeHidden();
  await expect(p.locator(".flag").first()).toBeVisible();
});
