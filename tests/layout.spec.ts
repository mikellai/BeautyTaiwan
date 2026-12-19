import { test, expect, type Page } from "@playwright/test";

async function fits(page: Page, selector: string) {
  await expect(page.locator(selector).first()).toBeVisible();
  const problems = await page.evaluate(() => {
    const problems: string[] = [];
    const region = document.querySelector("dialog") ?? document.body;
    for (const el of [
      document.documentElement,
      region,
      ...region.querySelectorAll<HTMLElement>(
        "section,.leaves,.actions,.story,.bookTabs,.controls4,.adventure,.mission,.card,.option,.storyTools,.sceneTop,button",
      ),
    ]) {
      if (!el.offsetWidth) continue;
      const name = el.getAttribute("aria-label") ?? el.className ?? el.tagName;
      if (el.scrollWidth > el.clientWidth + 2)
        problems.push(name + " " + el.scrollWidth + "/" + el.clientWidth);
      if (
        el.tagName === "BUTTON" &&
        (el.offsetHeight < 48 || el.offsetWidth < 48)
      )
        problems.push(name + " " + el.offsetWidth + "x" + el.offsetHeight);
    }
    return problems;
  });
  expect(problems, page.url()).toEqual([]);
}
for (const [width, height] of [
  [320, 568],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1440, 900],
]) {
  test(
    width + "×" + height + " 首頁、卡片、護照與兩倍文字",
    async ({ page: p }) => {
      p.setDefaultTimeout(7000);
      await p.setViewportSize({ width, height });
      await p.goto("/");
      for (const scale of [100, 200]) {
        await p.evaluate((scale) => {
          document.documentElement.style.fontSize = scale + "%";
        }, scale);
        await p.waitForFunction(
          (scale) =>
            document.documentElement.classList.contains("largeText") ===
            (scale === 200),
          scale,
        );
        await fits(p, ".logo");
        const find = p.getByRole("button", { name: "找縣市", exact: true });
        await find.focus();
        await find.press("Enter");
        await fits(p, ".list");
        await p.keyboard.press("Escape");
        await expect(find).toBeFocused();
        await find.click();
        await p
          .locator(".list button:first-child")
          .filter({ hasText: "嘉義縣" })
          .click();
        await fits(p, ".card");
        await p.locator(".card .primary").click();
        await fits(p, ".sceneTop");
        await p.getByRole("button", { name: "看清單" }).click();
        await p.locator(".localList button").first().click();
        await fits(p, ".story ruby");
        const rt = p.locator(".story rt");
        await expect(rt.first()).toBeVisible();
        expect(
          await rt.evaluateAll((nodes) =>
            nodes.every((n) => {
              const r = n.getBoundingClientRect(),
                d = n.closest("dialog")!.getBoundingClientRect();
              return r.left >= d.left - 1 && r.right <= d.right + 1;
            }),
          ),
        ).toBe(true);
        await p.keyboard.press("Escape");
        await expect(p.getByRole("button", { name: "看清單" })).toBeFocused();
        await p.locator(".counter").click();
        await fits(p, ".stamps");
        await p.goto("/#/settings");
        await fits(p, ".option");
        await p.goto("/#/county/kinmen/game");
        await fits(p, ".painting");
        await p.getByRole("button", { name: "披肩" }).click();
        await p.getByRole("button", { name: "復原" }).click();
        await p.goto("/#/");
      }
    },
  );
}
test("全景失敗可用清單探索，重試恢復", async ({ page: p }) => {
  await p.route("**/scenes/penghu.webp", (r) => r.abort());
  await p.goto("/#/county/penghu");
  await expect(p.locator(".fallbackArt")).toBeVisible();
  await p.getByRole("button", { name: "看清單" }).click();
  await p.locator(".localList button").first().click();
  await expect(p.locator(".story ruby").first()).toBeVisible();
  await p.keyboard.press("Escape");
  await p.unroute("**/scenes/penghu.webp");
  await p.locator(".retry").click();
  await expect(p.locator(".panorama:not(.fallbackArt)")).toBeVisible();
  await expect(p.locator(".counter")).toContainText("1 / 2");
});
