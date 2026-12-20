import { test, expect } from "@playwright/test";
import { trips, type TripId } from "../src/content/trips";
import { tasks } from "../src/content/tasks";
const pairs = (
  piece: string,
  target: string,
  symbols = ["星星", "愛心", "太陽"],
) => symbols.flatMap((s) => [s + piece, s + target]);
const steps = (id: keyof typeof tasks) => {
  const t = tasks[id];
  if (t.type !== "steps") throw Error(id);
  return t.steps.map(([s]) => s);
};
const moves: Record<TripId, string[]> = {
  "chiayi-county": ["直軌", "缺口1", "彎軌", "缺口2", "發車"],
  taipei: ["矮樓", "高樓", "台北 101"],
  pingtung: ["拍下海龜", "拍下小丑魚", "拍下螃蟹"],
  "new-taipei": ["星星", "掛上故事牆"],
  keelung: pairs("小船", "碼頭"),
  kaohsiung: pairs("貨櫃", "貨位"),
  "hsinchu-city": pairs("玻璃", "窗格", ["三角", "圓形", "菱形"]),
  penghu: pairs("石牆", "缺口", ["左彎", "斜彎", "下彎"]),
  taoyuan: [1, 4, 5].map((i) => "星星行李" + i),
  miaoli: [2, 4, 6].map((i) => "成熟草莓" + i),
  nantou: [1, 2, 3].map((i) => "羊毛" + i),
  hualien: ["噴氣", "水花", "尾鰭"],
  changhua: ["左轉", "入庫"],
  taitung: ["上升", "上升", "上升", "下降", "下降", "上升", "上升", "上升"],
  kinmen: ["披肩", "復原", "披肩", "藍色", "圍兜", "綠色", "流蘇", "完成"],
  lienchiang: ["波紋1", "波紋2", "波紋3"],
  "hsinchu-county": steps("hsinchu-county"),
  taichung: steps("taichung"),
  yunlin: steps("yunlin"),
  "chiayi-city": steps("chiayi-city"),
  tainan: steps("tainan"),
  yilan: steps("yilan"),
};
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
      await click(moves[id][0]);
      await click("重來");
      for (const name of moves[id]) {
        await expect(p.locator(".prize")).toHaveCount(0);
        await click(name);
      }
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

test("配對、排序、找物與波紋的錯誤提示不會發章，可用鍵盤重試", async ({
  page: p,
}) => {
  for (const [id, actions, message] of [
    ["keelung", ["愛心小船", "星星碼頭"], "愛心碼頭"],
    ["hsinchu-city", ["圓形窗格"], "先選"],
    ["penghu", ["左彎石牆", "斜彎缺口"], "左彎缺口"],
    ["yilan", ["採收"], "種蔥"],
    ["taoyuan", ["愛心行李3"], "星星"],
    ["miaoli", ["青草莓1"], "還沒熟"],
    ["lienchiang", ["波紋2"], "第1號"],
  ] as const) {
    await p.goto("/#/county/" + id + "/game");
    const world = p.locator(".world." + id);
    for (const name of actions)
      await world.getByRole("button", { name, exact: true }).press("Enter");
    await expect(world.locator(".guideLine")).toContainText(message);
    await expect(world.locator(".prize")).toHaveCount(0);
    await world.getByRole("button", { name: "重來" }).press("Space");
    for (const name of moves[id])
      await world.getByRole("button", { name, exact: true }).press("Space");
    await expect(world.locator(".prize")).toBeVisible();
    await expect(world.locator(".seal")).toHaveCount(0);
  }
});
